# HyperShell Tutorial UI

A front-end-only React and PatternFly tutorial experience. The first tutorial,
“A Beginner’s Guide to HyperShell: Running Prompts from the CLI,” is split into
one page per step with progress, sidebar navigation, copy-ready commands, and
screenshot placeholders.

## Commands

```shell
pnpm --filter @openshift-online/hypershell-tutorial-ui dev
pnpm --filter @openshift-online/hypershell-tutorial-ui test:run
pnpm --filter @openshift-online/hypershell-tutorial-ui build
pnpm --filter @openshift-online/hypershell-tutorial-ui check
```

The production build uses relative paths and hash routes, so `dist/` can be
published directly to a nested GitHub Pages path without server rewrites.
