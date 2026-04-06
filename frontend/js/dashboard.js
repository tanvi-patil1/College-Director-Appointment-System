fetch("http://localhost:3000/appointments")
.then(res => res.json())
.then(data => {
  const table = document.getElementById("table");

  data.forEach(a => {
    const row = table.insertRow();

    row.insertCell(0).innerText = a.name;
    row.insertCell(1).innerText = a.role;
    row.insertCell(2).innerText = a.purpose;
    row.insertCell(3).innerText = a.date;
    row.insertCell(4).innerText = a.time;
    row.insertCell(5).innerText = a.status;

    const action = row.insertCell(6);

    action.innerHTML = `
      <button onclick="approve('${a._id}')">Approve</button>
      <button onclick="reject('${a._id}')">Reject</button>
    `;
  });
});

function approve(id) {
  fetch("http://localhost:3000/approve/" + id, {method: "POST"})
  .then(() => location.reload());
}

function reject(id) {
  fetch("http://localhost:3000/reject/" + id, {method: "POST"})
  .then(() => location.reload());
}
