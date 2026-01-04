import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminMessages() {
  const { language, t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("admin.messages")}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">
          {language === "ar" ? "قريباً: إدارة الرسائل" : "Coming soon: Messages Management"}
        </p>
      </CardContent>
    </Card>
  );
}
