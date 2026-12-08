/* Pár JS feladatnak a gyakorlása, ismétlése*/


const name = "Anna";

const AppName = "Studoro";

function getAppName() {
    return `${AppName}: tanulj játékosan`;
}

function greet(name) {
    return `Hello ${name}!`;
}

console.log(greet(name));
console.log(getAppName());

/* let price = 15;
let quantity = 3;
 nem muszáj változókkal definiálni a függvény paramétereihez, kaphat bármit*/
function calculateTotal(price2, quantity2) {
    return price2 * quantity2;
}
console.log(calculateTotal(15, 3));


/* Hibakereső */
function yearly(monthly) {
  return monthly * 12;
}
console.log(yearly(10));

const lessons = [
  { title: "Törtek", minutes: 10, done: true },
  { title: "Egyenletek", minutes: 25, done: false },
  { title: "Százalék", minutes: 15, done: true },
]; /* egy tömb, amiben objectet vannak */

const titles = lessons.map((lesson) => lesson.title); /* map() metódus, ami egy új tömböt hoz létre a meglévő tömbből, a callback függvény minden elemére meghívódik, és az eredményeket egy új tömbbe helyezi. */
console.log(titles); /* ["Törtek", "Egyenletek", "Százalék"] */

const sentences = lessons.map((lesson) => {
  return `A(z) ${lesson.title} című lecke ${lesson.minutes} percig tart.`;
}); /* map() metódus, ami egy új tömböt hoz létre a meglévő tömbből, a callback függvény minden elemére meghívódik, és az eredményeket egy új tömbbe helyezi. */


/* Mondatok. map-pel készíts ilyen szövegeket: „Törtek (10 perc)”.
Várt eredmény: háromelemű tömb a három mondattal.
Más névvel. Írd meg a 6. feladatot újra úgy, hogy a paraméter neve nem lesson, hanem l, aztán úgy, hogy lecke. Figyeld meg, hogy az eredmény ugyanaz.
Szűrés. filter-rel válogasd ki a kész leckéket (done igaz).
Várt eredmény: két object, a Törtek és a Százalék.
Kettő egymás után. Egy sorban: szűrd ki a kész leckéket, és add vissza csak a címüket.
Várt eredmény: ["Törtek", "Százalék"]
Jóslás. Mielőtt lefuttatod, írd le kommentbe, mit vársz, aztán ellenőrizd: */