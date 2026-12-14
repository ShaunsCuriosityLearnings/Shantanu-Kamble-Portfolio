import React from "react";
import RedesignHeader from "@/components/redesign/redesign-header";
import RedesignHero from "@/components/redesign/redesign-hero";
import RedesignSkills from "@/components/redesign/redesign-skills";
import RedesignProjects from "@/components/redesign/redesign-projects";
import RedesignDigitalMarketing from "@/components/redesign/redesign-digital-marketing";
import RedesignAutomation from "@/components/redesign/redesign-automation";
import RedesignProcessSkills from "@/components/redesign/redesign-process-skills";
import RedesignContact from "@/components/redesign/redesign-contact";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#09090b] text-white selection:bg-red-600 selection:text-white relative overflow-x-hidden">
      {/* 1. STICKY TOP HEADER */}
      <RedesignHeader />

      {/* 2. EDITORIAL HERO SECTION */}
      <RedesignHero
        headingFontClass="font-oswald"
        scriptFontClass="font-caveat"
      />

      {/* 3. CORE TECHNICAL & MARKETING SKILLS */}
      <RedesignSkills headingFontClass="font-oswald" />

      {/* 4. SELECTED PROJECTS */}
      <RedesignProjects headingFontClass="font-oswald" />

      {/* 5. DIGITAL MARKETING & REAL CLIENT AD CAMPAIGNS */}
      <RedesignDigitalMarketing headingFontClass="font-oswald" />

      {/* 6. AI AUTOMATION ECOSYSTEM */}
      <RedesignAutomation headingFontClass="font-oswald" />

      {/* 7. EDUCATION, WORK PROCESS & QUOTE */}
      <RedesignProcessSkills
        headingFontClass="font-oswald"
        scriptFontClass="font-caveat"
      />

      {/* 8. CONTACT SECTION */}
      <RedesignContact headingFontClass="font-oswald" />
    </main>
  );
}
