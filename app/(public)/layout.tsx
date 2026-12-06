import { RootLayout as PublicLayout } from "../../src/components/layout/RootLayout";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PublicLayout>{children}</PublicLayout>;
}
