/* feladatok!
1. Array

Menüpontok. Hozz létre egy menu tömböt a Studoro négy menüpontjával. Írd ki az elsőt, az utolsót, és azt, hogy hány elem van benne.
Várt eredmény: az első menüpont neve, az utolsó neve, és 4.
Új elem. Add hozzá a tömbhöz a „Blog” menüpontot a push segítségével, majd írd ki az egész tömböt.
Várt eredmény: öt elem, a végén „Blog”.
Kérdés hozzá: a tömböt const-tal hoztad létre, mégis működik a push. Miért?
Számok. Legyen egy prices tömb: [0, 10, 15]. Írd ki a középső elem dupláját.
Várt eredmény: 20.

2. Object
Egy csomag. Hozz létre egy plan objectet három mezővel: name („Pro”), monthly (10), popular (true). Írd ki a nevét és a havi árát.
Várt eredmény: Pro és 10.

Módosítás. Írd át a monthly értékét 12-re, és adj hozzá egy új mezőt: yearly, 100. Írd ki az egész objectet.
Várt eredmény: négy mező, a monthly már 12.

Mondat az adatból. Template literallal írd ki: „A Pro csomag havi 12 euró.” A név és az ár az objectből jöjjön, ne kézzel írd be. 

Function vagyis függvény

Éves ár. Írj yearlyPrice függvényt, ami a havi árat kapja, és a tizenkétszeresét adja vissza. Hívd meg 10-zel.
Várt eredmény: 120.

Kedvezmény. Írj discount függvényt két bemenettel: ár és százalék. A kedvezményes árat adja vissza. Hívd meg így: discount(120, 25).
Várt eredmény: 90.
Rövid alak. Írd át a 7. feladat függvényét arrow functionre, egy sorban. Az eredmény ugyanaz maradjon.*/


const menu = [
    "hogyan működik?",
    "funkciók",
    "árak",
    "érettségi felkészülés",
    "magántanárt keresel?",
    "kapcsolat"
];
menu.push("Blog");   /* megadtam egy tömböt, de nem selectorral, mert azzal nodelistet ad vissza, nem tömböt, a selector akkor kell, amikor DOM elemeket akarok elérni */

console.log(menu[0]);
console.log(menu[menu.length - 1]);
console.log(menu.length);

const prices = [
    0,
    10,
    15
];

console.log(prices[1]*2);
console.log(prices[Math.floor(prices.length / 2)] * 2); /* a tömb hosszát elosztom kettővel, majd a Math.floor segítségével lefelé kerekítem, így megkapom a középső indexet, majd megszorzom kettővel */
console.log(prices[prices.length / 2] * 2); /* NaN - hibát dob ki, mert a tömb hosszának fele nem egész szám */

////////////////////
const plan = {
    name: "Pro",
    monthly: 10,
    popular: true
};

console.log(plan.name, plan.monthly);

plan.monthly = 12; /* átírtam 12-re */
plan.yearly = 100; /* hozzáadtam az új mezőt */1

console.log(plan);

////////////////////////////////////////////////////
/* template literal, megadom a változókat, amiket ki akarok írni */
console.log(`A ${plan.name} csomag havi ${plan.monthly} euró.`);

const literaltemplate = `A ${plan.name} csomag havi ${plan.monthly} euró.`;
/* template literal másképp, változókkal stringként */


plans = [
    {
        name: "Alap",
        monthly: 0
    },
    {
        name: "Pro",
        monthly: 10
    },
    {
        name: "Család",
        monthly: 15
    }
]; // létrehoztam egy tömböt, amiben objektumokat tárolok

function describe(plan) {
    return `A ${plan.name} csomag havi ${plan.monthly} euró.`;
}
console.log(describe(plans[1])); /* meghívom a függvényt, és átadom neki a második objektumot */
/* function ezaneveafuggvenynek(megkapvalamit) */



describe(plans[1]); /* meghívom a függvényt, és átadom neki a második objektumot */
plans.map(describe); /* a map segítségével végigmegyek a tömbön, és minden elemre meghívom a describe függvényt */



console.log(menu[0]); /*  kiírja az első elemet */
console.log(menu[menu.length - 1]); /* kiírja az utolsó elemet */
console.log(menu); /* összes elemet kiírja */
console.log(menu.length); /* kiírja a tömb hosszát */


function yearlyprice(monthly) {
    return monthly * 12;
}

yearlyprice(10); /* meghívom a függvényt 10-zel */

const yearlyprice2 = yearlyprice(30); /* meghívom a függvényt 30-cal, majd elmentem egy változóba */

function discount(price, discount) {
    return price * (100 - discount) / 100; /* kiszámolom a kedvezményes árat */
}

discount(120, 25); /* meghívom a függvényt 120-al és 25-tel */


const discount2 = (price, discount) => price * (100 - discount) / 100; /* rövid alak, arrow function, egy sorban - nem kell zárójel és return se */


///////////////////////////////////////////////////////////// bohóckodások (gyakorlások)
let pricetier1 = {
    monthly: 10,
    yearly: 100,
    name: "Alapcsomag",
    features: ["Korlátlan hozzáférés", "Hozzáférés a tananyaghoz", "Hozzáférés a feladatokhoz"]
};
let pricetier2 = {
    monthly: 20,
    yearly: 200,
    name: "Haladó csomag",
    features: ["Korlátlan hozzáférés", "Hozzáférés a tananyaghoz", "Hozzáférés a feladatokhoz", "Személyes tanácsadás"]
};

function getPriceTiers() {
    return [pricetier1, pricetier2];
}
////////////////////////////////////////////////////////////// ez jön a backendről

let pricetiers = getPriceTiers();

for (let i = 0; i < pricetiers.length; i++) {
    let pricetier = pricetiers[i];
    console.log(pricetier.name);
    console.log(pricetier.monthly);
    console.log(pricetier.yearly);
    console.log(pricetier.features);
}



const items = pricetiers.map((pricetier) => {
    return `<div class="price-card">
                <h2>${pricetier.name}</h2>
                <p>Havi díj: ${pricetier.monthly} USD</p>
                <p>Éves díj: ${pricetier.yearly} USD</p>
                <ul>
                    ${pricetier.features.map((feature) => `<li>${feature}</li>`).join("")}
                </ul>
            </div>`;
});    /* ismételhető card pattern? */

const plants = [
    {"name": "Aloe Vera", "thirsty": true},
    {"name": "Snake Plant", "thirsty": false},
    {"name": "ZZ Plant", "thirsty": true}
]; /* létrehoztam egy tömböt, amiben objektumokat tárolok */

const thirstyPlants = plants.filter((plant) => plant.thirsty); /* filterrel kiszűröm a true értékeket */

console.log(thirstyPlants); /* kiírom a true értékeket */

