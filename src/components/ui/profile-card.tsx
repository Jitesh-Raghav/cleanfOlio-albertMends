"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Clock, Copy, Globe, Mail, MapPin, Zap } from "lucide-react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";

interface ProfileCardProps {
  name?: string;
  role?: string;
  email?: string;
  avatarSrc?: string;
  statusText?: string;
  statusColor?: string;
  glowText?: string;
  /** IANA zone used for the clock, UTC offset and day strip. */
  timeZone?: string;
  /** Short label for the zone, e.g. "IST". */
  timeZoneAbbr?: string;
  location?: string;
  socialUrl?: string;
  /** Hours (0-24) shaded as active on the day strip. */
  workingHours?: [number, number];
  className?: string;
}

type ZoneReading = {
  /** Minutes elapsed since midnight in the target zone. */
  minutesOfDay: number;
  /** Zone offset from UTC, in minutes east. */
  offsetMinutes: number;
  time: string;
  weekday: string;
};

function readZone(timeZone: string, at: Date): ZoneReading | null {
  try {
    const parts: Record<string, string> = {};
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    for (const part of formatter.formatToParts(at)) {
      parts[part.type] = part.value;
    }

    const hour = Number(parts.hour);
    const minute = Number(parts.minute);

    // Reading the wall clock back as if it were UTC reveals the zone's offset.
    const asUtc = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      hour,
      minute,
      Number(parts.second)
    );

    return {
      minutesOfDay: hour * 60 + minute,
      offsetMinutes: Math.round((asUtc - at.getTime()) / 60_000),
      time: new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(at),
      weekday: parts.weekday ?? "",
    };
  } catch {
    return null;
  }
}

function formatUtcOffset(minutes: number) {
  const sign = minutes < 0 ? "-" : "+";
  const abs = Math.abs(minutes);
  const hours = String(Math.floor(abs / 60)).padStart(2, "0");
  return `UTC${sign}${hours}:${String(abs % 60).padStart(2, "0")}`;
}

function formatZoneDelta(minutes: number) {
  if (minutes === 0) return "Same timezone as you";

  const abs = Math.abs(minutes);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  const span = [hours ? `${hours}h` : null, mins ? `${mins}m` : null]
    .filter(Boolean)
    .join(" ");

  return `${span} ${minutes > 0 ? "ahead of" : "behind"} you`;
}

function formatHour(hour: number) {
  const normalized = ((hour % 24) + 24) % 24;
  const suffix = normalized < 12 ? "am" : "pm";
  return `${normalized % 12 || 12}${suffix}`;
}

export default function ProfileCard({
  name = "Jitesh Raghav",
  role = "Engineering @ Western Union",
  email = "jkr18042001@gmail.com",
  avatarSrc = "/me.png",
  statusText = "Available for work",
  statusColor = "bg-emerald-500",
  glowText = "Currently building & writing",
  timeZone = "Asia/Kolkata",
  timeZoneAbbr = "IST",
  location = "India",
  socialUrl = "https://linktr.ee/Jitessh",
  workingHours = [10, 19],
  className,
}: ProfileCardProps) {
  const [copied, setCopied] = useState(false);
  // Time-dependent values resolve after mount so server and client markup agree.
  const [zone, setZone] = useState<ZoneReading | null>(null);
  const [zoneDelta, setZoneDelta] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const reading = readZone(timeZone, now);
      setZone(reading);
      setZoneDelta(
        reading
          ? formatZoneDelta(reading.offsetMinutes + now.getTimezoneOffset())
          : null
      );
    };

    tick();
    const interval = window.setInterval(tick, 30_000);
    return () => window.clearInterval(interval);
  }, [timeZone]);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the email button below still works.
    }
  };

  const [dayStart, dayEnd] = workingHours;
  const bandLeft = (dayStart / 24) * 100;
  const bandWidth = Math.max(0, ((dayEnd - dayStart) / 24) * 100);
  const dayProgress = zone ? (zone.minutesOfDay / 1440) * 100 : null;
  const awake =
    zone !== null &&
    zone.minutesOfDay >= dayStart * 60 &&
    zone.minutesOfDay < dayEnd * 60;

  const details = [
    {
      icon: Globe,
      label: "Timezone",
      value: zone
        ? `${timeZoneAbbr} · ${formatUtcOffset(zone.offsetMinutes)}`
        : timeZoneAbbr,
      hint: zoneDelta,
    },
    {
      icon: MapPin,
      label: "Based in",
      value: location,
      hint: "Remote friendly",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("relative w-full", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 -bottom-7 top-[74%] rounded-[24px] border border-emerald-500/40 bg-emerald-500/10 shadow-[0_28px_60px_-26px_rgba(16,185,129,0.35)] sm:inset-x-4 sm:-bottom-8 sm:rounded-[28px]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-7 flex h-7 items-center justify-center gap-1.5 px-4 text-center text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-700 sm:-bottom-8 sm:h-8 sm:gap-2 sm:px-6 sm:text-[11px] sm:tracking-[0.18em] dark:text-emerald-300"
      >
        <Zap className="size-3 shrink-0 sm:size-3.5" />
        <span className="truncate">{glowText}</span>
      </div>

      <Card className="relative z-10 overflow-hidden rounded-[24px] border border-border/60 bg-[radial-gradient(120%_120%_at_30%_10%,#ffffff_0%,#f6f6f7_60%,#efeff1_100%)] text-foreground shadow-xl sm:rounded-[28px] dark:border-white/10 dark:bg-[radial-gradient(120%_120%_at_30%_10%,#1c1c1e_0%,#121213_60%,#0c0c0d_100%)]">
        <CardContent className="p-4 text-foreground sm:p-6">
          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex min-w-0 items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:text-[11px] sm:tracking-[0.18em]">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-block size-1.5 shrink-0 animate-pulse rounded-full sm:size-2",
                    statusColor
                  )}
                />
                <span className="truncate">{statusText}</span>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-full ring-1 ring-border sm:size-14 dark:ring-white/15">
                  <Image
                    src={avatarSrc}
                    alt={`${name} avatar`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-tight tracking-tight sm:truncate sm:text-2xl">
                    {name}
                  </h3>
                  <p className="mt-0.5 text-xs leading-snug text-muted-foreground sm:truncate sm:text-sm">
                    {role}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={socialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scan for socials on Linktree"
              title="Scan for socials..."
              className="group flex shrink-0 flex-col items-center justify-center"
            >
              <span className="rounded-xl border border-emerald-500/40 bg-emerald-950 p-1 shadow-[0_10px_28px_-16px_rgba(16,185,129,0.55)] transition-transform group-hover:-translate-y-0.5 sm:rounded-2xl sm:p-1.5">
                <QRCodeSVG
                  value={socialUrl}
                  size={64}
                  bgColor="transparent"
                  fgColor="#6ee7b7"
                  level="M"
                  marginSize={0}
                  className="block size-11 sm:size-14"
                />
              </span>
            </a>
          </div>

          <dl className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-border/60 pt-3 sm:mt-4 sm:gap-x-6 sm:pt-3.5 dark:border-white/10">
            {details.map(({ icon: Icon, label, value, hint }) => (
              <div key={label} className="min-w-0">
                <dt className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:tracking-[0.16em]">
                  <Icon className="size-3 shrink-0" />
                  {label}
                </dt>
                <dd className="mt-1 break-words text-[13px] font-medium leading-snug sm:text-sm">
                  {value}
                </dd>
                {hint ? (
                  <p
                    className="mt-0.5 text-[10px] leading-snug text-muted-foreground sm:text-[11px]"
                    suppressHydrationWarning
                  >
                    {hint}
                  </p>
                ) : null}
              </div>
            ))}
          </dl>

          <div className="mt-3.5 sm:mt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3 shrink-0" />
                My day
              </span>
              <span
                className="inline-flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 tabular-nums"
                suppressHydrationWarning
              >
                <span>{awake ? "Awake" : "Off the clock"}</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span>{zone ? `${zone.weekday} ${zone.time}` : "--:--"}</span>
              </span>
            </div>

            <div className="relative mt-2 h-2.5">
              <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-foreground/10 dark:bg-white/10">
                <div
                  className="absolute inset-y-0 rounded-full bg-emerald-500/40"
                  style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }}
                />
              </div>

              {dayProgress !== null ? (
                <div
                  aria-hidden="true"
                  className="absolute top-0 h-2.5 w-[2px] -translate-x-1/2 rounded-full bg-foreground"
                  style={{ left: `${dayProgress}%` }}
                />
              ) : null}
            </div>

            <p className="mt-1.5 text-[10px] text-muted-foreground sm:text-[11px]">
              Usually online {formatHour(dayStart)} – {formatHour(dayEnd)}{" "}
              {timeZoneAbbr}
            </p>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
            <Button
              asChild
              className="h-10 justify-center gap-2 rounded-xl px-2.5 text-xs sm:h-11 sm:justify-start sm:gap-3 sm:rounded-2xl sm:px-4 sm:text-sm"
            >
              <a href={`mailto:${email}`}>
                <Mail className="size-3.5 sm:size-4" />
                Hire me
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopy}
              aria-label={`Copy email address ${email}`}
              className="h-10 justify-center gap-2 rounded-xl border-border/70 bg-transparent px-2.5 text-xs hover:bg-foreground/5 sm:h-11 sm:justify-start sm:gap-3 sm:rounded-2xl sm:px-4 sm:text-sm dark:border-white/15 dark:hover:bg-white/10"
            >
              {copied ? (
                <Check className="size-3.5 text-emerald-500 sm:size-4" />
              ) : (
                <Copy className="size-3.5 sm:size-4" />
              )}
              <span className="truncate">{copied ? "Copied" : "Copy email"}</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
