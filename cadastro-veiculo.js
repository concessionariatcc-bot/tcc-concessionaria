
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formCadastroVeiculo");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const marca = document.getElementById("marca").value.trim();
    const modelo = document.getElementById("modelo").value.trim();
    const novo = {
      id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
      marca, modelo, nome: `${marca} ${modelo}`,
      ano: Number(document.getElementById("ano").value),
      quilometragem: Number(document.getElementById("quilometragem").value),
      cor: document.getElementById("cor").value.trim(),
      cambio: document.getElementById("cambio").value,
      combustivel: document.getElementById("combustivel").value,
      preco: Number(document.getElementById("preco").value),
      categoria: document.getElementById("categoria").value,
      imagem: document.getElementById("imagemUrl").value.trim() || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
      descricao: document.getElementById("descricao").value.trim()
    };
    try {
      const lista = obterVeiculos();
      lista.unshift(novo);
      salvarVeiculos(lista);
      const mensagem = document.getElementById("mensagemSucesso");
      if (mensagem) {
        mensagem.classList.remove("d-none");
        mensagem.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i> Veículo cadastrado e salvo! Ele já aparece na página inicial e no estoque.';
      } else {
        alert("Veículo cadastrado com sucesso!");
      }
      form.reset();
      setTimeout(() => { window.location.href = "index.html"; }, 1100);
    } catch (erro) {
      alert("Não foi possível salvar o veículo neste navegador. Verifique as configurações de armazenamento.");
      console.error(erro);
    }
  });
});
