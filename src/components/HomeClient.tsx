"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { InsightsTickerSection, type InsightTickerItem } from "@/components/sections/InsightsTickerSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { ThemeCustomizer } from "@/components/theme/ThemeCustomizer";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";
import type { GitHubActivityData } from "@/lib/github";

// Code-split heavy modal overlays so initial JS parse/hydration stays minimal on low-end mobile devices
const CertificateModal = dynamic(
  () => import("@/components/certificates/CertificateModal").then((m) => m.CertificateModal),
  { ssr: false }
);

const ResumeModal = dynamic(
  () => import("@/components/ui/ResumeModal").then((m) => m.ResumeModal),
  { ssr: false }
);

const ProfilePhotoOverlay = dynamic(
  () => import("@/components/ui/ProfilePhotoOverlay").then((m) => m.ProfilePhotoOverlay),
  { ssr: false }
);

interface HomeClientProps {
  initialGitHubData?: GitHubActivityData;
  insightsMeta: InsightTickerItem[];
  totalInsightsCount: number;
}

export function HomeClient({
  initialGitHubData,
  insightsMeta,
  totalInsightsCount,
}: HomeClientProps) {
  const [selectedCertificate, setSelectedCertificate] = useState<{
    fileUrl: string | null;
    fileUrls?: string[];
    title?: string;
    issuer?: string;
  }>({ fileUrl: null });

  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isPhotoOverlayOpen, setIsPhotoOverlayOpen] = useState(false);

  const handleOpenCertificate = (
    fileUrlOrFiles: string | string[],
    title?: string,
    issuer?: string
  ) => {
    if (Array.isArray(fileUrlOrFiles)) {
      setSelectedCertificate({
        fileUrl: fileUrlOrFiles[0] || null,
        fileUrls: fileUrlOrFiles,
        title,
        issuer,
      });
    } else {
      setSelectedCertificate({
        fileUrl: fileUrlOrFiles,
        fileUrls: [fileUrlOrFiles],
        title,
        issuer,
      });
    }
  };

  const handleCloseCertificate = () => {
    setSelectedCertificate({ fileUrl: null, fileUrls: undefined });
  };

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip w-full max-w-full">
      <Navbar
        onOpenResumePreview={() => setIsResumeModalOpen(true)}
        onOpenChatbot={() => setIsChatbotOpen(true)}
        onOpenPhotoPreview={() => setIsPhotoOverlayOpen(true)}
      />

      <main className="flex-grow w-full max-w-full overflow-x-clip">
        <BreadcrumbNav />
        <HeroSection
          onOpenResumePreview={() => setIsResumeModalOpen(true)}
          onOpenPhotoPreview={() => setIsPhotoOverlayOpen(true)}
          onOpenChatbot={() => setIsChatbotOpen(true)}
        />
        <AboutSection onOpenResumePreview={() => setIsResumeModalOpen(true)} />
        <SkillsSection initialGitHubData={initialGitHubData} />
        <ExperienceSection onOpenCertificatePreview={handleOpenCertificate} />
        <ProjectsSection />
        <InsightsTickerSection notes={insightsMeta} totalCount={totalInsightsCount} />
        <CertificatesSection onOpenCertificatePreview={handleOpenCertificate} />
        <ContactSection />
      </main>

      <Footer onOpenPhotoPreview={() => setIsPhotoOverlayOpen(true)} />

      <ThemeCustomizer />

      {selectedCertificate.fileUrl && (
        <CertificateModal
          fileUrl={selectedCertificate.fileUrl}
          fileUrls={selectedCertificate.fileUrls}
          title={selectedCertificate.title}
          issuer={selectedCertificate.issuer}
          onClose={handleCloseCertificate}
        />
      )}

      {isResumeModalOpen && (
        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      )}

      {isPhotoOverlayOpen && (
        <ProfilePhotoOverlay
          isOpen={isPhotoOverlayOpen}
          onClose={() => setIsPhotoOverlayOpen(false)}
        />
      )}

      <ChatbotWidget
        isOpen={isChatbotOpen}
        onOpenChange={setIsChatbotOpen}
      />
    </div>
  );
}
