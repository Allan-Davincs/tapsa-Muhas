import { cache, type ReactNode } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AdminLayout } from '../../../src/components/layout/AdminLayout';
import { consoleGrantCookie, consoleLoginPath, createConsoleClient, hasConsoleAccess } from '../../../src/lib/adminAuth';

const sessionAllowed = cache(async () => {
  const jar = await cookies();
  const client = createConsoleClient({ getAll: () => jar.getAll() });
  return hasConsoleAccess(client, jar.get(consoleGrantCookie)?.value);
});

export default async function ConsolePanelLayout({ children }: { children: ReactNode }) {
  if (!await sessionAllowed()) redirect(consoleLoginPath);
  return <AdminLayout>{children}</AdminLayout>;
}