/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['better-sqlite3'],
  devIndicators: false,
};

// Sandbox preview only: let Next serve dev assets / HMR to the proxied preview origin.
// With BASE44_PREVIEW_MODE unset (or anything but "1") the app keeps its default behavior.
if (process.env.BASE44_PREVIEW_MODE === '1' && process.env.BASE44_PUBLIC_HOST_SUFFIX) {
  nextConfig.allowedDevOrigins = [`3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`];
}

export default nextConfig;
