module.exports = function (eleventyConfig) {
  for (const d of ["css", "js", "admin", "uploads", "assets"]) eleventyConfig.addPassthroughCopy("src/" + d);

  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("fecha", (d) =>
    new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d))
  );
  eleventyConfig.addFilter("youtubeId", (url) => {
    if (!url) return null;
    const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  });

  const names = ["blog", "descargas", "videos", "proyectos"];
  for (const name of names) {
    eleventyConfig.addCollection(name, (api) =>
      api.getFilteredByGlob(`src/content/${name}/*.md`).sort((a, b) => b.date - a.date)
    );
  }

  // Línea de tiempo con todo junto (para la portada)
  const sectorDe = { blog: "bosque", videos: "banquisa", descargas: "montana", proyectos: "desierto" };
  const etiqueta = { blog: "Entrada", videos: "Video", descargas: "Descarga", proyectos: "Proyecto" };
  eleventyConfig.addCollection("feed", (api) => {
    const all = [];
    for (const name of names) {
      for (const p of api.getFilteredByGlob(`src/content/${name}/*.md`)) {
        const slug = p.fileSlug;
        const url = name === "blog" || name === "proyectos" ? `/${name}/${slug}/` : `/${name}/#${slug}`;
        all.push({
          kind: name, sector: sectorDe[name], etiqueta: etiqueta[name], url, date: p.date,
          title: p.data.title, text: p.data.resumen || p.data.descripcion || "", img: p.data.imagen || "",
        });
      }
    }
    return all.sort((a, b) => b.date - a.date);
  });

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk" };
};
