# fernetmatt.github.io

A minimal personal site and blog. GitHub Pages builds it with Jekyll.
There is no build step and no CI. Push to `main`, and the site updates in about 1 minute.

## Run the site locally

Docker must run on your computer. Then run:

```sh
./serve.sh
```

Open <http://localhost:4000>. The page reloads when you save a file.
The first start takes 1–2 minutes because Docker installs the gems.

## Write a text post

1. Make a file in `_posts/` with the name `YYYY-MM-DD-title.md`.
2. Start the file with this front matter:

   ```yaml
   ---
   layout: post
   title: My post title
   ---
   ```

3. Write the post in Markdown below the front matter.

Note: Jekyll does not publish a post with a date in the future.

## Write a post with HTML and JS

There are two options.

**Option A: HTML inside the post.** Use this option for small demos.

1. Make a file in `_posts/` with the name `YYYY-MM-DD-title.html`.
2. Add the same front matter as for a text post.
3. Write HTML below the front matter: `<canvas>`, `<button>`, and more.
4. Put the JS in `assets/posts/<title>/` and load it with `<script src="...">`.

Example: `_posts/2026-12-11-game-of-life.html`.

Note: Jekyll reads `{{` and `{%` as Liquid tags. Keep JS in a separate `.js` file to prevent this problem.

**Option B: a full standalone page.** Use this option for large demos or demos with their own libraries.

1. Put a full HTML page in `lab/`, for example `lab/my-demo.html`. Do not add front matter, so Jekyll copies the file as it is.
2. Embed the page in a post with an iframe:

   ```html
   <iframe src="/lab/my-demo.html" width="600" height="400"></iframe>
   ```

Example: `lab/lissajous.html`, embedded in `_posts/2026-12-10-hello-world.md`.

## Files

| Path | Content |
|---|---|
| `_config.yml` | Site title, URL, post URL format |
| `_layouts/` | Page templates: `default.html` and `post.html` |
| `assets/style.css` | All the CSS |
| `index.html` | Home page with the list of posts |
| `feed.xml` | RSS (Atom) feed |
| `lab/` | Standalone HTML pages |

## Publish

In the GitHub repo, go to **Settings → Pages**. Set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`.
