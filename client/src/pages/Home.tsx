import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code, Zap, Users, Award } from "lucide-react";
import { Link } from "wouter";
import { Loader2 } from "lucide-react";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";

export default function Home() {
  const { language, t, dir } = useLanguage();
  const { data: services, isLoading: servicesLoading } = trpc.content.services.list.useQuery();
  const { data: latestArticles, isLoading: articlesLoading } = trpc.content.articles.latest.useQuery({ limit: 3 });
  const { data: testimonials, isLoading: testimonialsLoading } = trpc.content.testimonials.list.useQuery();

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {t("home.heroTitle")}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              {t("home.heroSubtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 flex items-center gap-2">
                  {t("home.heroCtaButton")}
                  <ArrowRight size={20} />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  {t("portfolio.allProjects")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-gray-600">{language === "ar" ? "مشروع مكتمل" : "Completed Projects"}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">30+</div>
              <p className="text-gray-600">{language === "ar" ? "عميل سعيد" : "Happy Clients"}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">15+</div>
              <p className="text-gray-600">{language === "ar" ? "فريق محترف" : "Team Members"}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">10+</div>
              <p className="text-gray-600">{language === "ar" ? "سنوات خبرة" : "Years Experience"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("home.servicesTitle")}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t("home.servicesSubtitle")}
            </p>
          </div>

          {servicesLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services?.map((service) => (
                <Card key={service.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mb-4">
                      {service.iconUrl && (
                        <img src={service.iconUrl} alt={service.titleEn} className="w-12 h-12" />
                      )}
                    </div>
                    <CardTitle>{language === "ar" ? service.titleAr : service.titleEn}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      {language === "ar" ? service.descriptionAr : service.descriptionEn}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("home.latestArticles")}
            </h2>
          </div>

          {articlesLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {latestArticles?.map((article) => (
                  <Card key={article.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                    {article.featuredImageUrl && (
                      <img
                        src={article.featuredImageUrl}
                        alt={article.titleEn}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <CardHeader>
                      <CardTitle className="line-clamp-2">
                        {language === "ar" ? article.titleAr : article.titleEn}
                      </CardTitle>
                      <CardDescription>
                        {new Date(article.publishedAt!).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 line-clamp-3">
                        {language === "ar" ? article.excerptAr : article.excerptEn}
                      </p>
                      <Link href={`/blog/${language === "ar" ? article.slugAr : article.slugEn}`}>
                        <a className="text-primary hover:text-primary-dark font-semibold mt-4 inline-flex items-center gap-2">
                          {t("blog.readMore")}
                          <ArrowRight size={16} />
                        </a>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center">
                <Link href="/blog">
                  <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    {t("home.viewAllArticles")}
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("home.testimonials")}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {language === "ar"
                ? "ما يقوله عملاؤنا عن خدماتنا"
                : "What our clients say about our services"}
            </p>
          </div>

          {testimonialsLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : testimonials && testimonials.length > 0 ? (
            <TestimonialsCarousel testimonials={testimonials} />
          ) : null}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language === "ar" ? "هل أنت مستعد لبدء مشروعك؟" : "Ready to Start Your Project?"}
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {language === "ar"
              ? "تواصل معنا اليوم واحصل على استشارة مجانية لمشروعك"
              : "Contact us today and get a free consultation for your project"}
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 flex items-center gap-2 mx-auto">
              {t("contact.title")}
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
