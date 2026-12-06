import { NextResponse } from 'next/server';
import { publicResources } from '../../../../src/lib/portal/public';

export const dynamic = 'force-dynamic';
export async function GET() {
  return NextResponse.json(await publicResources(), { headers:{'Cache-Control':'no-store'} });
}