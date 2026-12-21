const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prisma } = require('../config/prisma');
const env = require('../config/env');
const { AppError, sendSuccess, asyncHandler } = require('../utils/apiResponse');

function issueToken(customer) {
  return jwt.sign({ customerId: customer.id, accountType: 'CUSTOMER' }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

const register = asyncHandler(async (req, res) => {
  const { fullName, email, phone, password } = req.body;
  if (!fullName || !email || !phone || !password) throw new AppError('Nama, email, nomor HP, dan password wajib diisi.', 400);
  const normalizedEmail = String(email).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) throw new AppError('Format email tidak valid.', 400);
  if (String(password).length < 8) throw new AppError('Password minimal 8 karakter.', 400);
  if (String(phone).trim().length < 8) throw new AppError('Nomor HP tidak valid.', 400);
  const existing = await prisma.customerAccount.findUnique({ where: { email: normalizedEmail } });
  if (existing) throw new AppError('Email sudah terdaftar. Silakan login.', 409);
  const cleanName = String(fullName).trim();
  const cleanPhone = String(phone).trim();
  const customer = await prisma.$transaction(async (tx) => {
    const account = await tx.customerAccount.create({
      data: { fullName: cleanName, email: normalizedEmail, phone: cleanPhone, passwordHash: await bcrypt.hash(String(password), 10) },
      select: { id: true, fullName: true, email: true, phone: true },
    });

    // Keep the existing POS customer directory intact while registering every
    // new online account in the same customers table used by the worker dashboard.
    const existingCustomer = await tx.customer.findFirst({ where: { email: normalizedEmail } });
    if (existingCustomer) {
      await tx.customer.update({
        where: { id: existingCustomer.id },
        data: { name: cleanName, phone: cleanPhone },
      });
    } else {
      await tx.customer.create({
        data: { name: cleanName, email: normalizedEmail, phone: cleanPhone },
      });
    }
    return account;
  });
  return sendSuccess(res, { token: issueToken(customer), customer }, 'Akun pelanggan berhasil dibuat.', 201);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new AppError('Email dan password wajib diisi.', 400);
  const customer = await prisma.customerAccount.findUnique({ where: { email: String(email).trim().toLowerCase() } });
  if (!customer || !customer.isActive || !(await bcrypt.compare(String(password), customer.passwordHash))) {
    throw new AppError('Email atau password pelanggan tidak sesuai.', 401);
  }
  return sendSuccess(res, {
    token: issueToken(customer),
    customer: { id: customer.id, fullName: customer.fullName, email: customer.email, phone: customer.phone },
  }, 'Login pelanggan berhasil.');
});

const me = asyncHandler(async (req, res) => sendSuccess(res, { customer: req.customer }));

module.exports = { register, login, me };
