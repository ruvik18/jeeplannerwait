import Link from "next/link";

const benefits = [
  "First access to JEEPlanner v1.0 before public launch",
  "Early-adopter perks on the new version of our premium study tools",
  "A say in features for JEE Main & Advanced prep — Physics, Chemistry, and Maths",
];

const tools = [
  "Personalised JEE study schedules",
  "Performance analytics and chapter weightage tracking",
  "Short notes, full notes, and formula flashcards",
  "JEE rank predictor and revision support",
];

export function WaitlistContent() {
  return (
    <section className="mt-12 border-t border-border/70 pt-10 sm:mt-20 sm:pt-16">
      <h2 className="font-copernicus text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
        What early access includes
      </h2>
      <ul className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
        {benefits.map((benefit) => (
          <li
            key={benefit}
            className="font-dmsans text-[15px] leading-relaxed text-foreground/85 sm:text-base"
          >
            {benefit}
          </li>
        ))}
      </ul>

      <div className="mt-10 space-y-4 sm:mt-16">
        <h3 className="font-copernicus text-xl font-medium tracking-tight text-foreground sm:text-2xl">
          What JEEPlanner helps you do
        </h3>
        <p className="font-dmsans text-[15px] leading-relaxed text-foreground/85 sm:text-base">
          JEEPlanner is a premium edutech platform for JEE aspirants — built to
          help you plan smarter, revise faster, and stay on track for Main and
          Advanced.
        </p>
        <ul className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
          {tools.map((tool) => (
            <li
              key={tool}
              className="font-dmsans text-[15px] leading-relaxed text-foreground/85 sm:text-base"
            >
              {tool}
            </li>
          ))}
        </ul>
        <p className="font-dmsans text-[15px] leading-relaxed text-foreground/85 sm:text-base">
          Explore the current platform at{" "}
          <a
            href="https://www.jeeplanner.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            jeeplanner.in
          </a>
          , or read more on the{" "}
          <Link
            href="/mission"
            className="font-medium text-foreground underline underline-offset-4"
          >
            mission page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
