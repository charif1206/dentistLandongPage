function setText(id, value) {
  if (typeof value !== "string") {
    return;
  }

  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function setHref(id, value) {
  if (typeof value !== "string") {
    return;
  }

  const element = document.getElementById(id);
  if (element && element.tagName === "A") {
    element.href = value;
  }
}

function setImageById(id, image) {
  if (!image || typeof image !== "object") {
    return;
  }

  const element = document.getElementById(id);
  if (!element || element.tagName !== "IMG") {
    return;
  }

  if (typeof image.src === "string") {
    element.src = image.src;
  }

  if (typeof image.alt === "string") {
    element.alt = image.alt;
  }
}

function applyServices(services) {
  setText("services-title", services?.title);
  setText("services-cta-text", services?.ctaText);

  const cards = document.querySelectorAll('[data-service-card="true"]');
  if (!Array.isArray(services?.items)) {
    return;
  }

  services.items.forEach((item, index) => {
    const card = cards[index];
    if (!card) {
      return;
    }

    const icon = card.querySelector('[data-service-icon="true"]');
    const title = card.querySelector('[data-service-title="true"]');
    const description = card.querySelector('[data-service-description="true"]');

    if (icon && typeof item.icon === "string") {
      icon.textContent = item.icon;
    }

    if (title && typeof item.title === "string") {
      title.textContent = item.title;
    }

    if (description && typeof item.description === "string") {
      description.textContent = item.description;
    }
  });
}

function applyWhyUs(whyUs) {
  setText("why-us-title", whyUs?.title);
  setText("experience-value", whyUs?.experience?.value);
  setText("experience-label", whyUs?.experience?.label);

  const items = document.querySelectorAll('[data-why-item="true"]');
  if (!Array.isArray(whyUs?.items)) {
    return;
  }

  whyUs.items.forEach((item, index) => {
    const itemElement = items[index];
    if (!itemElement) {
      return;
    }

    const icon = itemElement.querySelector('[data-why-icon="true"]');
    const title = itemElement.querySelector('[data-why-title="true"]');
    const description = itemElement.querySelector('[data-why-description="true"]');

    if (icon && typeof item.icon === "string") {
      icon.textContent = item.icon;
    }

    if (title && typeof item.title === "string") {
      title.textContent = item.title;
    }

    if (description && typeof item.description === "string") {
      description.textContent = item.description;
    }
  });
}

function applyJourney(journey) {
  setText("journey-title", journey?.title);
  setText("journey-subtitle", journey?.subtitle);

  const stepImages = document.querySelectorAll('[data-step-image="true"]');
  if (!Array.isArray(journey?.steps)) {
    return;
  }

  journey.steps.forEach((step, index) => {
    const image = stepImages[index];
    if (!image) {
      return;
    }

    if (typeof step.src === "string") {
      image.src = step.src;
    }

    if (typeof step.alt === "string") {
      image.alt = step.alt;
    }
  });
}

function applyClinicGallery(clinicGallery) {
  setText("clinic-title", clinicGallery?.title);

  const images = document.querySelectorAll('[data-clinic-image="true"]');
  if (!Array.isArray(clinicGallery?.images)) {
    return;
  }

  clinicGallery.images.forEach((item, index) => {
    const image = images[index];
    if (!image) {
      return;
    }

    if (typeof item.src === "string") {
      image.src = item.src;
    }

    if (typeof item.alt === "string") {
      image.alt = item.alt;
    }
  });
}

function applyFooter(footer) {
  setText("footer-brand", footer?.brand);

  const links = document.querySelectorAll('[data-footer-link="true"]');
  if (!Array.isArray(footer?.links)) {
    return;
  }

  footer.links.forEach((item, index) => {
    const link = links[index];
    if (!link) {
      return;
    }

    if (typeof item.text === "string") {
      link.textContent = item.text;
    }

    if (typeof item.href === "string") {
      link.href = item.href;
    }
  });
}

function applyNavigation(navigation) {
  setText("nav-book-text", navigation?.bookText);

  const navLinks = document.querySelectorAll("#main-nav-links a");
  if (!Array.isArray(navigation?.items)) {
    return;
  }

  navigation.items.forEach((item, index) => {
    const navLink = navLinks[index];
    if (!navLink) {
      return;
    }

    if (typeof item.text === "string") {
      navLink.textContent = item.text;
    }

    if (typeof item.href === "string") {
      navLink.href = item.href;
    }
  });
}

function applyContent(content) {
  if (typeof content?.meta?.title === "string") {
    document.title = content.meta.title;
  }

  if (typeof content?.branding?.logoAlt === "string") {
    const logo = document.getElementById("nav-logo");
    if (logo && logo.tagName === "IMG") {
      logo.alt = content.branding.logoAlt;
    }
  }

  if (typeof content?.links?.bookingWhatsapp === "string") {
    document.querySelectorAll('[data-booking-link="true"]').forEach((link) => {
      link.href = content.links.bookingWhatsapp;
    });
  }

  setHref("facebook-link", content?.links?.facebook);
  setHref("instagram-link", content?.links?.instagram);

  applyNavigation(content?.navigation);

  setText("hero-title", content?.hero?.title);
  setText("hero-description", content?.hero?.description);
  setText("hero-book-text", content?.hero?.ctaText);

  setText("trust-quote", content?.trust?.quote);
  setText("trust-subtitle", content?.trust?.subtitle);

  applyServices(content?.services);
  applyWhyUs(content?.whyUs);
  applyJourney(content?.journey);

  setText("results-title", content?.results?.title);
  setText("results-before-label", content?.results?.beforeLabel);
  setText("results-after-label", content?.results?.afterLabel);
  setImageById("results-before-image", content?.results?.beforeImage);
  setImageById("results-after-image", content?.results?.afterImage);

  applyClinicGallery(content?.clinicGallery);

  setText("doctor-name", content?.doctor?.name);
  setText("doctor-description", content?.doctor?.description);
  setText("doctor-offer-title", content?.doctor?.offer?.title);
  setText("doctor-offer-description", content?.doctor?.offer?.description);
  setText("doctor-offer-note", content?.doctor?.offer?.note);

  setText("contact-title", content?.contact?.title);
  setText("contact-address-label", content?.contact?.addressLabel);
  setText("contact-address", content?.contact?.address);
  setText("contact-phone-label", content?.contact?.phoneLabel);
  setText("contact-phone", content?.contact?.phone);
  setText("contact-hours-label", content?.contact?.hoursLabel);
  setText("contact-hours", content?.contact?.hours);
  setText("contact-follow-label", content?.contact?.followLabel);
  setText("contact-map-text", content?.contact?.mapText);
  setHref("contact-map-link", content?.contact?.mapLink);

  setText("final-cta-title", content?.finalCta?.title);
  setText("final-cta-description", content?.finalCta?.description);
  setText("final-cta-button", content?.finalCta?.buttonText);

  applyFooter(content?.footer);
}

async function loadContent() {
  try {
    const response = await fetch("./content.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Failed to load content.json");
    }

    const content = await response.json();
    applyContent(content);
  } catch (error) {
    console.error("Could not load content from content.json", error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadContent);
} else {
  loadContent();
}
