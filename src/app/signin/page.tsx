"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SignInPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to member portal login
    router.replace("/portal/login");
  }, [router]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)",
      display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "white", fontSize: "0.875rem" }}>Redirecting...</div>
    </div>
  );
}
