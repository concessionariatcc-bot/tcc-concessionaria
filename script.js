
/* Essence Automóveis - armazenamento local de veículos */
const CHAVE_VEICULOS = "essence_veiculos_v1";
const imagemPadrao = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85";

const veiculosIniciais = [
  { id: "base-1", marca: "Hyundai", modelo: "HB20 1.0 Comfort", nome: "Hyundai HB20 1.0 Comfort", ano: 2016, quilometragem: 78000, cor: "Prata", cambio: "Manual", combustivel: "Flex", categoria: "Hatch", preco: 47405, imagem: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85", descricao: "Compacto, econômico e ideal para o dia a dia." },
  { id: "base-2", marca: "Jeep", modelo: "Compass 2.0 Sport", nome: "Jeep Compass 2.0 Sport", ano: 2018, quilometragem: 65000, cor: "Bege", cambio: "Automático", combustivel: "Flex", categoria: "SUV", preco: 85000, imagem: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", descricao: "SUV confortável para a cidade e estrada." },
  { id: "base-3", marca: "Chevrolet", modelo: "Onix 1.0 LT", nome: "Chevrolet Onix 1.0 LT", ano: 2020, quilometragem: 49000, cor: "Branco", cambio: "Manual", combustivel: "Flex", categoria: "Hatch", preco: 49741, imagem: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85", descricao: "Um hatch prático, moderno e econômico." }
];

function obterVeiculos() {
  try {
    const salvos = localStorage.getItem(CHAVE_VEICULOS);
    if (salvos !== null) return JSON.parse(salvos);
    localStorage.setItem(CHAVE_VEICULOS, JSON.stringify(veiculosIniciais));
    return [...veiculosIniciais];
  } catch (e) {
    console.error("Não foi possível ler os veículos salvos.", e);
    return [...veiculosIniciais];
  }
}
function salvarVeiculos(lista) { localStorage.setItem(CHAVE_VEICULOS, JSON.stringify(lista)); }
function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function escaparHTML(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function cardVeiculo(v) {
  const nome = escaparHTML(v.nome || `${v.marca} ${v.modelo}`);
  const imagem = escaparHTML(v.imagem || imagemPadrao);
  return `<div class="col-sm-6 col-lg-4">
    <article class="card car-card">
      <img src="${imagem}" alt="${nome}" loading="lazy" onerror="this.onerror=null;this.src='${imagemPadrao}'">
      <div class="card-body d-flex flex-column">
        <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
          <span class="badge badge-status">${escaparHTML(v.categoria || "Veículo")}</span>
          <span class="small text-muted">${escaparHTML(v.ano)}</span>
        </div>
        <h5 class="fw-bold mb-2">${nome}</h5>
        <p class="small text-muted mb-3"><i class="bi bi-speedometer2 me-1"></i>${Number(v.quilometragem || 0).toLocaleString("pt-BR")} km
          <span class="mx-1">•</span><i class="bi bi-gear me-1"></i>${escaparHTML(v.cambio || "Não informado")}</p>
        <h4 class="fw-bold text-blue mt-auto mb-3">${formatarMoeda(v.preco)}</h4>
        <a href="contato.html" class="btn btn-outline-blue w-100">Tenho interesse</a>
      </div>
    </article>
  </div>`;
}
function renderizarDestaques() {
  const container = document.getElementById("destaquesInicio");
  if (!container) return;
  const lista = obterVeiculos();
  container.innerHTML = lista.length ? lista.map(cardVeiculo).join("") :
    '<div class="col-12"><div class="empty-state">Nenhum veículo cadastrado ainda.</div></div>';
}
function renderizarListaVeiculos() {
  const container = document.getElementById("listaVeiculos");
  if (!container) return;
  const lista = obterVeiculos();
  container.innerHTML = lista.length ? lista.map(v => {
    const card = cardVeiculo(v).replace('<div class="col-sm-6 col-lg-4">', `<div class="col-sm-6 col-lg-4 veiculo-item" data-nome="${escaparHTML((v.nome || "").toLowerCase())}" data-marca="${escaparHTML(v.marca)}" data-categoria="${escaparHTML(v.categoria)}">`);
    return card;
  }).join("") : '<div class="col-12"><div class="empty-state">Nenhum veículo cadastrado ainda.</div></div>';
  configurarFiltros();
}
function configurarFiltros() {
  const pesquisa = document.getElementById("pesquisa");
  const marca = document.getElementById("marca");
  const categoria = document.getElementById("categoria");
  const aviso = document.getElementById("nenhumResultado");
  if (!pesquisa || !marca || !categoria) return;
  // Acrescenta automaticamente marcas/categorias dos veículos salvos.
  const lista = obterVeiculos();
  [[marca, "marca"], [categoria, "categoria"]].forEach(([select, campo]) => {
    const existentes = new Set(Array.from(select.options).map(o => o.value));
    lista.map(v => v[campo]).filter(Boolean).forEach(valor => {
      if (!existentes.has(valor)) select.add(new Option(valor, valor));
    });
  });
  function filtrar() {
    const termo = pesquisa.value.toLowerCase().trim();
    let visiveis = 0;
    document.querySelectorAll(".veiculo-item").forEach(item => {
      const ok = item.dataset.nome.includes(termo) &&
        (marca.value === "todos" || item.dataset.marca === marca.value) &&
        (categoria.value === "todos" || item.dataset.categoria === categoria.value);
      item.classList.toggle("d-none", !ok);
      if (ok) visiveis++;
    });
    if (aviso) aviso.classList.toggle("d-none", visiveis !== 0);
  }
  pesquisa.addEventListener("input", filtrar);
  marca.addEventListener("change", filtrar);
  categoria.addEventListener("change", filtrar);
}
document.addEventListener("DOMContentLoaded", () => {
  renderizarDestaques();
  renderizarListaVeiculos();
});
