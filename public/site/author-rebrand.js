(() => {
  const bookUrl = "https://www.amazon.com/Leopard-My-Roof-World-Childhood-ebook/dp/B0GMXGR6PL?ref_=ast_author_mpb";
  const authorUrl = "https://www.amazon.com/stores/Mr.-Colin-Arrott-Browning/author/B0GN9RKQD7?ref=ap_rdr&shoppingPortalEnabled=true";
  const coverUrl = "/colin-book-cover.jpg";
  const authorPortraitUrl = "/colin-author-portrait.jpg";
  const bookPageUrl = "/books/a-leopard-on-my-roof";
  const memoir = "A Leopard on My Roof";
  const bookTitle = "A Leopard on My Roof: My World War II Childhood";
  const description = "In 1936, one-year-old Colin Browning is swept into the vibrant world of British-ruled Burma. As his American mother battles rigid colonial rules and daily fears of vermin and malaria, Colin embraces Rangoon, learning Hindustani, cherishing Sissy, his beloved ayah, and calling the exotic city home. War shatters that childhood when the Japanese invasion forces a frantic escape to India. While Colin endures exile and hostile Uncle Harold, his father survives a brutal 300-mile jungle trek, suffering malaria, dehydration, and blistered feet. Six months later, Colin barely recognizes the frail man who has returned home. Reunited, the family drifts across wartime India and Pakistan as Colin attends five schools in three years, shaped by upheaval and uncertainty. In 1944, mother and son brave submarine-filled seas for their final journey to America. By age nine, Colin has circled the globe—his extraordinary childhood forged by wonder, war, resilience, and survival.";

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

  function replaceLegacyCopy(value) {
    return value
      .replace(/hello@fenwick\.com/gi, "Cabrowning@gmail.com")
      .replace(/Alex Fenwick/gi, "Colin Arrott Browning")
      .replace(/\bAlex\b/g, "Colin")
      .replace(/\bFenwick\b/g, "Browning")
      .replace(/Deep Focus/gi, memoir)
      .replace(/Better Systems/gi, memoir)
      .replace(/The Clarity Habit/gi, memoir);
  }

  function replaceAnimatedHeroName(heading) {
    const combinedText = heading.textContent.replace(/\s/g, "");
    if (!/AlexFenwick/i.test(combinedText)) return;

    const groups = [[]];
    const collectTextNodes = (element) => {
      for (const child of element.childNodes) {
        if (child.nodeType === Node.ELEMENT_NODE && child.nodeName === "BR") {
          groups.push([]);
        } else if (child.nodeType === Node.TEXT_NODE) {
          groups[groups.length - 1].push(child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          collectTextNodes(child);
        }
      }
    };
    collectTextNodes(heading);

    const distributeText = (textNodes, value) => {
      const characters = Array.from(value);
      textNodes.forEach((textNode, nodeIndex) => {
        const start = Math.floor((nodeIndex * characters.length) / textNodes.length);
        const end = Math.floor(((nodeIndex + 1) * characters.length) / textNodes.length);
        textNode.nodeValue = characters.slice(start, end).join("");
      });
    };

    if (groups.length > 1) {
      distributeText(groups[0], "Colin Arrott");
      distributeText(groups[1], "Browning");
      return;
    }

    distributeText(groups.flat(), "Colin Arrott Browning");
  }

  function setImage(image, src, alt) {
    if (!image) return;
    if (image.getAttribute("src") !== src || image.hasAttribute("srcset")) {
      image.src = src;
      image.removeAttribute("srcset");
    }
    if (image.alt !== alt) image.alt = alt;
    image.dataset.authorRebrand = src;
  }

  function showWholeAuthorImage(image) {
    if (!image) return;
    image.style.setProperty("display", "block", "important");
    image.style.setProperty("width", "100%", "important");
    image.style.setProperty("height", "auto", "important");
    image.style.setProperty("object-fit", "contain", "important");
    image.style.setProperty("object-position", "center", "important");

    const frame = image.closest('[data-framer-name="Image"]');
    const fitFrame = () => {
      if (!frame || !image.naturalWidth || !image.naturalHeight) return;
      frame.style.setProperty("aspect-ratio", `${image.naturalWidth} / ${image.naturalHeight}`, "important");
      frame.style.setProperty("height", "auto", "important");
      frame.style.setProperty("overflow", "visible", "important");
    };

    if (image.complete) fitFrame();
    else if (image.dataset.authorImageLoad !== image.src) {
      image.dataset.authorImageLoad = image.src;
      image.addEventListener("load", fitFrame, { once: true });
    }
  }

  function wireNewsletterForm(main) {
    main.querySelectorAll("form").forEach((form) => {
      if (form.dataset.authorNewsletter || !/newsletter/i.test(form.closest("section")?.textContent || form.textContent)) return;
      const input = form.querySelector('input[type="email"]');
      if (!input) return;

      form.dataset.authorNewsletter = "true";
      input.required = true;
      input.autocomplete = "email";
      input.setAttribute("aria-label", "Your email address");
      input.placeholder ||= "Your email address";

      const status = document.createElement("p");
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.style.cssText = "margin-top:0.75rem;line-height:1.5;color:#f8f7f7";
      form.insertAdjacentElement("afterend", status);

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const email = input.value.trim();
        const subject = encodeURIComponent("Monthly newsletter signup");
        const body = encodeURIComponent(`Please add ${email} to Colin’s monthly newsletter.`);
        status.replaceChildren();
        status.append("Your email app will open a message to Colin. Send it to complete your signup. ");
        const mailLink = document.createElement("a");
        mailLink.href = `mailto:Cabrowning@gmail.com?subject=${subject}&body=${body}`;
        mailLink.textContent = "Open email to subscribe";
        mailLink.style.cssText = "color:#f8f7f7;text-underline-offset:0.2em";
        status.append(mailLink);
      });
    });
  }

  function renderBookDetail(main) {
    if (main.querySelector('[data-author-book-page="true"]')) return;

    const legacyContent = [...main.children].find(
      (child) => child.querySelector("h1, h2") && !child.querySelector("sectionheader"),
    );
    if (!legacyContent) return;

    const page = document.createElement("article");
    page.dataset.authorBookPage = "true";
    page.setAttribute("aria-labelledby", "author-book-title");
    page.style.cssText = "background:#080808;color:#f8f7f7;padding:clamp(2rem,7vw,6rem) clamp(1.25rem,6vw,5rem);font-family:inherit";
    page.innerHTML = `
      <header style="max-width:1120px;margin:0 auto 2rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;border-bottom:1px solid #525252;padding-bottom:1rem">
        <a href="/" style="color:#f8f7f7;font-weight:650;text-decoration:none">Colin Arrott Browning</a>
        <button type="button" data-author-menu-toggle aria-controls="author-book-navigation" aria-expanded="false" style="min-height:2.75rem;padding:0.6rem 1.2rem;border:1px solid #777;border-radius:999px;background:#f8f7f7;color:#080808;font:inherit;font-weight:650;cursor:pointer">Menu</button>
        <nav id="author-book-navigation" aria-label="Main navigation" hidden style="display:none;flex-wrap:wrap;gap:1rem">
          <a href="/" style="color:#f8f7f7">Home</a><a href="/about" style="color:#f8f7f7">About</a><a href="/books" style="color:#f8f7f7">Books</a><a href="/events" style="color:#f8f7f7">Events</a><a href="/contact" style="color:#f8f7f7">Contact</a>
        </nav>
      </header>
      <div style="max-width:1120px;margin:0 auto;display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);gap:clamp(2rem,7vw,6rem);align-items:center">
        <figure style="margin:0;max-width:480px;justify-self:center;width:100%">
          <img src="${coverUrl}" alt="Cover of A Leopard on My Roof: My World War II Childhood by Colin A. Browning" style="display:block;width:100%;height:auto;max-height:740px;object-fit:contain" fetchpriority="high">
        </figure>
        <div>
          <p style="margin:0 0 1rem;color:#ffc2f0;font-size:0.9rem;letter-spacing:0.12em;text-transform:uppercase">A memoir</p>
          <h1 id="author-book-title" style="margin:0;font-size:clamp(2.5rem,6vw,5rem);line-height:1.04;letter-spacing:-0.045em;color:#f8f7f7">${bookTitle}</h1>
          <p style="margin:1rem 0 0;color:#b5b5b5;font-size:1.2rem;line-height:1.5">By Colin A. Browning</p>
          <div aria-label="Rated 4.4 out of 5 stars from 40 global ratings on Amazon" style="display:flex;align-items:center;gap:0.7rem;margin:1.5rem 0 0;font-size:1.05rem">
            <span aria-hidden="true" style="color:#ffc2f0;letter-spacing:0.12em">★★★★☆</span>
            <span>4.4 out of 5</span>
            <span style="color:#b5b5b5">· 40 global ratings</span>
          </div>
          <a href="${bookUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;min-height:3.25rem;margin:2rem 0 0;padding:0.8rem 1.4rem;border-radius:999px;background:#f8f7f7;color:#080808;font-size:1rem;font-weight:650;text-decoration:none">Available on Amazon</a>
          <a href="${authorUrl}" target="_blank" rel="noopener noreferrer" style="display:block;width:fit-content;margin:1rem 0 0;color:#f8f7f7;text-underline-offset:0.25em">Visit Colin’s Amazon Author Page</a>
        </div>
      </div>
      <section aria-labelledby="book-overview-title" style="max-width:840px;margin:clamp(4rem,10vw,8rem) auto 0">
        <h2 id="book-overview-title" style="margin:0 0 1.25rem;font-size:clamp(1.8rem,4vw,2.5rem);line-height:1.15;color:#f8f7f7">Book overview</h2>
        <p style="margin:0;color:#e6e6e6;font-size:clamp(1rem,2vw,1.2rem);line-height:1.75">${description}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.5rem;margin-top:2rem;padding-top:1.25rem;border-top:1px solid #525252;color:#b5b5b5;font-size:0.95rem">
          <span>Published February 11, 2026</span><span>English</span><span>315 pages</span>
        </div>
        <figure style="display:flex;align-items:center;gap:1.25rem;margin:3rem 0 0;padding-top:2rem;border-top:1px solid #525252">
          <img src="${authorPortraitUrl}" alt="Colin Arrott Browning, author of A Leopard on My Roof" loading="lazy" style="display:block;width:min(12rem,40vw);height:auto;max-width:100%;border-radius:0.5rem;object-fit:contain;object-position:center">
          <figcaption><strong style="display:block;color:#f8f7f7">Colin A. Browning</strong><span style="display:block;margin-top:0.35rem;color:#b5b5b5;line-height:1.5">Author of A Leopard on My Roof</span></figcaption>
        </figure>
      </section>
      <section aria-labelledby="book-reviews-title" style="max-width:840px;margin:clamp(4rem,10vw,8rem) auto 0">
        <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:1rem;border-bottom:1px solid #525252;padding-bottom:1rem">
          <h2 id="book-reviews-title" style="margin:0;font-size:clamp(1.8rem,4vw,2.5rem);line-height:1.15;color:#f8f7f7">Reader reviews</h2>
          <a href="${bookUrl}#customerReviews" target="_blank" rel="noopener noreferrer" style="color:#f8f7f7;text-underline-offset:0.25em">Read reviews on Amazon</a>
        </div>
        <blockquote style="margin:1.5rem 0 0;padding:1.5rem 0;border-bottom:1px solid #525252;color:#e6e6e6;line-height:1.7">
          <p style="margin:0 0 0.75rem;color:#ffc2f0" aria-label="5 out of 5 stars">★★★★★</p>
          <p style="margin:0 0 0.75rem;font-size:1.1rem">“This book immerses you in the trials, tribulations and triumphs of a young man in Burma, India and modern day Pakistan before and during World War 2. It’s reminiscent of the movie <em>Empire of the Sun</em>.”</p>
          <footer style="color:#b5b5b5">Amazon Customer · Verified Purchase · June 5, 2026</footer>
        </blockquote>
        <blockquote style="margin:0;padding:1.5rem 0;border-bottom:1px solid #525252;color:#e6e6e6;line-height:1.7">
          <p style="margin:0 0 0.75rem;color:#ffc2f0" aria-label="4 out of 5 stars">★★★★☆</p>
          <p style="margin:0 0 0.75rem;font-size:1.1rem">“An interesting retelling of a young boy’s life while living in Burma and India during World War II. A must-read for anyone who enjoys history!”</p>
          <footer style="color:#b5b5b5">Andrea Warbrouck · September 8, 2026</footer>
        </blockquote>
        <blockquote style="margin:0;padding:1.5rem 0;color:#e6e6e6;line-height:1.7">
          <p style="margin:0 0 0.75rem;color:#ffc2f0" aria-label="5 out of 5 stars">★★★★★</p>
          <p style="margin:0 0 0.75rem;font-size:1.1rem">“This is a raw story of a child’s experience during World War Two. This is a perfect book for both teens and adults!”</p>
          <footer style="color:#b5b5b5">Valarie · July 2, 2026</footer>
        </blockquote>
      </section>`;

    const responsive = document.createElement("style");
    responsive.textContent = "@media(max-width:760px){[data-author-book-page=true]>div:first-of-type{grid-template-columns:minmax(0,1fr)!important;gap:2.5rem!important}[data-author-book-page=true] figure:first-child{max-width:340px}[data-author-book-page=true]>header{flex-wrap:wrap}[data-author-book-page=true]>header nav:not([hidden]){width:100%}}";
    page.append(responsive);
    const menuButton = page.querySelector("[data-author-menu-toggle]");
    const menu = page.querySelector("#author-book-navigation");
    menuButton?.addEventListener("click", () => {
      const isOpen = menu?.hidden ?? true;
      if (menu) {
        menu.hidden = !isOpen;
        menu.style.display = isOpen ? "flex" : "none";
      }
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    legacyContent.before(page);
    hide(legacyContent);
  }

  function transform() {
    const main = document.querySelector("#main");
    if (!main) return;

    const path = window.location.pathname;
    const isBookDetail = /\/books\/[^/]+(?:\.html)?$/.test(path);
    const canonicalPath = path.replace(/^\/site(?=\/)/, "").replace(/\.html$/, "").replace(/\/index$/, "") || "/";
    document.title = isBookDetail
      ? `${memoir} — Colin Arrott Browning`
      : document.title.replace(/Alex Fenwick|Fenwick/g, "Colin Arrott Browning");
    const pageDescription = /\/books\/[^/]+(?:\.html)?$/.test(window.location.pathname)
      ? `${memoir}: ${description}`
      : "Colin Arrott Browning is the author of A Leopard on My Roof, a memoir of his World War II childhood in Burma.";
    const retailerLogos = {
      1: ["Google Play Books", "/site/assets/images/retailer-google-play.png"],
      2: ["Amazon Kindle", "/site/assets/images/retailer-amazon.png"],
      3: ["Barnes & Noble", "/site/assets/images/retailer-barnes-noble.png"],
      4: ["Goodreads", "/site/assets/images/retailer-goodreads.png"],
    };
    document.querySelectorAll('[data-framer-name^="Logo Card"] [data-framer-name^="Logo "]').forEach((logo) => {
      const number = Number(logo.dataset.framerName.match(/Logo (\d+)/)?.[1]);
      const retailer = retailerLogos[number];
      if (!retailer) return;
      const logoWidth = window.matchMedia("(max-width: 809px)").matches ? 168 : 208;
      const logoHeight = window.matchMedia("(max-width: 809px)").matches ? 88 : 104;
      const card = logo.closest('[data-framer-name^="Logo Card"]');
      card?.style.setProperty("width", `${logoWidth}px`, "important");
      card?.style.setProperty("height", `${logoHeight}px`, "important");
      card?.style.setProperty("flex", `0 0 ${logoWidth}px`, "important");
      logo.style.setProperty("width", `${logoWidth}px`, "important");
      logo.style.setProperty("height", `${logoHeight}px`, "important");
      if (logo.dataset.authorRetailer === retailer[0]) return;
      const image = document.createElement("img");
      image.src = retailer[1];
      image.alt = retailer[0];
      image.loading = "lazy";
      image.decoding = "async";
      image.style.cssText = "display:block;width:100%;height:100%;object-fit:contain";
      logo.replaceChildren(image);
      logo.style.setProperty("display", "flex", "important");
      logo.style.setProperty("align-items", "center", "important");
      logo.style.setProperty("justify-content", "center", "important");
      logo.setAttribute("aria-label", retailer[0]);
      logo.dataset.authorRetailer = retailer[0];
    });
    main.querySelectorAll('[data-framer-name="Highlight Image"] svg image').forEach((image) => {
      image.setAttribute("href", coverUrl);
      image.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", coverUrl);
      image.setAttribute("preserveAspectRatio", "xMidYMid meet");
    });

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.content = pageDescription;
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((meta) => {
      meta.content = document.title;
    });
    document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach((meta) => {
      meta.content = pageDescription;
    });
    const canonicalUrl = `https://colinabrowning.vercel.app${canonicalPath}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
    const socialUrl = document.querySelector('meta[property="og:url"]');
    if (socialUrl) socialUrl.content = canonicalUrl;
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((meta) => {
      meta.content = document.title;
    });
    document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach((meta) => {
      meta.content = pageDescription;
    });
    document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach((meta) => {
      meta.content = isBookDetail ? coverUrl : "https://colinabrowning.vercel.app/colin-author-portrait.jpg";
    });

    if (path === "/" || path === "/site" || /(?:^|\/)index\.html$/.test(path)) {
      document.title = "Colin Arrott Browning | A Leopard on My Roof";
      main.querySelectorAll("h1").forEach((heading) => {
        const headingText = heading.textContent.replace(/\s/g, "");
        if (/AlexFenwick/i.test(headingText)) replaceAnimatedHeroName(heading);
        if (!/^(AlexFenwick|ColinArrottBrowning|ColinBrowning)$/i.test(headingText)) return;

        heading.style.setProperty("color", "#fff", "important");
        heading.setAttribute("aria-label", "Colin Arrott Browning");
        const headingFontSize = "clamp(2.75rem, 16vw, 12rem)";
        heading.style.setProperty("font-size", headingFontSize, "important");
        heading.querySelectorAll("span").forEach((span) => {
          span.style.setProperty("font-size", headingFontSize, "important");
        });
        heading.style.setProperty("word-break", "normal", "important");
        heading.style.setProperty("overflow-wrap", "normal", "important");
        heading.style.setProperty("max-width", "100%", "important");
        main.querySelectorAll('header [data-framer-name="Bottom section"] [data-framer-name="Text Wrapper"]').forEach((wrapper) => {
          wrapper.style.setProperty("overflow", "visible", "important");
        });
      });
      main.querySelectorAll("h5").forEach((heading) => {
        if (/^and$|^,$/.test(heading.textContent.trim()) || !heading.textContent.trim()) hide(heading);
      });
      if (window.matchMedia("(max-width: 809px)").matches) {
        main.querySelector('header [data-framer-name="Arrow Wrapper"]')?.style.setProperty("margin-top", "16px", "important");
      }
      const heroBookLinks = [...main.querySelectorAll("h5 a[href*='/books/']")];
      heroBookLinks.forEach((link, index) => {
        if (index === 0) {
          link.href = bookPageUrl;
          link.removeAttribute("target");
          link.removeAttribute("rel");
          setText(link, memoir);
        } else {
          hide(link.closest("h5") || link);
        }
      });
      main.querySelectorAll("h5").forEach((heading) => {
        if (/^and$|^,$/.test(heading.textContent.trim())) hide(heading);
      });
      const homeBookItems = [...main.querySelectorAll('[data-framer-name="Book List"] a[data-framer-name="Logo Item"]')];
      homeBookItems.forEach((card, index) => {
        if (index > 0) {
          hide(card);
          return;
        }
        card.href = bookPageUrl;
        card.removeAttribute("target");
        card.removeAttribute("rel");
        card.setAttribute("aria-label", `${memoir} — view book details`);
        card.querySelectorAll("p").forEach((paragraph) => {
          const text = paragraph.textContent.trim();
          if (/Deep Focus|Better Systems|The Clarity Habit/i.test(text)) setText(paragraph, memoir);
          if (/Pre-order now|Open Library/i.test(text)) setText(paragraph, "Available on Amazon");
          if (/^2026$/.test(text)) hide(paragraph);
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
      if (/Coming soon: (?:Deep Focus|A Leopard on My Roof)(?:\s*\(\d{4}\))?/i.test(heading.textContent)) setText(heading, memoir);
    });
    main.querySelectorAll("p").forEach((paragraph) => {
      if (/In his newest book,|Browning shows how simple routines|In Deep Focus,|offers a practical guide to mastering attention/i.test(paragraph.textContent)) setText(paragraph, description);
      if (/^Alex Fenwick$/.test(paragraph.textContent.trim())) setText(paragraph, "Colin Arrott Browning");
      if (/balance between ambition and rest|practical ways to think, work, and recover/i.test(paragraph.textContent)) {
        setText(paragraph, "After retiring as an international banker, Colin spent more than twenty years writing A Leopard on My Roof, his memoir of a World War II childhood in Burma.");
      }
    });
    wireNewsletterForm(main);
    const authorImages = [...main.querySelectorAll('img[alt*="Author Colin Arrott Browning"], img[alt*="Author Alex Fenwick"]')];
    setImage(authorImages[0], authorPortraitUrl, "Colin Arrott Browning, author of A Leopard on My Roof");
    setImage(authorImages[1], "/colin-author-wildlife.jpg", "Colin Arrott Browning beside an elephant during his wildlife travels");
    authorImages.forEach(showWholeAuthorImage);

    const bookCards = [...main.querySelectorAll('a[data-framer-name="Book Item"]')];
    bookCards.forEach((card, index) => {
      if (index > 0) {
        hide(card);
        return;
      }
      const name = card.querySelector('[data-framer-name="Name"] p');
      const subtitle = card.querySelector('[data-framer-name="Details"] [data-framer-name="Text"] p');
      const badge = card.querySelector('[data-framer-name="Card Cover"] [data-framer-name="Text"] p');
      card.href = bookPageUrl;
      card.removeAttribute("target");
      card.removeAttribute("rel");
      card.setAttribute("aria-label", `${memoir} — view book details`);
      setText(name, memoir);
      setText(subtitle, "My World War II Childhood");
      setText(badge, "Memoir");
      const cover = card.querySelector('[data-framer-name="Card Cover"] img');
      setImage(cover, coverUrl, "Cover of A Leopard on My Roof: My World War II Childhood by Colin A. Browning");
      if (cover) cover.style.setProperty("object-fit", "contain", "important");
    });

    if (isBookDetail) {
      renderBookDetail(main);
      document.title = `${bookTitle} — Colin Arrott Browning`;
      main.querySelectorAll("h1").forEach((heading) => setText(heading, bookTitle));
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
      main.querySelectorAll("blockquote").forEach((quote) => {
        if (!quote.closest('[data-author-book-page="true"]')) hide(quote);
      });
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
          setText(paragraph, "For enquiries about Colin’s memoir, writing, or speaking, send him an email.");
        }
      });
      if (!main.querySelector('a[data-author-email="true"]')) {
        const emailLink = document.createElement("a");
        emailLink.href = "mailto:Cabrowning@gmail.com";
        emailLink.dataset.authorEmail = "true";
        emailLink.textContent = "Cabrowning@gmail.com";
        emailLink.style.cssText = "display:inline-flex;margin:1rem 0;color:rgb(248,247,247);font-size:16px;text-decoration:underline;text-underline-offset:0.2em";
        main.querySelector("h1")?.insertAdjacentElement("afterend", emailLink);
      }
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
      oldBio.forEach((paragraph, index) => {
        if (index < bio.length) setText(paragraph, bio[index]);
        else hide(paragraph);
      });
      main.querySelectorAll("h2").forEach((heading) => {
        if (/Do you want to book Colin Arrott Browning/i.test(heading.textContent)) setText(heading, "A Leopard on My Roof");
      });
      main.querySelectorAll("a").forEach((link) => {
        if (/^Contact\s*$/i.test(link.textContent)) {
          link.href = "mailto:Cabrowning@gmail.com";
          link.removeAttribute("target");
          setText(link.querySelector("p") || link, "Email Colin");
        }
      });
      main.querySelectorAll("section").forEach((section) => {
        if (/Awards|Upcoming events|Press kit|Agent contact/i.test(section.querySelector("h1,h2,h3,h4")?.textContent || "")) hide(section);
      });
      const authorImages = [...main.querySelectorAll('img[alt*="Colin Arrott Browning"], img[alt*="Alex Fenwick"]')];
      setImage(authorImages[0], authorPortraitUrl, "Colin Arrott Browning, author of A Leopard on My Roof");
      setImage(authorImages[1], "/colin-author-wildlife.jpg", "Colin Arrott Browning beside an elephant during his wildlife travels");
      authorImages.forEach(showWholeAuthorImage);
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
      if (!section.closest('[data-author-book-page="true"]') && /Reader reviews|Testimonials|Awards|Upcoming events/i.test(heading)) hide(section);
    });
    main.querySelectorAll("button").forEach((button) => {
      if (/Load More/i.test(button.textContent)) hide(button);
    });
    document.querySelectorAll("#__framer-badge-container").forEach(hide);
    document.querySelectorAll('a[href^="mailto:hello@fenwick.com" i]').forEach((link) => {
      link.href = "mailto:Cabrowning@gmail.com";
      if (/hello@fenwick\.com/i.test(link.textContent)) setText(link, "Cabrowning@gmail.com");
    });
    document.querySelectorAll('footer, [data-framer-name*="Footer"]').forEach((footer) => {
      footer.querySelectorAll("a").forEach((link) => {
        if (/instagram|linkedin|facebook|twitter|x \(twitter\)/i.test(link.textContent.trim())) hide(link.closest('[data-framer-name]') || link);
        if (/^contact$/i.test(link.textContent.trim())) {
          link.href = "mailto:Cabrowning@gmail.com";
          link.removeAttribute("target");
          link.textContent = "Email Colin";
        }
      });
      footer.querySelectorAll("p, span").forEach((element) => {
        if (/^2026$|^Social$/i.test(element.textContent.trim())) hide(element);
        else if (/©\s*2026/.test(element.textContent)) element.textContent = element.textContent.replace(/©\s*2026/, `© ${new Date().getFullYear()}`);
      });
    });
    document.querySelectorAll("nav a").forEach((link) => {
      if (!/^Get template$/i.test(link.textContent.trim())) return;
      link.href = authorUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", "Visit Colin Arrott Browning’s Amazon author page");
      const label = link.querySelector("p, span") || link;
      label.textContent = "Visit Author Store";
    });
    document.querySelectorAll('[data-framer-name="Buy Template Button"]').forEach(hide);

    main.querySelectorAll("a").forEach((link) => {
      const href = link.getAttribute("href") || "";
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

    const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = textWalker.nextNode())) {
      if (textNode.parentElement?.closest("script,style,noscript")) continue;
      const cleanedText = replaceLegacyCopy(textNode.nodeValue || "");
      if (cleanedText !== textNode.nodeValue) textNode.nodeValue = cleanedText;
    }

    document.querySelectorAll("[alt], [aria-label], [title]").forEach((element) => {
      ["alt", "aria-label", "title"].forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (value) element.setAttribute(attribute, replaceLegacyCopy(value));
      });
    });
    document.title = replaceLegacyCopy(document.title);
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

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const bookLink = event.target.closest(`#main a[href="${bookPageUrl}"]`);
    if (!bookLink) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.assign(bookLink.href);
  }, true);

  schedule();
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener("popstate", schedule);
  window.addEventListener("resize", schedule, { passive: true });
})();
