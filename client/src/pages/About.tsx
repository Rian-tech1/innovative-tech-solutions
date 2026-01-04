import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Mail, Phone } from "lucide-react";
import { FounderBio } from "@/components/FounderBio";

export default function About() {
  const { language, t, dir } = useLanguage();
  const { data: teamMembers, isLoading: teamLoading } = trpc.content.team.list.useQuery();
  const { data: technologies, isLoading: techLoading } = trpc.content.technologies.list.useQuery();

  // Group technologies by category
  const techByCategory = technologies?.reduce((acc, tech) => {
    const category = tech.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(tech);
    return acc;
  }, {} as Record<string, typeof technologies>);

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("about.title")}</h1>
          <p className="text-xl text-blue-100">{t("about.subtitle")}</p>
        </div>
      </section>

      {/* Company Description */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">{language === "ar" ? "عن الشركة" : "About Our Company"}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t("about.companyDescription")}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {language === "ar"
                ? "نحن نؤمن بأن التكنولوجيا يجب أن تكون في خدمة الإنسان، وأن الحلول البرمجية الجيدة تحتاج إلى فهم عميق لاحتياجات العملاء والسوق. لذلك نعمل بشكل وثيق مع عملائنا لفهم أهدافهم وتحديات أعمالهم، ثم نقدم حلولاً مخصصة تساعدهم على تحقيق نجاحهم."
                : "We believe that technology should serve humanity, and good software solutions require a deep understanding of client needs and market demands. That's why we work closely with our clients to understand their goals and business challenges, then provide customized solutions that help them achieve success."}
            </p>
          </div>
        </div>
      </section>

      {/* Founder Bio Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">
            {language === "ar" ? "مؤسس الشركة" : "Our Founder"}
          </h2>
          <div className="max-w-5xl mx-auto">
            <FounderBio />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">{t("about.ourTeam")}</h2>

          {teamLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : teamMembers && teamMembers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <Card key={member.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                  {member.photoUrl && (
                    <img
                      src={member.photoUrl}
                      alt={member.nameEn}
                      className="w-full h-64 object-cover"
                    />
                  )}
                  <CardHeader>
                    <CardTitle>{language === "ar" ? member.nameAr : member.nameEn}</CardTitle>
                    <p className="text-primary font-semibold text-sm">
                      {language === "ar" ? member.positionAr : member.positionEn}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 text-sm">
                      {language === "ar" ? member.bioAr : member.bioEn}
                    </p>
                    <div className="flex gap-4 pt-4 border-t">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="text-gray-600 hover:text-primary transition-colors"
                          title="Email"
                        >
                          <Mail size={20} />
                        </a>
                      )}
                      {member.phone && (
                        <a
                          href={`tel:${member.phone}`}
                          className="text-gray-600 hover:text-primary transition-colors"
                          title="Phone"
                        >
                          <Phone size={20} />
                        </a>
                      )}
                    </div>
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

      {/* Technologies Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 text-center">{t("about.technologies")}</h2>

          {techLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : techByCategory && Object.keys(techByCategory).length > 0 ? (
            <div className="space-y-12">
              {Object.entries(techByCategory).map(([category, techs]) => (
                <div key={category}>
                  <h3 className="text-2xl font-bold mb-6 text-primary capitalize">
                    {category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {techs?.map((tech) => (
                      <Card key={tech.id} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-start gap-4">
                            {tech.iconUrl && (
                              <img src={tech.iconUrl} alt={tech.nameEn} className="w-12 h-12" />
                            )}
                            <div className="flex-1">
                              <CardTitle className="text-lg">
                                {language === "ar" ? tech.nameAr : tech.nameEn}
                              </CardTitle>
                            </div>
                          </div>
                        </CardHeader>
                        {(tech.descriptionAr || tech.descriptionEn) && (
                          <CardContent>
                            <p className="text-gray-600 text-sm">
                              {language === "ar" ? tech.descriptionAr : tech.descriptionEn}
                            </p>
                          </CardContent>
                        )}
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">{t("common.noResults")}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
