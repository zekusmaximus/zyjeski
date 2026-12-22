# Author site

Build with Hugo Extended 0.147.8, the version pinned in `netlify.toml`. Run `hugo server` to preview the site or `hugo` to generate `public/`. Hugo's preview bypasses Netlify redirects and does not run the subscription function.

## Homepage

Edit `content/_index.md` or the Home Page entry under Pages in the CMS.

- Set `featured_book` to a Hugo content path such as `/books/the-protocol-vol1`. The homepage uses the book’s title, description, cover, genre and first purchase link. Set `title_accent` on the book to highlight the final words of its title.
- Set `highlights` to three story or audio paths in display order. A highlighted page can use `image` for its thumbnail and `externalLink` to open a hosted recording.
- Check that paths refer to published content. A missing homepage selection fails the build so it can be fixed before publishing.

## Layouts and content

The active layout is `themes/AUTHOR/layouts/_default/baseof.html`. It loads `assets/css/publication.css` and `assets/js/publication.js` from the theme. The older mobile and progressive enhancement bundles are inactive. Individual interactive stories can include their own styles and scripts.

Use `cover_image` for books and `image` for other works. Use `list_image` for artwork that should only appear on the section index. Use `publication_date` for a published book or `status` for a manuscript. The page's `date` controls ordering.

For a manuscript seeking representation, set `manuscript` in `content/inquiries/index.md` and update the pitch and email subject on that page. The Books page links to it separately from the published catalog.

Fiction updates use the existing Netlify function at `/api/subscribe`. Future Law Insider links to the separate Substack URL in `content/newsletter/_index.md`.

## Release checks

The existing forced wildcard in `netlify.toml` sends visitors to the maintenance page, including on deploy previews. Keep this in mind when planning a public release. After changing maintenance routing, verify the homepage, a deep link, the admin page and the subscription function on Netlify.

Check the phone menu using Tab and Escape, book covers and purchase links, reading preferences, audio and the transcript. Confirm that each newsletter option reaches its intended service.
