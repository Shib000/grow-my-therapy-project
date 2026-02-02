import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

// Single clean sans-serif family to closely mirror the Lilac template look
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds, PsyD | Anxiety & Trauma Therapist in Santa Monica, CA",
  description:
    "Dr. Maya Reynolds, PsyD is a licensed clinical psychologist in Santa Monica, CA specializing in anxiety, panic, trauma, burnout, and perfectionism. Offering in-person therapy and secure telehealth for adults across California using CBT, EMDR, mindfulness, and body-oriented approaches.",
  keywords:
    "therapist Santa Monica, anxiety therapist Santa Monica, trauma therapist Santa Monica, EMDR therapy Santa Monica, burnout therapist California, CBT therapist Santa Monica, licensed psychologist Santa Monica",
  openGraph: {
    title: "Dr. Maya Reynolds, PsyD | Anxiety & Trauma Therapist in Santa Monica, CA",
    description:
      "Evidence-based therapy for anxiety, panic, trauma, and burnout in Santa Monica, CA. In-person and online sessions for adults across California.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="font-sans antialiased bg-[#f7f1eb] text-[#1f2b21]">
        {children}
      </body>
    </html>
  );
}

