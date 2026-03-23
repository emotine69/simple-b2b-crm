const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.company.create({
    data: {
      name: 'VinTech City',
      industry: 'Công nghệ phần mềm',
      website: 'vintech.vn',
      contacts: {
        create: [
          { name: 'Nguyễn Văn A', title: 'Giám đốc Công Nghệ (CTO)', email: 'nva@vintech.vn', phone: '0901234567', buyingRole: 'Decision Maker', relationshipStrength: 'Mới quen' }
        ]
      }
    }
  });

  await prisma.company.create({
    data: {
      name: 'FinBank Asia',
      industry: 'Tài chính - Ngân hàng',
      website: 'finbank.asia.com',
      contacts: {
        create: [
          { name: 'Trần Thị B', title: 'Product Manager', email: 'ttb@finbank.com', phone: '0987654321', buyingRole: 'Influencer', relationshipStrength: 'Khá thân' },
          { name: 'Lê Hoàng C', title: 'CEO', email: 'lhc@finbank.com', phone: '', buyingRole: 'Decision Maker', relationshipStrength: 'Đối tác chiến lược' }
        ]
      }
    }
  });

  await prisma.company.create({
    data: {
      name: 'EduTech Space VN',
      industry: 'Giáo dục số',
      website: 'edutech.vn',
    }
  });
}

main()
  .then(async () => {
    console.log('Seeded successfully!');
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
