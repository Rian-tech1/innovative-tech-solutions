import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminTestimonials() {
  const { language, t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("admin.testimonials")}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">
          {language === "ar" ? "قريباً: إدارة الشهادات" : "Coming soon: Testimonials Management"}
        </p>
      </CardContent>
    </Card>
  );
}
