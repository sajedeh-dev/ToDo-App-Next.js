/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async redirects() {
    // Adding a task is a dialog now; keep old links working
    return [{ source: "/add-todo", destination: "/board", permanent: false }];
  },
};

module.exports = nextConfig;
