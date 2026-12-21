const { prisma } = require('../config/prisma');
const { sendSuccess, asyncHandler } = require('../utils/apiResponse');

const getMenu = asyncHandler(async (req, res) => {
  const { categoryId, search } = req.query;
  const where = { isAvailable: true, isArchived: false };
  if (categoryId && categoryId !== 'all') where.categoryId = Number(categoryId);
  if (search && String(search).trim()) where.name = { contains: String(search).trim(), mode: 'insensitive' };
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      select: { id: true, name: true, description: true, imageUrl: true, sellingPrice: true,
        category: { select: { id: true, name: true } },
        variants: { where: { isActive: true }, select: { id: true, name: true, priceAdjustment: true }, orderBy: { priceAdjustment: 'asc' } } },
      orderBy: { name: 'asc' },
    }),
    prisma.category.findMany({ where: { isActive: true, products: { some: { isAvailable: true, isArchived: false } } },
      select: { id: true, name: true, icon: true }, orderBy: { name: 'asc' } }),
  ]);
  return sendSuccess(res, { products, categories });
});

const getPaymentMethods = asyncHandler(async (_req, res) => {
  const methods = await prisma.paymentMethod.findMany({
    where: { isActive: true }, select: { code: true, name: true, description: true, qrisImageUrl: true }, orderBy: { name: 'asc' },
  });
  const settings = await prisma.businessSetting.findFirst({ select: { businessName: true, outletName: true, phone: true, email: true } });
  return sendSuccess(res, { methods, settings });
});

module.exports = { getMenu, getPaymentMethods };
