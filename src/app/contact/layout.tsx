import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with IonCore Energy Inc. for research collaborations, technology partnerships, investment opportunities, or general inquiries. Located in Oshawa, Ontario.",
  openGraph: {
    title: "Contact IonCore Energy Inc.",
    description: "Get in touch for research collaborations, technology partnerships, investment opportunities, or general inquiries.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
