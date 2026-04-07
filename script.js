let pedido = [];

function adicionar(nome, preco) {
  pedido.push({ nome, preco });
  alert(nome + " adicionado!");
}

function enviarPedido() {
  let mensagem = "Pedido:\n";
  let total = 0;

  pedido.forEach(item => {
    mensagem += `- ${item.nome} (R$ ${item.preco})\n`;
    total += item.preco;
  });

  mensagem += `\nTotal: R$ ${total}`;

  window.open(`https://wa.me/5521999999999?text=${encodeURIComponent(mensagem)}`);
}