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

// mostrando a fila de atendimento.
console.log(filaAtendimento)

// 1.2

//lista de tarefas
const tarefas = ["LavarLouça","Estudar Js"];


const incluirTarefa = tarefas.unshift("Responder Emails Urgente");


const excluirTarefa = tarefas.pop();

console.log(tarefas.length);