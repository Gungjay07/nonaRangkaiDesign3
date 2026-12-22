import { PageTransition } from "@/components/layout/page-transition";

/* Re-mounts on every navigation; PageTransition decides whether to fade (not on the first load). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
