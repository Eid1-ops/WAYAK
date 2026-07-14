import {
  Code2,
  Cpu,
  Globe,
  Server,
  Database,
  Zap,
  Network,
  Layers,
  GitBranch,
  Rocket,
  Briefcase,
  HelpCircle,
  MonitorSmartphone,
  Terminal,
  ArrowRight,
  Binary,
  Sparkles,
  Layout,
  Paintbrush,
  MousePointerClick,
  PlugZap,
  ShieldCheck,
  BookOpen,
  Users,
  Wrench,
  Coins,
  Gamepad2,
  Brain,
  Smartphone,
  List,
  Monitor,
  CheckCircle,
  Lightbulb,
  MessageCircle,
  Camera,
  Music,
  MapPin,
  Car,
  ShoppingBag,
  Watch,
  Home,
  HeartPulse,
  TrafficCone,
  ThumbsUp,
  ThumbsDown,
  Trophy,
  X,
  Check,
  AlertTriangle,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { FlowDiagram } from "./FlowDiagram";
import logoAsset from "@/assets/wayak-logo.jpeg.asset.json";

/* ================================================================
   COMPONENT: Section
   ================================================================ */

const Section = ({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
    <div className="mx-auto max-w-7xl px-6">{children}</div>
  </section>
);

/* ================================================================
   ACT 1 | Welcome to WAYAK
   ================================================================ */

/* ---------------- SLIDE 2: WHY WAYAK ---------------- */
export function WhyWayak() {
  return (
    <Section id="why-wayak">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
           ؟   WAYAK   لماذ
               
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient">؟ WAYAK  ليه  </span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-3 text-lg text-muted-foreground">
            Every Great Journey Starts With A Purpose
          </p>
        </Reveal>
      </div>

      <div className="mx-auto max-w-4xl space-y-6">
        <Reveal delay={160}>
          <div className="rounded-3xl glass p-8 text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.19_255/0.4)]">
              <Lightbulb className="h-8 w-8" />
            </div>
            <p className="text-xl font-display font-bold">
              كل فكرة ناجحة بدأت بسبب...
            </p>
            <p className="mt-3 text-lg text-muted-foreground">
              وكل مشروع ناجح وراه هدف.
            </p>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="rounded-3xl glass p-8 text-center">
            <p className="text-xl font-display font-bold">سؤال </p>
            <p className="mt-3 text-lg text-muted-foreground">
              لو أنت هتفتح شركة برمجة... هتسميها إيه؟ وليه؟
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------- SLIDE 3: THE NAME "WAYAK" ---------------- */
export function NameWayak() {
  return (
    <Section id="name-wayak">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            لماذا اسم WAYAK؟
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient">؟ WAYAK ليه اسم</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-3 text-lg text-muted-foreground">Why WAYAK?</p>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <Reveal delay={140}>
          <div className="flex h-full flex-col items-center justify-center rounded-3xl glass p-8 text-center">
            <p className="text-xl font-display font-bold leading-relaxed">
              لأن أي رحلة...
            </p>
            <p className="mt-2 text-2xl font-display font-bold text-gradient-brand">
             WAYAK  محتاجة حد يكون 
            </p>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="flex h-full flex-col items-center justify-center rounded-3xl glass p-8 text-center">
            <p className="text-lg font-display font-bold leading-relaxed">رؤيتنا</p>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              إحنا مش بنعلم برمجة وبس... إحنا بنبدأ الرحلة معاك،
              <br />
              ونفضل WAYAK لحد ما توصل لهدفك.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal delay={260} className="mt-10">
        <div className="mx-auto max-w-3xl rounded-3xl glass-strong p-8 text-center">
          <div className="mb-3 text-xs uppercase tracking-[0.25em] text-primary">
            رسالتنا
          </div>
          <div className="flex items-center justify-center gap-6 text-lg font-display font-bold">
            <span className="text-gradient-brand">Learn</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-gradient-brand">Build</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-gradient-brand">Grow</span>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------------- SLIDE 4: THE ORIGIN ---------------- */
export function OriginWayak() {
  const steps = [
    { text: "شخصين...", icon: Users },
    { text: "من محافظتين مختلفتين.", icon: MapPin },
    { text: "  Web Development  جمعهم", icon: Code2 },
    { text: "تعلموا واشتغلوا", icon: BookOpen },
    { text: "واجهوا نفس التحديات", icon: AlertTriangle },
    { text: "قرروا يساعدوا غيرهم", icon: HeartPulse },
    { text:"    WAYAK    فكانت بداية", icon: Rocket },
  ];

  return (
    <Section id="origin">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
          WAYAK  بداية 
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient"> WAYAK  بداية  </span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-3 text-lg text-muted-foreground">
            كيف بدأت الفكرة؟
          </p>
        </Reveal>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-stretch gap-3">
        {steps.map((step, i) => (
          <div key={step.text} className="flex flex-col items-center">
            <Reveal delay={i * 100} className="w-full">
              <div className="group relative overflow-hidden rounded-2xl glass px-5 py-4 transition-all hover:glow-ring sm:px-6 sm:py-5">
                <div className="absolute inset-y-0 left-0 w-1 bg-[image:var(--gradient-primary)] opacity-70" />
                <div className="flex items-center gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_20px_oklch(0.68_0.19_255/0.3)]">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-base font-semibold sm:text-lg">
                      {step.text}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
            {i < steps.length - 1 && (
              <div className="relative my-1 h-8 w-px overflow-hidden bg-gradient-to-b from-primary/70 via-primary/30 to-transparent">
                <div className="absolute inset-x-[-4px] top-0 h-3 rounded-full bg-primary/70 blur-md animate-flow-down" />
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- SLIDE 5: RAISE YOUR HAND ---------------- */
const handQuestions = [
  "أول مرة تحضر سيشن برمجة",
  "بتحب الكمبيوتر",
  "نفسك تشتغل في شركة",
  "بتحب الألعاب",
     "  Freelancer  نفسك تستغل ",
  "لسه محتار تبدأ منين",
];

export function RaiseYourHand() {
  return (
    <Section id="raise-hand">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            تعرف علينا
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-5xl font-bold leading-tight sm:text-6xl md:text-7xl">
            <span className="text-gradient">Raise Your Hand!</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-4 text-lg text-muted-foreground">
            يلا نتعرف على بعض
          </p>
        </Reveal>
      </div>

      <div className="mx-auto max-w-2xl">
        <Reveal delay={200}>
          <div className="mb-6 rounded-3xl glass-strong p-8 text-center">
            <p className="text-2xl font-display font-bold">ارفع إيدك لو...</p>
          </div>
        </Reveal>
        <div className="space-y-3">
          {handQuestions.map((q, i) => (
            <Reveal key={q} delay={260 + i * 60}>
              <div className="rounded-2xl glass px-6 py-4 text-center transition-all hover:glow-ring">
                <p className="font-display text-lg font-semibold">{q}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={700}>
        <div className="mx-auto mt-10 max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px] shadow-primary" />
            ACT 2 — Discover Programming
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------------- DISCUSSION ---------------- */
const discussionQuestions = [
  "ليه أنت هنا النهارده؟",
  "إيه اللي خلاك تقرر تتعلم البرمجة؟",
  "مين شجعك؟",
  "أول مرة سمعت كلمة Programming كانت فين؟",
  "مين هنا بيحب الكمبيوتر؟",
  "مين هنا داخل عشان الفلوس؟",
];

export function Discussion() {
  return (
    <Section id="discussion">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            خلينا نتكلم
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            <span className="text-gradient">ليه أنت هنا النهارده؟</span>
          </h2>
        </Reveal>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {discussionQuestions.map((q, i) => (
          <Reveal key={q} delay={(i % 6) * 60}>
            <div className="group relative h-full overflow-hidden rounded-2xl glass p-5 transition-all hover:-translate-y-1 hover:glow-ring">
              <div className="flex items-start gap-4">
                <div className="font-display text-3xl font-bold tabular-nums text-gradient-brand">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="pt-1.5 font-display text-base font-semibold sm:text-lg">
                  {q}
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- WORD ASSOCIATION ---------------- */
const wordAssociations = [
  { icon: Code2, label: "أكواد" },
  { icon: Terminal, label: "هكر" },
  { icon: Coins, label: "فلوس" },
  { icon: Brain, label: "ذكاء اصطناعي" },
  { icon: Gamepad2, label: "ألعاب" },
  { icon: Globe, label: "مواقع" },
  { icon: Smartphone, label: "تطبيقات" },
];

export function WordAssociation() {
  return (
    <Section id="word-association">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            Word Association
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            <span className="text-gradient"> ... Programming لما تسمع كلمة</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-3 text-lg text-muted-foreground">
            أول حاجة بتجي في دماغك إيه؟
          </p>
        </Reveal>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {wordAssociations.map((w, i) => (
          <Reveal key={w.label} delay={(i % 4) * 70}>
            <div className="group relative h-full overflow-hidden rounded-2xl glass p-6 text-center transition-all hover:-translate-y-1 hover:glow-ring">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.19_255/0.4)]">
                <w.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold">{w.label}</h3>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- BIG TRUTH ---------------- */
export function BigTruth() {
  return (
    <Section id="big-truth">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            الحقيقة
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient">Programming</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <h3 className="mt-2 text-balance font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
            Is Much Bigger Than Coding
          </h3>
        </Reveal>
        <Reveal delay={180}>
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl glass p-8">
            <p className="text-xl font-bold text-foreground sm:text-2xl">
              البرمجة ليست مجرد كتابة كود...
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              بل هي طريقة للتفكير وحل المشكلات.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------- WHAT IS PROGRAMMING TITLE ---------------- */
export function WhatIsProgrammingTitle() {
  return (
    <Section id="what-is-programming-title">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient"> ؟Programming يعني ايه  </span>
          </h2>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------- ROBOT CHALLENGE ---------------- */
const formulaSteps = [
  { icon: Code2, label: "Programming" },
  { icon: List, label: "Instructions" },
  { icon: Monitor, label: "Computer" },
  { icon: CheckCircle, label: "Result" },
];

export function RobotChallenge() {
  return (
    <Section id="robot-challenge">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            Robot Challenge
          </div>
        </Reveal>
        <Reveal delay={80}>
          <p className="mx-auto text-lg text-muted-foreground sm:text-xl">
            النهارده هنجرب نفهم البرمجة بطريقة مختلفة.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-4 text-balance font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            <span className="text-gradient">What is Programming?</span>
          </h2>
        </Reveal>
      </div>

      <Reveal delay={160}>
        <div className="mx-auto mb-10 max-w-xl rounded-3xl glass-strong p-6 text-center">
          <p className="text-lg font-bold text-foreground">تحدي الروبوت</p>
          <p className="mt-2 text-base text-muted-foreground">
            اطلع متطوع من الجمهور وخليه ينفذ الأوامر حرفياً
          </p>
        </div>
      </Reveal>

      <div className="mx-auto mb-14 max-w-2xl">
        <Reveal delay={220}>
          <h3 className="mb-6 text-center font-display text-xl font-semibold text-foreground sm:text-2xl">
            The Formula
          </h3>
        </Reveal>
        <div className="flex flex-nowrap items-center justify-center gap-3 sm:gap-8">
          {formulaSteps.map((s, i) => (
            <Reveal key={s.label} delay={260 + i * 60}>
              <div className="group relative flex flex-col items-center rounded-2xl glass px-3 py-4 transition-all hover:-translate-y-1 hover:glow-ring sm:px-14 sm:py-10">
                <div className="mb-2 grid h-12 w-12 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.19_255/0.4)] sm:mb-4 sm:h-16 sm:w-16 sm:rounded-2xl">
                  <s.icon className="h-6 w-6 sm:h-8 sm:w-8" />
                </div>
                <span className="font-display text-xs font-semibold sm:text-xl">
                  {s.label}
                </span>
                {i < formulaSteps.length - 1 && (
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 sm:-right-4">
                    <ArrowRight className="h-4 w-4 text-primary/50 sm:h-5 sm:w-5" />
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={560}>
        <div className="mx-auto max-w-xl rounded-3xl glass p-6 text-center transition-all hover:glow-ring sm:p-8">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.19_255/0.4)]">
            <Lightbulb className="h-7 w-7" />
          </div>
          <h3 className="font-display text-2xl font-bold text-gradient sm:text-3xl">
            Programming = Solving Problem
          </h3>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------------- PROGRAMMING AROUND US ---------------- */
const apps = [
  { icon: MessageCircle, name: "WhatsApp" },
  { icon: Camera, name: "Instagram" },
  { icon: Music, name: "TikTok" },
  { icon: MapPin, name: "Google Maps" },
  { icon: Car, name: "Uber" },
  { icon: ShoppingBag, name: "Talabat" },
];

const lifeItems = [
  { icon: Smartphone, label: "ماكينة ATM" },
  { icon: Watch, label: "ساعة ذكية" },
  { icon: Home, label: "منزل ذكي" },
  { icon: HeartPulse, label: "المستشفيات" },
  { icon: TrafficCone, label: "إشارات المرور" },
  { icon: Car, label: "السيارات" },
];

export function ProgrammingAroundUs() {
  return (
    <Section id="programming-around-us">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            ACT 2 · Section 3
          </div>
        </Reveal>
        <Reveal delay={60}>
          <p className="text-balance font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            <span className="text-gradient">Programming Around Us</span>
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p className="mx-auto mt-3 text-lg text-muted-foreground">
            تطبيقات تستخدمها كل يوم
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mb-10 max-w-2xl text-center">
        <Reveal delay={140}>
          <p className="text-2xl font-bold text-foreground sm:text-3xl">
            في رأيك... البرمجة موجودة فين؟
          </p>
        </Reveal>
        <Reveal delay={180}>
          <p className="mt-1 text-base italic text-muted-foreground">
            
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mb-8 max-w-2xl text-center">
        <Reveal delay={220}>
          <p className="text-lg font-semibold text-muted-foreground sm:text-xl">
            تطبيقات في جيبك دلوقتي
          </p>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {apps.map((app, i) => (
          <Reveal key={app.name} delay={260 + i * 50}>
            <div className="group flex flex-col items-center rounded-2xl glass px-4 py-6 transition-all hover:-translate-y-1 hover:glow-ring sm:px-6 sm:py-8">
              <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_25px_oklch(0.68_0.19_255/0.35)] sm:h-16 sm:w-16">
                <app.icon className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
              <span className="font-display text-sm font-semibold sm:text-base">
                {app.name}
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto mb-12 mt-14 max-w-2xl text-center">
        <Reveal delay={600}>
          <p className="text-lg font-semibold text-muted-foreground sm:text-xl">
            البرمجة في حياتنا
          </p>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {lifeItems.map((item, i) => (
          <Reveal key={item.label} delay={640 + i * 50}>
            <div className="group flex flex-col items-center rounded-2xl glass px-4 py-6 transition-all hover:-translate-y-1 hover:glow-ring sm:px-6 sm:py-8">
              <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_25px_oklch(0.68_0.19_255/0.35)] sm:h-16 sm:w-16">
                <item.icon className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
              <span className="font-display text-sm font-semibold sm:text-base">
                {item.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={1000}>
        <div className="mx-auto mt-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px] shadow-primary" />
            Programming Is Everywhere
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------------- WHERE PROGRAMMING CAN TAKE YOU ---------------- */
export function WhereProgrammingTakesYou() {
  return (
    <Section id="where-programming-takes-you">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            الفرص
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient">البرمجة هتوصلني لإيه؟</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-4 text-lg text-muted-foreground">
            كيف يمكن للبرمجة أن تغير حياتك؟
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------- OPPORTUNITIES ---------------- */
const opportunityCards = [
  { icon: Briefcase, title: "شركة برمجيات" },
  { icon: Globe, title: "عمل عن بُعد" },
  { icon: Terminal, title: "فريلانسر" },
  { icon: Rocket, title: "شركة ناشئة" },
  { icon: Users, title: "العمل الجماعي" },
];

export function Opportunities() {
  return (
    <Section id="opportunities">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {opportunityCards.map((o, i) => (
          <Reveal key={o.title} delay={i * 70}>
            <div className="group relative h-full overflow-hidden rounded-2xl glass p-6 text-center transition-all hover:-translate-y-1 hover:glow-ring">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.19_255/0.4)]">
                <o.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-bold">{o.title}</h3>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- SALARY QUESTION ---------------- */
export function SalaryQuestion() {
  return (
    <Section id="salary-question">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            سؤال
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient">كام مرتب المبرمج؟</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <div className="mx-auto mt-8 max-w-xl rounded-3xl glass-strong p-8">
            <HelpCircle className="mx-auto h-10 w-10 text-primary" />
            <p className="mt-3 text-lg font-semibold text-foreground">
             
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------- AI VS PROGRAMMER ---------------- */
export function AIVsProgrammer() {
  return (
    <Section id="ai-vs-programmer">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            AI VS Programmer
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            <span className="text-gradient">    هيستبدل المبرمجين AIهل ال        </span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mb-12 max-w-3xl">
        <Reveal delay={140}>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl glass p-8 text-center transition-all hover:glow-ring">
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-green-500/20 text-green-500">
                <ThumbsUp className="h-8 w-8" />
              </div>
              <p className="text-xl font-display font-bold">نعم</p>
              <p className="mt-1 text-sm text-muted-foreground">
                AI هيستبدلهم
              </p>
            </div>
            <div className="rounded-2xl glass p-8 text-center transition-all hover:glow-ring">
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-red-500/20 text-red-500">
                <ThumbsDown className="h-8 w-8" />
              </div>
              <p className="text-xl font-display font-bold">لا</p>
              <p className="mt-1 text-sm text-muted-foreground">
                AI مش هيستبدلهم
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={280}>
        <div className="mx-auto max-w-2xl rounded-3xl glass-strong p-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[0_0_30px_oklch(0.68_0.19_255/0.4)]">
            <Brain className="h-7 w-7" />
          </div>
          <p className="text-lg font-semibold">AI لن يستبدل المبرمج</p>
          <p className="mt-2 text-muted-foreground">
            ولكن المبرمج الذي يعرف كيف يستخدم AI سيستبدل المبرمج الذي لا يستخدمه.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------------- WAYAK CHALLENGE ---------------- */
export function WayakChallenge() {
  return (
    <Section id="wayak-challenge">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-6 h-24 w-24 overflow-hidden rounded-[1.5rem] ring-1 ring-black/10 shadow-md">
            <img src={logoAsset.url} alt="Wayak" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={60}>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            Challenge
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-balance font-display text-5xl font-bold leading-tight sm:text-6xl md:text-7xl">
            <span className="text-gradient">WAYAK</span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        
        
      </div>
    </Section>
  );
}

/* ---------------- MYTH VS FACT ---------------- */
const mythFacts = [
  { myth: "البرمجة للمتميزين فقط", fact: "البرمجة لأي شخص مستعد يتعلم" },
  { myth: "لازم إنجليزي fluent", fact: "تتعلمه بالتدريج" },
  { myth: "لازم أكون عبقري", fact: "الاستمرارية أهم من الذكاء" },
  { myth: "البرمجة كلها رياضيات", fact: "حسب المجال" },
];

export function MythVsFact() {
  return (
    <Section id="myth-vs-fact">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            Myth VS Fact
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="text-balance font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            <span className="text-gradient">الخرافة vs الحقيقة</span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-4xl gap-5">
        {mythFacts.map((mf, i) => (
          <Reveal key={mf.myth} delay={i * 80}>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-2xl glass p-5 transition-all hover:glow-ring">
              <div className="rounded-xl bg-red-500/10 px-4 py-3 text-center">
                <div className="flex items-center justify-center gap-2">
                  <X className="h-4 w-4 shrink-0 text-red-500" />
                  <span className="font-display text-sm font-semibold sm:text-base">
                    {mf.myth}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
              <div className="rounded-xl bg-green-500/10 px-4 py-3 text-center">
                <div className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-green-500" />
                  <span className="font-display text-sm font-semibold sm:text-base">
                    {mf.fact}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- QUICK QUESTIONS ---------------- */
const quickQA = [
  {
    q: "هل الكمبيوتر ذكي؟",
    a: "لا. الكمبيوتر لا يفكر ولا يبتكر، بل ينفذ التعليمات التي يكتبها المبرمج.",
  },
  {
    q: "هل الكمبيوتر بيفهم عربي؟",
    a: "لا. هو لا يفهم العربية أو الإنجليزية، بل يحول كل شيء إلى أرقام (0 و1) ثم يعالجها.",
  },
  {
    q: "هل الكمبيوتر ممكن يغلط؟",
    a: "لا من تلقاء نفسه. إذا كانت التعليمات خاطئة أو البيانات غير صحيحة، ستكون النتيجة خاطئة. Garbage In → Garbage Out (GIGO)",
  },
  {
    q: "هل المبرمج لازم يكون عبقري؟",
    a: "لا. المبرمج الناجح هو الشخص الذي يستمر في التعلم، يجرب، يخطئ، ويحل المشكلات باستمرار.",
  },
];

export function QuickQuestions() {
  return (
    <Section id="quick-questions">
      <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <Reveal>
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
            Quick Questions
          </div>
        </Reveal>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        {quickQA.map((qa, i) => (
          <div key={qa.q}>
            <Reveal delay={i * 60}>
              <div className="rounded-2xl glass p-6 text-center transition-all hover:glow-ring">
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                  <HelpCircle className="h-3.5 w-3.5" />
                  السؤال
                </div>
                <p className="text-xl font-display font-bold">{qa.q}</p>
              </div>
            </Reveal>
            <Reveal delay={i * 60 + 200}>
              <div className="mt-4 rounded-2xl glass-strong p-6 text-center">
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-green-500">
                  <Lightbulb className="h-3.5 w-3.5" />
                  الإجابة
                </div>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {qa.a}
                </p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- FINAL MESSAGE ---------------- */
export function FinalMessage() {
  return (
    <section
      id="final-message"
      className="relative isolate overflow-hidden py-32 sm:py-40"
    >
      <div className="absolute inset-0 bg-background" aria-hidden />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <div className="mx-auto mb-10 h-32 w-32 overflow-hidden rounded-[2rem] ring-1 ring-black/10 shadow-lg">
            <img src={logoAsset.url} alt="Wayak" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-5xl font-bold leading-tight sm:text-7xl">
            <span className="text-gradient">Welcome To WAYAK</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-2xl font-semibold text-muted-foreground">
            Your Journey Starts Today.
          </p>
        </Reveal>
      </div>
    </section>
  );
}