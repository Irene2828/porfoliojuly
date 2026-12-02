type PortfolioEnvironment = {
  vercelEnv?: string;
  nodeEnv?: string;
  vercel?: string;
  localPreview?: string;
};

/**
 * Opened by Iryna (2026-12-02): the holding page is retired and the
 * portfolio serves in every environment, production included. The
 * middleware still stamps X-Robots-Tag: noindex, nofollow on every
 * response — live for anyone with the link, not indexed, until she
 * says otherwise.
 */
export function canViewPortfolio(_env: PortfolioEnvironment): boolean {
  return true;
}
