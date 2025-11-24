/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  compiler: {
    // Enable styled-components support
    styledComponents: true,
  },
  images: {
    domains: ['localhost'], // Add your image domains here
  },
  // Add webpack configuration if needed
  webpack: (config, { isServer }) => {
    // Important: return the modified config
    return config;
  },
};

module.exports = nextConfig;
