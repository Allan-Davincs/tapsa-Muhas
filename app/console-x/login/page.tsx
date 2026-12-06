import { AdminLoginPage } from '../../../src/views/admin/AdminLoginPage';
import { getConsoleSetupIssues } from '../../../src/lib/adminAuth';

export default async function ConsoleLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <AdminLoginPage setupIssues={getConsoleSetupIssues()} error={error} />;
}