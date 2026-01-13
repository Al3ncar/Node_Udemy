// const Multi = require("./mod");

// const result = Multi(5, 2);
// console.log(result); // 10

const Pet = require("./mod");

const cachorro = new Pet("Cachorro", "Au au");
cachorro.EmitirSom();

const galinha = new Pet("Galinha", "Pó pó");
galinha.EmitirSom();

const vaca = new Pet("Vaca", "Muuuuu");
vaca.EmitirSom();

const porco = new Pet("Porco", "Ronc Ronc");
porco.EmitirSom();

console.log(" "); // espço console

// Dentro do "node" temos duas maneiras de rastrear os arquivos. sendo uma mais especifica para arquivo e a outra para as pastas uteis.

console.log(__filename);
console.log(__dirname);

const path = require("path");
console.log(__dirname);
console.log(path.resolve(__dirname, "..", "arquivo", "imagens"));
