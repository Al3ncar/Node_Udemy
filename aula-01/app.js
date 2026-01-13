// const Add = require("./mod1");
// const { alunaName, alunoName, add } = require("./mod1");
// console.log("alunaName: ", alunaName);
// console.log("alunoName: ", alunoName);

// const p1 = new Add("Guilia", 25);
// p1.FalarName();

// const props = require("./mod1");
// const { name, lastName, Pessoas } = require("./mod1");

// console.log("Chave Completa: ", props);
// console.log("Nome: ", name);
// console.log("Nome Completo: ", lastName);

// const p1 = new Pessoas("João", "Fratta");
// p1.FalaNome();

const Path = require("path").resolve;

console.log(__dirname);
console.log(Path(__dirname, "..", "./aula-05")); 
