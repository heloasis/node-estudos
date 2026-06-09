const fs = require("fs");
const path = require("path");
const caminho = path.join(__dirname, "../data/clientes.json");
//const fs = require("fs");: fs significa File System (Sistema de Arquivos). É um módulo 
//nativo do Node.js usado para ler, criar, alterar e deletar arquivos físicos dentro do seu computador.

//const caminho = ...: Você já conhece o path.join e o __dirname. Aqui você está criando 
//o endereço exato do arquivo de texto onde os clientes vão morar: dentro da pasta data,
//no arquivo clientes.json.

//######################################################################################################

function lerDados() {
    const dados = fs.readFileSync(caminho);
    return JSON.parse(dados);
}

//fs.readFileSync(caminho);: Vai até o arquivo clientes.json, abre ele e puxa tudo o que está 
//escrito lá dentro. Só que ele puxa isso como um texto bruto (uma string gigante).

//JSON.parse(dados);: O JavaScript não consegue mexer em texto bruto como se fosse uma lista. 
//O JSON.parse transforma esse texto gigante de volta em uma lista de objetos (Array) legível para o código.

//######################################################################################################

function listar() {
    return lerDados();
}
//O que faz: Quando o Controller chama model.listar(), essa função simplesmente roda o lerDados()
//e devolve a lista limpinha de clientes para o Controller.

//######################################################################################################

function salvarDados(dados) {
    fs.writeFileSync(
        caminho,
        JSON.stringify(dados, null, 2)
    );
}

//fs.writeFileSync(...): Faz o oposto. Ele pega os dados e escreve/grava por cima do arquivo clientes.json.

//JSON.stringify(dados, null, 2): Para salvar no arquivo de texto, precisamos transformar a lista
//de objetos JavaScript em texto bruto de novo. O null, 2 serve apenas para salvar o arquivo JSON
//todo quebrado por linhas e bonitinho, em vez de salvar tudo grudado em uma linha só.,

//######################################################################################################

function salvar(cliente) {
    let clientes = lerDados();
    const novo = {
        id: clientes.length > 0
            ? clientes[clientes.length - 1].id + 1
            : 1,
        nome: cliente.nome
    };
    clientes.push(novo);
    salvarDados(clientes);
}

//A conta do ID Dinâmico (... ? ... : ...): Isso se chama operador ternário (um if/else disfarçado). 
//Ele faz a seguinte conta automática: "Minha lista de clientes tem mais de 0 pessoas? Se SIM, pega o ID 
//do último cliente da lista e soma +1. Se NÃO (se a lista estiver vazia), o ID desse primeiro cliente vai
//ser 1". Isso garante que os IDs nunca se repitam!

//clientes.push(novo);: Adiciona o cliente novo no final da lista que estava na memória do computador.

//salvarDados(clientes);: Grava a lista atualizada de verdade lá no arquivo clientes.json.

//######################################################################################################

function buscarPorId(id) {
    const clientes = lerDados();
    return clientes.find(c => c.id == id);
}

//clientes.find(...): Abre a lista de clientes e faz uma varredura procurando a linha onde o id cadastrado 
//seja igual (==) ao id que o Controller mandou buscar. Achou? Devolve o cliente.

//######################################################################################################

function editar(id, novoCliente) {
    const clientes = lerDados();
    const index = clientes.findIndex(c => c.id == id);
    clientes[index].nome = novoCliente.nome;
    salvarDados(clientes);
}

//clientes.findIndex(...): Em vez de pegar o cliente, ele descobre em qual posição da lista (0, 1, 2, 3...)
//o cliente com aquele ID está guardado.

//clientes[index].nome = ...: Vai direto naquela posição da lista e substitui o nome antigo pelo nome novo 
//enviado pelo Controller. Depois salva o arquivo.

//######################################################################################################

function excluir(id) {
    const clientes = lerDados();
    const novaLista = clientes.filter(c => c.id != id);
    salvarDados(novaLista);
}

//clientes.filter(c => c.id != id);: O método .filter() cria uma nova lista filtrada. Você está dizendo: 
//"Guarde nessa nova lista todo mundo cujo ID seja DIFERENTE (!=) do ID que eu quero deletar". O cliente que 
//você queria excluir fica de fora dessa nova lista. Depois, basta salvar essa novaLista por cima do arquivo JSON antigo!

//######################################################################################################

module.exports = {
    listar,
    salvar,
    buscarPorId,
    editar,
    excluir
};

//Torna todas essas funções públicas para o seu clienteController.js conseguir importá-las e usá-las!