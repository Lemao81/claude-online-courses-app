# 12: Full-text search and tag filter

**What to build:** Anyone can search the catalog by words from title, subtitle and description, with quoted phrases, excluded words and "or", and filter by clicking a tag chip; both combine and live in the URL. While either is active, only the filtered list shows, ordered by relevance with title matches highest.

**Blocked by:** 09: Recently published and Most popular sections; 10: Tags

**Status:** ready-for-agent

- [ ] Courses gain a stored generated full-text vector over title (A), subtitle (B) and description (C) in english, with a GIN index
- [ ] Search parses with web-search syntax and orders by rank, newest first on ties
- [ ] A single tag filter combines with the search by AND
- [ ] Search text and tag live in the URL search params and survive reload and back navigation
- [ ] Curated sections hide while search or filter is active
- [ ] Search and filter work signed out
- [ ] DB tests cover matching, weighting order and tag combination
- [ ] A Playwright spec covers searching and filtering

## Steps

1. Add the full-text search vector and the search query
2. Add the search box and tag filter to the catalog
