import type { DocPost } from "@/lib/docs-blog";

/**
 * A reference article: exactly what google-apps-script/blog-feed.gs produces
 * for a Doc, using every element it supports. Its text explains how each part
 * of a Doc appears on the site, so it doubles as a writing guide.
 *
 * It lives at /blog/example-article on every build, but it is kept out of
 * search engines and the sitemap, and it is listed on /blog only during
 * `npm run dev`. Delete this file and its imports to remove it.
 */
export const EXAMPLE_SLUG = "example-article";

export const EXAMPLE_DOC_POST: DocPost = {
  id: "example-article",
  version: "1",
  slug: EXAMPLE_SLUG,
  title: "How a Google Doc becomes a blog article",
  summary:
    "This is an example article. It shows how each part of a Google Doc appears on the IntaGrit Technology blog, so you can see the result before you write your own.",
  summaryInBody: false,
  topic: "Example article",
  date: "2026-12-09",
  updated: "2026-12-09T00:00:00.000Z",
  example: true,
  cover: {
    type: "img",
    n: 0,
    mime: "image/webp",
    w: 1600,
    h: 1195,
    alt: "Two IntaGrit colleagues reviewing work together over a laptop",
    src: "/images/about-laptop-review.webp",
  },
  coverInBody: false,
  blocks: [
    { type: "h2", runs: [{ t: "Start with a clear title and summary" }] },
    {
      type: "p",
      runs: [
        { t: "The " },
        { t: "doc's name", b: true },
        { t: " becomes the article title. The " },
        { t: "first paragraph", b: true },
        {
          t: " becomes the summary, shown on the Blog card and under the title at the top of this page. One or two sentences work best.",
        },
      ],
    },
    {
      type: "p",
      runs: [
        {
          t: "The picture at the top of this page was the first image in the doc, so it became the cover.",
        },
      ],
    },

    { type: "h2", runs: [{ t: "Use heading styles for structure" }] },
    {
      type: "p",
      runs: [
        { t: "Text styled as " },
        { t: "Heading 1", b: true },
        { t: " or " },
        { t: "Heading 2", b: true },
        { t: " becomes a section heading, like the one above. " },
        { t: "Heading 3", b: true },
        { t: " becomes a smaller sub-heading, like the one below." },
      ],
    },
    { type: "h3", runs: [{ t: "Sub-headings for smaller points" }] },
    {
      type: "p",
      runs: [{ t: "Use them to break a long section into parts that readers can scan quickly." }],
    },

    { type: "h2", runs: [{ t: "Format text the usual way" }] },
    {
      type: "p",
      runs: [
        { t: "You can use " },
        { t: "bold", b: true },
        { t: ", " },
        { t: "italic", i: true },
        { t: ", and " },
        { t: "links", href: "/contact" },
        { t: ". Links to other websites open in a new tab." },
      ],
    },
    {
      type: "ul",
      items: [
        { level: 0, runs: [{ t: "Bulleted lists stay bulleted" }] },
        { level: 1, runs: [{ t: "and indented points stay indented" }] },
        { level: 0, runs: [{ t: "Keep each point short" }] },
      ],
    },
    {
      type: "ol",
      items: [
        { level: 0, runs: [{ t: "Numbered lists keep their numbers" }] },
        { level: 0, runs: [{ t: "Steps read best as a numbered list" }] },
        { level: 0, runs: [{ t: "Start each step with a verb" }] },
      ],
    },

    { type: "h2", runs: [{ t: "Tables for simple comparisons" }] },
    {
      type: "p",
      runs: [{ t: "A simple table comes across as text. The first row becomes the header." }],
    },
    {
      type: "table",
      rows: [
        ["In the Google Doc", "On the website"],
        ["Doc name", "Article title"],
        ["First paragraph", "Summary"],
        ["Heading 1 or Heading 2", "Section heading"],
        ["Heading 3", "Sub-heading"],
        ["First image", "Cover picture"],
      ],
    },

    { type: "h2", runs: [{ t: "Pictures inside the article" }] },
    {
      type: "p",
      runs: [
        { t: "Insert pictures and set them to " },
        { t: "In line with text", b: true },
        { t: ". After the cover, each picture appears where you placed it, like this one." },
      ],
    },
    {
      type: "img",
      n: 1,
      mime: "image/webp",
      w: 624,
      h: 466,
      alt: "A glass-walled IntaGrit meeting room at dusk, whiteboard still marked up from the day",
      src: "/images/about-meeting-room.webp",
    },

    { type: "h2", runs: [{ t: "Optional settings at the top of the doc" }] },
    {
      type: "p",
      runs: [
        {
          t: "Lines like these at the very top of the doc set details of the article. They do not appear in the article itself.",
        },
      ],
    },
    {
      type: "ul",
      items: [
        { level: 0, runs: [{ t: "Topic: SAP BTP", b: true }, { t: " sets the small label" }] },
        { level: 0, runs: [{ t: "Project: Inkrita", b: true }, { t: " links the article to a project" }] },
        { level: 0, runs: [{ t: "Date: 2026-12-09", b: true }, { t: " sets the publish date" }] },
        { level: 0, runs: [{ t: "Slug: my-article", b: true }, { t: " sets the web address" }] },
      ],
    },

    { type: "hr" },
    {
      type: "p",
      runs: [
        { t: "To publish, move the doc into the blog folder in Google Drive. " },
        { t: "The article appears on the website within about a minute.", i: true },
      ],
    },
  ],
};
