import { useEffect } from "react";

type PageMetaProps = {
  title: string;
  description?: string;
  openGraph?: {
    title?: string;
    description?: string;
    type?: string;
  };
  robots?: string;
};

const PageMeta = ({ title, description, openGraph, robots }: PageMetaProps) => {
  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    if (title) {
      document.title = title;
    }

    if (description) {
      setMetaTag("name", "description", description);
    }

    if (robots) {
      setMetaTag("name", "robots", robots);
    }

    if (openGraph?.title) {
      setMetaTag("property", "og:title", openGraph.title);
    }

    if (openGraph?.description) {
      setMetaTag("property", "og:description", openGraph.description);
    }

    if (openGraph?.type) {
      setMetaTag("property", "og:type", openGraph.type);
    }
  }, [title, description, robots, openGraph]);

  return null;
};

function setMetaTag(
  attribute: "name" | "property",
  key: string,
  value: string,
) {
  if (typeof document === "undefined") {
    return;
  }

  let tag = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", value);
}

export default PageMeta;
