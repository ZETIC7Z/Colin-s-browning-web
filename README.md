# Colin Arrott Browning — Author Site

This project contains the locally served Framer-site clone under `public/site/`. The Next.js entry route redirects to `/site/index.html`; the exported HTML pages, internal page links, animations, typography, and layout remain in place.

## Author and book information

- **Author:** Colin Arrott Browning
- **Book:** *A Leopard on My Roof: My World War II Childhood*
- **Amazon book page:** https://www.amazon.com/Leopard-My-Roof-World-Childhood-ebook/dp/B0GMXGR6PL?ref_=ast_author_mpb
- **Amazon author page:** https://www.amazon.com/stores/Mr.-Colin-Arrott-Browning/author/B0GN9RKQD7?ref=ap_rdr&shoppingPortalEnabled=true
- **Additional catalog listing:** [The Convict Ship on Open Library](https://openlibrary.org/works/OL247916W/The_Convict_Ship?edition=key%3A/books/OL50924618M)
- **Book cover and author photographs:** displayed from the image source URLs supplied in the project conversation.

The shared browser-facing content adjustments are implemented in `public/site/author-rebrand.js` and loaded by each exported route. Unverified book listings, review quotes, awards, contact details, agent information, social profile destinations, template attribution, and event dates are suppressed rather than presented as facts. Unconfigured contact and newsletter forms are hidden. Original extensionless Framer paths remain available (for example, `/site/books`, `/site/about`, `/site/events`, and `/site/books/deep-focus`) and are rewritten to the exported HTML pages.

## Preview

The home route redirects to the exported site. The individual Framer pages and internal links can be opened directly under `/site/`.
