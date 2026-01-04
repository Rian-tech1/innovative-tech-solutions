import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import { useLocation } from "wouter";

// Admin sub-pages
import AdminProjects from "./admin/AdminProjects";
import AdminServices from "./admin/AdminServices";
import AdminArticles from "./admin/AdminArticles";
import AdminMessages from "./admin/AdminMessages";
import AdminTeam from "./admin/AdminTeam";
import AdminTestimonials from "./admin/AdminTestimonials";
import AdminTechnologies from "./admin/AdminTechnologies";

export default function Admin() {
  const { language, t, dir } = useLanguage();
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("projects");

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    navigate("/");
    return null;
  }

  return (
    <DashboardLayout>
      <div dir={dir} className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t("admin.dashboard")}</h1>
          <p className="text-gray-600 mt-2">
            {language === "ar"
              ? "إدارة محتوى الموقع والبيانات"
              : "Manage website content and data"}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
            <TabsTrigger value="projects">{t("admin.projects")}</TabsTrigger>
            <TabsTrigger value="services">{t("admin.services")}</TabsTrigger>
            <TabsTrigger value="articles">{t("admin.articles")}</TabsTrigger>
            <TabsTrigger value="messages">{t("admin.messages")}</TabsTrigger>
            <TabsTrigger value="team">{t("admin.team")}</TabsTrigger>
            <TabsTrigger value="testimonials">{t("admin.testimonials")}</TabsTrigger>
            <TabsTrigger value="technologies">{t("admin.technologies")}</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-4">
            <AdminProjects />
          </TabsContent>

          <TabsContent value="services" className="space-y-4">
            <AdminServices />
          </TabsContent>

          <TabsContent value="articles" className="space-y-4">
            <AdminArticles />
          </TabsContent>

          <TabsContent value="messages" className="space-y-4">
            <AdminMessages />
          </TabsContent>

          <TabsContent value="team" className="space-y-4">
            <AdminTeam />
          </TabsContent>

          <TabsContent value="testimonials" className="space-y-4">
            <AdminTestimonials />
          </TabsContent>

          <TabsContent value="technologies" className="space-y-4">
            <AdminTechnologies />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
