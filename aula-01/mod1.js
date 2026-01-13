const alunoName = "João Amaral";
const alunaName = "Amanda Jorge";

// exports.alunoName = alunoName;
// exports.alunaName = alunaName;

module.exports = class {
  constructor(name, idade, num) {
    this.name = name;
    this.idade = idade;
    this.num = num;
  }

  FalarName() {
    console.log(`Eu sou ${this.name}, tenho ${this.idade} anos `);
  }
};

// const name = "Amanda";
// // const nomeA = "Alexandro";
// const lastName = "Amarral";

// const speakFullName = () => {
//   console.log(name + " " + lastName);
// };

// class Pessoas {
//   constructor(names, sobrenome) {
//     this.names = names;
//     this.sobrenome = sobrenome;
//   }

//   FalaNome() {
//     console.log("Olá, eu sou o " + this.names + " " + this.sobrenome);
//   }
// }

// module.exports.name = name;
// module.exports.lastName = lastName;
// module.exports.speakFullName = speakFullName;
// module.exports.Pessoas = Pessoas;

// // module.exports[(name, lastName, speakFullName)] = [
// //   name,
// //   lastName,
// //   speakFullName,
// // ];

// // console.log(module);
// // {
// //   id: '.',
// //   path: 'c:\\Users\\Igor Alencar\\Documents\\UDEMY\\Node\\aula-01',
// //   exports: {
// //     name: 'Amanda',
// //     lastName: 'Amarral',
// //     speakFullName: [Function: speakFullName]
// //   },
// //   filename: 'c:\\Users\\Igor Alencar\\Documents\\UDEMY\\Node\\aula-01\\mod1.js',
// //   loaded: false,
// //   children: [],
// //   paths: [
// //     'c:\\Users\\Igor Alencar\\Documents\\UDEMY\\Node\\aula-01\\node_modules',
// //     'c:\\Users\\Igor Alencar\\Documents\\UDEMY\\Node\\node_modules',
// //     'c:\\Users\\Igor Alencar\\Documents\\UDEMY\\node_modules',
// //     'c:\\Users\\Igor Alencar\\Documents\\node_modules',
// //     'c:\\Users\\Igor Alencar\\node_modules',
// //     'c:\\Users\\node_modules',
// //     'c:\\node_modules'
// //   ],
// //   [Symbol(kIsMainSymbol)]: true,
// //   [Symbol(kIsCachedByESMLoader)]: false,
// //   [Symbol(kIsExecuting)]: true
// // }

// exports.nameAluna = alunaName;
