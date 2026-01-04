import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Blog() {
  const { language, t, dir } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: allArticles, isLoading: articlesLoading } = trpc.content.articles.list.useQuery();
  const { data: categoryArticles, isLoading: categoryLoading } = trpc.content.articles.byCategory.useQuery(
    { category: selectedCategory || "" },
    { enabled: !!selectedCategory }
  );

  const articles = selectedCategory ? categoryArticles : allArticles;
  const isLoading = selectedCategory ? categoryLoading : articlesLoading;

  // Get unique categories
  const categories = Array.from(
    new Set(allArticles?.map((a) => (language === "ar" ? a.categoryAr : a.categoryEn)).filter(Boolean))
  );

  return (
    <div dir={dir}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("blog.title")}</h1>
          <p className="text-xl text-blue-100">{t("blog.subtitle")}</p>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          {/* Category Filter */}
          {categories.length > 0 && (
            <div className="mb-12">
              <h3 className="text-lg font-semibold mb-4">{t("blog.filterByCategory")}</h3>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  onClick={() => setSelectedCategory(null)}
                >
                  {t("common.search")} {language === "ar" ? "الكل" : "All"}
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Articles Grid */}
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : articles && articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
                  {article.featuredImageUrl && (
                    <img
                      src={article.featuredImageUrl}
                      alt={article.titleEn}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <CardHeader className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <CardTitle className="line-clamp-2">
                        {language === "ar" ? article.titleAr : article.titleEn}
                      </CardTitle>
                    </div>
                    <CardDescription>
                      {new Date(article.publishedAt!).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US")}
                    </CardDescription>
                    {(language === "ar" ? article.categoryAr : article.categoryEn) && (
                      <div className="mt-2">
                        <span className="inline-block px-3 py-1 bg-primary text-white text-xs rounded-full">
                          {language === "ar" ? article.categoryAr : article.categoryEn}
                        </span>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between">
                    <p className="text-gray-600 line-clamp-3 mb-4">
                      {language === "ar" ? article.excerptAr : article.excerptEn}
                    </p>
                    <Link href={`/blog/${language === "ar" ? article.slugAr : article.slugEn}`}>
                      <a className="text-primary hover:text-primary-dark font-semibold inline-flex items-center gap-2">
                        {t("blog.readMore")}
                        <ArrowRight size={16} />
                      </a>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">{t("blog.noArticles")}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
