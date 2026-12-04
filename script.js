const botoes = document.querySelectorAll("button");

botoes.forEach(funcrion (botao) {
  let curtiu = false;
botao.addEventListener("click", botaoClicado");
function botaoClicado() {
  let texto = botao.querySelector("span");
if (curtiu === false){
texto.textContent++;
cortiu = true;
} else {
texto.textContent--;
curtiu = false;
}
}
});

const btn TemaEscuro = document.querySelector("btn-tema-escuro");

btnTemaEscuro.addEventListener("click, mudaTema);

functio muda Tema() {
const corpoPagina = document.body;
if (corpoPagina.classlist.contains("tema-escuro")) {
corpoPagina.classList.remove("tema-escuro");
} else {
corpoPagina.classList.add("tema-escuro");
}
}
