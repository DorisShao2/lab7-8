// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
const name = "Doris";
const city = "Toronto";
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
const places = [
  "HEYTEA - Yonge Street",
  "Molly Tea - Yonge Street",
  "POPCORE Toronto - Queen Street West",
  "Brandy Melville - Queen Street West",
  "CF Toronto Eaton Centre"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}

// Task 4: Array of objects
const products = [
  { title: "Coconut Mango Boom", category: "Drink", price: 15.99 },
  { title: "Pistachio Jasmine Coconut", category: "Drink", price: 9.75 },
  { title: "DIMOO Animal Kingdom Series Figure", category: "Toy", price: 26.99 },
  { title: "Alina Sweater", category: "Clothing", price: 53.00 }
];

for (const product of products) {
  show(`${product.title}: $${product.price.toFixed(2)}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total + item.price;
  }

  return total;
}

show(`Total price: $${totalPrice(products).toFixed(2)}`);
