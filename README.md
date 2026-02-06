# react-router typegen bug reproduction

Minimal reproduction for https://github.com/remix-run/react-router/issues/14782

## Bug

`react-router typegen` generates invalid TypeScript (`page: ;`) for pathless layout routes whose children are all nested layouts (no direct leaf routes).

## Reproduce

```bash
pnpm install
pnpm typecheck
```

The typecheck will fail with:

```
.react-router/types/+routes.ts - error TS1110: Type expected.
    page: ;
```

## Route structure

```
app/routes/
  _index.tsx
  _parent+/
    _parent-layout.tsx       # pathless layout — only has _child-layout as child
    _child-layout.tsx        # nested pathless layout
    _child-layout+/
      page-a.tsx             # /page-a
      page-b.tsx             # /page-b
```

`_parent-layout` wraps `_child-layout`, which wraps `page-a` and `page-b`. Since `_parent-layout` has no direct leaf route children (only a nested layout child), the typegen produces an empty `page` type.
