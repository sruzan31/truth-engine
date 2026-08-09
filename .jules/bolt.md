## 2026-08-09 - [Array filtering performance in React components]
**Learning:** In React components rendering large tables/lists, raw `.filter()` computations executed on every render can cause measurable UI thread blocks. Hoisting repeated string operations like `.toLowerCase()` out of filter loops and wrapping the entire filtering logic in `useMemo` creates a measurable performance improvement for large datasets.
**Action:** Use `useMemo` and pre-compute loop-invariant strings for data transformation operations (like filtering/sorting) when dealing with arrays in React components.
