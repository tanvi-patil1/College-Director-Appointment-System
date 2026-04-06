function signup() {
  fetch("http://localhost:3000/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.text())
  .then(msg => {
    alert("Registered successfully ✅");
    window.location.href = "home.html";
  });
}

function login() {
  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => {
    if (res.ok) {
      localStorage.setItem("email", document.getElementById("email").value);
      window.location.href = "home.html";
    } else {
      alert("Invalid login");
    }
  });
}

function book() {
  fetch("http://localhost:3000/appointment", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      role: document.getElementById("role").value,
      purpose: document.getElementById("purpose").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value
    })
  })
  .then(res => res.text())
  .then(msg => {
    alert("Appointment Request Sent! Waiting for Director Approval");

    // Clear form fields
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("purpose").value = "";
    document.getElementById("date").value = "";
    document.getElementById("time").value = "";
  });
}
