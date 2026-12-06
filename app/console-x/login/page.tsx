import { AdminLoginPage } from '../../../src/views/admin/AdminLoginPage';
import { isConsoleConfigured } from '../../../src/lib/adminAuth';

export default async function ConsoleLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <AdminLoginPage enabled={isConsoleConfigured()} error={error} />;
}