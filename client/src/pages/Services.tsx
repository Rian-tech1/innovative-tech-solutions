import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const { language, t, dir } = useLanguage();
  const { data: services, isLoading } = trpc.content.services.list.useQuery();

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("services.title")}</h1>
          <p className="text-xl text-blue-100">{t("services.subtitle")}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : services && services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card key={service.id} className="hover:shadow-lg transition-shadow overflow-hidden group">
                  <CardHeader>
                    {service.iconUrl && (
                      <div className="mb-4 h-16 w-16 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                        <img src={service.iconUrl} alt={service.titleEn} className="w-10 h-10" />
                      </div>
                    )}
                    <CardTitle className="text-2xl">
                      {language === "ar" ? service.titleAr : service.titleEn}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 leading-relaxed">
                      {language === "ar" ? service.descriptionAr : service.descriptionEn}
                    </p>
                    <Link href="/contact">
                      <a className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold group/link">
                        {t("services.getStarted")}
                        <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">{t("common.noResults")}</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            {language === "ar"
              ? "هل تريد معرفة المزيد عن خدماتنا؟"
              : "Want to Learn More About Our Services?"}
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {language === "ar"
              ? "تواصل معنا اليوم واحصل على استشارة مجانية لمشروعك"
              : "Contact us today and get a free consultation for your project"}
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary-dark text-white flex items-center gap-2 mx-auto">
              {t("contact.title")}
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
