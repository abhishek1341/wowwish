import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Happy Birthday Zee | WowWish",
  description: "A little birthday surprise, made just for you.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
