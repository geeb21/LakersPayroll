const initialFreelancers = [
  { name: "Kobe", occupation: "Shooter", rate: 30000000 },
  { name: "Lamar", occupation: "Sixth Man", rate: 10000000 },
  { name: "Dfish", occupation: "PG", rate: 7000000 },
  { name: "Bynum", occupation: "Center", rate: 11000000 },
  { name: "Pau", occupation: "All Star", rate: 20000000 }
];

let freelancers = [...initialFreelancers];

function formatCurrency(number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(number);
}

function calculateAverageRate() {
  const total = freelancers.reduce((sum, f) => sum + f.rate, 0);
  return formatCurrency(total / freelancers.length);
}

function render() {
  const app = document.querySelector("#app");
  
  const html = `
    <h1>Freelancer Forum</h1>
    <h3>The average hourly rate is ${calculateAverageRate()}.</h3>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody>
        ${freelancers.map(f => `
          <tr>
            <td>${f.name}</td>
            <td>${f.occupation}</td>
            <td>${formatCurrency(f.rate)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
  
  app.innerHTML = html;
}

render();