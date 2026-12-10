# Blog articles from Google Docs

Every Google Doc inside one Google Drive folder appears on the website's Blog
page as an article. Writing, editing or removing a doc updates the website
within about a minute: no code change, no rebuild, no redeploy.

This works when the site runs as a live Next.js server: `npm run build`, then
`npm run start`, or a host that runs Next.js, such as Vercel, AWS Amplify,
Netlify, Google Cloud Run or Azure. A static export (`npm run build:static`,
GitHub Pages, plain Hostinger file hosting) only gets a snapshot of the docs at
build time.

## One-time setup

1. **Create the folder.** In Google Drive, make a folder such as
   `IntaGrit Blog`. Open it and copy its ID from the address bar: the part after
   `/folders/`.
2. **Create the script.** Go to <https://script.google.com>, choose
   **New project**, and name it `IntaGrit blog feed`. Delete the sample code,
   paste in the whole of `google-apps-script/blog-feed.gs`, put the folder ID
   into `FOLDER_ID` near the top, and click **Save**.
3. **Add a password (recommended).** Open **Project Settings** (gear icon), go
   to **Script properties**, and add `BLOG_FEED_TOKEN` with any long random text.
4. **Test it.** Choose `testFeed` in the function list and click **Run**. Allow
   the permissions it asks for. The log lists every article it found.
5. **Deploy it.** Choose **Deploy**, then **New deployment**, then the gear
   icon, then **Web app**. Set **Execute as** to **Me** and **Who has access** to
   **Anyone**, then click **Deploy**. Copy the Web app URL, which ends in `/exec`.
6. **Connect the website.** On the hosting, set these environment variables, then
   redeploy once:

   | Variable          | Value                                  |
   | ----------------- | -------------------------------------- |
   | `BLOG_FEED_URL`   | the Web app URL from step 5            |
   | `BLOG_FEED_TOKEN` | the text from step 3 (skip if no token) |

   To try it on your own computer, put the same two lines in a file named
   `.env.local` in the project folder and restart `npm run dev`.

## Writing an article

| In the doc                                            | On the website                                     |
| ----------------------------------------------------- | -------------------------------------------------- |
| Doc name                                              | Article title                                      |
| First paragraph                                       | Summary on the Blog card and under the title       |
| **Heading 1** / **Heading 2** text style              | Section heading                                    |
| **Heading 3** and smaller                             | Sub-heading                                        |
| Bold, italic, links, bulleted and numbered lists      | Same                                               |
| Simple tables                                         | Table (text only)                                  |
| Images set to **In line with text**                   | Images. The first one is the cover picture.        |

Optional lines at the very top of the doc, one per line. They are used as
settings and are not shown in the article:

```
Topic: SAP BTP
Project: Inkrita
Date: 2026-12-09
Slug: sap-btp-for-retail
Summary: One sentence for the Blog card.
```

- `Topic`: the small label on the card and the article.
- `Project`: links the article to one of the website's projects (by name).
- `Date`: the publish date. Otherwise, the day the doc was created.
- `Slug`: the web address, `/blog/sap-btp-for-retail`. Otherwise it is made from
  the title, so **renaming a doc changes its address** unless a `Slug` is set.
- `Summary`: the summary, instead of the first paragraph.

A paragraph styled **Title** at the top is used as the title instead of the doc
name, and one styled **Subtitle** as the summary.

## Publishing, editing, removing

- **Publish:** move the doc into the folder.
- **Edit:** just edit the doc.
- **Remove:** move the doc out of the folder, or into a subfolder.
- **Drafts:** keep them outside the folder or in a subfolder. Only docs directly
  inside the folder are published, and an empty doc is skipped.

Changes show on the website within about a minute. The first visitor after a
change may still see the old version, and the next visit shows the new one.
Newest articles come first, above the project stories.

## Good to know

- Only images placed **In line with text** come across. Images set to
  "Wrap text" or "Break text", drawings, and charts are skipped.
- Fancy layouts (columns, text boxes, colours, fonts) are not copied. The website
  uses its own styling, so every article looks consistent.
- The script runs as you and only ever serves docs inside the folder. Other
  files in your Drive cannot be reached through it.
- After changing the script: choose **Deploy**, then **Manage deployments**, then
  the pencil icon. Set **Version** to **New version** and click **Deploy**. The
  URL stays the same.
