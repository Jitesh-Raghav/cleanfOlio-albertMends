import { ContributionDay, Gitmap } from "@/components/ui/gitmap";
import { GithubContributionScroll } from "@/components/github-contribution-scroll";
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

  return (
    <section id="github-activity" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Open source activity</h2>
          <p className="text-sm text-muted-foreground">
            {contributionCount.toLocaleString()} contributions in the last year.
          </p>
        </div>
        <Link
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-sm font-medium underline-offset-4 hover:underline"
        >
          View GitHub
        </Link>
      </div>
      <GithubContributionScroll>
        <Gitmap
          contributions={contributions}
          from={from}
          to={to}
          colors={GITHUB_COLORS}
          cellSize={10}
          cellGap={3}
          className="mx-auto w-max min-w-[700px]"
        />
      </GithubContributionScroll>
    </section>
  );
}
