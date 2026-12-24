# Style

- Biome: tabs, double quotes, sorted imports. Use the `#/` alias for `src/`.
- Tailwind CSS v4 utility classes on the design tokens of `src/styles.css` (`bg-card`, `text-subtle`, `border-border`, `rounded-card`), never raw colours; buttons through `buttonClass()` and cards through `Card` (`#/components/ui`). Shared CSS only in `src/styles.css`.
- Match the surrounding code; comments only for the non-obvious why.
