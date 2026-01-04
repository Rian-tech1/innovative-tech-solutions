import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { COMPANY_CONFIG, COMPANY_SOCIAL, getWhatsAppUrl, getEmailLink } from "@shared/config";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, Github, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export const Footer: React.FC = () => {
  const { language, dir } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white" dir={dir}>
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              {language === "ar" ? "حلول تقنية مبتكرة" : "Innovative Tech Solutions"}
            </h3>
            <p className="text-gray-300 text-sm">
              {language === "ar"
                ? "نحن نطور حلولاً برمجية متقدمة تحول أفكارك إلى واقع رقمي"
                : "We develop advanced software solutions that transform your ideas into digital reality"}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">
              {language === "ar" ? "روابط سريعة" : "Quick Links"}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    {language === "ar" ? "الرئيسية" : "Home"}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    {language === "ar" ? "من نحن" : "About"}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/portfolio">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    {language === "ar" ? "معرض الأعمال" : "Portfolio"}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    {language === "ar" ? "المدونة" : "Blog"}
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">
              {language === "ar" ? "التواصل" : "Contact"}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <a
                  href={getEmailLink()}
                  className="text-gray-300 hover:text-primary transition-colors break-all"
                >
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <div className="space-y-1">
                  {COMPANY_CONFIG.whatsappNumbers.map((num) => (
                    <a
                      key={num}
                      href={getWhatsAppUrl(num)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-gray-300 hover:text-primary transition-colors"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span className="text-gray-300">{COMPANY_CONFIG.location.address}</span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">
              {language === "ar" ? "الخدمات" : "Services"}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  {language === "ar" ? "تطوير الويب" : "Web Development"}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  {language === "ar" ? "تطوير التطبيقات" : "App Development"}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  {language === "ar" ? "التصميم" : "Design"}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  {language === "ar" ? "الاستشارات" : "Consulting"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-800 py-8 mb-8">
          <h4 className="font-semibold mb-4 text-center">
            {language === "ar" ? "تابعنا على وسائل التواصل" : "Follow Us"}
          </h4>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href={COMPANY_SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
              title="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a
              href={COMPANY_SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
              title="Facebook"
            >
              <Facebook size={24} />
            </a>
            <a
              href={COMPANY_SOCIAL.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
              title="Twitter"
            >
              <Twitter size={24} />
            </a>
            <a
              href={COMPANY_SOCIAL.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
              title="Telegram"
            >
              <MessageCircle size={24} />
            </a>
            <a
              href={COMPANY_SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href={COMPANY_SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
              title="GitHub"
            >
              <Github size={24} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>
              {language === "ar"
                ? `© ${currentYear} حلول تقنية مبتكرة. جميع الحقوق محفوظة.`
                : `© ${currentYear} Innovative Tech Solutions. All rights reserved.`}
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">
                {language === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                {language === "ar" ? "شروط الخدمة" : "Terms of Service"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
