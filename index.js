const Heroi = require("./Heroi.js");
const Nivel = require("./Nivel.js")

const meuHeroi = new Heroi("nome-do-heroi", 1000);
const contadorNivel = new Nivel(meuHeroi.getXp())

contadorNivel.nivelDoHeroi(meuHeroi.getNome());
