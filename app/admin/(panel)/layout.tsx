import type { Metadata } from "next";
import { AdminLocked } from "../../../src/components/admin/AdminLocked";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  void children;
  return <AdminLocked />;
}
