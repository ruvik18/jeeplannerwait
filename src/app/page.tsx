import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WaitlistContent } from "@/components/waitlist-content";
import { WaitlistForm } from "@/components/waitlist-form";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader active="waitlist" />

      <PageHero
        title="JEEPlanner v1.0"
        subtitle="Early access · A premium workspace for JEE aspirants"
        bannerText="We're building something new. Join the early-access list and be the first to try the new JEEPlanner version and gain advantages!"
      />

      <main
        id="waitlist"
        className="mx-auto w-full max-w-xl flex-1 px-4 py-10 sm:px-6 sm:py-16 md:px-8 md:py-20"
      >
        <WaitlistForm />
        <WaitlistContent />
      </main>

      <SiteFooter />
    </div>
  );
}
