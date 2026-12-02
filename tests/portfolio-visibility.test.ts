import assert from 'node:assert/strict';
import test from 'node:test';
import { canViewPortfolio } from '../src/lib/portfolio-visibility';

test('production stays blocked even with development or local-preview overrides', () => {
  for (const nodeEnv of ['production', 'development']) {
    assert.equal(canViewPortfolio({ vercelEnv: 'production', nodeEnv, localPreview: '1' }), false);
  }
});
test('only Vercel preview deployments expose the portfolio on Vercel', () => {
  assert.equal(canViewPortfolio({ vercel: '1', vercelEnv: 'preview', nodeEnv: 'production' }), true);
  assert.equal(canViewPortfolio({ vercel: '1', localPreview: '1', nodeEnv: 'development' }), false);
});
test('local development and explicitly enabled local builds are visible', () => {
  assert.equal(canViewPortfolio({ nodeEnv: 'development' }), true);
  assert.equal(canViewPortfolio({ nodeEnv: 'production', localPreview: '1' }), true);
  assert.equal(canViewPortfolio({ nodeEnv: 'production' }), false);
  assert.equal(canViewPortfolio({}), false);
});
