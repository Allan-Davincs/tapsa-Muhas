import 'server-only';

import { cookies } from 'next/headers';
import { consoleGrantCookie, createConsoleClient, verifyConsoleIdentity } from '../adminAuth';

export async function portalOperator() {
  const jar=await cookies();
  const client=createConsoleClient({getAll:()=>jar.getAll()});
  return verifyConsoleIdentity(client,jar.get(consoleGrantCookie)?.value);
}