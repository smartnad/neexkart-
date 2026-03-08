import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | NeexkartX",
    description: "Learn about NeexkartX, a premium development agency...",
};

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
