import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IntroExperience } from "@/components/IntroExperience";
import { MotionBootstrap } from "@/components/MotionBootstrap";
import "./globals.css";

export const metadata: Metadata = {
  title: "STORYFLIX",
  description: "A cinematic birthday storytelling experience."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="grain" aria-hidden="true" />
        <div className="cinematic-ambient" aria-hidden="true" />
        <IntroExperience />
        <MotionBootstrap />
        {children}
      </body>
    </html>
  );
}
