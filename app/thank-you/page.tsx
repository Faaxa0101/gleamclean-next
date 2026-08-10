import type { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "Благодарим ви | GleamClean",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return <ThankYouClient />;
}
