import React from 'react';
import { AdminLocked } from '../admin/AdminLocked';

/** Defense in depth: the visual admin shell must not expose client-only mock actions. */
export const AdminLayout: React.FC<React.PropsWithChildren> = () => <AdminLocked />;
