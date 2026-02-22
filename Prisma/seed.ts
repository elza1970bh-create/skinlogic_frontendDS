import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clean existing data
  await prisma.lead.deleteMany();
  await prisma.product.deleteMany();
  await prisma.partner.deleteMany();

  // Create products
  const products = await prisma.product.createMany({
    data: [
      {
        name: 'Hidratante Facial com Ácido Hialurônico',
        description: 'Hidratação profunda com ácido hialurônico de baixo peso molecular. Textura leve e rápida absorção.',
        price: 89.90,
        category: 'MOISTURIZER',
        imageUrl: '/products/hidratante.jpg',
        affiliateUrl: 'https://amzn.to/3H2xK9p',
        active: true
      },
      {
        name: 'Protetor Solar FPS 50+ Toque Seco',
        description: 'Proteção avançada com textura leve e toque seco. Resistente à água e suor.',
        price: 79.90,
        category: 'SUNSCREEN',
        imageUrl: '/products/protetor.jpg',
        affiliateUrl: 'https://amzn.to/48xK7pL',
        active: true
      },
      {
        name: 'Sérum Vitamina C 20%',
        description: 'Sérum antioxidante com vitamina C estabilizada. Ilumina e uniformiza a pele.',
        price: 129.90,
        category: 'SERUM',
        imageUrl: '/products/serum.jpg',
        affiliateUrl: 'https://amzn.to/3GZx9kM',
        active: true
      },
      {
        name: 'Gel de Limpeza Oil-Free',
        description: 'Limpeza suave para peles oleosas e mistas. Remove impurezas sem ressecar.',
        price: 59.90,
        category: 'CLEANSER',
        imageUrl: '/products/gel-limpeza.jpg',
        affiliateUrl: 'https://amzn.to/4aHx5kP',
        active: true
      },
      {
        name: 'Creme Anti-idade Retinol',
        description: 'Tratamento noturno com retinol puro. Reduz linhas finas e melhora a textura.',
        price: 159.90,
        category: 'TREATMENT',
        imageUrl: '/products/retinol.jpg',
        affiliateUrl: 'https://amzn.to/3TYx7kL',
        active: true
      }
    ]
  });

  // Create partners
  const partners = await prisma.partner.createMany({
    data: [
      {
        name: 'Dermoclínica',
        website: 'https://dermoclinica.com.br',
        commission: 15,
        logo: '/partners/dermoclinica.png',
        active: true
      },
      {
        name: 'Laboratório SkinHealth',
        website: 'https://skinhealth.com.br',
        commission: 12,
        logo: '/partners/skinhealth.png',
        active: true
      },
      {
        name: 'Clínica Dermatológica Premium',
        website: 'https://dermapremium.com.br',
        commission: 18,
        logo: '/partners/dermapremium.png',
        active: true
      }
    ]
  });

  console.log(`✅ Produtos criados: ${products.count}`);
  console.log(`✅ Parceiros criados: ${partners.count}`);
  console.log('🌱 Seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });