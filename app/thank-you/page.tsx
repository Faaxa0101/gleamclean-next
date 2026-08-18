import type { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "Благодарим ви | GleamClean",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/thank-you",
  },
};

export default function ThankYouPage() {
  return <ThankYouClient />;
}
