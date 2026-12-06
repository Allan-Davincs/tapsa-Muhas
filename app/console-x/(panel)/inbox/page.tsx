import { AdminWorkspace } from '../../../../src/views/admin/AdminWorkspace';

export default async function Page({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind } = await searchParams;
  return <AdminWorkspace key={kind === 'resource-request' ? kind : 'all'} screen="inbox" initialSubmission={kind === 'resource-request' ? kind : undefined} />;
}