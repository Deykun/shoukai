export const getSafeUrl = (url: string) => {
  try {
    return encodeURI(url);
  } catch (error) {
    console.error("Unsupported error", error);
  }

  return url;
};

export const openInNewTab = (url: string) => {
  Object.assign(document.createElement("a"), {
    target: "_blank",
    rel: "noreferrer noopener",
    href: getSafeUrl(url),
  }).click();
};
