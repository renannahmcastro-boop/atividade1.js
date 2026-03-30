
let produtos = [
    "Camiseta Algodão",
    "Calça Jeans",
    "Tênis Esportivo",
    "Boné Trucker",
    "Jaqueta Corta-vento",
    "Meia Canela",
    "Mochila Urbana",
    "Óculos de Sol",
    "Relógio Digital",
    "Garrafa Térmica"
];


let precos = [
    39.90,
    99.90,
    149.90,
    24.90,
    119.90,
    9.90,
    69.90,
    59.90,
    129.90,
    44.90
];


function mostrarEstoque() {
    console.log("=== Estoque Atual ===");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`${i}: ${produtos[i]} - R$ ${precos[i].toFixed(2)}`);
    }
    console.log("====================\n");
}


function adicionarProduto(nome, preco) {
    produtos.push(nome);
    precos.push(preco);
    console.log(`Produto "${nome}" adicionado com sucesso!\n`);
}


function removerProduto(indice) {
    if (indice >= 0 && indice < produtos.length) {
        let removido = produtos.splice(indice, 1);
        precos.splice(indice, 1);
        console.log(`Produto "${removido}" removido do estoque.\n`);
    } else {
        console.log("Índice inválido. Nenhum produto removido.\n");
    }
}


mostrarEstoque();


adicionarProduto("Fone de Ouvido Bluetooth", 79.90);


mostrarEstoque();


removerProduto(2);


mostrarEstoque();