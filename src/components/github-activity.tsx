import { ContributionDay, Gitmap } from "@/components/ui/gitmap";
import { GithubContributionScroll } from "@/components/github-contribution-scroll";
import { CountUp } from "@/components/site/count-up";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const GITHUB_USERNAME = "Jitesh-Raghav";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const CONTRIBUTIONS_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

const GITHUB_COLORS = {
  empty: "var(--gitmap-empty)",
  level1: "var(--gitmap-level-1)",
  level2: "var(--gitmap-level-2)",
  level3: "var(--gitmap-level-3)",
  level4: "var(--gitmap-level-4)",
};

function getDateRange() {
  const to = new Date();
  const from = new Date(to);
  from.setDate(from.getDate() - 364);
  return { from, to };
}

async function getContributions(): Promise<ContributionDay[]> {
  try {
    const response = await fetch(CONTRIBUTIONS_URL, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) return [];

    const data = (await response.json()) as {
      contributions?: ContributionDay[];
    };

    return data.contributions ?? [];
  } catch {
    return [];
  }
}

export async function GithubActivity() {
  const contributions = await getContributions();
  const { from, to } = getDateRange();
  const contributionCount = contributions.reduce(
    (total, day) => total + day.count,
    0
  );
  const activeDays = contributions.filter((day) => day.count > 0).length;

  return (
    <div id="github-activity" className="rounded-[1.75rem] border border-border/70 bg-card p-2">
      <div className="flex flex-wrap items-end justify-between gap-6 px-4 pb-6 pt-5 sm:px-6 sm:pt-6">
        {contributionCount > 0 ? (
        <dl className="flex gap-10 sm:gap-14">
          <div>
            <dt className="eyebrow">Contributions · last year</dt>
            <dd className="mt-2 font-display text-5xl font-medium tracking-[-0.04em] sm:text-6xl">
              <CountUp value={contributionCount} />
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Active days</dt>
            <dd className="mt-2 font-display text-5xl font-medium tracking-[-0.04em] text-muted-foreground sm:text-6xl">
              <CountUp value={activeDays} />
            </dd>
          </div>
        </dl>
        ) : (
          <p className="max-w-sm text-sm text-muted-foreground">
            Live contribution data is taking a breather. The full history is on GitHub.
          </p>
        )}
        <Link
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-foreground/[0.04]"
        >
          @{GITHUB_USERNAME}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <GithubContributionScroll>
        <Gitmap
          contributions={contributions}
          from={from}
          to={to}
          colors={GITHUB_COLORS}
          cellSize={12}
          cellGap={3}
          className="mx-auto w-max min-w-[760px]"
        />
      </GithubContributionScroll>
    </div>
  );
}
