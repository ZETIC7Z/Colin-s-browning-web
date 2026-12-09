(() => {
  const bookUrl = "https://www.amazon.com/Leopard-My-Roof-World-Childhood-ebook/dp/B0GMXGR6PL?ref_=ast_author_mpb";
  const authorUrl = "https://www.amazon.com/stores/Mr.-Colin-Arrott-Browning/author/B0GN9RKQD7?ref=ap_rdr&shoppingPortalEnabled=true";
  const openLibraryUrl = "https://openlibrary.org/works/OL247916W/The_Convict_Ship?edition=key%3A/books/OL50924618M";
  const coverUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796804695698-YzokTyXyw2UTMDPpFRiUInz21bE8yY.jpg";
  const portraitUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796801964560-9lgN7hgFzyloY8Iz4DtOSHkHZByPyR.jpg";
  const wildlifeUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796802013754-1oURuFdHzKzzqMGNoGFs4Lcp1jioxx.jpg";
  const memoir = "A Leopard on My Roof";
  const description = "A memoir of a World War II childhood in Southeast Asia, shaped by memory, family, and the extraordinary wildlife of Burma.";

  function hide(element) {
    if (!element) return;
    element.hidden = true;
    element.style.setProperty("display", "none", "important");
  }

  function setText(element, value) {
    if (!element || element.dataset.authorRebrand === value) return;
    const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.textContent = value;
    else element.textContent = value;
    element.dataset.authorRebrand = value;
  }

  function replaceWholeText(element, value) {
    if (!element || element.dataset.authorRebrand === value) return;
    element.textContent = value;
    element.dataset.authorRebrand = value;
  }

  function setImage(image, src, alt) {
    if (!image || image.dataset.authorRebrand === src) return;
    image.src = src;
    image.removeAttribute("srcset");
    image.alt = alt;
    image.dataset.authorRebrand = src;
  }

  function transform() {
    const main = document.querySelector("#main");
    if (!main) return;

    document.title = /\/books\/[^/]+(?:\.html)?$/.test(window.location.pathname)
      ? `${memoir} — Colin Arrott Browning`
      : document.title.replace(/Alex Fenwick|Fenwick/g, "Colin Arrott Browning");
    const pageDescription = /\/books\/[^/]+(?:\.html)?$/.test(window.location.pathname)
      ? `${memoir}: ${description}`
      : "Colin Arrott Browning is the author of A Leopard on My Roof, a memoir of his World War II childhood in Burma.";
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.content = pageDescription;
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((meta) => {
      meta.content = document.title;
    });
    document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach((meta) => {
      meta.content = pageDescription;
    });
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.pathname;

    if (/\/index\.html$/.test(window.location.pathname)) {
      main.querySelectorAll("h1").forEach((heading) => {
        if (heading.textContent.replace(/\s/g, "").includes("AlexFenwick")) {
          replaceWholeText(heading, "Colin Arrott Browning");
          heading.style.color = "#fff";
        }
      });
      main.querySelectorAll("h5").forEach((heading) => {
        if (/^and$|^,$/.test(heading.textContent.trim()) || !heading.textContent.trim()) hide(heading);
      });
      const heroBookLinks = [...main.querySelectorAll('[data-framer-name="Bottom section"] a[href*="/books/"]')];
      heroBookLinks.forEach((link, index) => {
        if (index === 0) replaceWholeText(link, memoir);
        else hide(link.closest("h5") || link);
      });
      const homeBookItems = [...main.querySelectorAll('[data-framer-name="Book List"] a[data-framer-name="Logo Item"]')];
      homeBookItems.forEach((card, index) => {
        if (index > 1) {
          hide(card);
          return;
        }
        if (index === 1) {
          card.href = openLibraryUrl;
          card.target = "_blank";
          card.rel = "noopener noreferrer";
          card.setAttribute("aria-label", "The Convict Ship — view its Open Library listing");
        }
        card.querySelectorAll("p").forEach((paragraph) => {
          const text = paragraph.textContent.trim();
          if (index === 0 && /Deep Focus/i.test(text)) setText(paragraph, memoir);
          if (index === 0 && /Pre-order now/i.test(text)) setText(paragraph, "Memoir");
          if (index === 0 && /^2026$/.test(text)) hide(paragraph);
          if (index === 1 && /Better Systems/i.test(text)) setText(paragraph, "The Convict Ship");
          if (index === 1 && /^\d{4}$/.test(text)) setText(paragraph, "Open Library");
        });
      });
      main.querySelectorAll("p").forEach((paragraph) => {
        if (/psychologist|mission is simple|practical tools to build a life aligned/i.test(paragraph.textContent)) {
          setText(paragraph, "After retiring as an international banker, Colin spent more than twenty years writing A Leopard on My Roof, his memoir of a World War II childhood in Burma.");
        }
      });
      main.querySelectorAll("section").forEach((section) => {
        if (/Upcoming events/i.test(section.querySelector("h1,h2,h3")?.textContent || "")) hide(section);
      });
    }

    main.querySelectorAll("h2").forEach((heading) => {
      if (/Coming soon: Deep Focus/i.test(heading.textContent)) setText(heading, memoir);
    });
    main.querySelectorAll("p").forEach((paragraph) => {
      if (/In his newest book,|Browning shows how simple routines|In Deep Focus,|offers a practical guide to mastering attention/i.test(paragraph.textContent)) setText(paragraph, description);
      if (/^Alex Fenwick$/.test(paragraph.textContent.trim())) setText(paragraph, "Colin Arrott Browning");
      if (/balance between ambition and rest|practical ways to think, work, and recover/i.test(paragraph.textContent)) {
        setText(paragraph, "After retiring as an international banker, Colin spent more than twenty years writing A Leopard on My Roof, his memoir of a World War II childhood in Burma.");
      }
    });
    main.querySelectorAll("p,h1,h2,h3,h4,h5").forEach((element) => {
      if (/Alex Fenwick/.test(element.textContent)) {
        replaceWholeText(element, element.textContent.replace(/Alex Fenwick/g, "Colin Arrott Browning"));
      }
    });
    document.querySelectorAll("#main form").forEach(hide);
    const authorImages = [...main.querySelectorAll('img[alt*="Author Colin Arrott Browning"], img[alt*="Author Alex Fenwick"]')];
    setImage(authorImages[0], portraitUrl, "Colin Arrott Browning, author of A Leopard on My Roof");
    setImage(authorImages[1], wildlifeUrl, "Colin Arrott Browning beside an elephant during his wildlife travels");

    const bookCards = [...main.querySelectorAll('a[data-framer-name="Book Item"]')];
    bookCards.forEach((card, index) => {
      if (index > 1) {
        hide(card);
        return;
      }
      const name = card.querySelector('[data-framer-name="Name"] p');
      const subtitle = card.querySelector('[data-framer-name="Details"] [data-framer-name="Text"] p');
      const badge = card.querySelector('[data-framer-name="Card Cover"] [data-framer-name="Text"] p');
      if (index === 1) {
        card.hidden = false;
        card.style.removeProperty("display");
        card.href = openLibraryUrl;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.setAttribute("aria-label", "The Convict Ship — view its Open Library listing");
        setText(name, "The Convict Ship");
        setText(subtitle, "View on Open Library");
        setText(badge, "Open Library");
        hide(card.querySelector('[data-framer-name="Card Cover"] img'));
        return;
      }
      card.setAttribute("aria-label", `${memoir} — read more and find it on Amazon`);
      setText(name, memoir);
      setText(subtitle, "My World War II Childhood");
      setText(badge, "Memoir");
      setImage(card.querySelector('[data-framer-name="Card Cover"] img'), coverUrl, "Cover of A Leopard on My Roof: My World War II Childhood by Colin A. Browning");
    });

    const path = window.location.pathname;
    if (/\/events\/[^/]+(?:\.html)?$/.test(path)) {
      window.location.replace("/site/events");
      return;
    }
    const isBookDetail = /\/books\/[^/]+(?:\.html)?$/.test(path);
    if (isBookDetail) {
      main.querySelectorAll("h1").forEach((heading) => setText(heading, memoir));
      setImage(main.querySelector("img"), coverUrl, "Cover of A Leopard on My Roof: My World War II Childhood by Colin A. Browning");
      main.querySelectorAll("h6").forEach((heading) => {
        if (/PRESS|PUBLISHER/i.test(heading.textContent)) hide(heading.closest("div"));
      });
      main.querySelectorAll("p").forEach((paragraph) => {
        const text = paragraph.textContent.trim();
        if (/Strategies to regain attention in a distracted world/i.test(text)) setText(paragraph, "My World War II Childhood");
        if (/In Deep Focus,|simple routines can clear mental space|reduce overwhelm|unlock better decisions/i.test(text)) setText(paragraph, description);
        if (/Deep Focus|Better Systems|Clarity Habit/.test(text)) {
          if (/Strategies to regain attention|Workflows that actually last|Daily routines for smarter decisions/.test(text)) {
            setText(paragraph, "My World War II Childhood");
          } else if (/Deep Focus|Better Systems|Clarity Habit/.test(text)) {
            setText(paragraph, memoir);
          }
        }
        if (/Nordic Insight Press|256|978-1-23456-789-0|4\.8 stars|Publication Date|Publisher|Language|Pages|ISBN/i.test(text)) {
          hide(paragraph.closest('[data-framer-name="Feature"], [data-framer-name="Rating"]'));
        }
      });
      main.querySelectorAll("blockquote").forEach(hide);
      main.querySelectorAll("h2").forEach((heading) => {
        if (/Coming soon: Deep Focus/i.test(heading.textContent)) setText(heading, "A Leopard on My Roof");
      });
      main.querySelectorAll("a").forEach((link) => {
        if (/Purchase on Amazon/i.test(link.textContent)) {
          link.href = bookUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        if (/Goodreads/i.test(link.textContent)) hide(link);
        if (/About book/i.test(link.textContent)) {
          link.href = bookUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          setText(link.querySelector("p"), "Read on Amazon");
        }
      });
    }

    if (/\/events(?:\.html)?$/.test(path)) {
      main.querySelectorAll('a[href*="/events/"]').forEach(hide);
      const heading = main.querySelector("h1");
      if (heading && !main.querySelector('[data-author-events-note="true"]')) {
        const note = document.createElement("p");
        note.dataset.authorEventsNote = "true";
        note.textContent = "No upcoming events are currently listed. Colin writes and speaks about his World War II childhood in Burma, memoir, and wildlife.";
        note.style.cssText = "max-width:42rem;margin:1.5rem 0;line-height:1.6";
        heading.insertAdjacentElement("afterend", note);
      }
      main.querySelectorAll("h2").forEach((heading) => {
        if (/Do you want to book Colin/i.test(heading.textContent)) setText(heading, "Invite Colin to speak");
      });
      main.querySelectorAll("p").forEach((paragraph) => {
        if (/newest book|simple routines can clear mental space|A memoir of a World War II childhood/i.test(paragraph.textContent)) {
          setText(paragraph, "Colin can speak about memoir, World War II in Southeast Asia, travel, and wildlife conservation.");
        }
      });
    }

    if (/\/contact(?:\.html)?$/.test(path)) {
      main.querySelectorAll("h4").forEach((heading) => {
        if (/hello@fenwick\.com/i.test(heading.textContent)) hide(heading);
      });
      main.querySelectorAll("p").forEach((paragraph) => {
        if (/Interested in working together|Send me an email/i.test(paragraph.textContent)) {
          setText(paragraph, "No public email address is listed. Visit Colin’s Amazon author page for verified book and author information.");
        }
      });
      if (!main.querySelector('a[data-author-profile-link="true"]')) {
        const profileLink = document.createElement("a");
        profileLink.href = authorUrl;
        profileLink.target = "_blank";
        profileLink.rel = "noopener noreferrer";
        profileLink.dataset.authorProfileLink = "true";
        profileLink.textContent = "View Colin’s Amazon author page";
        profileLink.style.cssText = "display:inline-flex;margin:1rem 0;color:rgb(248,247,247);font-size:14px;text-decoration:underline;text-underline-offset:0.2em";
        main.querySelector("h1")?.insertAdjacentElement("afterend", profileLink);
      }
    }

    if (/\/about(?:\.html)?$/.test(path)) {
      const paragraphs = [...main.querySelectorAll("p")];
      const oldBio = paragraphs.filter((p) => /writes about how people think|Copenhagen|communication and design|forth book|life aligned/i.test(p.textContent));
      const bio = [
        "After retiring as an international banker, Colin began writing his memoir, A Leopard on My Roof, a labor of love that took more than twenty years to complete. While researching World War II in Southeast Asia, he worked at the Harvard Library, the Library of Congress, and the Imperial War Museum Library in London. At the Bread Loaf Writers’ Conference, he won first prize for a short story published in the school newsletter.",
        "His travels have taken him to remote places to study endemic wildlife, including Papua New Guinea, where he joined a study of birdwing butterflies with wingspans of up to eleven inches. A member of The Explorers Club, he has spent time in the Arctic Circle, Thailand, Russia, Ukraine, and Kenya, and returned to Burma—now Myanmar—where he lived as a young child.",
        "Colin’s interests include growing orchids, raising tropical fish, volunteering at the zoo, and writing and speaking about his childhood among leopards, tigers, and other jungle animals."
      ];
      oldBio.forEach((paragraph, index) => setText(paragraph, bio[index % bio.length]));
      main.querySelectorAll("h2").forEach((heading) => {
        if (/Do you want to book Colin Arrott Browning/i.test(heading.textContent)) setText(heading, "A Leopard on My Roof");
      });
      main.querySelectorAll("a").forEach((link) => {
        if (/^Contact\s*$/i.test(link.textContent)) {
          link.href = bookUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          setText(link.querySelector("p") || link, "Read on Amazon");
        }
      });
      main.querySelectorAll("section").forEach((section) => {
        if (/Awards|Upcoming events|Press kit|Agent contact/i.test(section.querySelector("h1,h2,h3,h4")?.textContent || "")) hide(section);
      });
      const authorImages = [...main.querySelectorAll('img[alt*="Colin Arrott Browning"], img[alt*="Alex Fenwick"]')];
      setImage(authorImages[0], portraitUrl, "Colin Arrott Browning, author of A Leopard on My Roof");
      setImage(authorImages[1], wildlifeUrl, "Colin Arrott Browning beside an elephant during his wildlife travels");
      authorImages.slice(2).forEach((image) => hide(image.closest('[data-framer-name="Image"]') || image));
      main.querySelectorAll('img[alt="Colin Arrott Browning"]').forEach((image) => {
        if (!image.currentSrc) hide(image.closest('[data-framer-name="Image"]') || image);
      });
      if (!main.querySelector('a[data-author-profile-link="true"]')) {
        const profileLink = document.createElement("a");
        profileLink.href = authorUrl;
        profileLink.target = "_blank";
        profileLink.rel = "noopener noreferrer";
        profileLink.dataset.authorProfileLink = "true";
        profileLink.textContent = "View Colin’s Amazon author page";
        profileLink.style.cssText = "display:inline-flex;margin:1rem 0;color:rgb(248,247,247);font-size:14px;text-decoration:underline;text-underline-offset:0.2em";
        main.querySelector("h1")?.insertAdjacentElement("afterend", profileLink);
      }
    }

    main.querySelectorAll("section").forEach((section) => {
      const heading = section.querySelector("h1,h2,h3")?.textContent.trim() || "";
      if (/Reader reviews|Testimonials|Awards|Upcoming events/i.test(heading)) hide(section);
    });
    main.querySelectorAll("button").forEach((button) => {
      if (/Load More/i.test(button.textContent)) hide(button);
    });
    document.querySelectorAll("#__framer-badge-container").forEach(hide);
    main.querySelectorAll("a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (/Get this template|Create a free website|Website by Sanna Granqvist/i.test(`${link.textContent} ${link.title}`)) hide(link);
      if (/^https?:\/\/(www\.)?(instagram|linkedin|facebook|twitter|x)\.com(?:\/|$)/i.test(href)) {
        link.removeAttribute("href");
        link.removeAttribute("target");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
      }
      if (/Browning writes about the balance between ambition and rest/i.test(link.parentElement?.textContent || "")) {
        link.parentElement.textContent = "Colin’s memoir grew from more than twenty years of research and writing about his World War II childhood in Burma.";
      }
    });
  }

  let scheduled = false;
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      transform();
    });
  };

  schedule();
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener("popstate", schedule);
})();
