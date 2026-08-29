import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Music2, Video, Check, Minus, ExternalLink } from "lucide-react";
import React from "react";

import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import heroPortrait from "@/assets/hero-portrait.jpg";
import styleMono from "@/assets/style-mono.jpg";
import img5 from "@/assets/5.jpg";
import img2 from "@/assets/2.jpg";
import img3 from "@/assets/3.jpg";
import img4 from "@/assets/4.jpg";
import img6 from "@/assets/6.jpg";
import img8 from "@/assets/8.jpg";
import img10 from "@/assets/10.jpg";
import video1 from "@/assets/video1.jpg";
import img11 from "@/assets/11.jpg";
import img12 from "@/assets/12.jpg";
import {
  officialAccounts,
  fanAccounts,
  styleAccounts,
  resources,
  generators,
  events,
  instagramBooms,
  votingCampaigns,
  officialPondCorner,
  streamingCampaign,
  TELLONYM_URL,
} from "@/lib/pond-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Engagement For Pond — Pond Naravit Fan Support Hub" },
      {
        name: "description",
        content:
          "A fan-support hub for Pond Naravit: official accounts, engagement resources, generators, media updates and guidelines.",
      },
      { property: "og:title", content: "Engagement For Pond — Pond Naravit Fan Support Hub" },
      {
        property: "og:description",
        content:
          "Editorial fan-support space with Pond Naravit resources, engagement tasks, generators and media updates.",
      },
    ],
  }),
  component: Index,
});

function PlatformIcon({ platform, size = 18 }: { platform: string; size?: number }) {
  if (platform === "Instagram") return <Instagram size={size} />;
  if (platform === "TikTok") return <Video size={size} />;
  if (platform === "Spotify") return <Music2 size={size} />;
  return <XIcon size={size} />;
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function SectionHead({
  index,
  kicker,
  title,
  subtitle,
}: {
  index: string;
  kicker: string;
  title: string[];
  subtitle?: string;
}) {
  return (
    <div className="border-t border-foreground pt-5">
      <div className="flex items-center gap-3">
        <span className="label-xs bg-foreground px-2 py-1 text-background">{index}</span>
        <span className="label-xs text-primary">{kicker}</span>
        <span className="hidden h-px flex-1 bg-foreground/25 sm:block" />
      </div>
      <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="text-[13vw] leading-[0.85] sm:text-6xl md:text-7xl lg:text-8xl">
          {title.map((line, i) => (
            <span key={line} className="block">
              {i === title.length - 1 && title.length > 1 ? (
                <span className="text-primary">{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </h2>
        {subtitle && (
          <p className="max-w-sm text-sm text-muted-foreground md:text-right">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function OutLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const base =
    "arrow-slide label-xs inline-flex items-center justify-center gap-2 px-6 py-4 transition-all duration-300";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)]"
      : "hairline text-foreground hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5";
  return (
    <a
      href={href}
      target={href.startsWith("#") ? undefined : "_blank"}
      rel={href.startsWith("#") ? undefined : "noopener noreferrer"}
      className={`${base} ${styles} ${className}`}
    >
      {children}
      <span className="arrow">→</span>
    </a>
  );
}

function EventCountdown({ eventDate, eventTime }: { eventDate: string; eventTime: string }) {
  const [countdown, setCountdown] = React.useState<string>("");
  const [isLive, setIsLive] = React.useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const eventDateTime = new Date(`${eventDate}T${eventTime}:00Z`);
      const diff = eventDateTime.getTime() - now.getTime();

      if (diff <= 0) {
        setIsLive(true);
        setCountdown("");
      } else {
        setIsLive(false);
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setCountdown(
          `${String(hours).padStart(2, "0")} : ${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [eventDate, eventTime]);

  return (
    <div>
      {isLive ? (
        <div className="flex items-center gap-2">
          <span className="label-xs inline-block w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="label-xs text-red-500 font-bold">TRENDING NOW</span>
        </div>
      ) : countdown ? (
        <div>
          <p className="label-xs text-muted-foreground mb-2">TRENDING STARTS IN</p>
          <p className="display text-2xl font-mono tracking-wider">{countdown}</p>
        </div>
      ) : null}
    </div>
  );
}

function getEventStatus(date: string): "upcoming" | "live" | "completed" {
  const now = new Date();
  const eventDate = new Date(date);
  eventDate.setHours(23, 59, 59, 999);

  if (now > eventDate) return "completed";
  if (now.toDateString() === new Date(date).toDateString()) return "live";
  return "upcoming";
}

function StatusBadge({ status }: { status: "upcoming" | "live" | "completed" }) {
  const colors = {
    upcoming: "bg-yellow-400 text-background",
    live: "bg-red-500 text-background",
    completed: "bg-green-500 text-background",
  };
  const labels = {
    upcoming: "🟡 UPCOMING",
    live: "🔴 LIVE NOW",
    completed: "✓ COMPLETED",
  };
  return <span className={`label-xs px-3 py-1 ${colors[status]}`}>{labels[status]}</span>;
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteNav />

      {/* HERO */}
      <section id="home" className="relative border-b border-foreground">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="diagonal-line left-[-10%] top-[22%] w-[60%] rotate-[-14deg] bg-primary" />
          <div className="diagonal-line right-[-10%] top-[62%] w-[45%] rotate-[9deg] bg-highlight" />
          <span className="display absolute -bottom-6 left-2 hidden text-[16vw] text-foreground/[0.05] lg:block">
            NARAVIT
          </span>
        </div>

        <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <Reveal className="order-1">
            <div className="flex items-center gap-3">
              <span className="label-xs bg-highlight px-2 py-1 text-highlight-foreground">
                EST. FOR POND
              </span>
              <span className="label-xs text-muted-foreground">POND NARAVIT FAN SUPPORT</span>
            </div>

            <h1 className="mt-6 text-[16vw] leading-[0.83] sm:text-7xl lg:text-[7.5rem]">
              <span className="block">ENGAGEMENT</span>
              <span className="block">
                FOR <span className="text-primary">POND</span>
              </span>
            </h1>

            <div className="mt-6 h-0.5 w-28 bg-primary" />

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              A dedicated space for Pond Naravit updates, engagement resources, media links,
              generators, and fan-support information.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <OutLink href="#resources">EXPLORE RESOURCES</OutLink>
              <OutLink href="#engagement" variant="ghost">
                SUPPORT POND
              </OutLink>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-foreground/20 pt-5">
              <p className="label-xs text-muted-foreground">FAN MADE · NOT OFFICIAL</p>
              <p className="label-xs text-muted-foreground">ISSUE 01</p>
              <p className="label-xs text-muted-foreground">ENGAGEMENT4POND</p>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-2">
            <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div className="absolute -left-4 -top-4 h-full w-full bg-primary" aria-hidden="true" />
              <div className="zoom-media relative border border-foreground shadow-[10px_10px_0_var(--ink)]">
                <img
                  src={heroPortrait}
                  alt="Editorial portrait representing Pond Naravit fan support campaign"
                  width={912}
                  height={1312}
                  className="h-[420px] w-full object-cover object-top sm:h-[560px] lg:h-[640px]"
                />
              </div>
              <span className="label-xs absolute -bottom-3 -left-3 bg-highlight px-3 py-2 text-highlight-foreground">
                FAN SUPPORT HUB
              </span>
              <span className="label-xs absolute -right-2 top-6 hidden rotate-90 origin-right text-muted-foreground md:block">
                POND NARAVIT / 2026
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="01"
            kicker="ABOUT"
            title={["ABOUT", "ENGAGEMENT FOR POND"]}
            subtitle="A fan-support space built to make supporting Pond simple, organised and meaningful."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h3 className="text-6xl leading-[0.85] md:text-7xl">
              SUPPORT.
              <br />
              SHARE.
              <br />
              <span className="text-primary">ENGAGE.</span>
            </h3>
            <div className="mt-8 zoom-media border border-foreground">
              <img
                src={img4}
                alt="Folded orange and black paper graphic"
                width={1200}
                height={800}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-lg leading-relaxed">
              Engagement For Pond is a fan-support space created to help fans easily find Pond
              Naravit's official accounts, engagement resources, media updates, generators, tasks,
              and useful fan information.
            </p>
            <blockquote className="mt-10 border-l-2 border-primary pl-6">
              <p className="display text-3xl leading-[0.95] md:text-5xl">
                “Supporting Pond, one meaningful interaction at a time.”
              </p>
            </blockquote>
            <div className="mt-10 grid gap-px border border-foreground bg-foreground sm:grid-cols-3">
              {[
                ["RESOURCES", "Guides, lessons and comment kits."],
                ["CAMPAIGNS", "Tasks, hashtags and mission days."],
                ["MEDIA", "Updates across every platform."],
              ].map(([t, d]) => (
                <div key={t} className="bg-paper p-5">
                  <p className="label-xs text-primary">{t}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* OFFICIAL */}
      <section id="official" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="02"
            kicker="OFFICIAL"
            title={["POND NARAVIT", "OFFICIAL"]}
            subtitle="Follow Pond's official platforms."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {officialAccounts.map((a, i) => (
            <Reveal
              key={a.platform}
              delay={i * 80}
              className=""
            >
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card arrow-slide zoom-media group flex h-full flex-col"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={
                      a.platform === "Instagram"
                        ? img5
                        : a.platform === "TikTok"
                          ? img2
                          : a.platform === "X"
                            ? img3
                            : img4
                    }
                    alt={`${a.platform} thumbnail`}
                    width={1400}
                    height={900}
                    loading="lazy"
                    className="w-full object-cover h-40"
                  />
                  <span className="label-xs absolute left-0 top-0 bg-foreground px-2 py-1 text-background">
                    {a.platform}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <PlatformIcon platform={a.platform} />
                      <p className="display text-2xl md:text-3xl">{a.handle}</p>
                    </div>
                    <ArrowUpRight className="arrow text-primary" size={22} />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{a.blurb}</p>
                  <div className="mt-5 h-0.5 w-10 bg-primary transition-all duration-500 group-hover:w-full" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ENGAGEMENT FOR POND ACCOUNTS */}
      <section id="engagement" className="border-y border-foreground bg-paper">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              index="03"
              kicker="ENGAGEMENT"
              title={["ENGAGEMENT", "FOR POND"]}
              subtitle="Our fan-support accounts."
            />
          </Reveal>

          <Reveal delay={60}>
            <p className="label-xs mt-8 inline-block border border-foreground bg-highlight px-3 py-2 text-highlight-foreground">
              FAN-RUN ACCOUNTS — NOT POND'S OFFICIAL ACCOUNTS
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {fanAccounts.map((a, i) => (
              <Reveal key={a.handle} delay={i * 80}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card arrow-slide group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`label-xs px-2 py-1 ${
                          a.badge === "MAIN ACCOUNT"
                            ? "bg-primary text-primary-foreground"
                            : "bg-foreground text-background"
                        }`}
                      >
                        {a.badge}
                      </span>
                      <PlatformIcon platform={a.platform} size={20} />
                    </div>
                    <p className="display mt-6 text-3xl leading-[0.9]">{a.name}</p>
                    <p className="mt-2 text-sm text-primary">{a.handle}</p>
                    <p className="mt-4 text-sm text-muted-foreground">{a.blurb}</p>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-foreground/20 pt-4">
                    <span className="label-xs">OPEN PROFILE</span>
                    <span className="arrow text-primary">→</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STYLE */}
      <section id="style" className="bg-foreground text-background">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="border-t border-background/40 pt-5">
              <div className="flex items-center gap-3">
                <span className="label-xs bg-background px-2 py-1 text-foreground">04</span>
                <span className="label-xs text-primary">STYLE</span>
              </div>
              <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <h2 className="text-[16vw] leading-[0.85] sm:text-7xl lg:text-9xl">POND STYLE</h2>
                <p className="label-xs max-w-xs text-background/60 md:text-right">
                  OUTFITS • FASHION • STYLING • VISUAL UPDATES
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <Reveal className="zoom-media border border-background/60">
              <img
                src={styleMono}
                alt="Monochrome fashion editorial photograph"
                width={1008}
                height={1264}
                loading="lazy"
                className="h-[380px] w-full object-cover object-top grayscale md:h-[560px]"
              />
            </Reveal>

            <Reveal delay={100}>
              <p className="label-xs text-background/60">FIG. 01 — STYLING ARCHIVE</p>
              <div className="mt-6 flex flex-col gap-5">
                {styleAccounts.map((s) => (
                  <a
                    key={s.handle}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-slide group border border-background/50 p-6 transition-colors duration-300 hover:bg-background hover:text-foreground"
                  >
                    <div className="flex items-center justify-between">
                      <span className="label-xs text-primary">{s.platform}</span>
                      <PlatformIcon platform={s.platform} size={18} />
                    </div>
                    <p className="display mt-4 text-4xl">{s.handle}</p>
                    <p className="mt-3 text-sm opacity-70">{s.blurb}</p>
                    <p className="label-xs mt-6 flex items-center gap-2">
                      FOLLOW <span className="arrow">→</span>
                    </p>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section id="resources" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="05"
            kicker="RESOURCES"
            title={["FAN", "RESOURCES"]}
            subtitle="Everything you need to support Pond Naravit."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {resources.map((r, i) => (
            <Reveal
              key={r.index}
              delay={i * 80}
              className=""
            >
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card arrow-slide zoom-media group flex h-full flex-col"
              >
                <div className="flex items-start gap-5 p-6">
                  <span className="display text-6xl text-primary md:text-7xl">{r.index}</span>
                  <div className="flex-1">
                    <p className="label-xs text-muted-foreground">{r.label}</p>
                    <h3 className="mt-2 text-3xl leading-[0.9] md:text-4xl">
                      {r.title.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground">{r.blurb}</p>
                  </div>
                </div>
                <div className="mt-auto overflow-hidden border-t border-foreground">
                  <img
                    src={i === 0 ? img5 : i === 1 ? img2 : i === 2 ? img3 : i === 3 ? img12 : i === 4 ? img10 : img11}
                    alt=""
                    width={1400}
                    height={900}
                    loading="lazy"
                    className="w-full object-cover h-40"
                  />
                </div>
                <span className="label-xs flex items-center justify-between bg-primary px-6 py-4 text-primary-foreground">
                  OPEN RESOURCE <span className="arrow">→</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GENERATORS */}
      <section id="generators" className="border-y border-foreground bg-paper">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              index="06"
              kicker="GENERATORS"
              title={["GENERATOR", "HUB"]}
              subtitle="Create campaign-ready captions and comments for Pond Naravit support."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {generators.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 80}>
                <a
                  href={g.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card arrow-slide zoom-media group flex h-full flex-col"
                >
                  <div className="relative">
                    <img
                      src={i % 2 === 0 ? img3 : img4}
                      alt=""
                      width={1200}
                      height={800}
                      loading="lazy"
                      className="h-36 w-full object-cover"
                    />
                    <span className="label-xs absolute right-0 top-0 bg-highlight px-2 py-1 text-highlight-foreground">
                      {g.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl leading-[0.95] md:text-3xl">{g.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground">{g.blurb}</p>
                    <span className="label-xs mt-auto flex items-center justify-between pt-6 text-primary">
                      OPEN GENERATOR <span className="arrow">→</span>
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL POND CORNER */}
      <section id="official-pond-corner" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="07"
            kicker="COMMUNITY"
            title={["OFFICIAL POND", "CORNER"]}
            subtitle="Follow the official support communities, music accounts and fan resources connected to Pond Naravit."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {officialPondCorner.map((account, idx) => (
            <Reveal key={account.id} delay={idx * 80}>
              <div className="editorial-card group flex h-full flex-col border-2 border-foreground hover:border-primary transition-all duration-300 hover:-translate-y-2">
                {/* Account Name */}
                <div className="flex-1 p-6 flex flex-col">
                  <p className="label-xs text-primary mb-3">{account.category}</p>
                  <h3 className="text-xl leading-[1.1] font-semibold mb-2">{account.name}</h3>
                  <p className="text-sm text-muted-foreground flex-1">{account.description}</p>
                  
                  {/* Divider */}
                  <div className="h-px w-8 bg-primary my-4" />
                  
                  {/* Social Links */}
                  <div className="flex gap-3 items-center">
                    {account.xUrl && (
                      <a
                        href={account.xUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-10 h-10 border border-foreground hover:bg-foreground hover:text-background transition-colors rounded-sm"
                        aria-label="X"
                      >
                        <XIcon size={16} />
                      </a>
                    )}
                    {account.instagramUrl && (
                      <a
                        href={account.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-10 h-10 border border-foreground hover:bg-foreground hover:text-background transition-colors rounded-sm"
                        aria-label="Instagram"
                      >
                        <Instagram size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EVENT CALENDAR */}
      <section id="calendar" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="08"
            kicker="CALENDAR"
            title={["POND EVENT", "CALENDAR"]}
            subtitle="Upcoming events, trending schedules, Instagram BOOMs & fan-support activities for Pond Naravit."
          />
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-8 flex items-center gap-3">
            <span className="label-xs inline-block w-2 h-2 bg-green-500 rounded-full" />
            <span className="label-xs text-green-600">LIVE & UPDATED</span>
            <OutLink href="https://x.com/ppnaravit_home" className="ml-auto" variant="ghost">
              LATEST UPDATES
            </OutLink>
          </div>
        </Reveal>

        {/* FEATURED EVENTS */}
        <div className="mt-16 space-y-8">
          {events.map((event, idx) => (
            <Reveal key={event.id} delay={idx * 100}>
              <div className="editorial-card border border-foreground p-8 md:p-10">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="label-xs text-primary mb-2">EVENT</p>
                    <h3 className="display text-4xl md:text-5xl leading-[0.9]">{event.eventName}</h3>
                  </div>
                  <StatusBadge status={getEventStatus(event.date)} />
                </div>

                <div className="h-0.5 w-12 bg-primary my-6" />

                <div className="grid gap-8 md:grid-cols-2 mb-8">
                  <div>
                    <p className="label-xs text-muted-foreground mb-3">EVENT DETAILS</p>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="text-lg font-semibold">{event.date}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="text-lg">{event.location}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Event Time</p>
                        <div className="flex flex-col gap-2">
                          {('eventTimeItaly' in event && event.eventTimeItaly) ? (
                            <p className="text-base">
                              <span className="font-semibold">{(event as any).eventTimeItaly}</span> 🇮🇹
                            </p>
                          ) : null}
                          <p className="text-base">
                            <span className="font-semibold">{('eventTimeThailand' in event ? (event as any).eventTimeThailand : event.rounds?.[0]?.timeThailand) || ''}</span> 🇹🇭
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="label-xs text-muted-foreground mb-3">TRENDING INFORMATION</p>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Keyword</p>
                        <p className="text-lg font-mono font-semibold tracking-wide">{event.keyword}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Hashtag</p>
                        <p className="text-lg font-semibold">{event.hashtag}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Trending Starts</p>
                        <div className="flex flex-col gap-2">
                          {event.trendingStartItaly ? (
                            <p className="text-base">
                              <span className="font-semibold">{event.trendingStartItaly}</span> 🇮🇹
                            </p>
                          ) : null}
                          <p className="text-base">
                            <span className="font-semibold">{event.trendingStartThailand}</span> 🇹🇭
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {event.rounds && (
                  <div className="border-t border-foreground pt-8 mb-8">
                    <p className="label-xs text-primary mb-4">ROUNDS</p>
                    <div className="grid gap-4 md:grid-cols-2">
                      {event.rounds.map((r) => (
                        <div key={r.round} className="border border-foreground/30 p-4">
                          <p className="label-xs text-primary mb-2">ROUND {r.round}</p>
                          <p className="text-base">
                            <span className="font-semibold">{r.timeItaly}</span> 🇮🇹
                          </p>
                          <p className="text-base">
                            <span className="font-semibold">{r.timeThailand}</span> 🇹🇭
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {event.notes && (
                  <div className="bg-yellow-50 border border-yellow-300 rounded p-4 mb-6">
                    <p className="label-xs text-yellow-900 mb-2">⚠️ TRENDING REMINDER</p>
                    <p className="text-sm text-yellow-900">{event.notes}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <OutLink href={event.sourceUrl}>VIEW DETAILS</OutLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* INSTAGRAM BOOMS */}
        {instagramBooms.length > 0 && (
          <div className="mt-16">
            <Reveal>
              <h3 className="text-4xl md:text-5xl leading-[0.9] mb-8">
                <span className="text-primary">INSTAGRAM</span> BOOM
              </h3>
            </Reveal>

            <div className="space-y-6">
              {instagramBooms.map((boom) => (
                <Reveal key={boom.id} delay={100}>
                  <div className="editorial-card border-2 border-yellow-400 bg-yellow-50/50 p-8">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <p className="label-xs text-yellow-800 mb-2">INSTAGRAM BOOM</p>
                        <h4 className="text-2xl md:text-3xl font-semibold">{boom.title}</h4>
                      </div>
                      <StatusBadge status={getEventStatus(boom.date)} />
                    </div>

                    <div className="mt-4 space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Date & Time</p>
                        <p className="text-lg font-semibold">
                          {boom.date} · {boom.timeThailand} 🇹🇭
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Description</p>
                        <p className="text-base">{boom.description}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <OutLink href={boom.sourceUrl}>VIEW BOOM DETAILS</OutLink>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* VOTING CAMPAIGNS */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-4xl md:text-5xl leading-[0.9] mb-8">🗳️ Current Voting</h3>
          </Reveal>

          {votingCampaigns.length === 0 ? (
            <Reveal delay={80}>
              <div className="editorial-card border border-foreground/20 p-8 text-center">
                <p className="text-lg text-muted-foreground">No Ongoing Voting Currently</p>
                <p className="text-sm text-muted-foreground mt-2">
                  There are currently no active voting campaigns listed.
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="space-y-6">
              {votingCampaigns.map((vote) => (
                <Reveal key={vote.id}>
                  <div className="editorial-card border border-foreground p-8">
                    <h4 className="text-2xl font-semibold mb-4">{vote.title}</h4>
                    <p className="text-muted-foreground mb-4">{vote.description}</p>
                    <OutLink href={vote.votingUrl}>VOTE NOW</OutLink>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ROAD TO 800K VIEWS */}
      <section id="streaming-campaign" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="09"
            kicker="STREAMING"
            title={["STREAM TO", "1M VIEWS"]}
            subtitle={streamingCampaign.campaignSubtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Campaign Image */}
          <Reveal>
            <div className="editorial-card group border-2 border-foreground overflow-hidden bg-paper h-80">
              <img src={video1} alt="The Missing Sunshine" className="w-full h-full object-cover" />
            </div>
          </Reveal>

          {/* Campaign Details Card */}
          <Reveal delay={100}>
            <div className="editorial-card border-2 border-primary/30 p-8 bg-highlight/5 flex flex-col">
              {/* Status Badge */}
              <div className="flex items-center gap-2 mb-6">
                <span className="inline-block w-3 h-3 rounded-full bg-primary" />
                <span className="label-xs text-primary">STREAM TO 1M</span>
              </div>

              {/* Campaign Name */}
              <div className="mb-8">
                <h3 className="display text-4xl md:text-5xl leading-[0.9] text-primary mb-2">
                  {streamingCampaign.campaignName}
                </h3>
                <p className="text-lg text-muted-foreground">Official Pilot on GMMTV</p>
              </div>

              {/* Support Message */}
              <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                {streamingCampaign.supportMessage}
              </p>

              {/* Watch Button */}
              <a
                href={streamingCampaign.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-slide inline-flex items-center gap-3 px-6 py-4 bg-primary text-primary-foreground border border-primary hover:bg-primary/90 transition-colors duration-300 group mb-4"
              >
                <span className="flex-1">WATCH OFFICIAL PILOT</span>
                <ExternalLink size={18} className="arrow" />
              </a>

              <p className="label-xs text-muted-foreground text-center">
                {streamingCampaign.youtubeText}
              </p>

              {/* Badge */}
              <div className="mt-6 pt-6 border-t border-foreground/10 flex items-center justify-center gap-2">
                <span className="text-xl">🙇🏼‍♀️</span>
                <span className="text-xl">🧡</span>
                <p className="label-xs text-primary ml-2">{streamingCampaign.gmmtvText}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SUPPORT DASHBOARD */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="10"
            kicker="SUPPORT"
            title={["SUPPORT", "POND"]}
            subtitle="Campaign goals, missions and where to focus fan energy."
          />
        </Reveal>

        <div className="mt-12 grid gap-px border border-foreground bg-foreground md:grid-cols-3">
          {[
            ["20K+", "CAMPAIGN GOAL", "Target engagement for the current campaign push."],
            ["01", "ACTIVE MISSION", "One focused mission at a time — check the main account."],
            ["ALL PLATFORMS", "MEDIA SUPPORT", "Like, comment and repost across every platform."],
          ].map(([n, l, d]) => (
            <div key={l} className="bg-background p-8">
              <p className="display text-5xl leading-none text-primary md:text-6xl">{n}</p>
              <p className="label-xs mt-4">{l}</p>
              <p className="mt-3 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {[
            ["IMPORTANT HASHTAGS", "Use only the hashtags shared by the main account for each campaign day."],
            ["CURRENT MISSIONS", "Mission briefs are posted on @engagement4pond before every push."],
            ["FAN TASKS", "Short daily tasks: comment, repost, save, share."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="editorial-card h-full p-6">
                <p className="label-xs text-primary">{t}</p>
                <p className="mt-3 text-sm text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GUIDELINES */}
      <section id="guidelines" className="border-y border-foreground bg-paper">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead index="11" kicker="GUIDELINES" title={["ENGAGEMENT", "GUIDELINES"]} />
          </Reveal>

          <div className="mt-12 grid gap-px border border-foreground bg-foreground md:grid-cols-2">
            <div className="bg-background p-8">
              <p className="label-xs bg-primary px-2 py-1 text-primary-foreground inline-block">DO</p>
              <ul className="mt-6 flex flex-col gap-4">
                {[
                  "Meaningful engagement",
                  "Relevant comments",
                  "Share official content",
                  "Follow campaign hashtags",
                  "Support media coverage",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 border-b border-foreground/15 pb-4">
                    <Check className="mt-0.5 shrink-0 text-primary" size={18} />
                    <span className="text-base">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-foreground p-8 text-background">
              <p className="label-xs inline-block bg-background px-2 py-1 text-foreground">AVOID</p>
              <ul className="mt-6 flex flex-col gap-4">
                {[
                  "Spam",
                  "Repetitive comments",
                  "Off-topic hashtags",
                  "Negative replies",
                  "Excessive posting",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 border-b border-background/20 pb-4">
                    <Minus className="mt-0.5 shrink-0 opacity-60" size={18} />
                    <span className="text-base opacity-80">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SOV / MIV / EMV */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="12"
            kicker="EDUCATION"
            title={["UNDERSTANDING", "SOCIAL IMPACT"]}
            subtitle="Three terms brands use to measure the impact of fan engagement."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            ["SOV", "Share of Voice", "How much of the conversation around a topic or campaign belongs to Pond compared to others."],
            ["MIV", "Media Impact Value", "An estimated value placed on the media coverage and posts generated around a campaign."],
            ["EMV", "Engagement / Media Value", "The value of organic engagement — likes, comments, shares — created by fans."],
          ].map(([abbr, name, desc], i) => (
            <Reveal key={abbr} delay={i * 80}>
              <div className="editorial-card h-full p-8">
                <p className="display text-7xl leading-none">{abbr}</p>
                <div className="mt-4 h-0.5 w-12 bg-primary" />
                <p className="label-xs mt-4">{name}</p>
                <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <SectionHead
            index="13"
            kicker="CONTACT"
            title={["TALK", "TO US"]}
            subtitle="Questions, suggestions, feedback, or something you'd like to share?"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 grid border border-foreground bg-gradient-to-br from-primary/15 via-background to-background md:grid-cols-[1.2fr_0.8fr]">
            <div className="p-8 md:p-12">
              <span className="label-xs bg-highlight px-2 py-1 text-highlight-foreground">
                ANONYMOUS
              </span>
              <h3 className="mt-6 text-4xl leading-[0.9] md:text-6xl">
                ANONYMOUS QUESTIONS
                <br />& <span className="text-primary">FEEDBACK</span>
              </h3>
              <p className="mt-5 max-w-md text-base text-muted-foreground">
                Send an anonymous question, suggestion, message, or feedback to Engagement For Pond.
              </p>
              <OutLink href={TELLONYM_URL} className="mt-8">
                SEND MESSAGE
              </OutLink>
            </div>
            <div className="zoom-media border-t border-foreground md:border-l md:border-t-0">
              <img
                src={img8}
                alt=""
                width={1200}
                height={800}
                loading="lazy"
                className="h-40 w-full object-cover md:h-80"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-foreground bg-foreground text-background">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-10 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-[16vw] leading-[0.85] sm:text-7xl lg:text-8xl">
                ENGAGEMENT
                <br />
                FOR <span className="text-primary">POND</span>
              </h2>
              <p className="mt-6 max-w-sm text-sm opacity-70">
                A fan-support space dedicated to Pond Naravit.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                {[
                  ["POND OFFICIAL", "#official"],
                  ["ENGAGEMENT FOR POND", "#engagement"],
                  ["POND STYLE", "#style"],
                ].map(([l, h]) => (
                  <a key={l} href={h} className="label-xs hover:text-primary">
                    {l}
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                {[
                  ["FAN RESOURCES", "#resources"],
                  ["GENERATORS", "#generators"],
                  ["QUESTIONS & FEEDBACK", "#contact"],
                ].map(([l, h]) => (
                  <a key={l} href={h} className="label-xs hover:text-primary">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-6 border-t border-background/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <a
                href="https://x.com/engagement4pond"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Engagement For Pond on X"
                className="flex h-10 w-10 items-center justify-center border border-background/50 transition-colors hover:bg-primary"
              >
                <XIcon size={16} />
              </a>
              <a
                href="https://www.instagram.com/engagement_for_pond/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Engagement For Pond on Instagram"
                className="flex h-10 w-10 items-center justify-center border border-background/50 transition-colors hover:bg-primary"
              >
                <Instagram size={16} />
              </a>
            </div>
            <p className="label-xs opacity-70">Made with love for Pond Naravit.</p>
            <p className="label-xs text-primary">ENGAGEMENT4POND</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
