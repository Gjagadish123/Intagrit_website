/**
 * IntaGrit website: Google Docs → Blog articles.
 *
 * Every Google Doc placed directly inside one Drive folder is published on the
 * website's Blog page as an article. Write a doc, edit it, or move it out of the
 * folder, and the website follows within about a minute: no code change, no
 * rebuild, no redeploy.
 *
 * HOW A DOC BECOMES AN ARTICLE
 *   Title     The doc's name. A paragraph styled "Title" at the top wins instead.
 *   Summary   A paragraph styled "Subtitle" at the top, or else the first
 *             paragraph. It appears on the Blog card and under the article title.
 *   Headings  "Heading 1" and "Heading 2" become section headings;
 *             "Heading 3" and smaller become sub-headings.
 *   Text      Bold, italic, links, bulleted and numbered lists, and simple
 *             tables come across.
 *   Images    Insert them "In line with text". The first image is the cover;
 *             when it sits at the very top of the doc it is shown only as the cover.
 *
 *   Optional lines at the very top of the doc (they are not shown in the article):
 *     Topic: SAP BTP            short label on the card and the article
 *     Project: inkrita          links the article to one of the website's projects
 *     Date: 2026-12-09          publish date (otherwise the day the doc was created)
 *     Slug: sap-btp-for-retail  web address /blog/sap-btp-for-retail
 *                               (otherwise made from the title)
 *     Summary: One sentence.    the summary, instead of the first paragraph
 *
 *   Drafts: keep them anywhere outside the folder, or in a subfolder of it.
 *   Only docs directly inside the folder are published.
 *
 * ONE-TIME SETUP (about 10 minutes, in the Google account that owns the docs)
 *   1. In Google Drive, create a folder, e.g. "IntaGrit Blog". Open it and copy
 *      the ID from the address bar: the part after /folders/.
 *   2. Go to https://script.google.com → New project. Name it
 *      "IntaGrit blog feed", delete the sample code, paste this whole file in,
 *      put the folder ID into FOLDER_ID below, and click Save.
 *   3. Recommended: Project Settings (gear icon) → Script properties →
 *      Add script property:  BLOG_FEED_TOKEN = any long random text.
 *      The website must then send the same text, so nobody else can use the feed.
 *   4. Choose testFeed in the function list at the top and click Run. Allow the
 *      permissions it asks for (it reads the docs in the folder). The log lists
 *      every article it found.
 *   5. Deploy → New deployment → gear icon → Web app.
 *        Execute as:      Me
 *        Who has access:  Anyone
 *      Click Deploy and copy the Web app URL (it ends in /exec).
 *   6. On the website's hosting, set two environment variables and redeploy once:
 *        BLOG_FEED_URL    = the Web app URL from step 5
 *        BLOG_FEED_TOKEN  = the same text as step 3 (leave out if you skipped it)
 *
 * Changing this script later: Deploy → Manage deployments → edit (pencil) →
 * Version: New version → Deploy. The URL stays the same.
 *
 * Responses are JSON, always HTTP 200 (Apps Script cannot set a status):
 *   {"posts":[...]}            the articles, newest first
 *   {"mime":"...","data":"..."} one image, base64 (?image=<docId>&n=<index>)
 *   {"error":"..."}            something went wrong
 */

const FOLDER_ID = "PASTE_THE_FOLDER_ID_HERE";

/** Parsed docs are cached per version, so only edited docs are read again. */
const CACHE_SECONDS = 6 * 60 * 60;
const META_KEYS = ["topic", "project", "date", "slug", "summary"];

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (!tokenOk_(p.token)) return json_({ error: "unauthorized" });
    if (p.image) return json_(readImage_(String(p.image), Number(p.n)));
    return json_({ posts: listPosts_() });
  } catch (err) {
    return json_({ error: String((err && err.message) || err) });
  }
}

/** Run this from the editor to check the setup; the log lists each article. */
function testFeed() {
  const posts = listPosts_();
  Logger.log(posts.length + " article(s) in the folder.");
  posts.forEach(function (post) {
    Logger.log(
      "• " + post.title + "  →  /blog/" + post.slug + "  (" + post.date + ", " +
        post.blocks.length + " blocks" + (post.cover ? ", has cover" : "") + ")"
    );
  });
}

function tokenOk_(given) {
  const expected = PropertiesService.getScriptProperties().getProperty("BLOG_FEED_TOKEN");
  return !expected || given === expected;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function folder_() {
  if (!FOLDER_ID || FOLDER_ID.indexOf("PASTE") === 0) {
    throw new Error("Set FOLDER_ID at the top of the script.");
  }
  return DriveApp.getFolderById(FOLDER_ID);
}

function inFolder_(file) {
  const parents = file.getParents();
  while (parents.hasNext()) {
    if (parents.next().getId() === FOLDER_ID) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Articles
// ---------------------------------------------------------------------------

function listPosts_() {
  const files = folder_().getFilesByType(MimeType.GOOGLE_DOCS);
  const posts = [];
  while (files.hasNext()) {
    const file = files.next();
    if (file.isTrashed()) continue;
    const post = readPostCached_(file);
    if (post) posts.push(post);
  }
  posts.sort(function (a, b) {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.updated < b.updated ? 1 : -1;
  });
  return posts;
}

function readPostCached_(file) {
  const updated = file.getLastUpdated().getTime();
  const key = "post:v1:" + file.getId() + ":" + updated;
  const cache = CacheService.getScriptCache();
  const hit = cache.get(key);
  if (hit) return JSON.parse(hit);

  const post = readPost_(file, updated);
  const value = JSON.stringify(post);
  // A cache entry holds at most 100 KB; very long docs are simply read each time.
  if (value.length < 90000) cache.put(key, value, CACHE_SECONDS);
  return post;
}

function readPost_(file, updated) {
  const raw = readBlocks_(DocumentApp.openById(file.getId()).getBody());

  // The top of the doc: Title / Subtitle paragraphs and "Key: value" lines.
  const meta = {};
  let title = "";
  let summary = "";
  let i = 0;
  for (; i < raw.length; i++) {
    const block = raw[i];
    const text = block.runs ? plain_(block.runs) : "";
    if (block.type === "title" && !title) {
      title = text;
      continue;
    }
    if (block.type === "subtitle" && !summary) {
      summary = text;
      continue;
    }
    const m = block.type === "p" ? /^\s*([A-Za-z]+)\s*:\s*(.+?)\s*$/.exec(text) : null;
    if (m && META_KEYS.indexOf(m[1].toLowerCase()) !== -1) {
      meta[m[1].toLowerCase()] = m[2];
      continue;
    }
    break;
  }

  const blocks = raw.slice(i).map(function (block) {
    if (block.type === "title") return { type: "h2", runs: block.runs };
    if (block.type === "subtitle") return { type: "p", runs: block.runs };
    return block;
  });

  // The cover: the first image. At the very top it is shown only as the cover.
  let cover = null;
  let coverInBody = false;
  for (let k = 0; k < blocks.length; k++) {
    if (blocks[k].type === "img") {
      cover = blocks[k];
      coverInBody = k !== 0;
      if (!coverInBody) blocks.splice(k, 1);
      break;
    }
  }

  // The summary: given, or the opening paragraph (then lifted out of the body).
  let summaryInBody = false;
  if (!summary && meta.summary) summary = meta.summary;
  if (!summary) {
    const first = blocks.findIndex(function (b) {
      return b.type === "p";
    });
    if (first !== -1) {
      summary = plain_(blocks[first].runs);
      const opensDoc = blocks.slice(0, first).every(function (b) {
        return b.type === "img";
      });
      // Lift it out only when it opens the doc and is not the whole article.
      if (opensDoc && blocks.length > 1) blocks.splice(first, 1);
      else summaryInBody = true;
    }
  }

  if (!blocks.length && !summary) return null; // an empty doc is not an article yet

  title = title || file.getName();
  return {
    id: file.getId(),
    version: String(updated),
    slug: slugify_(meta.slug || title) || file.getId(),
    title: title,
    summary: summary.slice(0, 600),
    summaryInBody: summaryInBody,
    topic: meta.topic || "",
    project: meta.project || "",
    date: publishDate_(meta.date, file.getDateCreated()),
    updated: new Date(updated).toISOString(),
    cover: cover,
    coverInBody: coverInBody,
    blocks: blocks,
  };
}

/**
 * The doc body as a flat list of blocks. Images are numbered in document order;
 * readImage_ walks the body the same way, so the numbers always line up.
 */
function readBlocks_(body) {
  const T = DocumentApp.ElementType;
  const blocks = [];
  const counter = { n: 0 };
  let list = null;

  for (let i = 0; i < body.getNumChildren(); i++) {
    const el = body.getChild(i);
    const type = el.getType();

    if (type === T.LIST_ITEM) {
      const item = el.asListItem();
      const parts = readInline_(item, counter);
      const listType = isOrdered_(item.getGlyphType()) ? "ol" : "ul";
      if (!list || list.listId !== item.getListId() || list.type !== listType) {
        list = { type: listType, listId: item.getListId(), items: [] };
        blocks.push(list);
      }
      parts.forEach(function (part) {
        if (part.type === "runs") list.items.push({ level: item.getNestingLevel(), runs: part.runs });
        else {
          blocks.push(part);
          list = null;
        }
      });
      continue;
    }

    list = null;
    if (type === T.PARAGRAPH) {
      const para = el.asParagraph();
      const textType = headingType_(para.getHeading());
      readInline_(para, counter).forEach(function (part) {
        blocks.push(part.type === "runs" ? { type: textType, runs: part.runs } : part);
      });
    } else if (type === T.TABLE) {
      const table = readTable_(el.asTable());
      if (table.rows.length) blocks.push(table);
    }
  }

  blocks.forEach(function (block) {
    delete block.listId;
  });
  return blocks.filter(function (block) {
    return block.type !== "ul" && block.type !== "ol" ? true : block.items.length > 0;
  });
}

/** A paragraph's contents, split around images and horizontal lines. */
function readInline_(container, counter) {
  const T = DocumentApp.ElementType;
  const parts = [];
  let runs = [];
  const flush = function () {
    if (plain_(runs).trim()) parts.push({ type: "runs", runs: trimRuns_(runs) });
    runs = [];
  };

  for (let j = 0; j < container.getNumChildren(); j++) {
    const child = container.getChild(j);
    const type = child.getType();
    if (type === T.TEXT) {
      textRuns_(child.asText()).forEach(function (run) {
        pushRun_(runs, run);
      });
    } else if (type === T.INLINE_IMAGE) {
      flush();
      parts.push(imageBlock_(child.asInlineImage(), counter.n++));
    } else if (type === T.HORIZONTAL_RULE) {
      flush();
      parts.push({ type: "hr" });
    }
  }
  flush();
  return parts;
}

function textRuns_(text) {
  const value = text.getText();
  if (!value) return [];
  const starts = text.getTextAttributeIndices();
  if (!starts.length || starts[0] !== 0) starts.unshift(0);
  const runs = [];
  for (let k = 0; k < starts.length; k++) {
    const from = starts[k];
    const to = k + 1 < starts.length ? starts[k + 1] : value.length;
    if (to <= from) continue;
    const run = { t: value.substring(from, to).replace(/[\u000b\r]/g, "\n") };
    if (text.isBold(from)) run.b = true;
    if (text.isItalic(from)) run.i = true;
    const link = text.getLinkUrl(from);
    if (link) run.href = link;
    runs.push(run);
  }
  return runs;
}

/** Appends a run, merging it into the previous one when the formatting matches. */
function pushRun_(runs, run) {
  const last = runs[runs.length - 1];
  if (last && !last.b === !run.b && !last.i === !run.i && (last.href || "") === (run.href || "")) {
    last.t += run.t;
  } else {
    runs.push(run);
  }
}

function trimRuns_(runs) {
  const out = runs.map(function (run) {
    return Object.assign({}, run);
  });
  out[0].t = out[0].t.replace(/^\s+/, "");
  out[out.length - 1].t = out[out.length - 1].t.replace(/\s+$/, "");
  return out.filter(function (run) {
    return run.t.length > 0;
  });
}

function plain_(runs) {
  return runs
    .map(function (run) {
      return run.t;
    })
    .join("");
}

function headingType_(heading) {
  const H = DocumentApp.ParagraphHeading;
  if (heading === H.TITLE) return "title";
  if (heading === H.SUBTITLE) return "subtitle";
  if (heading === H.HEADING1 || heading === H.HEADING2) return "h2";
  if (
    heading === H.HEADING3 ||
    heading === H.HEADING4 ||
    heading === H.HEADING5 ||
    heading === H.HEADING6
  ) {
    return "h3";
  }
  return "p";
}

function isOrdered_(glyph) {
  const G = DocumentApp.GlyphType;
  return [G.NUMBER, G.LATIN_UPPER, G.LATIN_LOWER, G.ROMAN_UPPER, G.ROMAN_LOWER].indexOf(glyph) !== -1;
}

function readTable_(table) {
  const rows = [];
  for (let r = 0; r < table.getNumRows(); r++) {
    const row = table.getRow(r);
    const cells = [];
    for (let c = 0; c < row.getNumCells(); c++) {
      cells.push(row.getCell(c).getText().replace(/\s+/g, " ").trim());
    }
    if (cells.join("")) rows.push(cells);
  }
  return { type: "table", rows: rows };
}

function imageBlock_(image, n) {
  const blob = image.getBlob();
  return {
    type: "img",
    n: n,
    mime: blob.getContentType() || "image/png",
    w: Math.round(image.getWidth() || 0),
    h: Math.round(image.getHeight() || 0),
    alt: image.getAltDescription() || image.getAltTitle() || "",
  };
}

function publishDate_(given, created) {
  const zone = Session.getScriptTimeZone();
  if (given) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(given)) return given;
    const parsed = new Date(given);
    if (!isNaN(parsed.getTime())) return Utilities.formatDate(parsed, zone, "yyyy-MM-dd");
  }
  return Utilities.formatDate(created, zone, "yyyy-MM-dd");
}

function slugify_(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

// ---------------------------------------------------------------------------
// Images
// ---------------------------------------------------------------------------

/** One image of a published doc. Docs outside the folder are never served. */
function readImage_(docId, n) {
  if (!/^[A-Za-z0-9_-]{10,}$/.test(docId) || !(n >= 0)) throw new Error("bad request");
  const file = DriveApp.getFileById(docId);
  if (file.isTrashed() || !inFolder_(file)) throw new Error("not found");

  const images = inlineImages_(DocumentApp.openById(docId).getBody());
  const image = images[n];
  if (!image) throw new Error("not found");
  const blob = image.getBlob();
  return { mime: blob.getContentType(), data: Utilities.base64Encode(blob.getBytes()) };
}

/** Inline images in the same order readBlocks_ numbers them. */
function inlineImages_(body) {
  const T = DocumentApp.ElementType;
  const images = [];
  for (let i = 0; i < body.getNumChildren(); i++) {
    const el = body.getChild(i);
    const type = el.getType();
    if (type !== T.PARAGRAPH && type !== T.LIST_ITEM) continue;
    const container = type === T.PARAGRAPH ? el.asParagraph() : el.asListItem();
    for (let j = 0; j < container.getNumChildren(); j++) {
      const child = container.getChild(j);
      if (child.getType() === T.INLINE_IMAGE) images.push(child.asInlineImage());
    }
  }
  return images;
}
