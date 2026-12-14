/* Pár JS feladatnak a gyakorlása, ismétlése*/


const name = "Anna";

const AppName = "Studoro";

function getAppName() {
    return `${AppName}: tanulj játékosan`;
}

function greet(name) {
    return `Hello ${name}!`;
}
/* const greet = (name) => `Hello ${name}!`;  - rövidebb verzió */

console.log(greet(name));
console.log(getAppName());

/* let price = 15;
let quantity = 3;
 nem muszáj változókkal definiálni a függvény paramétereihez, kaphat bármit*/
function calculateTotal(price2, quantity2) {
    return price2 * quantity2;
}
/* const calculateTotal = (price2, quantity2) => price2 * quantity2;  - rövidebb verzió */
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
}); 

console.log(sentences);/* map() metódus, ami egy új tömböt hoz létre a meglévő tömbből, a callback függvény minden elemére meghívódik, és az eredményeket egy új tömbbe helyezi. */


const titles2 = lessons.map((randomnev) => randomnev.title); /* számot nem lehet paraméterként, valamint a nyíl után azt a paramétert kell megadni, ahogy elnveztük, mert azt adja vissza */
console.log(titles2);

lessons.filter((keszleckek) => keszleckek.done); /* filter() metódus, ami egy új tömböt hoz létre a meglévő tömbből, a callback függvény minden elemére meghívódik, és az eredményeket egy új tömbbe helyezi. */

console.log(lessons.filter((keszleckek) => keszleckek.done)); /* [{ title: "Törtek", minutes: 10, done: true }, { title: "Százalék", minutes: 15, done: true }] */

const keszleckekcimmel = lessons.filter((keszleckek) => keszleckek.done).map((filterezettekbol) => filterezettekbol.title); /* filter() metódus, ami egy új tömböt hoz létre a meglévő tömbből, a callback függvény minden elemére meghívódik, és az eredményeket egy új tömbbe helyezi. */

console.log(keszleckekcimmel); /* ["Törtek", "Százalék"] - csinál egy tömböt a már szűrt elemekből*/



