module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/uploads");

  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("fecha", (d) =>
    new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d))
  );
  eleventyConfig.addFilter("youtubeId", (url) => {
    if (!url) return null;
    const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  });

  // Más nuevo primero
  for (const name of ["blog", "descargas", "videos"]) {
    eleventyConfig.addCollection(name, (api) =>
      api.getFilteredByGlob(`src/content/${name}/*.md`).sort((a, b) => b.date - a.date)
    );
  }

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk" };
};
