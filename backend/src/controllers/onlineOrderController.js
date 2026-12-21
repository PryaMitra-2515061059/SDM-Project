const { prisma } = require('../config/prisma');
const { AppError, sendSuccess, asyncHandler } = require('../utils/apiResponse');
const { createSaleTransaction } = require('../services/transactionService');

const createOrder = asyncHandler(async (req, res) => {
  const { items, pickupName, pickupPhone, paymentMethod, customerNote, paymentReference } = req.body;
  if (!Array.isArray(items) || !items.length) throw new AppError('Keranjang masih kosong.', 400);
  if (!pickupName || !pickupPhone) throw new AppError('Nama dan nomor HP untuk pengambilan wajib diisi.', 400);
  const method = String(paymentMethod || '').toUpperCase();
  if (!['CASH', 'QRIS', 'TRANSFER'].includes(method)) throw new AppError('Metode pembayaran tidak tersedia.', 400);
  if (method === 'TRANSFER' && !paymentReference) throw new AppError('Masukkan catatan atau referensi transfer jika sudah melakukan transfer.', 400);

  const ids = [...new Set(items.map(i => Number(i.productId)))];
  if (ids.some(id => !Number.isInteger(id) || id <= 0)) throw new AppError('Data produk tidak valid.', 400);
  const products = await prisma.product.findMany({ where: { id: { in: ids }, isAvailable: true, isArchived: false } });
  const productMap = new Map(products.map(p => [p.id, p]));
  if (products.length !== ids.length) throw new AppError('Ada produk yang sudah tidak tersedia. Muat ulang katalog.', 409);

  const normalizedItems = items.map(raw => {
    const product = productMap.get(Number(raw.productId));
    const quantity = Number(raw.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 30) throw new AppError('Jumlah produk harus antara 1 sampai 30.', 400);
    const price = Number(product.sellingPrice);
    return { productId: product.id, productNameSnapshot: product.name, unitPrice: price, quantity, subtotal: price * quantity };
  });
  const total = normalizedItems.reduce((sum, item) => sum + item.subtotal, 0);
  const number = `KB-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`;
  const order = await prisma.onlineOrder.create({
    data: {
      orderNumber: number, customerId: req.customer.id, pickupName: String(pickupName).trim(),
      pickupPhone: String(pickupPhone).trim(), paymentMethod: method,
      paymentStatus: 'PENDING', orderStatus: 'WAITING_CONFIRMATION',
      subtotal: total, totalAmount: total, customerNote: customerNote ? String(customerNote).trim() : null,
      paymentReference: paymentReference ? String(paymentReference).trim() : null,
      items: { create: normalizedItems },
    },
    include: { items: true },
  });
  return sendSuccess(res, order, 'Pesanan berhasil dibuat. Silakan ikuti instruksi pembayaran.', 201);
});

const myOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.onlineOrder.findMany({
    where: { customerId: req.customer.id },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });
  return sendSuccess(res, orders);
});

const adminOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.onlineOrder.findMany({
    where: { orderStatus: { not: 'COMPLETED' } },
    include: { customer: { select: { fullName: true, email: true, phone: true } }, items: true },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
  return sendSuccess(res, orders);
});

const updateOrder = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { orderStatus, paymentStatus } = req.body;
  const allowedOrder = ['WAITING_CONFIRMATION', 'PROCESSING', 'READY', 'COMPLETED', 'CANCELLED'];
  const allowedPayment = ['PENDING', 'PAID', 'FAILED'];
  if (orderStatus && !allowedOrder.includes(orderStatus)) throw new AppError('Status pesanan tidak valid.', 400);
  if (paymentStatus && !allowedPayment.includes(paymentStatus)) throw new AppError('Status pembayaran tidak valid.', 400);
  const current = await prisma.onlineOrder.findUnique({
    where: { id },
    include: { customer: true, items: true },
  });
  if (!current) throw new AppError('Pesanan online tidak ditemukan.', 404);

  // A completed online order is also posted to the main POS transaction ledger.
  // The unique sourceOnlineOrderId makes this operation idempotent.
  if (orderStatus === 'COMPLETED' && current.orderStatus !== 'COMPLETED') {
    const effectivePaymentStatus = paymentStatus || current.paymentStatus;
    if (effectivePaymentStatus !== 'PAID') {
      throw new AppError('Konfirmasi pembayaran menjadi Sudah Dibayar sebelum menyelesaikan pesanan.', 400);
    }
    if (!req.user?.id) throw new AppError('Sesi pekerja tidak valid. Silakan login ulang.', 401);

    let posCustomer = await prisma.customer.findFirst({
      where: { email: current.customer.email },
    });
    if (!posCustomer) {
      posCustomer = await prisma.customer.create({
        data: {
          name: current.customer.fullName,
          email: current.customer.email,
          phone: current.customer.phone,
        },
      });
    }

    await createSaleTransaction({
      user: req.user,
      customerId: posCustomer.id,
      items: current.items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      paymentMethod: current.paymentMethod,
      amountPaid: Number(current.totalAmount),
      notes: `Pesanan online ${current.orderNumber}`,
      referenceNote: current.paymentReference || current.orderNumber,
      sourceOnlineOrderId: current.id,
      ipAddress: req.ip,
    });
  }

  const updated = await prisma.onlineOrder.update({
    where: { id },
    data: { ...(orderStatus ? { orderStatus } : {}), ...(paymentStatus ? { paymentStatus } : {}) },
    include: { customer: { select: { fullName: true, email: true, phone: true } }, items: true },
  });
  return sendSuccess(res, updated, orderStatus === 'COMPLETED' ? 'Pesanan selesai dan sudah masuk ke riwayat transaksi utama.' : 'Status pesanan diperbarui.');
});

module.exports = { createOrder, myOrders, adminOrders, updateOrder };
