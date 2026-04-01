const alunos = [ //Create
  { id: 1, nome: "Ana Laura" },
  { id: 2, nome: "Enzo" },
  { id: 3, nome: "Kauan" }
]


console.log(alunos); //Read


//trabalha com o objeto        //para servir para o update
const aluno = alunos.find( a => a.id ===2) 
console.log(aluno);


//trabalha com posição       //servir para o delete
const indice = alunos.findIndex(a => a.id ===2)
console.log(indice);


alunos.splice(indice, 1)
console.log(alunos);


