import type { Metadata } from "next";
import { copernicus, dmSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "JEEPlanner — Join the Waitlist",
  description:
    "Free JEE study planner for Main & Advanced. Join the waitlist for early access to the new JEEPlanner.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${copernicus.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
