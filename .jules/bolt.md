## 2024-05-15 - Bolt's Journal\n
## 2024-05-15 - Memoizing the HistoryTable Filtering

**Learning:** When dealing with searches across collections, string allocation (`toLowerCase()`) performed inside the filter loop is an expensive operation that runs $O(N)$ times on each re-render, especially with rapid state updates like keystrokes.
**Action:** Extract invariant operations outside the filter loop (`searchTerm.toLowerCase()`), and memoize the array using `useMemo` so we only re-compute when `scans` or dependencies change, preventing costly re-renders.
