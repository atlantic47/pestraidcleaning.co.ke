import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Free Cleaning Quote in Nairobi",
  description:
    "Book professional cleaning in Nairobi. Call or WhatsApp 0710 907 628 (open 24 hours) or email sales@pestraid.co.ke. Pestraid Cleaning is a Pestraid Kenya service.",
  alternates: { canonical: "https://pestraidcleaning.co.ke/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
