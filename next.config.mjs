/** @type {import('next').NextConfig} */
const nextConfig = {
  // The maps call these APIs from the browser, so the keys end up in the built
  // site. Restrict each key to the site's domain in the provider's dashboard.
  env: {
    LOCATION_API: process.env.LOCATION_API,
    MAP_API: process.env.MAP_API,
    MAPPLS_API: process.env.MAPPLS_API,
  },
};

export default nextConfig;
