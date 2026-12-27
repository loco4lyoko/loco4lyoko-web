/* ============================================================
   EDITA AQUÍ LOS ENLACES DE DESCARGA
   Pega la URL de cada idioma entre las comillas (Mega, Drive, etc.).
   Si un enlace queda vacío, el botón muestra "Enlace pronto".
   ============================================================ */
window.LOCO = {
  email: "loco4lyoko@gmail.com",
  socials: [
    { id:"x",       name:"X (Twitter)", handle:"@Loco4Lyoko_",    url:"https://x.com/Loco4Lyoko_" },
    { id:"reddit",  name:"Reddit",      handle:"u/Loco4Lyoko",    url:"https://www.reddit.com/user/Loco4Lyoko/" },
    { id:"youtube", name:"YouTube",     handle:"@loco4lyoko",     url:"https://www.youtube.com/@loco4lyoko" },
    { id:"tiktok",  name:"TikTok",      handle:"@loco4lyoko",     url:"https://www.tiktok.com/@loco4lyoko" }
  ],
  /* thumb = imagen "yt_<id>.webp" (la miniatura real de YouTube). sw:true => va en "The stunning world of Code Lyoko" */
  videos: [
    { id:"VGGEVz4uXrs", title:"Code Lyoko Quest for Infinity - William playable test", dur:"4:23", sw:false },
    { id:"6iu5B5uMNAc", title:"My Ultimate Code Lyoko Vinyl Selection (Wishlist Vinyl Selection)", dur:"8:33", sw:false },
    { id:"EdRGvXB052E", title:"Experience 2「FOREST」| The stunning world of Code Lyoko Quest For Infinity", dur:"5:04", sw:true, ter:"forest" },
    { id:"9TatRaJj9lE", title:"Experience 1「DESERT」| The stunning world of Code Lyoko Quest For Infinity", dur:"5:07", sw:true, ter:"desert" }
  ],
  /* territorios que aún no tienen video (placeholders "próximamente") */
  swSoon: ["mount","ice","lava","s5"],
  /* ===== JUGUETES: agrega un personaje por línea. Luego completa su entrada más abajo en "toyEntries" ===== */
  toys: [
    { id:"aelita",  name:"Aelita",  img:"aelita3" },
    { id:"yumi",    name:"Yumi",    img:"yumi1" },
    { id:"ulrich",  name:"Ulrich",  img:"ulrich1" },
    { id:"odd",     name:"Odd",     img:"odd2" },
    { id:"jeremy",  name:"Jeremy",  img:"jeremy" },
    { id:"william", name:"William", img:"william1" }
  ],
  /* Entradas. Rellena lo que quieras (lo vacío muestra "Por completar").
     stats: {art:8, pin:7, rar:9, acc:6, ori:8}  -> cuando los pongas, el gráfico se dibuja solo (hoy dice Próximamente). */
  toyEntries: {
    aelita: { line:"", year:"", countries:"", accessories:"", body:[], photos:[], stats:null }
  },
  /* ===== LYOKO NETWORK ===== */
  network: [
    { id:"clfr", name:"CodeLyoko.fr", type:"web", handle:"codelyoko.fr", url:"https://www.codelyoko.fr", logo:"", partner:true },
    { id:"netcl", name:"Código Lyoko .net", type:"x", handle:"@netcodigolyoko", url:"https://x.com/netcodigolyoko", logo:"net_cl" }
  ],
  /* ===== GALERÍA (proyector de sectores): [archivo, territorio] ===== */
  gallery: [["g_desert_17", "desert"], ["g_forest_45", "forest"], ["g_mount_46", "mount"], ["g_ice_44", "ice"], ["g_lava_99", "lava"], ["g_s5_55", "s5"], ["g_sea_8", "sea"], ["g_carthage_57", "carthage"], ["g_desert_40", "desert"], ["g_forest_148", "forest"], ["g_mount_85", "mount"], ["g_ice_75", "ice"], ["g_lava_110", "lava"], ["g_s5_140", "s5"], ["g_sea_137", "sea"], ["g_desert_172", "desert"], ["g_forest_66", "forest"], ["g_mount_202", "mount"], ["g_ice_132", "ice"], ["g_lava_104", "lava"], ["g_desert_168", "desert"], ["g_forest_185", "forest"], ["g_mount_134", "mount"], ["g_ice_195", "ice"], ["g_desert_21", "desert"]],
  pack: "",              // enlace al pack con TODAS las versiones (opcional)
  game: "Code Lyoko: Fall of X.A.N.A.",
  langs: [
    { code:"ES",   name:"Español",              native:"Español",            url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/ES_v2_CodeLyokoFallOfXana.zip" },
    { code:"PT",   name:"Portugués (Portugal)", native:"Português",          url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/PT_v2_CodeLyokoFallOfXana.zip" },
    { code:"PTBR", name:"Portugués (Brasil)",   native:"Português do Brasil",url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/PT-BR_v2_CodeLyokoFallOfXana.zip" },
    { code:"DE",   name:"Alemán",               native:"Deutsch",            url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/DE_v2_CodeLyokoFallOfXana.zip" },
    { code:"IT",   name:"Italiano",             native:"Italiano",           url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/IT_v2_CodeLyokoFallOfXana.zip" },
    { code:"CA",   name:"Catalán",              native:"Català",             url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/CA_v2_CodeLyokoFallOfXana.zip" },
    { code:"FI",   name:"Finés",                native:"Suomi",              url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/FI_v2_CodeLyokoFallOfXana.zip" },
    { code:"PL",   name:"Polaco",               native:"Polski",             url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/PL_v2_CodeLyokoFallOfXana.zip" },
    { code:"TR",   name:"Turco",                native:"Türkçe",             url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/TR_v2_CodeLyokoFallOfXana.zip" },
    { code:"RO",   name:"Rumano",               native:"Română",             url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/RO_v2_CodeLyokoFallOfXana.zip" },
    { code:"SR",   name:"Serbio",               native:"Српски",             url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/SR_v2_CodeLyokoFallOfXana.zip" },
    { code:"RU",   name:"Ruso",                 native:"Русский",            url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/RU_v2_CodeLyokoFallOfXana.zip" },
    { code:"EL",   name:"Griego",               native:"Ελληνικά",           url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/GR_v2_CodeLyokoFallOfXana.zip" },
    { code:"JA",   name:"Japonés",              native:"日本語",               url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/JA_v2_CodeLyokoFallOfXana.zip" },
    { code:"KO",   name:"Coreano",              native:"한국어",               url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/KO_v2_CodeLyokoFallOfXana.zip" },
    { code:"ZH",   name:"Chino",                native:"中文",                 url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/ZH_v2_CodeLyokoFallOfXana.zip" },
    { code:"AR",   name:"Árabe",                native:"العربية",            url:"https://github.com/loco4lyoko/loco4lyoko-web/raw/main/juegos/AR_v2_CodeLyokoFallOfXana.zip" }
  ]
};
