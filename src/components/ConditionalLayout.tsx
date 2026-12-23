"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalFeatures from "@/components/GlobalFeatures";

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Dashboard and portal pages use their own layout — no navbar/footer
  const isStandalone =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/portal") ||
    pathname.startsWith("/signin") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/print/") ||
    pathname.startsWith("/membership/register");

  if (isStandalone) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <GlobalFeatures />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
