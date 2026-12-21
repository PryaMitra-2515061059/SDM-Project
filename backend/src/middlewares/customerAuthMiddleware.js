const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { prisma } = require('../config/prisma');
const { AppError, asyncHandler } = require('../utils/apiResponse');

const authenticateCustomer = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) throw new AppError('Silakan login sebagai pelanggan terlebih dahulu.', 401);
  let decoded;
  try { decoded = jwt.verify(header.slice(7), env.jwtSecret); }
  catch { throw new AppError('Sesi pelanggan tidak valid atau kedaluwarsa.', 401); }
  if (decoded.accountType !== 'CUSTOMER' || !decoded.customerId) throw new AppError('Token bukan milik akun pelanggan.', 403);
  const customer = await prisma.customerAccount.findUnique({ where: { id: Number(decoded.customerId) } });
  if (!customer || !customer.isActive) throw new AppError('Akun pelanggan tidak ditemukan atau dinonaktifkan.', 401);
  req.customer = { id: customer.id, fullName: customer.fullName, email: customer.email, phone: customer.phone };
  next();
});

module.exports = { authenticateCustomer };
