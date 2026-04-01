

let alunos = [ 
]
function listar() {
  return alunos
}
function adicionar(nome, idade) {
  const NovoAluno = {
    id: alunos.length + 1,
    nome,
    idade
  }
  alunos.push(NovoAluno);
}
function update(id, nome, idade) {
  const aluno = alunos.find(a => a.id === id); 
    if (aluno) {
        aluno.nome = nome; 
        aluno.idade = idade;
    } else {
        console.log("Aviso: Aluno com ID " + id + " não encontrado para atualizar.");
  }
}
function remover(id) {
  const indice = alunos.findIndex(a => a.id === id);
  if (indice !== -1) {
    alunos.splice(indice, 1);
    return "-- Aluno apagado --";
  }
  return "-- Erro 404 --";
}
module.exports = { listar, adicionar, update, remover }



