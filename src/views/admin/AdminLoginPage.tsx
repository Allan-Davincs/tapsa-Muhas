import { AdminLocked } from '../../components/admin/AdminLocked';

/** Login stays unavailable until a trusted server-side auth provider is configured. */
export const AdminLoginPage = () => <AdminLocked />;
