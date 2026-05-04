/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// helper to pick a random item from an array
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

// helper to pick a random number between min and max
const randomRate = () =>
  Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
  PRICE_RANGE.min;

// === State ===

// 1. make a freelancer object with random name, occupation, and rate
function makeFreelancer() {
  return {
    name: randomItem(NAMES),
    occupation: randomItem(OCCUPATIONS),
    rate: randomRate(),
  };
}

// 2. make an array of 100 freelancers using makeFreelancer
const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);

// 3. add up all the rates and divide by how many freelancers there are
function getAverageRate() {
  const total = freelancers.reduce((sum, f) => sum + f.rate, 0);
  return Math.round(total / freelancers.length);
}

// 4. store the average rate so we can use it later
const averageRate = getAverageRate();

// === Components ===

// 5. a card that shows one freelancer's name, job, and rate
function FreelancerCard(freelancer) {
  const $card = document.createElement("div");
  $card.classList.add("freelancer");
  $card.innerHTML = `
    <h2>${freelancer.name}</h2>
    <p>${freelancer.occupation}</p>
    <p>$${freelancer.rate}/hr</p>
  `;
  return $card;
}

// 6. loop through all freelancers and make a card for each one
function FreelancerList() {
  const $list = document.createElement("section");
  $list.classList.add("freelancer-list");
  const $cards = freelancers.map(FreelancerCard);
  $list.replaceChildren(...$cards);
  return $list;
}

// 7. show the average rate at the top of the page
function AverageRate() {
  const $avg = document.createElement("p");
  $avg.classList.add("average-rate");
  $avg.textContent = `Average hourly rate: $${averageRate}/hr`;
  return $avg;
}

// 8. put everything together and mount it onto the page
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <AverageRate></AverageRate>
    <FreelancerList></FreelancerList>
  `;
  $app.querySelector("AverageRate").replaceWith(AverageRate());
  $app.querySelector("FreelancerList").replaceWith(FreelancerList());
}

render();
