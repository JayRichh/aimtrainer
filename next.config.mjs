/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disables the image optimisation endpoint, the target of the open critical Next advisories on 14.x.
  images: { unoptimized: true },
};

export default nextConfig;
