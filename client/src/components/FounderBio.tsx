import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Globe, Instagram, Facebook, Twitter, MessageCircle } from "lucide-react";
import { FOUNDER_SOCIAL } from "@shared/config";

export const FounderBio: React.FC = () => {
  const { language, dir } = useLanguage();

  const bioAr = {
    name: "ريان الشويع",
    title: "مصمم ومبرمج Full Stack",
    subtitle: "مؤسس حلول تقنية مبتكرة",
    bio: `ريان الشويع هو مصمم ومبرمج Full Stack متخصص بخبرة تزيد عن 10 سنوات في تطوير الحلول التقنية المتقدمة. يجمع بين الإبداع في التصميم والدقة في البرمجة لإنشاء تطبيقات ويب وجوال استثنائية.

متخصص في بناء تطبيقات قابلة للتوسع باستخدام أحدث التقنيات والأطر العمل. يتمتع بخبرة عميقة في:

**الواجهات الأمامية (Frontend):**
- React و Vue.js و Angular
- تصميم واجهات مستخدم حديثة وجذابة
- تجربة مستخدم استثنائية (UX/UI)

**الواجهات الخلفية (Backend):**
- Node.js و Express و Django و FastAPI
- تصميم قواعد بيانات قوية وآمنة
- بناء APIs قابلة للتوسع

**المهارات الإضافية:**
- العمارة النظيفة والأنماط التصميمية
- DevOps و Docker و Kubernetes
- الأمان السيبراني والممارسات الأمنة
- الذكاء الاصطناعي والتعلم الآلي

ريان مشهور بقدرته على فهم احتياجات العملاء وتحويلها إلى حلول تقنية مبتكرة وفعالة. قاد فريقه في تطوير أكثر من 50 مشروع ناجح لعملاء من مختلف الصناعات.

يؤمن بأهمية التعليم المستمر والابتكار، ويشارك بنشاط في المجتمع التقني من خلال المحاضرات والورش العملية.`,
    skills: [
      "Full Stack Development",
      "UI/UX Design",
      "React & Vue.js",
      "Node.js & Express",
      "Python & Django",
      "Database Design",
      "DevOps",
      "Cloud Architecture",
      "Cybersecurity",
      "AI & Machine Learning",
    ],
  };

  const bioEn = {
    name: "Rayan Al-Shawai",
    title: "Full Stack Designer & Developer",
    subtitle: "Founder of Innovative Tech Solutions",
    bio: `Rayan Al-Shawai is an accomplished Full Stack Designer and Developer with over 10 years of expertise in developing advanced technical solutions. He seamlessly combines creative design with precision programming to create exceptional web and mobile applications.

Specialized in building scalable applications using cutting-edge technologies and frameworks. Possesses deep expertise in:

**Frontend Development:**
- React, Vue.js, and Angular
- Modern and attractive user interface design
- Exceptional user experience (UX/UI)

**Backend Development:**
- Node.js, Express, Django, and FastAPI
- Robust and secure database design
- Building scalable APIs

**Additional Expertise:**
- Clean Architecture and Design Patterns
- DevOps, Docker, and Kubernetes
- Cybersecurity and Security Best Practices
- Artificial Intelligence and Machine Learning

Rayan is renowned for his ability to understand client needs and transform them into innovative and effective technical solutions. He has led his team in developing over 50 successful projects for clients across various industries.

He is committed to continuous learning and innovation, actively participating in the tech community through lectures and workshops.`,
    skills: [
      "Full Stack Development",
      "UI/UX Design",
      "React & Vue.js",
      "Node.js & Express",
      "Python & Django",
      "Database Design",
      "DevOps",
      "Cloud Architecture",
      "Cybersecurity",
      "AI & Machine Learning",
    ],
  };

  const bio = language === "ar" ? bioAr : bioEn;

  return (
    <div dir={dir}>
      <Card className="overflow-hidden border-0 shadow-xl">
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Left Side - Image/Visual */}
            <div className="md:col-span-1 bg-gradient-to-br from-primary to-primary-dark p-8 flex flex-col items-center justify-center min-h-96">
              <div className="w-40 h-40 rounded-full bg-white/20 border-4 border-white flex items-center justify-center mb-6">
                <div className="text-center">
                  <div className="text-5xl font-bold text-white mb-2">RS</div>
                  <div className="text-white text-sm font-semibold">{language === "ar" ? "ريان الشويع" : "Rayan"}</div>
                </div>
              </div>
              <h3 className="text-white text-2xl font-bold text-center mb-2">{bio.name}</h3>
              <p className="text-blue-100 text-center font-semibold mb-4">{bio.title}</p>
              <p className="text-blue-50 text-center text-sm mb-6">{bio.subtitle}</p>

              {/* Social Links */}
              <div className="flex gap-4 mt-6 flex-wrap justify-center">
                <a
                  href={FOUNDER_SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
                  title="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href={FOUNDER_SOCIAL.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
                  title="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href={FOUNDER_SOCIAL.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
                  title="Twitter"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href={FOUNDER_SOCIAL.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
                  title="Telegram"
                >
                  <MessageCircle size={20} />
                </a>
                <a
                  href={FOUNDER_SOCIAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
                  title="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href={FOUNDER_SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
                  title="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:rayaanalshowea6@gmail.com"
                  className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all"
                  title="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Right Side - Bio Content */}
            <div className="md:col-span-2 p-8 md:p-12">
              <div className="prose prose-sm max-w-none">
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-8">
                  {bio.bio}
                </div>
              </div>

              {/* Skills */}
              <div className="mt-8">
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  {language === "ar" ? "المهارات الرئيسية" : "Key Skills"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {bio.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      className="bg-primary text-white hover:bg-primary-dark cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">10+</div>
                  <p className="text-sm text-gray-600">
                    {language === "ar" ? "سنوات خبرة" : "Years Experience"}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">50+</div>
                  <p className="text-sm text-gray-600">
                    {language === "ar" ? "مشروع ناجح" : "Successful Projects"}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">30+</div>
                  <p className="text-sm text-gray-600">
                    {language === "ar" ? "عميل سعيد" : "Happy Clients"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
