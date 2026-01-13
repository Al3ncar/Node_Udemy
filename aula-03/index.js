// File system
const fs = require("fs");

// Leitura de arquivo
// Path: deve ficar na pasta raiz do projeto, CASO ESTEJA NA PASTA "NODE" IRÁ GERAR ERRO, 
// ENTRE DIRETAMENTE NA PASTA "AULA-03"

fs.readFile("text.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Erro ao ler o arquivo:", err);
    return;
  }
  console.log("Conteúdo do arquivo:", data);
});

