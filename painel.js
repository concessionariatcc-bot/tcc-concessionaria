
document.addEventListener("DOMContentLoaded", () => {
  const tabela = document.getElementById("tabelaVeiculos");
  const total = document.getElementById("totalVeiculos");
  if (!tabela) return;
  function atualizarPainel() {
    const lista = obterVeiculos();
    if (total) total.textContent = lista.length;
    tabela.innerHTML = lista.length ? lista.map(v => `<tr>
      <td class="fw-semibold">${escaparHTML(v.nome)}</td>
      <td>${escaparHTML(v.marca)}</td><td>${escaparHTML(v.categoria)}</td>
      <td>${escaparHTML(v.ano)}</td><td>${escaparHTML(v.cambio)}</td>
      <td class="text-nowrap">${formatarMoeda(v.preco)}</td>
      <td class="text-center"><button class="btn btn-sm btn-outline-danger" data-remover="${escaparHTML(v.id)}" aria-label="Remover ${escaparHTML(v.nome)}"><i class="bi bi-trash"></i></button></td>
    </tr>`).join("") : '<tr><td colspan="7" class="text-center text-muted py-4">Nenhum veículo cadastrado.</td></tr>';
  }
  tabela.addEventListener("click", event => {
    const botao = event.target.closest("[data-remover]");
    if (!botao) return;
    const id = botao.dataset.remover;
    const lista = obterVeiculos();
    const carro = lista.find(v => String(v.id) === String(id));
    if (!carro || !confirm(`Deseja remover ${carro.nome} do estoque?`)) return;
    salvarVeiculos(lista.filter(v => String(v.id) !== String(id)));
    atualizarPainel();
  });
  atualizarPainel();
});
