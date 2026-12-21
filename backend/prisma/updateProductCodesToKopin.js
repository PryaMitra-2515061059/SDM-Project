const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    where: { sku: { startsWith: 'POCI-' } },
    select: { id: true, sku: true, name: true },
  });

  let updated = 0;
  const skipped = [];
  for (const product of products) {
    const newSku = product.sku.replace(/^POCI-/, 'KOPIN-');
    const conflict = await prisma.product.findUnique({ where: { sku: newSku }, select: { id: true } });
    if (conflict && conflict.id !== product.id) {
      skipped.push(`${product.sku} (${product.name}): ${newSku} sudah digunakan`);
      continue;
    }
    await prisma.product.update({ where: { id: product.id }, data: { sku: newSku } });
    updated += 1;
    console.log(`${product.sku} -> ${newSku}`);
  }

  console.log(`Selesai. ${updated} kode produk diperbarui.`);
  if (skipped.length) console.warn('Produk yang dilewati:\n' + skipped.join('\n'));
}

main()
  .catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(async () => { await prisma.$disconnect(); });
