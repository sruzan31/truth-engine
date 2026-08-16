## 2024-03-24 - [Optimizing List Filtering Reactivity]
**Learning:** In standard list rendering components like HistoryTable, string operations inside `.filter()` scale poorly (O(n*k)). In addition, the lack of `useMemo` means these O(n*k) operations run on every single re-render of the parent, even when unrelated state changes.
**Action:** Always memoize derived lists based on search/filters and hoist expensive operations (like `.toLowerCase()`) outside the inner loop.
