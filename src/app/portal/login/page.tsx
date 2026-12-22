"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Portal login is now handled by the main /signin page
export default function PortalLoginRedirect() {
  const router = useRouter();
  useEffect(() => { router.replace("/signin"); }, [router]);
  return null;
}
