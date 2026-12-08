
/** @type {import('next').NextConfig} */

const appwriteUrl = new URL(
  process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1'
);

const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['node-appwrite'],
  },

  images: {
    remotePatterns: [
      {
        protocol: appwriteUrl.protocol.slice(0, -1),
        hostname: appwriteUrl.hostname,
        pathname: '/**',
      },
    ],
  },
  webpack(config, { isServer }) {
    if (isServer) {
      config.externals.push({
        'node-appwrite': 'commonjs node-appwrite',
        'node-appwrite/file': 'commonjs node-appwrite/file',
      });
    }

    return config;
  },
};

export default nextConfig;
