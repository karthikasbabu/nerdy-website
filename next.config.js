/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
// next.config.js
module.exports = {
  poweredByHeader: false,
};
const path = require('path');

module.exports = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Obfuscate JavaScript filenames with content hashes
      config.output.filename = 'static/js/[name].[contenthash].js';
    }
    return config;
  },
};

module.exports = {
  async rewrites() {
    return [
      {
        source: '/robots.txt',
        destination: '/api/robots.txt',
      },
    ];
  },
};
