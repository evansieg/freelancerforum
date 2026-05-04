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

// helper to grab a random item from an array
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

// helper to get a random number between min and max
const randomRate = () =>
  Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
  PRICE_RANGE.min;

// === State ===

// 1. make one freelancer with a random name, job, and rate
function makeFreelancer() {
  return {
    name: randomItem(NAMES),
    occupation: randomItem(OCCUPATIONS),
    rate: randomRate(),
  };
}

// 2. make an array of 100 freelancers
const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);

// 3. add up all the rates and divide by the number of freelancers
function getAverageRate() {
  const total = freelancers.reduce((sum, f) => sum + f.rate, 0);
  return (total / freelancers.length).toFixed(2);
}

// 4. store the average so we can display it
const averageRate = getAverageRate();

// === Components ===

// 5. one row in the table for a single freelancer
function FreelancerCard(freelancer) {
  const $row = document.createElement("tr");
  $row.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>$${freelancer.rate}</td>
  `;
  return $row;
}

// 6. the full table with a header row and all freelancer rows
function FreelancerList() {
  const $table = document.createElement("table");
  // set up the table header
  $table.innerHTML = `
    <thead>
      <tr>
        <th>NAME</th>
        <th>OCCUPATION</th>
        <th>RATE</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  // make a row for each freelancer and add them to the table body
  const $rows = freelancers.map(FreelancerCard);
  $table.querySelector("tbody").replaceChildren(...$rows);
  return $table;
}

// 7. show the average rate at the top of the page
function AverageRate() {
  const $avg = document.createElement("p");
  $avg.textContent = `The average rate is $${averageRate}.`;
  return $avg;
}

// 8. put everything on the page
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
