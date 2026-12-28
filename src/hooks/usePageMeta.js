import { useEffect } from "react";
import { SITE_DESCRIPTION, SITE_TITLE } from "../data/pagesData";

const setDescription = (content) => {
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", "description");
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

/** Sets document.title and the meta description for the current page. */
const usePageMeta = (title, description) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_TITLE}` : SITE_TITLE;
    setDescription(description || SITE_DESCRIPTION);
  }, [title, description]);
};

export default usePageMeta;
