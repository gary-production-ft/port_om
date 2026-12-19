import { AboutSection } from "@/components/AboutSection";
import { AllRepositoriesSection } from "@/components/AllRepositoriesSection";
import { BeyondCodeSection } from "@/components/BeyondCodeSection";
import { ContactSection } from "@/components/ContactSection";
import { CurrentlySection } from "@/components/CurrentlySection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { SelectedWorksSection } from "@/components/SelectedWorksSection";
import { getRepos } from "@/lib/github";
import { formatRelativeTime } from "@/lib/repo-utils";

export default async function HomePage() {
  const { repos, featured, syncedAt, referenceNowMs, source } = await getRepos();
  const relative = formatRelativeTime(syncedAt, referenceNowMs);
  const syncLabel =
    source === "live"
      ? `Synced from GitHub · ${relative}`
      : `Synced from GitHub snapshot · ${relative}`;

  return (
    <>
      <Header syncLabel={syncLabel} />
      <main id="main-content" className="flex-1">
        <HeroSection syncLabel={syncLabel} />
        <AboutSection />
        <SelectedWorksSection repos={featured} />
        <AllRepositoriesSection
          repos={repos}
          syncLabel={syncLabel}
          referenceNowMs={referenceNowMs}
        />
        <BeyondCodeSection />
        <CurrentlySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
