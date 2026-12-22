/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/cv", destination: "/#experience", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/education", destination: "/#education", permanent: true },
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

module.exports = nextConfig;
