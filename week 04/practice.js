/* Pár JS feladatnak a gyakorlása, ismétlése
Köszönés. Írj greet függvényt, ami egy nevet kap, és ezt adja vissza: „Szia, Anna!”
Várt eredmény: greet("Anna") → Szia, Anna!
Két paraméter. Írj total függvényt, ami egy árat és egy darabszámot kap, és a szorzatukat adja vissza.
Várt eredmény: total(15, 3) → 45
Paraméter nélkül. Hozz létre a fájl tetején egy const appName = "Studoro"; változót. Írj title függvényt paraméter nélkül, ami ezt adja vissza: „Studoro: tanulj játékosan”. A név a változóból jöjjön.
Kérdés hozzá: miért nem kell itt paraméter?
Hibakeresés. Ez a kód undefined-et ír ki. Találd meg, miért, és javítsd ki egyetlen szó cseréjével. */


let name = "Anna"

function greet(name) {
    console.log("Hello " + name + "!");
}

console.log(greet(name)); /* Hello Anna! */