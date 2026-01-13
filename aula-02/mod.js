// module.exports = function (x, y) {
//   return x * y;
// };
// console.log(module.exports(5, 5)); // 25

module.exports = class {
  constructor(animal, som) {
    this.animal = animal;
    this.som = som;
  }

  EmitirSom() {
    console.log("O " + this.animal + " faz " + this.som);
  }
};
