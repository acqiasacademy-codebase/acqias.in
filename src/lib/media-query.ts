/**
 * Subscribe to a media query in modern browsers and older Safari versions.
 * Safari exposed addListener/removeListener before EventTarget listeners.
 */
export function subscribeMediaQuery(
  query: MediaQueryList,
  listener: (event: MediaQueryListEvent) => void,
): () => void {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }

  query.addListener(listener);
  return () => query.removeListener(listener);
}
