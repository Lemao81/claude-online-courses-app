# 09: Recently published and Most popular sections

**What to build:** The signed-in catalog shows a "Recently published" section with the newest eight published courses and a "Most popular" section with the eight best-rated, ranked by a Bayesian weighted rating, above "All courses". Signed out, the catalog stays a plain list of all courses.

**Blocked by:** 01: Public catalog of all courses

**Status:** ready-for-agent

- [ ] Recently published shows the eight newest published courses
- [ ] Most popular includes only reviewed published courses and ranks by (v / (v + m)) * R + (m / (v + m)) * C with m = 5 and C the average over reviewed published courses
- [ ] Both sections show above All courses when signed in, and are absent signed out
- [ ] DB tests cover Most popular ranking, including a single five-star review ranking below many slightly lower ones
- [ ] A Playwright spec covers the sections rendering

## Steps

1. Add the Recently published and Most popular queries
2. Show the sections in the signed-in catalog
