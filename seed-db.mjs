import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Sample Services
const services = [
  {
    titleAr: "تطوير الويب",
    titleEn: "Web Development",
    descriptionAr: "نطور تطبيقات ويب حديثة وسريعة باستخدام أحدث التقنيات",
    descriptionEn: "We develop modern and fast web applications using the latest technologies",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
    order: 1,
  },
  {
    titleAr: "تطوير التطبيقات الجوالة",
    titleEn: "Mobile App Development",
    descriptionAr: "تطبيقات جوالة احترافية لـ iOS و Android",
    descriptionEn: "Professional mobile applications for iOS and Android",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055670.png",
    order: 2,
  },
  {
    titleAr: "التصميم والواجهات",
    titleEn: "UI/UX Design",
    descriptionAr: "تصميم واجهات مستخدم جميلة وسهلة الاستخدام",
    descriptionEn: "Beautiful and user-friendly interface design",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
    order: 3,
  },
  {
    titleAr: "استشارات تقنية",
    titleEn: "Technical Consulting",
    descriptionAr: "استشارات متخصصة لتحسين البنية التحتية التقنية",
    descriptionEn: "Specialized consulting to improve technical infrastructure",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055670.png",
    order: 4,
  },
];

// Sample Projects
const projects = [
  {
    titleAr: "منصة التجارة الإلكترونية",
    titleEn: "E-Commerce Platform",
    descriptionAr: "منصة تجارة إلكترونية متكاملة مع نظام دفع آمن",
    descriptionEn: "Integrated e-commerce platform with secure payment system",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=crop",
    technologies: JSON.stringify(["React", "Node.js", "MongoDB", "Stripe"]),
    clientName: "شركة التجارة الذكية",
    featured: true,
    order: 1,
  },
  {
    titleAr: "تطبيق إدارة المشاريع",
    titleEn: "Project Management App",
    descriptionAr: "تطبيق لإدارة المشاريع والفريق بكفاءة",
    descriptionEn: "Application for efficient project and team management",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
    technologies: JSON.stringify(["Vue.js", "Firebase", "Tailwind CSS"]),
    clientName: "شركة الاستشارات",
    featured: true,
    order: 2,
  },
  {
    titleAr: "نظام إدارة المحتوى",
    titleEn: "Content Management System",
    descriptionAr: "نظام متقدم لإدارة المحتوى والنشر",
    descriptionEn: "Advanced system for content management and publishing",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    technologies: JSON.stringify(["Next.js", "PostgreSQL", "GraphQL"]),
    clientName: "دار النشر الحديثة",
    featured: true,
    order: 3,
  },
];

// Sample Team Members
const teamMembers = [
  {
    nameAr: "أحمد محمد",
    nameEn: "Ahmed Mohammed",
    positionAr: "مدير المشروع",
    positionEn: "Project Manager",
    bioAr: "مدير مشاريع متخصص بخبرة 10 سنوات",
    bioEn: "Specialized project manager with 10 years of experience",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    email: "ahmed@example.com",
    phone: "+967771234567",
    order: 1,
  },
  {
    nameAr: "فاطمة علي",
    nameEn: "Fatima Ali",
    positionAr: "مطورة ويب",
    positionEn: "Web Developer",
    bioAr: "مطورة ويب متخصصة في React و Node.js",
    bioEn: "Web developer specialized in React and Node.js",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    email: "fatima@example.com",
    phone: "+967772345678",
    order: 2,
  },
  {
    nameAr: "محمود حسن",
    nameEn: "Mahmoud Hassan",
    positionAr: "مصمم واجهات",
    positionEn: "UI/UX Designer",
    bioAr: "مصمم واجهات مبدع بخبرة 8 سنوات",
    bioEn: "Creative UI/UX designer with 8 years of experience",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    email: "mahmoud@example.com",
    phone: "+967773456789",
    order: 3,
  },
];

// Sample Articles
const articles = [
  {
    titleAr: "أفضل الممارسات في تطوير الويب",
    titleEn: "Best Practices in Web Development",
    slugAr: "best-practices-web-development-ar",
    slugEn: "best-practices-web-development",
    contentAr: "# أفضل الممارسات في تطوير الويب\n\nتطوير الويب الحديث يتطلب اتباع أفضل الممارسات...",
    contentEn: "# Best Practices in Web Development\n\nModern web development requires following best practices...",
    excerptAr: "تعرف على أفضل الممارسات في تطوير تطبيقات الويب الحديثة",
    excerptEn: "Learn about best practices in modern web application development",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "تطوير",
    categoryEn: "Development",
    published: true,
    publishedAt: new Date(),
    order: 1,
  },
  {
    titleAr: "مقدمة إلى React",
    titleEn: "Introduction to React",
    slugAr: "introduction-react-ar",
    slugEn: "introduction-react",
    contentAr: "# مقدمة إلى React\n\nReact هي مكتبة JavaScript قوية...",
    contentEn: "# Introduction to React\n\nReact is a powerful JavaScript library...",
    excerptAr: "تعلم أساسيات مكتبة React للويب",
    excerptEn: "Learn the basics of React library for web",
    featuredImageUrl: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&h=400&fit=crop",
    categoryAr: "البرمجة",
    categoryEn: "Programming",
    published: true,
    publishedAt: new Date(Date.now() - 86400000),
    order: 2,
  },
  {
    titleAr: "أمان تطبيقات الويب",
    titleEn: "Web Application Security",
    slugAr: "web-security-ar",
    slugEn: "web-security",
    contentAr: "# أمان تطبيقات الويب\n\nالأمان هو أولوية قصوى...",
    contentEn: "# Web Application Security\n\nSecurity is a top priority...",
    excerptAr: "نصائح مهمة لحماية تطبيقات الويب من الهجمات",
    excerptEn: "Important tips to protect web applications from attacks",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "الأمان",
    categoryEn: "Security",
    published: true,
    publishedAt: new Date(Date.now() - 172800000),
    order: 3,
  },
];

// Sample Testimonials
const testimonials = [
  {
    clientNameAr: "محمد علي",
    clientNameEn: "Mohammed Ali",
    companyAr: "شركة الحلول الرقمية",
    companyEn: "Digital Solutions Company",
    contentAr: "عمل رائع! فريق احترافي جداً وسريع في التنفيذ",
    contentEn: "Excellent work! Very professional team and fast execution",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    approved: true,
    order: 1,
  },
  {
    clientNameAr: "سارة محمود",
    clientNameEn: "Sarah Mahmoud",
    companyAr: "متجر الملابس الإلكتروني",
    companyEn: "Online Clothing Store",
    contentAr: "ساعدونا في بناء متجرنا الإلكتروني بكفاءة عالية",
    contentEn: "They helped us build our online store with high efficiency",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    approved: true,
    order: 2,
  },
];

// Sample Technologies
const technologies = [
  {
    nameAr: "React",
    nameEn: "React",
    descriptionAr: "مكتبة JavaScript لبناء واجهات المستخدم",
    descriptionEn: "JavaScript library for building user interfaces",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
    category: "frontend",
    order: 1,
  },
  {
    nameAr: "Node.js",
    nameEn: "Node.js",
    descriptionAr: "بيئة تشغيل JavaScript على الخادم",
    descriptionEn: "JavaScript runtime environment on the server",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/919/919825.png",
    category: "backend",
    order: 1,
  },
  {
    nameAr: "MongoDB",
    nameEn: "MongoDB",
    descriptionAr: "قاعدة بيانات NoSQL",
    descriptionEn: "NoSQL database",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/919/919836.png",
    category: "database",
    order: 1,
  },
  {
    nameAr: "Vue.js",
    nameEn: "Vue.js",
    descriptionAr: "إطار عمل JavaScript تقدمي",
    descriptionEn: "Progressive JavaScript framework",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
    category: "frontend",
    order: 2,
  },
  {
    nameAr: "PostgreSQL",
    nameEn: "PostgreSQL",
    descriptionAr: "قاعدة بيانات علائقية قوية",
    descriptionEn: "Powerful relational database",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/919/919836.png",
    category: "database",
    order: 2,
  },
  {
    nameAr: "TypeScript",
    nameEn: "TypeScript",
    descriptionAr: "لغة برمجة مبنية على JavaScript",
    descriptionEn: "Programming language built on JavaScript",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
    category: "frontend",
    order: 3,
  },
];

try {
  console.log("Seeding database...");

  // Insert Services
  for (const service of services) {
    await connection.query(
      "INSERT INTO services (titleAr, titleEn, descriptionAr, descriptionEn, iconUrl, `order`) VALUES (?, ?, ?, ?, ?, ?)",
      [
        service.titleAr,
        service.titleEn,
        service.descriptionAr,
        service.descriptionEn,
        service.iconUrl,
        service.order,
      ]
    );
  }
  console.log("✓ Services seeded");

  // Insert Projects
  for (const project of projects) {
    await connection.query(
      "INSERT INTO projects (titleAr, titleEn, descriptionAr, descriptionEn, imageUrl, technologies, clientName, featured, `order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        project.titleAr,
        project.titleEn,
        project.descriptionAr,
        project.descriptionEn,
        project.imageUrl,
        project.technologies,
        project.clientName,
        project.featured,
        project.order,
      ]
    );
  }
  console.log("✓ Projects seeded");

  // Insert Team Members
  for (const member of teamMembers) {
    await connection.query(
      "INSERT INTO teamMembers (nameAr, nameEn, positionAr, positionEn, bioAr, bioEn, photoUrl, email, phone, `order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        member.nameAr,
        member.nameEn,
        member.positionAr,
        member.positionEn,
        member.bioAr,
        member.bioEn,
        member.photoUrl,
        member.email,
        member.phone,
        member.order,
      ]
    );
  }
  console.log("✓ Team members seeded");

  // Insert Articles
  for (const article of articles) {
    await connection.query(
      "INSERT INTO articles (titleAr, titleEn, slugAr, slugEn, contentAr, contentEn, excerptAr, excerptEn, featuredImageUrl, categoryAr, categoryEn, published, publishedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        article.titleAr,
        article.titleEn,
        article.slugAr,
        article.slugEn,
        article.contentAr,
        article.contentEn,
        article.excerptAr,
        article.excerptEn,
        article.featuredImageUrl,
        article.categoryAr,
        article.categoryEn,
        article.published,
        article.publishedAt,
      ]
    );
  }
  console.log("✓ Articles seeded");

  // Insert Testimonials
  for (const testimonial of testimonials) {
    await connection.query(
      "INSERT INTO testimonials (clientNameAr, clientNameEn, companyAr, companyEn, contentAr, contentEn, rating, photoUrl, approved, `order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        testimonial.clientNameAr,
        testimonial.clientNameEn,
        testimonial.companyAr,
        testimonial.companyEn,
        testimonial.contentAr,
        testimonial.contentEn,
        testimonial.rating,
        testimonial.photoUrl,
        testimonial.approved,
        testimonial.order,
      ]
    );
  }
  console.log("✓ Testimonials seeded");

  // Insert Technologies
  for (const tech of technologies) {
    await connection.query(
      "INSERT INTO technologies (nameAr, nameEn, descriptionAr, descriptionEn, iconUrl, category, `order`) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        tech.nameAr,
        tech.nameEn,
        tech.descriptionAr,
        tech.descriptionEn,
        tech.iconUrl,
        tech.category,
        tech.order,
      ]
    );
  }
  console.log("✓ Technologies seeded");

  console.log("\n✅ Database seeding completed successfully!");
} catch (error) {
  console.error("❌ Error seeding database:", error);
} finally {
  await connection.end();
}
