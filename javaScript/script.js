// 1.1

//lista
const filaAtendimento = ["Mariana","Felipe","Larissa"];

//Adicionando o Rodrigo
filaAtendimento.push("Rodrigo")

//Mariana foio atendida
const remova = filaAtendimento.shift();


//Pessoa excluida da lista
const pessoaExcluida = "Mariana";

//Mostrando a pessoa excluida
console.log("pessoa atendida :"+ pessoaExcluida);

//Mostrando a fila de atendimento.
console.log(filaAtendimento)

// 1.2

//lista de tarefas
const tarefas = ["LavarLouça","Estudar Js"];

// Incluir tarefa
const incluirTarefa = tarefas.unshift("Responder Emails Urgente");

// Excluir tarefa
const excluirTarefa = tarefas.pop();

// Mostrar o numero de tarefas
console.log(tarefas.length);


// 1.3

//Lista vip
const listaVip = ["Thor","Kratos","Zeus","Hades","Poseidon","Odin","Beatriz"];

//Verificando se o Lucas está na lifa
console.log(listaVip.includes("Lucas"));// False

//Verificando se a beatriz está na lifa
console.log(listaVip.includes("Beatriz"));//True

// 2.1

//Array emails de contatos
const emailsDeContatos = ["dirdieDrogba87@gmail.com","cafuLendario09@gmail.com","robertoCarlos3@gmail.com","ancelotiCigarro100@gmail.com"]

// for Each
emailsDeContatos.forEach((email) =>{
    console.log("Enviando comunicado para:"+ email)
})

// 2.2

// array do salario
const salario = [2200, 3100,1850, 4500];


// atualização da lista
const salarioComAlmento = salario.map(salario => salario * 1.10);

// salario antigo
console.log(salario);

// salario com aumento
console.log(salarioComAlmento);

//2.3

//array de nomes minusculos
const nomesMinusculos = ["carlos", "ana", "pedro"];

// atualização da lista
const nomesMaiusculos = nomesMinusculos.map(nomesMinusculos => nomesMinusculos.toUpperCase());

// lista minuscula
console.log(nomesMinusculos);

// lista maiuscula
console.log(nomesMaiusculos); 

// 3.1

// array de notas
const notas = [5.5, 8.0, 4.0, 9.5, 6.5, 7.0];

// passando pelo filter
const aprovados = notas.filter(nota => nota >= 7.0);

// mostrando o novo array
console.log(aprovados); // Saída: 8, 9.5, 7


// 3.2

// array de cargos
const cargos = ["estudante","monitor", "coordenador","professor"];

// passando pelo find
const cargoComNoveLetras = cargos.find(cargos => cargos.length > 9);

// mostrando a lista atualizada
console.log(cargoComNoveLetras);


// 3.3

// araay de produtos
const produtos = ["Monitor","Teclado", "Mouse Gamer","Headset"];

// passando pelo findindex
const posicaoMouseGamer = produtos.findIndex(indice => indice === "Mouse Gamer");

// mostrando o indice do mouse game
console.log(posicaoMouseGamer); // 2

// 4.1

// array de compras
comprasDeUmCliente = [49.90,120.00, 15.50, 89.90];

// passando pelo reduce
const valoresDoCarrinho = comprasDeUmCliente.reduce(function(acumulador, valorAtual){
    return acumulador+ valorAtual
}, 0)

// mostrando o valor do carrinho
console.log(valoresDoCarrinho.toFixed(2));


// 4.2

// array de pedidos
const pedidos = [30, 150, 45, 200, 80,500];
// começo do encadeamento
const totalCashback = pedidos
//1 maior valor
  .filter(valor => valor >= 100)
//2 bonus
  .map(valor => valor * 0.05) 
//3  valor do cashback
  .reduce((acumulador, cashback) => acumulador + cashback, 0);
// mostrando o total do cashback
console.log(totalCashback);




