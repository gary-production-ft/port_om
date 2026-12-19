import { siteContent } from "@/content/content";
import type { NormalizedRepo } from "@/lib/repo-utils";
import { RepoIndex } from "./RepoIndex";
import { SectionHeading } from "./ui/SectionHeading";

interface AllRepositoriesSectionProps {
  repos: NormalizedRepo[];
  syncLabel: string;
  referenceNowMs: number;
}

export function AllRepositoriesSection({
  repos,
  syncLabel,
  referenceNowMs,
}: AllRepositoriesSectionProps) {
  const { allRepos } = siteContent;

  return (
    <section
      id="repositories"
      aria-labelledby="repositories-heading"
      data-section="repositories"
      className="site-section"
    >
      <div className="site-container">
        <SectionHeading
          index={allRepos.index}
          label={allRepos.heading}
          headline={allRepos.headline}
          subcopy={allRepos.subcopy}
          headingId="repositories-heading"
        />

        <RepoIndex
          repos={repos}
          syncLabel={syncLabel}
          referenceNowMs={referenceNowMs}
        />
      </div>
    </section>
  );
}
