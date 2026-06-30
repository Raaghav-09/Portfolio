import { motion } from "framer-motion";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";
import { HiArrowUpRight } from "react-icons/hi2";
import type { ComponentType } from "react";
import { portfolio } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { slideUp, viewport } from "@/lib/animations";

// Icon + display metadata for each platform.
// This is UI mapping (not personal data) so it lives here, not in portfolio.ts.
const PLATFORM_META: Record<
  string,
  {
    displayName: string;
    Icon: ComponentType<{ size?: number }>;
    statLabels: Record<string, string>;
  }
> = {
  leetcode: {
    displayName: "LeetCode",
    Icon: SiLeetcode,
    statLabels: {
      problemsSolved: "Problems Solved",
      contestRating: "Contest Rating",
      globalRank: "Global Rank",
    },
  },
  codeforces: {
    displayName: "Codeforces",
    Icon: SiCodeforces,
    statLabels: {
      currentRating: "Current Rating",
      maxRating: "Max Rating",
      rank: "Rank",
    },
  },
  codechef: {
    displayName: "CodeChef",
    Icon: SiCodechef,
    statLabels: {
      rating: "Rating",
      stars: "Stars",
      division: "Division",
    },
  },
};

export function CodingProfiles() {
  const { codingProfiles, sections } = portfolio;
  const entries = Object.entries(codingProfiles) as [
    keyof typeof codingProfiles,
    (typeof codingProfiles)[keyof typeof codingProfiles],
  ][];

  return (
    <section id="profiles" className="relative px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={sections.profiles.eyebrow}
          title={sections.profiles.title}
          description={sections.profiles.description}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {entries.map(([key, profile], idx) => {
            const meta = PLATFORM_META[key];
            if (!meta) return null;
            const { displayName, Icon, statLabels } = meta;
            const stats = Object.entries(profile.stats) as [string, string][];

            return (
              <motion.a
                key={key}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={slideUp}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                transition={{ delay: idx * 0.1 } as never}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl p-8 glass-card transition-shadow hover:shadow-[0_30px_80px_-30px_oklch(0.55_0.22_350/0.5)]"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "oklch(0.55 0.22 350 / 0.5)" }}
                />

                <div className="relative flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-card text-accent">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{displayName}</h3>
                      <p className="text-sm text-muted-foreground">@{profile.handle}</p>
                    </div>
                  </div>
                  <HiArrowUpRight
                    className="text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    size={20}
                  />
                </div>

                <dl className="relative mt-8 space-y-3 border-t border-border pt-6">
                  {stats.map(([field, value]) => (
                    <div key={field} className="flex items-center justify-between">
                      <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                        {statLabels[field] ?? field}
                      </dt>
                      <dd className="font-display text-base font-semibold text-foreground">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
