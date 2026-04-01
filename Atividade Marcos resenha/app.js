const alunoModel = require("./models/alunoModel")

alunoModel.adicionar("Ana Laura", 71)
alunoModel.adicionar("Enzo", 14)
alunoModel.adicionar("Kauan", 16)

console.log("--Aluno--")
console.log(alunoModel.listar())
console.log("--Apagando Aluno--")
alunoModel.remover(2)
console.log(alunoModel.listar())
console.log("--Atualizando--")
alunoModel.update(3, "Leandro silva", 33)
console.log(alunoModel.listar())