const express = require("express");
const path = require("path");

const app = express();
//const Significa Constante. Variável cujo valor não vai mudar ao longo do código. 

//Para que serve o express? Ele é o framework (a biblioteca) mais famoso do Node.js para criar
//servidores. Sem ele, criar rotas, receber dados de formulários e gerenciar requisições seria
//mais difícil.,

//Para que serve o path? É um módulo que já vem dentro do próprio Node.js. Ele serve para mexer
//com caminhos de pastas e arquivos no seu computador. Ele garante que o seu projeto ache a pasta
//certa, não importa o SO que o código está rodando.

//O app = express() está ligando o motor do Express e guardando ele na constante app.
//A partir daqui, tudo o que seu servidor fizer vai começar com app.algumaCoisa.

//#######################################################################################################

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
//Por que app.set? Set significa "configurar". Usamos o app.set()
//toda vez que queremos mudar alguma configuração interna do Express.

//O que é o view engine e o ejs? Você está dizendo para o Express: "Olha, o meu motor de visualização
//view engine) vai ser o EJS". Isso avisa ao Node que todas as telas que você mandar ele carregar serão 
//arquivos do tipo .ejs.

//O que é o __dirname e o path.join? * O __dirname (com dois underlines no começo) é uma palavra mágica 
//do Node.js. Ela guarda o caminho completo e exato da pasta onde o arquivo app.js está salvo no seu computador 
//de forma automática (ex: C:/Users/Voce/Projeto/).

//O path.join() pega esse caminho e "gruda" com o nome da pasta "views". Portanto, app.set("views", ...) 
//serve para dizer ao Express: "A minha pasta de telas está localizada exatamente neste caminho aqui".

//######################################################################################################


app.use(express.urlencoded({ extended: true }));
//Por que app.use? O app.use() serve para instalar um Middleware. Pense no middleware como um "pedágio" 
//ou um "filtro" por onde toda requisição que chega da internet precisa passar antes de chegar nas suas rotas.

//O que é o express.urlencoded? Quando um usuário preenche um formulário no site e clica em enviar, os dados
//viajam pela internet em um formato todo codificado e esquisito (uma string gigante). Esse comando serve para
//traduzir esse formato esquisito em um objeto JavaScript limpinho que o seu Controller consegue ler.

//Para que serve o extended: true? É uma configuração que diz para o Express que ele está autorizado a receber
//dados mais complexos (como listas ou objetos aninhados) vindos do formulário, e não apenas textos simples.

//######################################################################################################


const categoriaRoutes = require("./routes/categoriaRoutes");
const fornecedorRoutes = require("./routes/fornecedorRoutes");
const clienteRoutes = require("./routes/clienteRoutes");
const funcionarioRoutes = require("./routes/funcionarioRoutes");
//O que são essas rotas e por que usar o require? Como vimos antes, as rotas são os caminhos do site. 
//Usamos o require("./...") para importar os arquivos de rotas que você criou separados lá na pasta routes.
//É a forma do app.js trazer aqueles códigos para dentro dele.

app.use("/categorias", categoriaRoutes);
app.use("/fornecedores", fornecedorRoutes);
app.use("/clientes", clienteRoutes);
app.use("/funcionario", funcionarioRoutes);
//Por que app.use e os caminhos? Aqui você está criando um "atalho" ou um prefixo. Quando você faz 
//app.use("/clientes", clienteRoutes), você está dizendo: "Express, toda vez que uma URL começar com /clientes
//(ex: /clientes/cadastrar, /clientes/deletar), mande direto para o arquivo clienteRoutes resolver". Isso deixa o
//seu código incrivelmente organizado.

//######################################################################################################

app.get("/", (req, res) => {

    res.render("index", {
        titulo: "Página Inicial"
    });

//req,res são os objetos de Requisição e Resposta. O req guarda tudo o que o usuário enviou para o servidor
//(ex: dados do formulário, parâmetros da URL, etc). O res é a resposta que o servidor vai mandar de volta para
//o usuário (ex: uma página HTML, um arquivo, um JSON, etc).

//O que é o app.get? É a rota para quando alguém apenas entra na página inicial do seu site (o caminho "/"
//significa a raiz do site, ex: localhost:3000). O GET avisa que o usuário quer apenas ver a página.

//O que é o res.render? O res significa Resposta. O método .render() diz para o Express: "Pegue o arquivo
//index.ejs que está lá na pasta views, misture os dados dele e transforme em um HTML para renderizar 
//(desenhar) na tela do usuário".

//O que é esse { titulo: "Página Inicial" }? É aqui que a mágica do EJS acontece! Você está enviando uma 
//variável chamada titulo para dentro do arquivo index.ejs. Lá no seu HTML do EJS, se você colocar <%= titulo %>,
//vai aparecer o texto "Página Inicial" na tela. Você acabou de enviar um dado do Back-end para o Front-end!

//######################################################################################################

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {

    console.log(`Servidor rodando na porta ${PORT}`);

});
//O que está acontecendo na linha da PORT? Essa linha lê-se assim: "Guarde na constante PORT a porta do 
//servidor da internet (process.env.PORT) OU (||), se eu estiver rodando apenas no meu computador local, 
//use a porta 3000". Isso é vital porque, quando você colocar seu site na internet de verdade, o servidor 
//deles vai escolher a porta, mas enquanto você estuda na sua máquina, ele usa a 3000.

//O que é o app.listen? É o comando definitivo que liga o servidor. Ele faz o Node ficar "ouvindo" a porta 
//3000 esperando algum usuário acessar o site.

//Por que usar o console.log aí dentro? Porque o servidor roda em segundo plano. Se você não colocar um
//console.log, o terminal vai ficar todo preto e você não vai saber se o servidor ligou com sucesso ou se 
//deu algum erro. É um aviso visual para o programador saber que está tudo funcionando perfeitamente.