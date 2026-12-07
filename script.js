//let cislo = 10;
//console.log(cislo);
//let jmeno = prompt("Jak se jmenuješ?");
//let prijmeni = prompt("Jake je tve prijmeni?");
//console.log("jmenujes se "+jmeno+" "+prijmeni+" a je ti "+vek);
let nadpis = document.getElementById("nadpis_1");

let vek = prompt("Kolik ti je let?");
console.log("je ti "+vek+" let");
if (vek < 18) {
    nadpis.innerHTML= "nejsi plnoletý";
}
else {
    nadpis.innerHTML= "jsi plnoletý";
}