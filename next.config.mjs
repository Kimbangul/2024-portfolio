/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'kimbangul.github.io',
        port: '',
        pathname: '/cdn/**',
      },
      {
        protocol: 'https',
        hostname: 'velog.velcdn.com',
        port: '',
      },
    ],
    deviceSizes: [320, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [8, 16, 32, 48, 64, 96, 128, 256, 384],
  },

  // svg to component
  webpack(config, { isServer }) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });
    config.module.rules.push({
      test: /\.mp4$/,
      use: [
        {
          loader: 'file-loader',
          options: {
            name: '[name].[ext]',
            outputPath: 'video',
          },
        },
      ],
    });
    // Node 21+는 전역 navigator가 있어 lottie-web이 서버에서 브라우저 코드를 실행함(document is not defined).
    // lottie-react는 클라이언트 effect에서만 lottie-web을 쓰므로 서버 번들에서는 빈 모듈로 대체.
    if (isServer) {
      config.resolve.alias = { ...config.resolve.alias, 'lottie-web': false };
    }
    return config;
  },
};

export default nextConfig;
