type PortfolioEnvironment = {
  vercelEnv?: string;
  nodeEnv?: string;
  vercel?: string;
  localPreview?: string;
};

/** Fail closed on production and unknown hosted environments. */
export function canViewPortfolio(env: PortfolioEnvironment): boolean {
  if (env.vercelEnv === 'production') return false;
  if (env.vercelEnv === 'preview') return true;
  if (env.vercel === '1') return false;
  return env.nodeEnv === 'development' || env.localPreview === '1';
}
