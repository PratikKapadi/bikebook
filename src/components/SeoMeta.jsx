import { useEffect } from "react";

const DEFAULT_IMAGE = "/asset/images/logo/BikeBookLogo.png";

const upsertMeta = (attribute, key, content) => {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const upsertCanonical = (href) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

const SeoMeta = ({
  title,
  description,
  keywords,
  image = DEFAULT_IMAGE,
  canonicalPath,
  ogType = "website",
  jsonLd = null,
}) => {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const resolvedTitle = title || "BikeBook";
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const resolvedPath =
      canonicalPath ||
      (typeof window !== "undefined" ? window.location.pathname : "/");
    const canonicalUrl = `${origin}${resolvedPath}`;
    const resolvedImage = image.startsWith("http")
      ? image
      : `${origin}${image}`;

    document.title = resolvedTitle;

    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywords);
    upsertMeta("property", "og:title", resolvedTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", resolvedImage);
    upsertMeta("name", "twitter:title", resolvedTitle);
    upsertMeta("name", "twitter:description", description);
    upsertCanonical(canonicalUrl);

    const existingScript = document.getElementById("bikebook-jsonld");
    if (jsonLdString) {
      const script = existingScript || document.createElement("script");
      script.id = "bikebook-jsonld";
      script.type = "application/ld+json";
      script.textContent = jsonLdString;
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      const scriptOnExit = document.getElementById("bikebook-jsonld");
      if (scriptOnExit) {
        scriptOnExit.remove();
      }
    };
  }, [title, description, keywords, image, canonicalPath, ogType, jsonLdString]);

  return null;
};

export default SeoMeta;
