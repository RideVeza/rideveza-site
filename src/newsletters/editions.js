// Weekly "What's New" newsletter archive.
//
// To add next week's edition:
//   1. Save the sent email HTML as  src/newsletters/<week-date>.html
//      (week-date = the Monday shown in the "Week of ..." line, e.g. 2026-07-13.html).
//      The logo src is swapped and the preheader is stripped automatically at build
//      time, so you can drop the raw exported file in as-is.
//   2. Add one entry to the TOP of this array (newest first).
//
// slug MUST match the filename (without .html). It becomes the URL: /newsletters/<slug>.
export const editions = [
  { slug: "2026-12-07", title: "Week of December 7, 2026" },
  { slug: "2026-11-23", title: "Week of November 23, 2026" },
  { slug: "2026-10-19", title: "Week of October 19, 2026" },
  { slug: "2026-10-12", title: "Week of October 12, 2026" },
  { slug: "2026-10-05", title: "Week of October 5, 2026" },
  { slug: "2026-09-28", title: "Week of September 28, 2026" },
  { slug: "2026-09-21", title: "Week of September 21, 2026" },
  { slug: "2026-09-14", title: "Week of September 14, 2026" },
  { slug: "2026-09-07", title: "Week of September 7, 2026" },
  { slug: "2026-08-31", title: "Week of August 31, 2026" },
  { slug: "2026-08-24", title: "Week of August 24, 2026" },
  { slug: "2026-08-17", title: "Week of August 17, 2026" },
  { slug: "2026-08-10", title: "Week of August 10, 2026" },
  { slug: "2026-08-03", title: "Week of August 3, 2026" },
  { slug: "2026-07-27", title: "Week of July 27, 2026" },
  { slug: "2026-07-20", title: "Week of July 20, 2026" },
  { slug: "2026-07-13", title: "Week of July 13, 2026" },
  { slug: "2026-07-06", title: "Week of July 6, 2026" },
  { slug: "2026-06-29", title: "Week of June 29, 2026" },
];
