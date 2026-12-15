import { notices } from "./notices.js";

// Only logged-in visitors see the notices.
const user = JSON.parse(sessionStorage.getItem("user") || "null");

if (!user) {
  location.href = "splash.html";
} else {
  document.querySelector("#welcome").textContent = `Welcome back, ${user.name}!`;
  document.querySelector("#logout").addEventListener("click", () => {
    sessionStorage.removeItem("user");
    location.href = "splash.html";
  });
}

/* ---- Warm-ups (steps 5 to 7). Uncomment a console.log to check it. ---- */

// Step 5: arrow functions
const double = (n) => n * 2;
const greet = (name) => `Hello, ${name}`;
const isLong = (text) => text.length > 20;
// console.log(double(4), greet("Ana"), isLong("short"));

// Step 6: array methods
const items = [
  { name: "Coffee sachet", price: 8 },
  { name: "Biscuit", price: 12 },
  { name: "Softdrink", price: 25 },
  { name: "Candy", price: 2 },
];
const names = items.map((item) => item.name);
const cheap = items.filter((item) => item.price < 20);
const total = items.reduce((sum, item) => sum + item.price, 0);
// console.log(names, cheap, total);

// Step 7: destructuring and spread
const notice = { id: 1, title: "Library hours", pinned: false };
const { title } = notice; // destructuring: pull out one field
const pinnedNotice = { ...notice, pinned: true }; // spread: copy, then override
// console.log(notice, pinnedNotice);

/* ---- Render the list (step 9) ---- */

const list = document.querySelector("#list");
const empty = document.querySelector("#empty");

function render(items) {
  list.innerHTML = ""; // clear the old list first
  empty.hidden = items.length > 0; // show a message when nothing matches
  items.forEach((n) => {
    const li = document.createElement("li");
    li.textContent = `${n.title}: ${n.message}`;
    list.appendChild(li);
  });
}

render(notices);

/* ---- Search as you type (step 10) ---- */

const search = document.querySelector("#search");

search.addEventListener("input", () => {
  const text = search.value.toLowerCase();
  const matches = notices.filter((n) => n.title.toLowerCase().includes(text));
  render(matches);
});