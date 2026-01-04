import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminArticles() {
  const { language, t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("admin.articles")}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">
          {language === "ar" ? "قريباً: إدارة المقالات" : "Coming soon: Articles Management"}
        </p>
      </CardContent>
    </Card>
  );
}
