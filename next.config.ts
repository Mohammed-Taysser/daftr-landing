import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  agentRules: false,
  experimental: { globalNotFound: true, agentUpgrade: false },
};

// The dev server does not answer a folder of public/ with its index.html, as the built site does.
export default function nextConfig(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return config;

  return {
    ...config,
    output: undefined,
    rewrites: async () => ['/guide/', '/en/guide/'].map((source) => ({ source, destination: `${source}index.html` })),
  };
}
