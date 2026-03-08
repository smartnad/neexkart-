import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | NeexkartX - Initialize Your Project",
    description: "Ready to build your product? Connect with NeexkartX via WhatsApp or Email.",
};

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
