import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminTechnologies() {
  const { language, t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("admin.technologies")}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">
          {language === "ar" ? "قريباً: إدارة التقنيات" : "Coming soon: Technologies Management"}
        </p>
      </CardContent>
    </Card>
  );
}
