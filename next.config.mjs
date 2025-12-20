/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
        port: '',
        pathname: '/api/portraits/**',
      },
      {
        protocol: 'https',
        hostname: 'www.themealdb.com',
        port: '',
        pathname: '/images/media/meals/**',
      },
    ],
  },
   async redirects() {
    return [
      
      {
        source: '/about',
        destination: '/',
        permanent: true,
      },
    ]
  }
};

export default nextConfig;
