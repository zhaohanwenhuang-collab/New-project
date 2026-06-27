type CloudflareEnv = {
  UPLOADS: R2Bucket;
  R2_PUBLIC_URL?: string;
  DATABASE_URL: string;
  AUTH_SECRET: string;
  AUTH_URL: string;
  NEXT_PUBLIC_SITE_URL: string;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
};
