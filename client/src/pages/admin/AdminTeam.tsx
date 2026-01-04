import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminTeam() {
  const { language, t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("admin.team")}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">
          {language === "ar" ? "قريباً: إدارة الفريق" : "Coming soon: Team Management"}
        </p>
      </CardContent>
    </Card>
  );
}
