import type { NextConfig } from 'next';
const config: NextConfig = { devIndicators: false, output: process.env.NEXT_PUBLIC_BASE_PATH ? 'export' : undefined, turbopack: { root: process.cwd() }, trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || '' };
export default config;
