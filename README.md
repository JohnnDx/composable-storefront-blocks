# Composable Storefront Blocks

A clean TypeScript architecture pattern for building fast, headless e-commerce storefronts out of composable JSON blocks instead of rigid templates.

## Key Concepts

- **Declarative Block Schema**: Strongly typed section definitions (`layout`, `bg`, `paddingY`, `visibilityRules`).
- **Draft / Publish State Machine**: Atomic promotion of `blocksDraft` to `blocksPublished` with rollback.
- **Zero-Iframe Action Contract**: Standard `data-storefront-action` attributes decoupled from React rendering.

## Structure

```
src/
├── types.ts        # Core block & storefront contracts
├── registry.ts     # Draft/publish page state manager
└── visibility.ts   # Edge-friendly visibility rule evaluator
```

## License

MIT
