// CARRINHO
let pedido = JSON.parse(localStorage.getItem("pedido")) || [];

// ADICIONAR PRODUTO
function adicionar(nome, preco) {
    pedido.push({
        nome: nome,
        preco: preco
    });
    localStorage.setItem("pedido", JSON.stringify(pedido));
    atualizarContador();
    alert(nome + " adicionado ao carrinho!");
}

// CONTADOR NO MENU
function atualizarContador() {
    const contador = document.getElementById("contador-carrinho");
    if (contador) {
        contador.innerText = pedido.length;
    }
}

// EXIBIR CARRINHO
function mostrarCarrinho() {
    const lista = document.getElementById("lista");
    const total = document.getElementById("total");
    if (!lista || !total) {
        return;
    }

    lista.innerHTML = "";
    let valorTotal = 0;
    pedido.forEach(function(item, index) {
        valorTotal += item.preco;
        lista.innerHTML += `

            <div class="item-pedido">
                <strong>${item.nome}</strong>
                - R$ ${item.preco
                    .toFixed(2)
                    .replace(".", ",")}

                <button onclick="remover(${index})">Remover</button>
            </div>
            <br>
        `;
    });

    if (pedido.length === 0) {
        lista.innerHTML = "Nenhum produto adicionado.";
    }

    total.innerText = valorTotal .toFixed(2) .replace(".", ",");
}

// REMOVER ITEM
function remover(index) {
    pedido.splice(index, 1);
    localStorage.setItem("pedido", JSON.stringify(pedido));
    mostrarCarrinho();
    atualizarContador();
}

// LIMPAR CARRINHO
function limparCarrinho() {
    pedido = [];
    localStorage.setItem("pedido", JSON.stringify(pedido));
    mostrarCarrinho();
    atualizarContador();
}

// FINALIZAR PEDIDO
function enviarPedido() {
    if (pedido.length === 0) {
        alert("Adicione produtos ao carrinho.");
        return;
    }

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const endereco = document.getElementById("endereco").value.trim();
    const pagamento = document.getElementById("pagamento").value;
    const observacao = document.getElementById("observacao").value.trim();

    if (nome === "" || telefone === "" || endereco === "") {
        alert("Preencha todos os dados.");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer um pedido.%0A%0A";
    let total = 0;
    pedido.forEach(function(item) {
        mensagem += "• " + item.nome + " - R$ " + item.preco
            .toFixed(2)
            .replace(".", ",") + "%0A";
        total += item.preco;
    });

    mensagem += "%0A💰 Total: R$ " + total
        .toFixed(2)
        .replace(".", ",");

    mensagem += "%0A%0A Nome: " + nome;
    mensagem += "%0A Telefone: " + telefone;
    mensagem += "%0A Endereço: " + endereco;
    mensagem += "%0A Pagamento: " + pagamento;
    mensagem += "%0A Observação: " + (observacao || "Nenhuma");

    const numero = "555340028922";
    const url = "https://wa.me/" + numero + "?text=" + mensagem;
    window.open(url, "_blank");
}

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", function() {
        atualizarContador();
        mostrarCarrinho();
    }
);