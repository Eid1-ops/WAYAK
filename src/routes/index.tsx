import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/presentation/Navbar";
import { Hero } from "@/components/presentation/Hero";
import {
  WhyWayak, NameWayak, OriginWayak, RaiseYourHand,
  Discussion, WordAssociation, BigTruth, WhatIsProgrammingTitle,
  RobotChallenge, ProgrammingAroundUs, WhereProgrammingTakesYou, Opportunities,
  SalaryQuestion, AIVsProgrammer, WayakChallenge, MythVsFact, QuickQuestions, FinalMessage,
} from "@/components/presentation/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WAYAK · برنامج التهيئة المجاني للبرمجة" },
      {
        name: "description",
        content:
          "برنامج التهيئة المجاني للبرمجة — Free Programming Preparation Program by WAYAK. Learn • Build • Grow",
      },
      { property: "og:title", content: "WAYAK · برنامج التهيئة المجاني للبرمجة" },
      {
        property: "og:description",
        content: "WAYAK — برنامج التهيئة المجاني للبرمجة",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Presentation,
});

function Presentation() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-background" />

      <Navbar />
      <main>
        <Hero />
        <WhyWayak />
        <NameWayak />
        <OriginWayak />
        <RaiseYourHand />
        <Discussion />
        <WordAssociation />
        <BigTruth />
        <WhatIsProgrammingTitle />
        <RobotChallenge />
        <ProgrammingAroundUs />
        <WhereProgrammingTakesYou />
        <Opportunities />
        <SalaryQuestion />
        <AIVsProgrammer />
        <WayakChallenge />
        <MythVsFact />
        <QuickQuestions />
        <FinalMessage />
      </main>
    </div>
  );
}
