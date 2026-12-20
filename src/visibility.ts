import type { RequestContext, StorefrontBlock } from "./types";

export function isBlockVisible(block: StorefrontBlock, ctx: RequestContext): boolean {
  const rules = block.visibilityRules;
  if (!rules) return true;
  if (rules.minCartTotal !== undefined && ctx.cartTotal < rules.minCartTotal) return false;
  if (rules.maxCartTotal !== undefined && ctx.cartTotal > rules.maxCartTotal) return false;
  if (rules.utmSource && ctx.utmSource !== rules.utmSource) return false;
  return true;
}
