import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HabitStreak – Share habit streaks with accountability partners",
  description: "Track habits and automatically share progress with chosen accountability partners via text/email. Stay consistent with social accountability."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b14ce412-b47c-4161-9d64-cc88ed247e17"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
