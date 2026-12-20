import type { PageBlocksState, StorefrontBlock } from "./types";

export class PageBlocksRegistry {
  private readonly state: PageBlocksState;

  constructor(pageId: string, initialBlocks: StorefrontBlock[] = []) {
    this.state = {
      pageId,
      draft: [...initialBlocks],
      published: [...initialBlocks],
      updatedAt: new Date().toISOString(),
    };
  }

  insertDraftBlock(block: StorefrontBlock, index?: number): StorefrontBlock[] {
    const target = index ?? this.state.draft.length;
    this.state.draft.splice(target, 0, block);
    this.state.updatedAt = new Date().toISOString();
    return this.getDraft();
  }

  publish(): PageBlocksState {
    this.state.published = this.state.draft.map((block) => ({ ...block }));
    this.state.updatedAt = new Date().toISOString();
    return {
      ...this.state,
      draft: this.getDraft(),
      published: this.getPublished(),
    };
  }

  discardDraft(): StorefrontBlock[] {
    this.state.draft = this.state.published.map((block) => ({ ...block }));
    this.state.updatedAt = new Date().toISOString();
    return this.getDraft();
  }

  getDraft(): StorefrontBlock[] {
    return this.state.draft.map((block) => ({ ...block }));
  }

  getPublished(): StorefrontBlock[] {
    return this.state.published.map((block) => ({ ...block }));
  }
}
