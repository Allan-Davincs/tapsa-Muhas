import { RootLayout as PublicLayout } from "../src/components/layout/RootLayout";
import { NotFoundPage } from "../src/views/NotFoundPage";

export default function NotFound() {
  return (
    <PublicLayout>
      <NotFoundPage />
    </PublicLayout>
  );
}
