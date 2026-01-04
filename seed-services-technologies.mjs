import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Additional Services
const services = [
  {
    titleAr: "تطوير تطبيقات الويب",
    titleEn: "Web Application Development",
    descriptionAr: "تطوير تطبيقات ويب حديثة وقابلة للتوسع باستخدام أحدث التقنيات والأطر العمل",
    descriptionEn: "Develop modern and scalable web applications using the latest technologies and frameworks",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "تطوير تطبيقات الجوال",
    titleEn: "Mobile App Development",
    descriptionAr: "تطوير تطبيقات جوال احترافية لأنظمة iOS و Android مع تجربة مستخدم ممتازة",
    descriptionEn: "Professional mobile app development for iOS and Android with excellent user experience",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "تطوير البرامج المخصصة",
    titleEn: "Custom Software Development",
    descriptionAr: "برامج مخصصة مصممة خصيصاً لاحتياجات عملك الفريدة والمتطلبات المحددة",
    descriptionEn: "Custom software designed specifically for your unique business needs and requirements",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "خدمات الاستشارة التقنية",
    titleEn: "Technical Consulting Services",
    descriptionAr: "استشارات تقنية متخصصة لتحسين البنية التحتية والعمليات التكنولوجية",
    descriptionEn: "Specialized technical consulting to improve infrastructure and technological processes",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "تحسين الأداء والتحسين",
    titleEn: "Performance Optimization",
    descriptionAr: "تحسين أداء التطبيقات والمواقع لضمان سرعة وكفاءة عالية",
    descriptionEn: "Optimize application and website performance for high speed and efficiency",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "خدمات الأمان السيبراني",
    titleEn: "Cybersecurity Services",
    descriptionAr: "حماية شاملة من التهديدات السيبرانية والثغرات الأمنية مع مراقبة 24/7",
    descriptionEn: "Comprehensive protection from cyber threats and security vulnerabilities with 24/7 monitoring",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "خدمات الدعم والصيانة",
    titleEn: "Support & Maintenance Services",
    descriptionAr: "دعم فني شامل وصيانة دورية لضمان استمرارية عمل التطبيقات",
    descriptionEn: "Comprehensive technical support and regular maintenance to ensure application continuity",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "استخراج البيانات والتحليل",
    titleEn: "Data Analytics & Extraction",
    descriptionAr: "استخراج وتحليل البيانات لاتخاذ قرارات عملية مبنية على بيانات دقيقة",
    descriptionEn: "Data extraction and analysis for making practical decisions based on accurate data",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "التحول الرقمي",
    titleEn: "Digital Transformation",
    descriptionAr: "تحويل العمليات التقليدية إلى عمليات رقمية حديثة وفعالة",
    descriptionEn: "Transform traditional processes into modern and efficient digital operations",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "تطوير الذكاء الاصطناعي",
    titleEn: "AI & Machine Learning Development",
    descriptionAr: "حلول ذكية باستخدام الذكاء الاصطناعي والتعلم الآلي لتحسين العمليات",
    descriptionEn: "Smart solutions using AI and machine learning to improve business processes",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
  {
    titleAr: "إدارة قواعد البيانات",
    titleEn: "Database Management",
    descriptionAr: "تصميم وإدارة قواعد بيانات قوية وآمنة مع ضمان الأداء العالي",
    descriptionEn: "Design and manage robust and secure databases with high performance guarantee",
    iconUrl: "https://cdn-icons-png.flaticon.com/512/1055/1055666.png",
  },
];

// Additional Technologies
const technologies = [
  {
    nameAr: "React",
    nameEn: "React",
    category: "Frontend",
    descriptionAr: "مكتبة JavaScript لبناء واجهات مستخدم تفاعلية",
    descriptionEn: "JavaScript library for building interactive user interfaces",
  },
  {
    nameAr: "Vue.js",
    nameEn: "Vue.js",
    category: "Frontend",
    descriptionAr: "إطار عمل تقدمي لبناء واجهات المستخدم",
    descriptionEn: "Progressive framework for building user interfaces",
  },
  {
    nameAr: "Angular",
    nameEn: "Angular",
    category: "Frontend",
    descriptionAr: "إطار عمل شامل لتطوير تطبيقات ويب",
    descriptionEn: "Comprehensive framework for web application development",
  },
  {
    nameAr: "Node.js",
    nameEn: "Node.js",
    category: "Backend",
    descriptionAr: "بيئة تشغيل JavaScript على الخادم",
    descriptionEn: "JavaScript runtime environment on the server",
  },
  {
    nameAr: "Express",
    nameEn: "Express",
    category: "Backend",
    descriptionAr: "إطار عمل ويب بسيط وسريع لـ Node.js",
    descriptionEn: "Simple and fast web framework for Node.js",
  },
  {
    nameAr: "Django",
    nameEn: "Django",
    category: "Backend",
    descriptionAr: "إطار عمل ويب عالي المستوى لـ Python",
    descriptionEn: "High-level web framework for Python",
  },
  {
    nameAr: "FastAPI",
    nameEn: "FastAPI",
    category: "Backend",
    descriptionAr: "إطار عمل ويب حديث وسريع لـ Python",
    descriptionEn: "Modern and fast web framework for Python",
  },
  {
    nameAr: "MongoDB",
    nameEn: "MongoDB",
    category: "Database",
    descriptionAr: "قاعدة بيانات NoSQL موجهة للمستندات",
    descriptionEn: "NoSQL document-oriented database",
  },
  {
    nameAr: "PostgreSQL",
    nameEn: "PostgreSQL",
    category: "Database",
    descriptionAr: "قاعدة بيانات علائقية قوية ومفتوحة المصدر",
    descriptionEn: "Powerful open-source relational database",
  },
  {
    nameAr: "MySQL",
    nameEn: "MySQL",
    category: "Database",
    descriptionAr: "قاعدة بيانات علائقية شهيرة وموثوقة",
    descriptionEn: "Popular and reliable relational database",
  },
  {
    nameAr: "Docker",
    nameEn: "Docker",
    category: "DevOps",
    descriptionAr: "منصة لتحزيم التطبيقات في حاويات",
    descriptionEn: "Platform for packaging applications in containers",
  },
  {
    nameAr: "Kubernetes",
    nameEn: "Kubernetes",
    category: "DevOps",
    descriptionAr: "نظام لإدارة الحاويات والتطبيقات الموزعة",
    descriptionEn: "System for managing containers and distributed applications",
  },
  {
    nameAr: "AWS",
    nameEn: "AWS",
    category: "Cloud",
    descriptionAr: "خدمات الحوسبة السحابية من أمازون",
    descriptionEn: "Cloud computing services from Amazon",
  },
  {
    nameAr: "Google Cloud",
    nameEn: "Google Cloud",
    category: "Cloud",
    descriptionAr: "خدمات الحوسبة السحابية من جوجل",
    descriptionEn: "Cloud computing services from Google",
  },
  {
    nameAr: "Azure",
    nameEn: "Azure",
    category: "Cloud",
    descriptionAr: "خدمات الحوسبة السحابية من مايكروسوفت",
    descriptionEn: "Cloud computing services from Microsoft",
  },
  {
    nameAr: "TypeScript",
    nameEn: "TypeScript",
    category: "Language",
    descriptionAr: "لغة برمجية مبنية على JavaScript مع نظام أنواع",
    descriptionEn: "Programming language built on JavaScript with type system",
  },
  {
    nameAr: "Python",
    nameEn: "Python",
    category: "Language",
    descriptionAr: "لغة برمجية قوية وسهلة التعلم",
    descriptionEn: "Powerful and easy-to-learn programming language",
  },
  {
    nameAr: "Java",
    nameEn: "Java",
    category: "Language",
    descriptionAr: "لغة برمجية موثوقة وقابلة للتوسع",
    descriptionEn: "Reliable and scalable programming language",
  },
  {
    nameAr: "GraphQL",
    nameEn: "GraphQL",
    category: "API",
    descriptionAr: "لغة استعلام لـ APIs حديثة وفعالة",
    descriptionEn: "Query language for modern and efficient APIs",
  },
];

try {
  console.log("Adding services and technologies...");

  // Insert Services
  for (const service of services) {
    await connection.query(
      "INSERT INTO services (titleAr, titleEn, descriptionAr, descriptionEn, iconUrl) VALUES (?, ?, ?, ?, ?)",
      [
        service.titleAr,
        service.titleEn,
        service.descriptionAr,
        service.descriptionEn,
        service.iconUrl,
      ]
    );
  }
  console.log(`✓ ${services.length} services added`);

  // Insert Technologies
  for (const tech of technologies) {
    await connection.query(
      "INSERT INTO technologies (nameAr, nameEn, category, descriptionAr, descriptionEn) VALUES (?, ?, ?, ?, ?)",
      [
        tech.nameAr,
        tech.nameEn,
        tech.category,
        tech.descriptionAr,
        tech.descriptionEn,
      ]
    );
  }
  console.log(`✓ ${technologies.length} technologies added`);

  console.log("\n✅ Services and technologies seeding completed successfully!");
} catch (error) {
  console.error("❌ Error seeding content:", error);
} finally {
  await connection.end();
}
