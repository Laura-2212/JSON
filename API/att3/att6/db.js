let usuarios = [];
let idAtual = 1;

function getUsuarios() {
  return usuarios;
}

function getUsuarioById(id) {
  return usuarios.find(u => u.id === id);
}

function addUsuario(nome) {
  const novo = { id: idAtual++, nome };
  usuarios.push(novo);
  return novo;
}

function deleteUsuario(id) {
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) return false;

  usuarios.splice(index, 1);
  return true;
}

module.exports = {
  getUsuarios,
  getUsuarioById,
  addUsuario,
  deleteUsuario
};