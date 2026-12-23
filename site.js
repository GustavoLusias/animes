(async function () {
  const $ = (id) => document.getElementById(id);
  let SITE, ANIMES;
  try {
    const r = await fetch("dados/animes.json", { cache: "no-cache" });
    ({ site: SITE, animes: ANIMES } = await r.json());
  } catch (e) {
    $("lista").innerHTML = `<p class="vazio">Não consegui carregar a lista agora. Tenta de novo daqui a pouco.</p>`;
    return;
  }
  $("titulo").textContent = SITE.titulo;
  $("descricao").textContent = SITE.descricao;
  document.title = SITE.titulo;

  const links = [];
  if (SITE.youtube) links.push(`<a class="btn yt" href="${SITE.youtube}" target="_blank" rel="noopener">▶ Meus Shorts no YouTube</a>`);
  if (SITE.tiktok) links.push(`<a class="btn tiktok" href="${SITE.tiktok}" target="_blank" rel="noopener">TikTok</a>`);
  $("links").innerHTML = links.join("");

  const animes = [...ANIMES].sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  const generos = [...new Set(animes.flatMap((a) => a.generos))].sort((a, b) => a.localeCompare(b, "pt"));
  let filtro = "Todos";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function chips() {
    $("chips").innerHTML = ["Todos", ...generos]
      .map((g) => `<button class="chip${g === filtro ? " ativo" : ""}" data-g="${esc(g)}">${esc(g)}</button>`)
      .join("");
  }

  function idYT(url) {
    const m = /(?:shorts\/|v=|youtu\.be\/)([\w-]{11})/.exec(url || "");
    return m ? m[1] : "";
  }

  function card(a) {
    const id = idYT(a.video);
    const capa = a.capa || (id ? `https://i.ytimg.com/vi/${id}/oardefault.jpg` : "img/sem-capa.jpg");
    const reserva = id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
    const tags = a.generos.map((g) => `<span class="tag">${esc(g)}</span>`).join("");
    const botao = a.video
      ? `<a class="btn ver" href="${esc(a.video)}" target="_blank" rel="noopener">▶ Ver meu Short</a>`
      : `<span class="btn ver breve">Vídeo em breve</span>`;
    return `<article class="card">
      <img class="capa" src="${esc(capa)}" data-reserva="${esc(reserva)}" alt="${esc(a.titulo)}" loading="lazy">
      <div class="info">
        <h3>${esc(a.titulo)}</h3>
        <div class="tags">${tags}</div>
        <p class="opiniao">“${esc(a.opiniao)}”</p>
        ${botao}
      </div>
    </article>`;
  }

  function render() {
    const q = $("busca").value.trim().toLowerCase();
    const vis = animes.filter(
      (a) => (filtro === "Todos" || a.generos.includes(filtro)) && (!q || a.titulo.toLowerCase().includes(q))
    );
    if (!vis.length) {
      $("lista").innerHTML = `<p class="vazio">Nenhum anime aqui ainda. Pede nos comentários!</p>`;
      return;
    }
    const cats = [...new Set(vis.map((a) => a.categoria))].sort((a, b) => a.localeCompare(b, "pt"));
    $("lista").innerHTML = cats
      .map((c) => {
        const itens = vis.filter((a) => a.categoria === c);
        return `<section><h2>${esc(c)} <small>${itens.length}</small></h2><div class="grade">${itens.map(card).join("")}</div></section>`;
      })
      .join("");
  }

  // miniatura vertical nem sempre existe: cai para a normal
  $("lista").addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && img.dataset.reserva) {
      img.src = img.dataset.reserva;
      img.dataset.reserva = "";
    }
  }, true);

  $("chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    filtro = b.dataset.g;
    chips();
    render();
  });
  $("busca").addEventListener("input", render);
  chips();
  render();
})();
