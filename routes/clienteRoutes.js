const express = require("express");
//Assim como você fez no app.js, aqui você está trazendo o Express para 
//dentro deste arquivo de rotas.,

const router = express.Router();
//Essa linha cria um objeto chamado router. O Express tem uma ferramenta 
//especial chamada Router (Roteador) que serve especificamente para empacotar 
//rotas de forma isolada. Em vez de entupir o app.js com centenas de caminhos,
//você cria as rotas aqui no router e depois exporta o pacote completo.

const controller = require("../controllers/clienteController");
//Essa linha importa o controlador dos clientes. Lembra do nosso fluxo? A rota é só o
//caminho, ela precisa chamar o "cérebro" (Controller) para fazer a ação de verdade.

//O que significa o ../? Significa "sair da pasta atual". Como o arquivo clienteRoutes.js
//está guardado dentro da pasta routes, você precisa usar ../ para sair da pasta routes, 
//depois entrar na pasta controllers e achar o clienteController.

router.get("/", controller.index);
//Quando o usuário acessar localhost:3000/clientes/ usando o método GET (ou seja, apenas
//entrando na página), a rota vai disparar a função chamada index lá de dentro do seu 
//clienteController.js. Geralmente, a função index serve para listar todos os clientes cadastrados.

router.post("/salvar", controller.salvar);
//Quando o usuário preencher o formulário de cadastro de cliente e clicar no botão
//"Salvar", o formulário vai enviar os dados via POST para o caminho /clientes/salvar. 
//Essa linha captura esse envio e joga para a função salvar do seu Controller processar
//e gravar no arquivo JSON. 

router.get('/editar/:id', controller.formEditar);
//Serve para abrir a tela (o formulário) de edição. O Controller (na função formEditar)
//vai usar o número do ID para buscar os dados antigos desse cliente no JSON e colocá-los 
//dentro das caixinhas de texto do formulário, para você não ter que digitar tudo do zero.

//Oque significa esse :id? Isso é o que chamamos de parâmetro de rota (ou rota dinâmica).
//Esse :id muda de acordo com o cliente que você clicou. Se você clicar para editar o 
//cliente que tem o ID 5, a URL vai virar /clientes/editar/5. O Node entende que o 5 é
//a identidade daquele cliente específico.

router.post('/editar/:id', controller.editar);
//É disparada quando você altera os dados nesse formulário de edição e clica em 
//"Salvar Alterações". Ela envia os dados novos via POST para a função editar do Controller 
//atualizar o arquivo JSON.

router.get('/excluir/:id', controller.excluir);
//Quando você clica no botão ou ícone de "Lixeira" ao lado de um cliente na tabela, o 
//sistema te direciona para essa URL contendo o ID do cliente (ex: /clientes/excluir/5). 
//A rota chama a função excluir do seu Controller, que vai pegar esse ID 5, remover esse cliente 
//do arquivo JSON e atualizar a página.

module.exports = router;
//O que faz: Essa linha exporta todo esse "pacote" de rotas que você configurou no objeto router. 
//É graças a essa linha que o seu arquivo app.js consegue fazer aquele require("./routes/clienteRoutes")
//e ler todos esses caminhos perfeitamente!