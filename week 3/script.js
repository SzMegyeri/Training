/* van egy HTML div, aminek az id-je "cards" */

const plans = [
  {
    name: "Alap",
    monthly: 0,
    yearly: 0
  },
  {
    name: "Pro",
    monthly: 10,
    yearly: 90
  },
  {
    name: "Család",
    monthly: 15,
    yearly: 140
  }
];

let isYearly = false; /* alapból havi árak vannak, ezért false */
/* mit csináljon ez a függvény? Az üres html div-be írjon bele kártyákat */
function rendercards() {
    const cards = document.querySelector("#cards"); /* lehet változónév nélkül is, de igy jobb, mert létrehoztam változóval, amire lehet hivatkozni */
    cards.innerHTML = plans.map(plan => 
        `<article class="pricing-card">
        <h3>${plan.name}</h3>
        <p>${isYearly ? plan.yearly : plan.monthly} ${isYearly ? "€/év" : "€/hó"}</p>
      </article>
    `)
    .join(""); /* a map() egy tömböt ad vissza, ezért kell a join() */
}
rendercards(); /* a függvény meghivása és kártyák megjelenítése a HTML-ben */

document.querySelector("#toggle").addEventListener("click", () => {
    isYearly = !isYearly; /* szóval ha az érték, ami most false, true lesz */
    toggle.setAttribute("aria-pressed", isYearly); /* a gomb állapotát is változtatja */
    rendercards(); /* a kártyák újrarenderelése */
}
)