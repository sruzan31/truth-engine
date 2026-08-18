## 2025-02-18 - Pre-lowercasing Strings in PDF Signature Check Loops

**Learning:** Calling `.lower()` inside a signature lookup loop on input strings (`producer` and `creator`) causes redundant allocations and string lowercasing conversions on every iteration. Pre-computing `producer.lower()` and `creator.lower()` once prior to loop execution avoids repeated string conversions.

**Action:** In `PdfAnalyzer._extract_metadata`, pre-compute lowercased versions of document metadata fields prior to looping through signature lists.
