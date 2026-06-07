import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meeting Efficiency Analyzer — Optimize Your Team Meetings",
  description: "Analyze meeting patterns, duration vs outcomes, and participant engagement to cut waste and boost productivity."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9d9b8f21-1ddb-4d1c-80e1-71580cd669a3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
