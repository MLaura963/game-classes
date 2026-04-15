import Heroi from './hero.js';

// criando heróis
const herois = [
    new Heroi("Arus", 30, "mago"),
    new Heroi("Thorin", 40, "guerreiro"),
    new Heroi("Lee", 25, "monge"),
    new Heroi("Hanzo", 28, "ninja")
];

// laço de repetição
herois.forEach((heroi) => {
    heroi.atacar();
});