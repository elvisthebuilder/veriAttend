/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Make all app router pages dynamic (not static)
  // This prevents build errors when database is not available
  trailingSlash: true,
};

export default nextConfig;
