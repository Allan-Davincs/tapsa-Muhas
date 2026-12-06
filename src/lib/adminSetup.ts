const requiredServerSettings = [
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'R2_ACCOUNT_ID',
  'R2_ACCESS_KEY_ID',
  'R2_SECRET_ACCESS_KEY',
  'R2_BUCKET_NAME',
] as const;

export function getAdminSetupStatus() {
  const missingSettings = requiredServerSettings.filter((key) => !process.env[key]);
  const authEnabled = process.env.TAPSA_ADMIN_AUTH_ENABLED === 'true';
  return {
    missingSettings,
    authEnabled,
    // Credentials alone never grant access. A trusted session and role check must be implemented first.
    locked: true as const,
  };
}
