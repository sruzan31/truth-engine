## 2024-05-18 - [History Table Filtering]
**Learning:** Found a potential performance bottleneck in React components performing filtering operations inside the render cycle.
**Action:** Always wrap heavy list filtering inside `useMemo` hooks, especially when filter terms (like `searchTerm`) change frequently due to user typing.
