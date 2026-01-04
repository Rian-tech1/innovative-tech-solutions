import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMPANY_CONFIG, COMPANY_SOCIAL, getWhatsAppUrl, getEmailLink } from "@shared/config";
import { Mail, Phone, MapPin, Loader2, Instagram, Facebook, Twitter, Linkedin, Github, MessageCircle } from "lucide-react";
import { toast } from "sonner";


export default function Contact() {
  const { language, t, dir } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success(t("contact.successMessage"));
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    },
    onError: (error) => {
      toast.error(t("contact.errorMessage"));
      console.error("Contact form error:", error);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitMutation.mutateAsync(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("contact.title")}</h1>
          <p className="text-xl text-blue-100">{t("contact.subtitle")}</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold mb-6">{t("contact.contactInfo")}</h2>

              {/* Email */}
              <Card className="mb-4">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Mail className="text-primary flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold mb-2">{t("contact.emailAddress")}</h4>
                      <a
                        href={getEmailLink()}
                        className="text-primary hover:text-primary-dark break-all"
                      >
                        {COMPANY_CONFIG.email}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* WhatsApp */}
              <Card className="mb-4">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Phone className="text-primary flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold mb-2">{t("contact.whatsapp")}</h4>
                      <div className="space-y-2">
                        {COMPANY_CONFIG.whatsappNumbers.map((num) => (
                          <a
                            key={num}
                            href={getWhatsAppUrl(num)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-primary hover:text-primary-dark"
                          >
                            {num}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Location */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-primary flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold mb-2">{t("contact.location")}</h4>
                      <p className="text-gray-600">{COMPANY_CONFIG.location.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>{t("contact.contactForm")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t("contact.name")} *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                          placeholder={t("contact.name")}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t("contact.email")} *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                          placeholder={t("contact.email")}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("contact.phone")}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder={t("contact.phone")}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("contact.subject")} *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder={t("contact.subject")}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("contact.message")} *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                        placeholder={t("contact.message")}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting || submitMutation.isPending}
                      className="w-full"
                    >
                      {isSubmitting || submitMutation.isPending ? (
                        <>
                          <Loader2 className="animate-spin mr-2" size={16} />
                          {t("common.loading")}
                        </>
                      ) : (
                        t("contact.send")
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Social Media Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6 text-center">
              {language === "ar" ? "تابعنا على وسائل التواصل" : "Follow Us on Social Media"}
            </h2>
            <div className="flex justify-center gap-8 flex-wrap">
              <a
                href={COMPANY_SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Instagram size={32} className="text-primary" />
                <span className="text-sm font-medium">Instagram</span>
              </a>
              <a
                href={COMPANY_SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Facebook size={32} className="text-primary" />
                <span className="text-sm font-medium">Facebook</span>
              </a>
              <a
                href={COMPANY_SOCIAL.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Twitter size={32} className="text-primary" />
                <span className="text-sm font-medium">Twitter</span>
              </a>
              <a
                href={COMPANY_SOCIAL.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <MessageCircle size={32} className="text-primary" />
                <span className="text-sm font-medium">Telegram</span>
              </a>
              <a
                href={COMPANY_SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Linkedin size={32} className="text-primary" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <a
                href={COMPANY_SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Github size={32} className="text-primary" />
                <span className="text-sm font-medium">GitHub</span>
              </a>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">{t("contact.location")}</h2>
            <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0 }}
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyDOkacc-eNabe6ei9rHVBXcbTD05-_89mE&q=${COMPANY_CONFIG.location.lat},${COMPANY_CONFIG.location.lng}`}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
