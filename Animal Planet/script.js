// =========================
// MENU HAMBÚRGUER
// =========================

let botaoMenu = document.querySelector("#btn-menu");
let menu = document.querySelector(".nav");

botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("ativo");
});


// =========================
// FECHAR MENU
// =========================

let linksMenu = document.querySelectorAll(".nav a");

linksMenu.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("ativo");

    });

});


// =========================
// FORMULÁRIO DE CONTATO
// =========================

let formulario = document.querySelector(".form-contato");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});