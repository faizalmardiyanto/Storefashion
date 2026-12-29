import { prisma } from '../src/db/prisma';

const IMAGE_UPDATES: Record<string, Array<{ url: string; isPrimary: boolean }>> = {
  'kemeja-linen-premium-relaxed': [
    { url: '/uploads/products/kemeja-linen-1.jpg', isPrimary: true },
    { url: '/uploads/products/kemeja-linen-2.jpg', isPrimary: false },
  ],
  'blouse-satin-minimalis': [{ url: '/uploads/products/blouse-sutra-1.jpg', isPrimary: true }],
  'jaket-denim-selvedge-classic': [{ url: '/uploads/products/jaket-denim-1.jpg', isPrimary: true }],
  'celana-chino-slim-fit-stretch': [{ url: '/uploads/products/chino-slim-1.jpg', isPrimary: true }],
  'celana-kulot-pleated-high-waist': [{ url: '/uploads/products/culotte-pleated-1.jpg', isPrimary: true }],
  'sneakers-kulit-klasik-low-top': [{ url: '/uploads/products/sneakers-kulit-1.jpg', isPrimary: true }],
  'loafers-suede-artisan-penny': [{ url: '/uploads/products/loafers-suede-1.jpg', isPrimary: true }],
  'tote-bag-kulit-minimalis': [{ url: '/uploads/products/tote-bag-1.jpg', isPrimary: true }],
  'tas-selempang-urban-crossbody': [{ url: '/uploads/products/crossbody-1.jpg', isPrimary: true }],
  'ikat-pinggang-kulit-full-grain': [{ url: '/uploads/products/ikat-pinggang-1.jpg', isPrimary: true }],
};

async function main() {
  for (const [slug, images] of Object.entries(IMAGE_UPDATES)) {
    const product = await prisma.product.findUnique({ where: { slug } });
    if (!product) continue;

    await prisma.$transaction([
      prisma.productImage.deleteMany({ where: { productId: product.id } }),
      prisma.productImage.createMany({
        data: images.map((img, idx) => ({
          productId: product.id,
          imageUrl: img.url,
          isPrimary: img.isPrimary,
          sortOrder: idx,
        })),
      }),
    ]);
    console.log(`Updated images for ${slug}`);
  }
  console.log('All product images updated successfully!');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
