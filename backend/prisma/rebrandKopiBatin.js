const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categories = [
  { name: 'Espresso Based', description: 'Minuman berbasis espresso dengan karakter kopi yang kuat dan seimbang.', icon: 'Coffee' },
  { name: 'Kopi Susu', description: 'Perpaduan espresso, susu segar, dan racikan rasa khas Kopi Batin.', icon: 'Milk' },
  { name: 'Non-Kopi', description: 'Pilihan minuman tanpa kopi untuk semua selera.', icon: 'CupSoda' },
  { name: 'Add-ons', description: 'Tambahan espresso dan pelengkap minuman.', icon: 'PlusCircle' },
];

const ingredients = [
  ['ING-001', 'Biji Kopi Arabika', 'gram', 5000, 80],
  ['ING-002', 'Gula Aren Cair', 'ml', 4000, 15],
  ['ING-003', 'Es Batu Kristal', 'gram', 10000, 3],
  ['ING-004', 'Air Mineral', 'ml', 15000, 2],
  ['ING-005', 'Cup Regular 16oz', 'pcs', 100, 650],
  ['ING-006', 'Cup Jumbo 22oz', 'pcs', 100, 850],
  ['ING-007', 'Sedotan', 'pcs', 150, 120],
  ['ING-008', 'Lid Sealer Cup', 'pcs', 200, 90],
  ['ING-009', 'Susu UHT Full Cream', 'ml', 3000, 20],
  ['ING-010', 'Krimer Kental Manis', 'ml', 2000, 28],
  ['ING-011', 'Sirup Karamel', 'ml', 1200, 35],
  ['ING-012', 'Sirup Vanila', 'ml', 1000, 38],
  ['ING-013', 'Bubuk Matcha', 'gram', 400, 180],
  ['ING-014', 'Bubuk Cokelat', 'gram', 1000, 25],
  ['ING-015', 'Saus Cokelat', 'ml', 250, 35],
];

const productCatalog = [
  { oldSku: 'POCI-001', sku: 'KOPIN-001', name: 'Kopi Tubruk', category: 'Espresso Based', description: 'Kopi hitam dengan karakter kuat dan aroma biji kopi pilihan.', imageUrl: '/drinks/kopi-tubruk.svg', costPrice: 2200, sellingPrice: 8000, recipes: [['ING-001',18],['ING-004',150],['ING-003',100],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-002', sku: 'KOPIN-002', name: 'Iced Americano', category: 'Espresso Based', description: 'Espresso dengan air mineral dan es, ringan namun tetap berkarakter.', imageUrl: '/drinks/iced-americano.svg', costPrice: 2500, sellingPrice: 10000, recipes: [['ING-001',18],['ING-004',120],['ING-003',150],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-003', sku: 'KOPIN-003', name: 'Cafe Latte', category: 'Kopi Susu', description: 'Espresso berpadu susu full cream dengan rasa lembut dan seimbang.', imageUrl: '/drinks/cafe-latte.svg', costPrice: 4300, sellingPrice: 15000, recipes: [['ING-001',18],['ING-009',150],['ING-003',100],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-004', sku: 'KOPIN-004', name: 'Cappuccino', category: 'Kopi Susu', description: 'Espresso dengan susu dan foam lembut untuk sensasi creamy.', imageUrl: '/drinks/cappuccino.svg', costPrice: 4200, sellingPrice: 15000, recipes: [['ING-001',18],['ING-009',130],['ING-010',15],['ING-003',100],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-005', sku: 'KOPIN-005', name: 'Kopi Susu Gula Aren', category: 'Kopi Susu', description: 'Espresso, susu segar, dan manis legit gula aren racikan Kopi Batin.', imageUrl: '/drinks/kopi-susu-gula-aren.svg', costPrice: 4500, sellingPrice: 15000, recipes: [['ING-001',18],['ING-002',25],['ING-009',120],['ING-003',120],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-006', sku: 'KOPIN-006', name: 'Mocha Latte', category: 'Kopi Susu', description: 'Perpaduan espresso, susu, dan cokelat dengan rasa kaya.', imageUrl: '/drinks/mocha-latte.svg', costPrice: 5200, sellingPrice: 17000, recipes: [['ING-001',18],['ING-014',18],['ING-009',130],['ING-003',100],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-007', sku: 'KOPIN-007', name: 'Caramel Macchiato', category: 'Kopi Susu', description: 'Susu creamy, espresso, dan sentuhan sirup karamel.', imageUrl: '/drinks/caramel-macchiato.svg', costPrice: 5000, sellingPrice: 18000, recipes: [['ING-001',18],['ING-011',20],['ING-009',130],['ING-003',100],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-008', sku: 'KOPIN-008', name: 'Matcha Latte', category: 'Non-Kopi', description: 'Bubuk matcha dengan susu segar, lembut dan aromatik.', imageUrl: '/drinks/matcha-latte.svg', costPrice: 5800, sellingPrice: 16000, recipes: [['ING-013',18],['ING-009',150],['ING-002',15],['ING-003',100],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-009', sku: 'KOPIN-009', name: 'Chocolate Cream', category: 'Non-Kopi', description: 'Minuman cokelat dengan susu full cream dan saus cokelat.', imageUrl: '/drinks/chocolate-cream.svg', costPrice: 4200, sellingPrice: 14000, recipes: [['ING-014',25],['ING-015',15],['ING-009',150],['ING-003',100],['ING-005',1],['ING-007',1],['ING-008',1]] },
  { oldSku: 'POCI-010', sku: 'KOPIN-010', name: 'Extra Shot Espresso', category: 'Add-ons', description: 'Tambahan satu shot espresso untuk memperkuat rasa minuman.', imageUrl: '/drinks/extra-shot.svg', costPrice: 1500, sellingPrice: 5000, recipes: [['ING-001',18]] },
];

async function main() {
  const setting = {
    businessName: 'Kopi Batin',
    tagline: 'Kopi berkualitas, cerita di setiap cangkir',
    outletName: 'Kopi Batin - Outlet Utama',
    email: 'outlet@kopibatin.id',
    receiptHeader: 'KOPI BATIN\nOutlet Utama',
    receiptFooter: 'Terima kasih telah memilih Kopi Batin. Sampai jumpa kembali!',
  };
  await prisma.businessSetting.upsert({ where: { id: 1 }, update: setting, create: { id: 1, ...setting, address: 'Bandar Lampung', phone: '0812-8899-7766' } });

  const categoryMap = {};
  const oldCategoryMap = {
    'Kopi Berbasis Espresso': 'Espresso Based',
    'Kopi Susu Series': 'Kopi Susu',
    'Non-Kopi Series': 'Non-Kopi',
    'Teh & Minuman Segar': 'Minuman Non-Kopi',
    'Makanan & Topping': 'Add-ons',
  };
  for (const [oldName, newName] of Object.entries(oldCategoryMap)) {
    const old = await prisma.category.findUnique({ where: { name: oldName } });
    if (old) await prisma.category.update({ where: { id: old.id }, data: { name: newName } });
  }
  for (const c of categories) {
    categoryMap[c.name] = await prisma.category.upsert({ where: { name: c.name }, update: { description: c.description, icon: c.icon }, create: c });
  }
  const nonCoffeeOld = await prisma.category.findUnique({ where: { name: 'Minuman Non-Kopi' } });
  if (nonCoffeeOld) {
    // Move any products still assigned to the previous non-coffee category into the current non-coffee category.
    await prisma.product.updateMany({ where: { categoryId: nonCoffeeOld.id }, data: { categoryId: categoryMap['Non-Kopi'].id } });
    await prisma.category.delete({ where: { id: nonCoffeeOld.id } });
  }

  const ingredientMap = {};
  for (const [code, name, unit, minimumStock, costPerUnit] of ingredients) {
    const row = await prisma.ingredient.findUnique({ where: { code } });
    if (!row) continue;
    ingredientMap[code] = row.id;
    await prisma.ingredient.update({ where: { code }, data: { name, unit, minimumStock, costPerUnit } });
  }

  for (const item of productCatalog) {
    let product = await prisma.product.findUnique({ where: { sku: item.oldSku } });
    if (!product) product = await prisma.product.findUnique({ where: { sku: item.sku } });
    if (!product) continue;
    const categoryId = categoryMap[item.category].id;
    product = await prisma.product.update({ where: { id: product.id }, data: { sku: item.sku, name: item.name, categoryId, description: item.description, imageUrl: item.imageUrl, costPrice: item.costPrice, sellingPrice: item.sellingPrice, isAvailable: true, isArchived: false } });
    await prisma.transactionDetail.updateMany({ where: { productId: product.id }, data: { productNameSnapshot: item.name } });
    await prisma.productRecipe.deleteMany({ where: { productId: product.id } });
    const rows = item.recipes.filter(([code]) => ingredientMap[code]).map(([code, quantity]) => ({ productId: product.id, ingredientId: ingredientMap[code], quantity }));
    const jumbo = await prisma.productVariant.findFirst({ where: { productId: product.id, name: { contains: 'Jumbo', mode: 'insensitive' } } });
    if (jumbo && ingredientMap['ING-006']) rows.push({ productId: product.id, variantId: jumbo.id, ingredientId: ingredientMap['ING-006'], quantity: 1, notes: 'Cup ukuran Jumbo 22oz' });
    if (rows.length) await prisma.productRecipe.createMany({ data: rows });
  }

  await prisma.supplier.updateMany({ where: { email: 'order@kopinusantara.co.id' }, data: { email: 'pemasok@kopinusantara.example', address: 'Jl. Industri Kopi Nusantara No. 12, Bandar Lampung' } });
  await prisma.supplier.updateMany({ where: { address: { contains: 'Industri Teh' } }, data: { address: 'Jl. Industri Kopi Nusantara No. 12, Bandar Lampung', email: 'pemasok@kopinusantara.example' } });
  await prisma.purchase.updateMany({ where: { notes: { contains: 'teh' } }, data: { notes: 'Restock rutin bahan baku kopi, susu, dan kemasan.' } });
  await prisma.purchase.updateMany({ where: { notes: { contains: 'lemon' } }, data: { notes: 'Restock sirup karamel, sirup vanila, dan bubuk matcha.' } });
  await prisma.stockMovement.updateMany({ where: { notes: { contains: 'teh' } }, data: { notes: 'Penerimaan bahan baku biji kopi Arabika.' } });
  await prisma.stockMovement.updateMany({ where: { notes: { contains: 'Lemon Tea' } }, data: { notes: 'Pemakaian bahan baku untuk minuman espresso.' } });

  console.log('Branding dan katalog Kopi Batin berhasil diperbarui.');
  console.log('Catatan: jumlah stok bahan baku yang sudah ada tidak diubah; periksa satuan stok setelah rebranding.');
}

main().catch((error) => { console.error('Gagal memperbarui data Kopi Batin:', error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });
