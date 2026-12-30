export const siteUrl = "https://www.rin-dev.com";
export const profileImage = `${siteUrl}/profile.png`;

export function pageSeo(path: string, title: string, description: string) {
  const url = siteUrl + path;
  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  };
}
