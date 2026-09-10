"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Zap,
} from "lucide-react";
import Image from "next/image";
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
  focus?: string;
  replyTime?: string;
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
  focus = "Backend & distributed systems",
  replyTime = "Usually within a day",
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
    { icon: MapPin, label: "Based in", value: location, hint: "Remote friendly" },
    { icon: Layers, label: "Focus", value: focus, hint: null },
    { icon: MessageCircle, label: "Replies", value: replyTime, hint: null },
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
        className="pointer-events-none absolute inset-x-4 -bottom-8 top-[72%] rounded-[28px] border border-emerald-500/40 bg-emerald-500/10 shadow-[0_28px_60px_-26px_rgba(16,185,129,0.35)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-8 flex h-8 items-center justify-center gap-2 px-6 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700 sm:text-[11px] sm:tracking-[0.18em] dark:text-emerald-300"
      >
        <Zap className="size-3.5 shrink-0" />
        <span className="truncate">{glowText}</span>
      </div>

      <Card className="relative z-10 overflow-hidden rounded-[28px] border border-border/60 bg-[radial-gradient(120%_120%_at_30%_10%,#ffffff_0%,#f6f6f7_60%,#efeff1_100%)] text-foreground shadow-xl dark:border-white/10 dark:bg-[radial-gradient(120%_120%_at_30%_10%,#1c1c1e_0%,#121213_60%,#0c0c0d_100%)]">
        <CardContent className="p-6 text-foreground sm:p-8">
          <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <div className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block size-2 shrink-0 animate-pulse rounded-full",
                  statusColor
                )}
              />
              <span className="truncate">{statusText}</span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <Clock className="size-3.5" />
              <span className="tabular-nums" suppressHydrationWarning>
                {zone ? `${zone.weekday} ${zone.time}` : "--:--"}
              </span>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-full ring-1 ring-border dark:ring-white/15">
              <Image
                src={avatarSrc}
                alt={`${name} avatar`}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">
                {name}
              </h3>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">
                {role}
              </p>
            </div>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border/60 pt-6 dark:border-white/10">
            {details.map(({ icon: Icon, label, value, hint }) => (
              <div key={label} className="min-w-0">
                <dt className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  <Icon className="size-3 shrink-0" />
                  {label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug">
                  {value}
                </dd>
                {hint ? (
                  <p
                    className="mt-0.5 text-[11px] leading-snug text-muted-foreground"
                    suppressHydrationWarning
                  >
                    {hint}
                  </p>
                ) : null}
              </div>
            ))}
          </dl>

          <div className="mt-7">
            <div className="flex items-baseline justify-between gap-3 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              <span>My day</span>
              <span suppressHydrationWarning>
                {awake ? "Awake" : "Off the clock"}
              </span>
            </div>

            <div className="relative mt-2.5 h-3">
              <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-foreground/10 dark:bg-white/10">
                <div
                  className="absolute inset-y-0 rounded-full bg-emerald-500/40"
                  style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }}
                />
              </div>

              {dayProgress !== null ? (
                <div
                  aria-hidden="true"
                  className="absolute top-0 h-3 w-[2px] -translate-x-1/2 rounded-full bg-foreground"
                  style={{ left: `${dayProgress}%` }}
                />
              ) : null}
            </div>

            <p className="mt-2 text-[11px] text-muted-foreground">
              Usually online {formatHour(dayStart)} – {formatHour(dayEnd)}{" "}
              {timeZoneAbbr}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              asChild
              className="h-12 justify-start gap-3 rounded-2xl px-4 text-sm"
            >
              <a href={`mailto:${email}`}>
                <Mail className="size-4" />
                Hire me
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopy}
              aria-label={`Copy email address ${email}`}
              className="h-12 justify-start gap-3 rounded-2xl border-border/70 bg-transparent px-4 text-sm hover:bg-foreground/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              {copied ? (
                <Check className="size-4 text-emerald-500" />
              ) : (
                <Copy className="size-4" />
              )}
              {copied ? "Copied" : "Copy email"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
