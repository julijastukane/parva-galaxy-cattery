(function () {
  const cfg = window.CATTERY_CONFIG || {};

  // Extract Drive file ID from either a raw ID or full Drive share URL
  function extractDriveId(value) {
    if (!value) return "";
    const trimmed = String(value).trim();
    const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match) return match[1];
    const idParam = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idParam) return idParam[1];
    return trimmed;
  }

  // Photos stored with the site, e.g. "images/photo.jpg"
  function isLocalImage(value) {
    return /^images\//.test(String(value || "").trim());
  }

  // Convert Drive ID to a direct embeddable image URL
  function driveImageUrl(value, size = 1200) {
    if (isLocalImage(value)) return String(value).trim();
    const id = extractDriveId(value);
    if (!id) return "";
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${size}`;
  }

  function driveViewUrl(value) {
    if (isLocalImage(value)) return String(value).trim();
    const id = extractDriveId(value);
    if (!id) return "#pedigrees";
    return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
  }

  function setImageSlot(imgId, placeholderId, value, size = 1200) {
    const img = document.getElementById(imgId);
    const placeholder = document.getElementById(placeholderId);
    const url = driveImageUrl(value, size);
    if (!img) return;
    if (!url) {
      img.style.display = "none";
      return;
    }
    img.src = url;
    img.onload = () => {
      img.style.display = "block";
      if (placeholder) placeholder.classList.add("hidden");
    };
    img.onerror = () => {
      img.style.display = "none";
      if (placeholder) placeholder.classList.remove("hidden");
    };
  }

  // Branding
  if (cfg.brandName) {
    document.getElementById("brand-name").textContent = cfg.brandName;
    document.getElementById("footer-brand").textContent = cfg.brandName;
    document.title = `${cfg.brandName} | Scottish Fold & Straight`;
  }
  const displayEmail = document.getElementById("display-email");
  if (cfg.contactEmail && displayEmail) {
    displayEmail.textContent = cfg.contactEmail;
  }
  document.getElementById("year").textContent = new Date().getFullYear();
  document.querySelectorAll(".js-last-updated").forEach((el) => {
    el.textContent = cfg.lastUpdated || "";
    if (!cfg.lastUpdated) el.parentElement.hidden = true;
  });
  const boysImage = document.getElementById("boys-image");
  if (boysImage) boysImage.addEventListener("click", () => openLightbox(boysImage.src));

  // Hero & Parent Images
  setImageSlot("hero-image", "hero-placeholder", cfg.heroImage, 1400);
  if (cfg.parents) {
    setImageSlot("henry-image", "henry-placeholder", cfg.parents.henryImage, 1000);
    setImageSlot("galaxy-image", "galaxy-placeholder", cfg.parents.galaxyImage, 1000);
    setImageSlot("henry-pedigree-img", "henry-pedigree-placeholder", cfg.parents.henryPedigree, 1200);
    setImageSlot("galaxy-pedigree-img", "galaxy-pedigree-placeholder", cfg.parents.galaxyPedigree, 1200);

    const henryBtn = document.getElementById("henry-pedigree-btn");
    const galaxyBtn = document.getElementById("galaxy-pedigree-btn");
    if (cfg.parents.henryPedigree) henryBtn.href = driveViewUrl(cfg.parents.henryPedigree);
    else henryBtn.style.display = "none";
    if (cfg.parents.galaxyPedigree) galaxyBtn.href = driveViewUrl(cfg.parents.galaxyPedigree);
    else galaxyBtn.style.display = "none";
  }

  // Lightbox helper
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  function openLightbox(src) {
    if (!src) return;
    lightboxImg.src = src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
  document.getElementById("lightbox-close").addEventListener("click", () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
    }
  });

  // Enable zoom on pedigree previews
  ["henry-pedigree-img", "galaxy-pedigree-img"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => openLightbox(el.src));
  });

  // Render Henry's family
  const familyGrid = document.getElementById("family-grid");
  if (familyGrid && Array.isArray(cfg.family)) {
    cfg.family.forEach((cat) => {
      const rows = [["Breed", cat.breed], ["Colour", cat.colour], ["Born", cat.born], ["Health tests", cat.health]]
        .filter((r) => r[1]).map((r) => `<li><strong>${r[0]}:</strong> ${r[1]}</li>`).join("");
      const card = document.createElement("article");
      card.className = "litter-card";
      card.innerHTML = `
        <div class="litter-img-wrap family-img-wrap"><img src="${driveImageUrl(cat.image)}" alt="${cat.name}, Henry's ${cat.relation.toLowerCase()}" loading="lazy" /></div>
        <div class="litter-body">
          <span class="status-pill">${cat.relation}</span>
          <h3 style="margin-top:0.55rem;">${cat.title} ${cat.name}</h3>
          <ul class="detail-list">${rows}</ul>
          ${cat.note ? `<p class="profile-meta">${cat.note}</p>` : ""}
          ${cat.pedigree ? `<a class="text-link" href="${driveViewUrl(cat.pedigree)}" target="_blank" rel="noopener">View pedigree →</a>` : ""}
        </div>`;
      card.querySelector("img").addEventListener("click", () => openLightbox(driveImageUrl(cat.image, 1600)));
      familyGrid.appendChild(card);
    });
  }

  const kittenGrid = document.getElementById("henry-kitten-grid");
  if (kittenGrid && Array.isArray(cfg.henryKittenPhotos)) {
    cfg.henryKittenPhotos.forEach((photo) => {
      const fig = document.createElement("figure");
      fig.className = "captioned-photo";
      fig.innerHTML = `<div class="gallery-item"><img src="${driveImageUrl(photo.image)}" alt="${photo.alt || photo.caption + " as a kitten"}" loading="lazy" /></div><figcaption>${photo.caption}</figcaption>`;
      if (photo.position) fig.querySelector("img").style.objectPosition = photo.position;
      fig.querySelector("img").addEventListener("click", () => openLightbox(driveImageUrl(photo.image, 1600)));
      kittenGrid.appendChild(fig);
    });
  }

  // Render Litter Cards
  const litterGrid = document.getElementById("litter-grid");
  if (litterGrid && Array.isArray(cfg.litter)) {
    litterGrid.innerHTML = "";
    cfg.litter.forEach((kitten, idx) => {
      const imgId = `kitten-img-${idx}`;
      const phId = `kitten-ph-${idx}`;
      const card = document.createElement("article");
      card.className = "litter-card";
      card.innerHTML = `
        <div class="litter-img-wrap">
          <img id="${imgId}" alt="${kitten.name}" loading="lazy" />
          <div class="placeholder-overlay" id="${phId}">
            <span>Photo coming soon</span>
          </div>
        </div>
        <div class="litter-body">
          <span class="status-pill${kitten.status === "Reserved" ? " status-reserved" : ""}">${kitten.status || "Available"}</span>
          <h3 style="margin-top:0.55rem;">${kitten.name}</h3>
          <p class="profile-meta" style="margin-bottom:0.4rem;">${kitten.breed}</p>
          <div class="litter-tags">
            <span class="tag">${kitten.sex}</span>
            <span class="tag">${kitten.coat}</span>
          </div>
          <a href="#contact" class="text-link inquire-kitten" data-kitten="${kitten.name}">Inquire about this kitten →</a>
        </div>
      `;
      litterGrid.appendChild(card);
      setImageSlot(imgId, phId, kitten.driveImageId, 1000);
      const imgEl = document.getElementById(imgId);
      if (imgEl) imgEl.addEventListener("click", () => openLightbox(imgEl.src));
    });

    litterGrid.querySelectorAll(".inquire-kitten").forEach((link) => {
      link.addEventListener("click", () => {
        const select = document.getElementById("kitten");
        const val = link.getAttribute("data-kitten");
        if (!select || !val) return;
        for (const opt of select.options) {
          if (opt.value.toLowerCase().includes(val.split("—")[0].trim().toLowerCase())) {
            select.value = opt.value;
            break;
          }
        }
      });
    });
  }

  // Render Gallery from Google Drive Folder API OR manual ID list
  async function loadGallery() {
    const grid = document.getElementById("gallery-grid");
    const status = document.getElementById("gallery-status");
    if (!grid) return;

    function appendPhotos(ids) {
      grid.innerHTML = "";
      ids.forEach((item) => {
        const id = typeof item === "string" ? item : item.id;
        const name = typeof item === "string" ? "Cattery photo" : (item.name || "Cattery photo");
        const wrap = document.createElement("div");
        wrap.className = "gallery-item";
        const img = document.createElement("img");
        img.src = driveImageUrl(id, 1000);
        img.alt = name;
        img.loading = "lazy";
        img.addEventListener("click", () => openLightbox(driveImageUrl(id, 1600)));
        wrap.appendChild(img);
        grid.appendChild(wrap);
      });
    }

    // Automatic folder loading via Google Drive API v3
    if (cfg.googleDriveFolderId && cfg.googleDriveApiKey) {
      try {
        const q = encodeURIComponent(
          `'${cfg.googleDriveFolderId}' in parents and mimeType contains 'image/' and trashed = false`
        );
        const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,mimeType)&pageSize=50&key=${encodeURIComponent(cfg.googleDriveApiKey)}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Drive API request failed");
        const data = await res.json();
        if (data.files && data.files.length > 0) {
          appendPhotos(data.files);
          return;
        }
        status.textContent = "No images found in the specified Google Drive folder yet.";
        return;
      } catch (err) {
        console.warn("Google Drive folder fetch error:", err);
        status.textContent = "Could not load the Google Drive folder. Check that it is shared publicly and your API key is valid.";
        return;
      }
    }

    // Fallback: manual Drive IDs list
    if (Array.isArray(cfg.galleryDriveIds) && cfg.galleryDriveIds.length > 0) {
      appendPhotos(cfg.galleryDriveIds);
      return;
    }

    status.innerHTML = 'No gallery folder configured yet. Open <code>config.js</code> and add your <code>googleDriveFolderId</code> (with API key) or paste image IDs into <code>galleryDriveIds</code>.';
  }

  loadGallery();

  // Contact Form Submission
  const form = document.getElementById("inquiry-form");
  const feedback = document.getElementById("form-feedback");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get("name");
      const email = formData.get("email");
      const phone = formData.get("phone") || "Not provided";
      const kitten = formData.get("kitten");
      const message = formData.get("message");

      // Option 0: Google Sheets via Apps Script web app
      if (cfg.sheetsEndpoint) {
        feedback.textContent = "Sending your inquiry...";
        const payload = new URLSearchParams({
          name: name || "",
          email: email || "",
          phone: formData.get("phone") || "",
          kitten: kitten || "",
          message: message || "",
          page: window.location.href
        });
        try {
          // Apps Script does not send CORS headers, so the response cannot be read; a sent request counts as success.
          await fetch(cfg.sheetsEndpoint, { method: "POST", mode: "no-cors", body: payload });
          form.reset();
          feedback.textContent = "Thank you! Your inquiry has been sent. We will reply by email soon.";
        } catch {
          feedback.textContent = "Network error. Please check your connection and try again.";
        }
        return;
      }

      // Option 1: Formspree
      if (cfg.formspreeEndpoint) {
        feedback.textContent = "Sending your inquiry...";
        formData.append("_subject", `Kitten inquiry: ${kitten} — ${name}`);
        try {
          const res = await fetch(cfg.formspreeEndpoint, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" }
          });
          if (res.ok) {
            form.reset();
            feedback.textContent = "Thank you! Your inquiry has been sent.";
          } else {
            feedback.textContent = "Could not send right now. Please try again in a few minutes.";
          }
        } catch {
          feedback.textContent = "Network error. Please check your connection and try again.";
        }
        return;
      }

      // Option 2: Default mailto fallback
      const recipient = cfg.contactEmail || "julija.stukane@gmail.com";
      const subject = encodeURIComponent(`Kitten Inquiry: ${kitten} — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nInterested in: ${kitten}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      feedback.textContent = "Opening your email app to send the inquiry...";
    });
  }
})();
