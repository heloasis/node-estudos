const model = require("../models/clienteModel");
//O que faz: Assim como você usou ../ nas rotas para achar o controller, aqui o 
//controller usa ../ para sair da pasta controllers e entrar na pasta models 
//para pegar o clienteModel.js. O Controller precisa dele porque é o Model quem     
//sabe ler e salvar os dados no arquivo JSON de verdade.

//######################################################################################################

exports.index = (req, res) => {
    const clientes = model.listar();
    res.render("clientes/index",
        {
            clientes,
            clienteEditar: null
        });
};
//exports.index: Cria a função que a rota vai chamar quando você entrar em 
//localhost:3000/clientes.

//const clientes = model.listar();: O Controller chama a função .listar() que está
//lá no Model. O Model lê o arquivo JSON e devolve a lista cheia de clientes. O
//Controller guarda isso na constante clientes.

//res.render("clientes/index", ...): O Controller pega a lista que acabou de receber
//e envia para a View (index.ejs).

//clienteEditar: null: O Controller envia um aviso para a tela: "Ninguém clicou
//em editar ainda, então o formulário de edição deve ficar escondido ou vazio (null)".

//######################################################################################################

exports.salvar = (req, res) => {
    model.salvar({
        nome: req.body.nome.toUpperCase()
    });
    res.redirect("/clientes");
};
//req.body.nome: É aqui que o Controller pega os dados que você escreveu na tela. 
//Se você digitou "lucas" no formulário, o req.body.nome vale "LUCAS".

//req.body.nome: É aqui que o Controller pega os dados que você escreveu na tela e 
//transforma em caixa alta.

//model.salvar(...): O Controller joga esse nome transformado para dentro da função
//.salvar() do Model, dizendo: "Model, bota no JSON!".

//res.redirect("/clientes"): Em vez de carregar uma tela nova, o Controller dá uma
//ordem de Redirecionar. Ele força a página a recarregar a rota principal, fazendo o
//novo cliente aparecer na tabela instantaneamente.

//######################################################################################################

exports.formEditar = (req, res) => {
    const clientes = model.listar();
    const clienteEditar = model.buscarPorId(req.params.id);
    res.render('clientes/index', {
        clientes,
        clienteEditar   
    });
}
//req.params.id: Quando você clica no botão "Editar" do cliente número 5, a URL vira 
///clientes/editar/5. O req.params.id pega esse número 5.

//model.buscarPorId(req.params.id): O Controller pede para o Model: "Busca para mim quem é
//o cliente número 5 no JSON". Ele guarda o resultado em clienteEditar (ex: { id: 5, nome: "MARIA" }).

//res.render('clientes/index', ...): Ele recarrega a tela, mas olha a diferença: agora
//ele passa clientes (para a tabela continuar aparecendo) e passa o clienteEditar 
//(que contém os dados da Maria). A View vai ver que não é null e vai preencher o formulário
//com o nome "MARIA" para você alterar.

exports.editar = (req, res) => {
    model.editar(req.params.id, {
        nome: req.body.nome.toUpperCase()
    });
    res.redirect('/clientes');
}
//model.editar(req.params.id, ...): Você alterou o nome na tela para "Maria Silva" 
//e clicou em salvar. O Controller pega o ID (5) e o novo nome digitado (req.body.nome), 
//transforma em maiúsculas (MARIA SILVA) e joga para o Model. O Model entra no JSON, acha 
//o número 5 e troca o nome antigo pelo novo.,

//res.redirect('/clientes'): Recarrega a página para você ver a tabela com o nome já atualizado.

//######################################################################################################

exports.excluir = (req, res) => {
    model.excluir(req.params.id);
    res.redirect('/clientes');
}
//model.excluir(req.params.id): Você clicou no botão de excluir o cliente número 3.
//O req.params.id captura o número 3 e o Controller avisa o Model: "Model, apaga o cliente 
//número 3 do JSON".

//res.redirect('/clientes'): Recarrega a página, e o cliente sumiu da tabela.