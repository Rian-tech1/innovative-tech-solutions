import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Advanced Blog Articles
const articles = [
  // Development Articles
  {
    titleAr: "أفضل الممارسات في تطوير تطبيقات الويب الحديثة",
    titleEn: "Best Practices in Modern Web Application Development",
    slugAr: "best-practices-modern-web-development-ar",
    slugEn: "best-practices-modern-web-development",
    contentAr: `# أفضل الممارسات في تطوير تطبيقات الويب الحديثة

## مقدمة
تطوير الويب الحديث يتطلب اتباع مجموعة من أفضل الممارسات لضمان جودة التطبيق وأدائه.

## 1. العمارة النظيفة (Clean Architecture)
- فصل المخاوف (Separation of Concerns)
- استخدام الطبقات المختلفة
- سهولة الاختبار والصيانة

## 2. إدارة الحالة (State Management)
- استخدام Redux أو Context API
- تجنب الحالة العميقة
- التنبؤ بتدفق البيانات

## 3. الأداء (Performance)
- تقليل حجم الحزم
- استخدام Code Splitting
- تحسين الصور والموارد

## 4. الأمان (Security)
- التحقق من المدخلات
- استخدام HTTPS
- حماية من XSS و CSRF

## الخلاصة
اتباع هذه الممارسات يضمن تطبيقات ويب عالية الجودة وآمنة وسهلة الصيانة.`,
    contentEn: `# Best Practices in Modern Web Application Development

## Introduction
Modern web development requires following a set of best practices to ensure application quality and performance.

## 1. Clean Architecture
- Separation of Concerns
- Using different layers
- Easy to test and maintain

## 2. State Management
- Using Redux or Context API
- Avoiding deep state
- Predictable data flow

## 3. Performance
- Reduce bundle size
- Use Code Splitting
- Optimize images and resources

## 4. Security
- Input validation
- Use HTTPS
- Protection from XSS and CSRF

## Conclusion
Following these practices ensures high-quality, secure, and maintainable web applications.`,
    excerptAr: "تعرف على أفضل الممارسات الحديثة في تطوير تطبيقات الويب",
    excerptEn: "Learn about modern best practices in web application development",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "التطوير",
    categoryEn: "Development",
    published: true,
    publishedAt: new Date(),
  },
  {
    titleAr: "استخدام React Hooks بفعالية",
    titleEn: "Using React Hooks Effectively",
    slugAr: "react-hooks-effectively-ar",
    slugEn: "react-hooks-effectively",
    contentAr: `# استخدام React Hooks بفعالية

## ما هي Hooks؟
Hooks هي دوال تسمح لك باستخدام حالة React وميزات أخرى دون كتابة فئة.

## الفوائد الرئيسية
- إعادة استخدام المنطق
- تنظيم أفضل للكود
- سهولة الفهم والصيانة

## أمثلة عملية
- useState للحالة المحلية
- useEffect للتأثيرات الجانبية
- useContext للبيانات العامة`,
    contentEn: `# Using React Hooks Effectively

## What are Hooks?
Hooks are functions that allow you to use React state and other features without writing a class.

## Key Benefits
- Logic reuse
- Better code organization
- Easy to understand and maintain

## Practical Examples
- useState for local state
- useEffect for side effects
- useContext for global data`,
    excerptAr: "تعلم كيفية استخدام React Hooks بطريقة فعالة",
    excerptEn: "Learn how to use React Hooks effectively",
    featuredImageUrl: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&h=400&fit=crop",
    categoryAr: "التطوير",
    categoryEn: "Development",
    published: true,
    publishedAt: new Date(Date.now() - 86400000),
  },
  {
    titleAr: "إتقان TypeScript في المشاريع الكبيرة",
    titleEn: "Mastering TypeScript in Large Projects",
    slugAr: "typescript-large-projects-ar",
    slugEn: "typescript-large-projects",
    contentAr: `# إتقان TypeScript في المشاريع الكبيرة

## لماذا TypeScript؟
- الأمان من الأخطاء
- توثيق أفضل للكود
- تجربة تطوير محسنة

## الأنماط المتقدمة
- Generic Types
- Union Types
- Interfaces و Types`,
    contentEn: `# Mastering TypeScript in Large Projects

## Why TypeScript?
- Type safety
- Better code documentation
- Enhanced development experience

## Advanced Patterns
- Generic Types
- Union Types
- Interfaces and Types`,
    excerptAr: "دليل شامل لاستخدام TypeScript في المشاريع الكبيرة",
    excerptEn: "Comprehensive guide to using TypeScript in large projects",
    featuredImageUrl: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&h=400&fit=crop",
    categoryAr: "التطوير",
    categoryEn: "Development",
    published: true,
    publishedAt: new Date(Date.now() - 172800000),
  },
  // Programming Articles
  {
    titleAr: "مقدمة إلى البرمجة الوظيفية",
    titleEn: "Introduction to Functional Programming",
    slugAr: "functional-programming-intro-ar",
    slugEn: "functional-programming-intro",
    contentAr: `# مقدمة إلى البرمجة الوظيفية

## المبادئ الأساسية
- الدوال النقية (Pure Functions)
- عدم تغيير البيانات (Immutability)
- الدوال من الدرجة الأولى (First-class Functions)

## الفوائد
- كود أكثر قابلية للاختبار
- أخطاء أقل
- سهولة الفهم`,
    contentEn: `# Introduction to Functional Programming

## Core Principles
- Pure Functions
- Immutability
- First-class Functions

## Benefits
- More testable code
- Fewer bugs
- Easy to understand`,
    excerptAr: "تعرف على أساسيات البرمجة الوظيفية",
    excerptEn: "Learn the basics of functional programming",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "البرمجة",
    categoryEn: "Programming",
    published: true,
    publishedAt: new Date(),
  },
  {
    titleAr: "هياكل البيانات والخوارزميات الأساسية",
    titleEn: "Essential Data Structures and Algorithms",
    slugAr: "data-structures-algorithms-ar",
    slugEn: "data-structures-algorithms",
    contentAr: `# هياكل البيانات والخوارزميات الأساسية

## هياكل البيانات المهمة
- Arrays و Lists
- Trees و Graphs
- Hash Tables

## الخوارزميات الأساسية
- Sorting Algorithms
- Searching Algorithms
- Graph Traversal`,
    contentEn: `# Essential Data Structures and Algorithms

## Important Data Structures
- Arrays and Lists
- Trees and Graphs
- Hash Tables

## Basic Algorithms
- Sorting Algorithms
- Searching Algorithms
- Graph Traversal`,
    excerptAr: "دليل شامل لهياكل البيانات والخوارزميات",
    excerptEn: "Comprehensive guide to data structures and algorithms",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "البرمجة",
    categoryEn: "Programming",
    published: true,
    publishedAt: new Date(Date.now() - 86400000),
  },
  {
    titleAr: "البرمجة الموجهة للكائنات (OOP)",
    titleEn: "Object-Oriented Programming (OOP)",
    slugAr: "oop-principles-ar",
    slugEn: "oop-principles",
    contentAr: `# البرمجة الموجهة للكائنات

## المبادئ الأربعة
- التغليف (Encapsulation)
- الوراثة (Inheritance)
- تعدد الأشكال (Polymorphism)
- التجريد (Abstraction)

## الفوائد
- تنظيم أفضل للكود
- إعادة استخدام الكود
- سهولة الصيانة`,
    contentEn: `# Object-Oriented Programming

## Four Main Principles
- Encapsulation
- Inheritance
- Polymorphism
- Abstraction

## Benefits
- Better code organization
- Code reusability
- Easy maintenance`,
    excerptAr: "تعلم مبادئ البرمجة الموجهة للكائنات",
    excerptEn: "Learn the principles of object-oriented programming",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "البرمجة",
    categoryEn: "Programming",
    published: true,
    publishedAt: new Date(Date.now() - 172800000),
  },
  // Security Articles
  {
    titleAr: "أمان تطبيقات الويب: دليل شامل",
    titleEn: "Web Application Security: Complete Guide",
    slugAr: "web-security-complete-guide-ar",
    slugEn: "web-security-complete-guide",
    contentAr: `# أمان تطبيقات الويب: دليل شامل

## التهديدات الشائعة
- Cross-Site Scripting (XSS)
- SQL Injection
- Cross-Site Request Forgery (CSRF)

## الحماية
- التحقق من المدخلات
- استخدام Prepared Statements
- حماية من CSRF Tokens

## أفضل الممارسات
- استخدام HTTPS
- تحديث المكتبات
- فحوصات أمان منتظمة`,
    contentEn: `# Web Application Security: Complete Guide

## Common Threats
- Cross-Site Scripting (XSS)
- SQL Injection
- Cross-Site Request Forgery (CSRF)

## Protection
- Input validation
- Using Prepared Statements
- CSRF Tokens protection

## Best Practices
- Use HTTPS
- Keep libraries updated
- Regular security audits`,
    excerptAr: "دليل شامل لأمان تطبيقات الويب",
    excerptEn: "Complete guide to web application security",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "الأمان",
    categoryEn: "Security",
    published: true,
    publishedAt: new Date(),
  },
  {
    titleAr: "حماية البيانات والتشفير",
    titleEn: "Data Protection and Encryption",
    slugAr: "data-protection-encryption-ar",
    slugEn: "data-protection-encryption",
    contentAr: `# حماية البيانات والتشفير

## أنواع التشفير
- التشفير المتماثل (Symmetric Encryption)
- التشفير غير المتماثل (Asymmetric Encryption)
- التجزئة (Hashing)

## الممارسات الأمنة
- استخدام خوارزميات قوية
- إدارة المفاتيح بشكل آمن
- حماية كلمات المرور`,
    contentEn: `# Data Protection and Encryption

## Types of Encryption
- Symmetric Encryption
- Asymmetric Encryption
- Hashing

## Security Practices
- Use strong algorithms
- Secure key management
- Password protection`,
    excerptAr: "تعرف على حماية البيانات والتشفير",
    excerptEn: "Learn about data protection and encryption",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "الأمان",
    categoryEn: "Security",
    published: true,
    publishedAt: new Date(Date.now() - 86400000),
  },
  {
    titleAr: "اختبار الاختراق والثغرات الأمنية",
    titleEn: "Penetration Testing and Security Vulnerabilities",
    slugAr: "penetration-testing-ar",
    slugEn: "penetration-testing",
    contentAr: `# اختبار الاختراق والثغرات الأمنية

## أنواع الاختبارات
- اختبار الصندوق الأبيض
- اختبار الصندوق الأسود
- اختبار الصندوق الرمادي

## الثغرات الشائعة
- Weak Passwords
- Unpatched Software
- Misconfiguration

## الحماية
- فحوصات أمان منتظمة
- تحديثات دورية
- التدريب الأمني`,
    contentEn: `# Penetration Testing and Security Vulnerabilities

## Types of Testing
- White Box Testing
- Black Box Testing
- Gray Box Testing

## Common Vulnerabilities
- Weak Passwords
- Unpatched Software
- Misconfiguration

## Protection
- Regular security audits
- Periodic updates
- Security training`,
    excerptAr: "دليل اختبار الاختراق والثغرات الأمنية",
    excerptEn: "Guide to penetration testing and security vulnerabilities",
    featuredImageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
    categoryAr: "الأمان",
    categoryEn: "Security",
    published: true,
    publishedAt: new Date(Date.now() - 172800000),
  },
];

// New Projects
const projects = [
  {
    titleAr: "منصة التعليم الإلكترونية",
    titleEn: "E-Learning Platform",
    descriptionAr: "منصة تعليم إلكترونية متكاملة مع نظام إدارة الدورات والطلاب والامتحانات",
    descriptionEn: "Integrated e-learning platform with course management, student tracking, and exam system",
    imageUrl: "https://images.unsplash.com/photo-1516534775068-bb57e39c1a29?w=500&h=300&fit=crop",
    technologies: JSON.stringify(["React", "Node.js", "MongoDB", "Socket.io", "Stripe"]),
    clientName: "أكاديمية التعليم الحديثة",
    projectUrl: "https://github.com/innovative-tech/elearning-platform",
    featured: true,
    order: 1,
  },
  {
    titleAr: "تطبيق إدارة المستودعات",
    titleEn: "Warehouse Management System",
    descriptionAr: "نظام متقدم لإدارة المستودعات مع تتبع المخزون والتقارير",
    descriptionEn: "Advanced warehouse management system with inventory tracking and reporting",
    imageUrl: "https://images.unsplash.com/photo-1553531088-189a6ca8dec3?w=500&h=300&fit=crop",
    technologies: JSON.stringify(["Vue.js", "Express", "PostgreSQL", "Redis", "Chart.js"]),
    clientName: "شركة الخدمات اللوجستية",
    projectUrl: "https://github.com/innovative-tech/warehouse-management",
    featured: true,
    order: 2,
  },
  {
    titleAr: "تطبيق الحجز الطبي",
    titleEn: "Medical Appointment Booking App",
    descriptionAr: "تطبيق متقدم لحجز المواعيد الطبية مع نظام الدفع والإشعارات",
    descriptionEn: "Advanced medical appointment booking app with payment system and notifications",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-112173f7f869?w=500&h=300&fit=crop",
    technologies: JSON.stringify(["React Native", "Firebase", "Stripe", "Twilio"]),
    clientName: "مجموعة المستشفيات الحديثة",
    projectUrl: "https://github.com/innovative-tech/medical-booking-app",
    featured: true,
    order: 3,
  },
  {
    titleAr: "منصة التجارة الاجتماعية",
    titleEn: "Social Commerce Platform",
    descriptionAr: "منصة تجارة اجتماعية متقدمة مع ميزات البث المباشر والمتاجر",
    descriptionEn: "Advanced social commerce platform with live streaming and shop features",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=crop",
    technologies: JSON.stringify(["Next.js", "GraphQL", "PostgreSQL", "WebRTC", "AWS"]),
    clientName: "شركة التجارة الرقمية",
    projectUrl: "https://github.com/innovative-tech/social-commerce",
    featured: true,
    order: 4,
  },
];

// Customer Testimonials
const testimonials = [
  {
    clientNameAr: "أحمد الشرقاوي",
    clientNameEn: "Ahmed Al-Sharqawi",
    companyAr: "منصة التعليم الإلكترونية",
    companyEn: "E-Learning Platform",
    contentAr: "فريق احترافي جداً! طوروا لنا منصة تعليمية رائعة بميزات متقدمة جداً",
    contentEn: "Very professional team! They developed an amazing educational platform with advanced features",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    approved: true,
    order: 1,
  },
  {
    clientNameAr: "فاطمة محمود",
    clientNameEn: "Fatima Mahmoud",
    companyAr: "شركة الخدمات اللوجستية",
    companyEn: "Logistics Services Company",
    contentAr: "نظام إدارة المستودعات الذي طوروه لنا غير طريقة عملنا تماماً. ممتاز!",
    contentEn: "The warehouse management system they developed completely changed our operations. Excellent!",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    approved: true,
    order: 2,
  },
  {
    clientNameAr: "محمد علي",
    clientNameEn: "Mohammed Ali",
    companyAr: "مجموعة المستشفيات الحديثة",
    companyEn: "Modern Hospitals Group",
    contentAr: "تطبيق الحجز الطبي الذي طوروه لنا ساعدنا في تحسين خدماتنا بشكل كبير",
    contentEn: "The medical booking app they developed significantly improved our services",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    approved: true,
    order: 3,
  },
  {
    clientNameAr: "سارة أحمد",
    clientNameEn: "Sarah Ahmed",
    companyAr: "شركة التجارة الرقمية",
    companyEn: "Digital Commerce Company",
    contentAr: "منصة التجارة الاجتماعية فاقت توقعاتنا. فريق متميز وسريع في التنفيذ",
    contentEn: "The social commerce platform exceeded our expectations. Outstanding team and fast execution",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    approved: true,
    order: 4,
  },
  {
    clientNameAr: "عمر محمد",
    clientNameEn: "Omar Mohammed",
    companyAr: "منصة التعليم الإلكترونية",
    companyEn: "E-Learning Platform",
    contentAr: "الدعم الفني الذي قدموه كان ممتازاً. يستحقون كل الثناء",
    contentEn: "The technical support they provided was excellent. They deserve all the praise",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    approved: true,
    order: 5,
  },
  {
    clientNameAr: "ليلى إبراهيم",
    clientNameEn: "Layla Ibrahim",
    companyAr: "شركة الخدمات اللوجستية",
    companyEn: "Logistics Services Company",
    contentAr: "استثمار رائع! النظام وفر لنا الكثير من الوقت والتكاليف",
    contentEn: "Great investment! The system saved us a lot of time and costs",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    approved: true,
    order: 6,
  },
  {
    clientNameAr: "خالد سالم",
    clientNameEn: "Khaled Salem",
    companyAr: "مجموعة المستشفيات الحديثة",
    companyEn: "Modern Hospitals Group",
    contentAr: "التطبيق سهل الاستخدام وآمن جداً. نوصي به بشدة",
    contentEn: "The app is user-friendly and very secure. We highly recommend it",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    approved: true,
    order: 7,
  },
  {
    clientNameAr: "نور الدين",
    clientNameEn: "Nour Al-Din",
    companyAr: "شركة التجارة الرقمية",
    companyEn: "Digital Commerce Company",
    contentAr: "أفضل استثمار قمنا به هذا العام. الفريق احترافي جداً",
    contentEn: "The best investment we made this year. The team is very professional",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    approved: true,
    order: 8,
  },
  {
    clientNameAr: "رنا محمود",
    clientNameEn: "Rana Mahmoud",
    companyAr: "منصة التعليم الإلكترونية",
    companyEn: "E-Learning Platform",
    contentAr: "جودة العمل عالية جداً والالتزام بالمواعيد ممتاز",
    contentEn: "Very high quality work and excellent deadline compliance",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    approved: true,
    order: 9,
  },
  {
    clientNameAr: "إبراهيم حسن",
    clientNameEn: "Ibrahim Hassan",
    companyAr: "شركة الخدمات اللوجستية",
    companyEn: "Logistics Services Company",
    contentAr: "فريق مبدع وملتزم. يستحقون أن يكونوا شركاء طويل الأمد",
    contentEn: "Creative and committed team. They deserve to be long-term partners",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    approved: true,
    order: 10,
  },
  {
    clientNameAr: "زيد علي",
    clientNameEn: "Zaid Ali",
    companyAr: "مجموعة المستشفيات الحديثة",
    companyEn: "Modern Hospitals Group",
    contentAr: "التطبيق حسّن من رضا المرضى بشكل ملحوظ",
    contentEn: "The app significantly improved patient satisfaction",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    approved: true,
    order: 11,
  },
  {
    clientNameAr: "مريم أحمد",
    clientNameEn: "Maryam Ahmed",
    companyAr: "شركة التجارة الرقمية",
    companyEn: "Digital Commerce Company",
    contentAr: "الميزات المتقدمة في المنصة ساعدتنا في زيادة المبيعات",
    contentEn: "The advanced features in the platform helped us increase sales",
    rating: 5,
    photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    approved: true,
    order: 12,
  },
];

try {
  console.log("Adding advanced content...");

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
  console.log("✓ Articles added");

  // Insert Projects
  for (const project of projects) {
    await connection.query(
      "INSERT INTO projects (titleAr, titleEn, descriptionAr, descriptionEn, imageUrl, technologies, clientName, projectUrl, featured, `order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        project.titleAr,
        project.titleEn,
        project.descriptionAr,
        project.descriptionEn,
        project.imageUrl,
        project.technologies,
        project.clientName,
        project.projectUrl,
        project.featured,
        project.order,
      ]
    );
  }
  console.log("✓ Projects added");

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
  console.log("✓ Testimonials added");

  console.log("\n✅ Advanced content seeding completed successfully!");
} catch (error) {
  console.error("❌ Error seeding content:", error);
} finally {
  await connection.end();
}
