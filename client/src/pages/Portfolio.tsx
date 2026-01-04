import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Loader2 } from "lucide-react";

export default function Portfolio() {
  const { language, t, dir } = useLanguage();
  const { data: projects, isLoading } = trpc.content.projects.list.useQuery();

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("portfolio.title")}</h1>
          <p className="text-xl text-blue-100">{t("portfolio.subtitle")}</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : projects && projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => {
                const technologies = project.technologies ? JSON.parse(project.technologies) : [];
                return (
                  <Card key={project.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                    {project.imageUrl && (
                      <img
                        src={project.imageUrl}
                        alt={project.titleEn}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <CardHeader>
                      <CardTitle>{language === "ar" ? project.titleAr : project.titleEn}</CardTitle>
                      {project.clientName && (
                        <p className="text-sm text-gray-600 mt-2">
                          <strong>{t("portfolio.clientName")}:</strong> {project.clientName}
                        </p>
                      )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600 line-clamp-3">
                        {language === "ar" ? project.descriptionAr : project.descriptionEn}
                      </p>

                      {technologies.length > 0 && (
                        <div>
                          <p className="font-semibold text-sm mb-2">{t("portfolio.technologies")}:</p>
                          <div className="flex flex-wrap gap-2">
                            {technologies.map((tech: string, idx: number) => (
                              <Badge key={idx} variant="secondary">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold mt-4"
                        >
                          {t("portfolio.viewProject")}
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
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
