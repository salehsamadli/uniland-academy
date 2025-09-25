import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Hash password function
  const hashPassword = async (password: string) => {
    return await bcrypt.hash(password, 12);
  };

  // Create Admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@uniland.az' },
    update: {},
    create: {
      email: 'admin@uniland.az',
      passwordHash: await hashPassword('AdminPassword123!'),
      name: 'Admin',
      surname: 'UniLand',
      phone: '+994501234567',
      role: 'ADMIN',
      emailVerified: true,
    },
  });

  // Create Teachers
  const teacher1 = await prisma.user.upsert({
    where: { email: 'teacher1@uniland.az' },
    update: {},
    create: {
      email: 'teacher1@uniland.az',
      passwordHash: await hashPassword('TeacherPass123!'),
      name: 'Ayşe',
      surname: 'Məmmədova',
      phone: '+994501234568',
      role: 'TEACHER',
      emailVerified: true,
      teacherProfile: {
        create: {
          subject: 'Riyaziyyat',
          experience: 5,
          bio: 'Riyaziyyat üzrə təcrübəli müəllim',
        },
      },
    },
  });

  const teacher2 = await prisma.user.upsert({
    where: { email: 'teacher2@uniland.az' },
    update: {},
    create: {
      email: 'teacher2@uniland.az',
      passwordHash: await hashPassword('TeacherPass123!'),
      name: 'Elşad',
      surname: 'Həsənov',
      phone: '+994501234569',
      role: 'TEACHER',
      emailVerified: true,
      teacherProfile: {
        create: {
          subject: 'Fizika',
          experience: 8,
          bio: 'Fizika üzrə mütəxəssis',
        },
      },
    },
  });

  // Create Students
  const students = [];
  for (let i = 1; i <= 3; i++) {
    const student = await prisma.user.upsert({
      where: { email: `student${i}@uniland.az` },
      update: {},
      create: {
        email: `student${i}@uniland.az`,
        passwordHash: await hashPassword('StudentPass123!'),
        name: `Tələbə${i}`,
        surname: 'Tələbəyev',
        phone: `+99450123456${i}`,
        role: 'STUDENT',
        emailVerified: true,
        studentProfile: {
          create: {
            grade: 11,
            school: `${i} nömrəli məktəb`,
          },
        },
      },
    });
    students.push(student);
  }

  // Create Lessons
  const lessons = [
    {
      title: 'Riyaziyyat: Funksialar',
      description: 'Funksialar və onların xassələri haqqında ətraflı dərs',
      videoUrl: 'https://youtube.com/watch?v=example1',
      teacherId: teacher1.id,
      isPublished: true,
    },
    {
      title: 'Fizika: Mexanika',
      description: 'Klassik mexanika əsasları',
      videoUrl: 'https://youtube.com/watch?v=example2',
      teacherId: teacher2.id,
      isPublished: true,
    },
    {
      title: 'Riyaziyyat: İntegrallar',
      description: 'İntegral hesabat əsasları',
      videoUrl: 'https://youtube.com/watch?v=example3',
      teacherId: teacher1.id,
      isPublished: false,
    },
  ];

  for (const lessonData of lessons) {
    await prisma.lesson.upsert({
      where: { 
        teacherId_title: {
          teacherId: lessonData.teacherId,
          title: lessonData.title,
        }
      },
      update: {},
      create: lessonData,
    });
  }

  // Create Exams
  const mathExam = await prisma.exam.upsert({
    where: { title: 'Riyaziyyat İmtahanı - Yanvar 2025' },
    update: {},
    create: {
      title: 'Riyaziyyat İmtahanı - Yanvar 2025',
      description: 'Aylıq riyaziyyat imtahanı',
      duration: 60,
      isPublished: true,
      questions: {
        create: [
          {
            question: '2 + 2 nəyə bərabərdir?',
            options: ['3', '4', '5', '6'],
            correctAnswer: '4',
            explanation: '2 + 2 = 4',
            points: 1,
            order: 1,
          },
          {
            question: 'x² = 9 tənliyinin kökləri hansılardır?',
            options: ['±3', '±9', '3', '9'],
            correctAnswer: '±3',
            explanation: 'x² = 9, deməli x = ±3',
            points: 2,
            order: 2,
          },
        ],
      },
    },
  });

  const physicsExam = await prisma.exam.upsert({
    where: { title: 'Fizika İmtahanı - Yanvar 2025' },
    update: {},
    create: {
      title: 'Fizika İmtahanı - Yanvar 2025',
      description: 'Aylıq fizika imtahanı',
      duration: 45,
      isPublished: true,
      questions: {
        create: [
          {
            question: 'Sürət vahidi hansıdır?',
            options: ['m', 'm/s', 'm/s²', 'kg'],
            correctAnswer: 'm/s',
            explanation: 'Sürət = məsafə/vaxt, vahidi m/s',
            points: 1,
            order: 1,
          },
        ],
      },
    },
  });

  // Create Announcements
  const announcements = [
    {
      title: 'Xoş gəlmisiniz!',
      content: 'UniLand Academy platformasına xoş gəlmisiniz! Burada keyfiyyətli təhsil ala bilərsiniz.',
      priority: 1,
    },
    {
      title: 'Yanvar İmtahanları',
      content: 'Yanvar ayının imtahanları başladı. Hazırlıq üçün dərslərimizi izləyin.',
      priority: 2,
    },
  ];

  for (const announcementData of announcements) {
    await prisma.announcement.upsert({
      where: { title: announcementData.title },
      update: {},
      create: announcementData,
    });
  }

  // Create sample subscriptions
  for (const student of students) {
    await prisma.subscription.upsert({
      where: {
        userId_packageId: {
          userId: student.id,
          packageId: 'basic',
        }
      },
      update: {},
      create: {
        userId: student.id,
        packageId: 'basic',
        status: 'active',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      },
    });
  }

  console.log('✅ Seed completed!');
  console.log('\n📋 Created accounts:');
  console.log('👑 Admin: admin@uniland.az / AdminPassword123!');
  console.log('🎓 Teacher1: teacher1@uniland.az / TeacherPass123!');
  console.log('🎓 Teacher2: teacher2@uniland.az / TeacherPass123!');
  console.log('👨‍🎓 Student1: student1@uniland.az / StudentPass123!');
  console.log('👨‍🎓 Student2: student2@uniland.az / StudentPass123!');
  console.log('👨‍🎓 Student3: student3@uniland.az / StudentPass123!');
  console.log('\n🎯 Created:');
  console.log('- 3 lessons (2 published)');
  console.log('- 2 exams with questions');
  console.log('- 2 announcements');
  console.log('- 3 sample subscriptions');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });