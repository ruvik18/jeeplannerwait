import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Mission — JEEPlanner",
  description:
    "Our mission is to make JEE preparation clearer, smarter, and accessible for every aspirant.",
};

export default function MissionPage() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader active="mission" />

      <PageHero
        title="Our Mission"
        subtitle="What drives us · JEEPlanner"
        bannerText="Help every JEE aspirant plan better, revise smarter, and reach their rank — without the clutter."
      />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14 md:px-8 md:py-16">
        <article className="space-y-8 sm:space-y-12">
          <section>
            <h2 className="font-copernicus text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Introduction
            </h2>
            <div className="mt-4 space-y-4 font-dmsans text-[15px] leading-relaxed text-foreground/90 sm:mt-6 sm:text-base">
              <p>
                JEEPlanner is a free edutech platform for students preparing
                for JEE Main and Advanced. We help aspirants build personalised
                study schedules, track chapter weightage and performance, revise
                with notes and formulas, and estimate rank — all in one place.
              </p>
              <p>
                Too much of JEE prep still happens across scattered timetables,
                WhatsApp groups, and half-finished planners. JEEPlanner brings
                structure back to your preparation so you can focus on what
                actually moves your score.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-copernicus text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              What we believe
            </h2>
            <div className="mt-4 space-y-4 font-dmsans text-[15px] leading-relaxed text-foreground/90 sm:mt-6 sm:text-base">
              <p>
                Great preparation should feel clear, not overwhelming. We
                believe study tools should be calm, focused, and built for how
                students actually learn — not how apps want to sell subscriptions.
              </p>
              <p>JEEPlanner is built around a few simple ideas:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Every student deserves a planner that fits their syllabus,
                  pace, and weak areas.
                </li>
                <li>
                  Revision notes and formulas should be easy to reach when you
                  need them most.
                </li>
                <li>
                  Performance tracking should show what to study next — not
                  just what you already did.
                </li>
                <li>
                  Powerful JEE tools should stay free and work even when
                  you&apos;re offline.
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-copernicus text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Built for aspirants
            </h2>
            <div className="mt-4 space-y-4 font-dmsans text-[15px] leading-relaxed text-foreground/90 sm:mt-6 sm:text-base">
              <p>
                JEEPlanner is shaped by the students who use it. Early-access
                members help us understand what matters most — from smarter
                schedules and analytics to better notes, flashcards, and rank
                insights for Physics, Chemistry, and Maths.
              </p>
              <p>
                If you join the waitlist, you&apos;re not just signing up for a
                launch. You&apos;re helping define what the next version of
                JEEPlanner should become.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-copernicus text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Where we&apos;re headed
            </h2>
            <div className="mt-4 space-y-4 font-dmsans text-[15px] leading-relaxed text-foreground/90 sm:mt-6 sm:text-base">
              <p>
                Version 1.0 is focused on getting the fundamentals right: a
                cleaner study planner, sharper performance analytics, richer
                revision tools, and a experience that feels as considered as
                your preparation deserves.
              </p>
              <p>
                We&apos;re building with early supporters, refining quickly, and
                staying close to the community that started on{" "}
                <a
                  href="https://www.jeeplanner.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  jeeplanner.in
                </a>
                .
              </p>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
