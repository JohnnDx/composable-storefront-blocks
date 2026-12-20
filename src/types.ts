export type BlockLayout = "container" | "narrow" | "wide" | "full";
export type BlockPadding = "none" | "sm" | "md" | "lg" | "xl";

export interface VisibilityRule {
  minCartTotal?: number;
  maxCartTotal?: number;
  utmSource?: string;
}

export interface StorefrontBlock {
  id: string;
  type: "content_block" | "symbol_ref";
  name: string;
  html?: string;
  css?: string;
  symbolId?: string;
  layout: BlockLayout;
  paddingY: BlockPadding;
  bg: string;
  visibilityRules?: VisibilityRule;
}

export interface PageBlocksState {
  pageId: string;
  draft: StorefrontBlock[];
  published: StorefrontBlock[];
  updatedAt: string;
}

export interface RequestContext {
  cartTotal: number;
  utmSource?: string;
}
