// js/script.js - oefening 6: functies
// Elke functie geeft haar resultaat terug met return. Het tonen gebeurt buiten de functie.

// 6.1 Schrijf berekenOppervlakte(basis, hoogte).
//     Toon het resultaat voor 2 en 3, en voor 4.5 en 2.
function berekenOppervlakte(basis, hoogte) {
    return basis * hoogte;
}
console.log(berekenOppervlakte(2, 3));
console.log(berekenOppervlakte(4.5, 2));
// 6.2 Schrijf isDeelbaar(getal, deler): geeft true of false terug.
//     Gebruik de functie in een if: toon "800 is deelbaar door 5".
function isDeelbaar(getal, deler) {
    return getal%deler===0;
}
if (isDeelbaar(800, 5)) {
    console.log("800 is deelbaar door 5");
}
// 6.3 Schrijf maakGroet(voornaam, uur): "Goedemorgen, Tim" voor 12 uur,
//     "Goedemiddag, Tim" van 12 tot 18 uur, "Goedenavond, Tim" daarna.
//     Roep de functie drie keer aan, met 9, 14 en 20.
function maakGroet(voornaam, uur) {
    if (uur<12) {
        return `Goedemorgen, ${voornaam}`;
    }
    else if (uur >= 12 && uur <= 18) {
        return `Goedemiddag, ${voornaam}`;
    }
    else {
        return `Goedenavond, ${voornaam}`;

    }
}
console.log(maakGroet("Tim", 9));
console.log(maakGroet("Tim", 14));
console.log(maakGroet("Tim", 20));

// 6.4 Schrijf berekenSom(getallen): krijgt een array, geeft de som terug.
//     Toon de som van [3.2, 2.8, 4.5] met twee cijfers na de komma.
function berekenSom(getallen) {
    let som = 0;
    for (const getal of getallen) {
        som+=getal;
    }
    return som;
}
console.log(berekenSom([3.2, 2.8, 4.5]).toFixed(2));
// 6.5 Schrijf isDeelbaar nog een keer, als arrow function, onder de naam isDeelbaarKort.
//     Toon isDeelbaarKort(800, 3).
const isDeelbaarKort = (getal, deler) => getal % deler === 0;
console.log(isDeelbaarKort(800,3));
// 6.6 Schrijf fizzBuzz(getal): geeft "Fizz", "Buzz", "FizzBuzz" of het getal terug.
//     Toon met een lus het resultaat voor 1 tot en met 15.
function fizzBuzz(getal) {
    if (getal % 3 === 0 && getal % 5 === 0) {
        return "FizzBuzz";
    }
    else if (getal % 3 === 0) {
        return "Fizz";
    }
    else if (getal % 5 === 0) {
        return "Buzz";
    }
    else {
        return getal;
    }
}
for (i = 1; i <= 15; i++) {
    console.log(fizzBuzz(i));
}
