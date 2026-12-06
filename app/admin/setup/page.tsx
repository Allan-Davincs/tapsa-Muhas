import type { Metadata } from 'next';
import { AdminLocked } from '../../../src/components/admin/AdminLocked';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Admin Setup Required',
  robots: { index: false, follow: false },
};

export default function AdminSetupPage() {
  return <AdminLocked />;
}
