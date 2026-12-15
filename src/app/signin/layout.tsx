export default function SignInLayout({ children }: { children: React.ReactNode }) {
  // Sign in page has its own full-screen layout — no shared navbar/footer
  return <>{children}</>;
}
