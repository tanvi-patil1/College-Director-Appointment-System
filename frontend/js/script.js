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
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service: document.getElementById("service").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      email: localStorage.getItem("email") // optional
    })
  })
    .then(res => res.text())
    .then(msg => {
      alert(" Appointment booked successfully!");
      
      // OPTIONAL: clear form
      document.getElementById("service").value = "";
      document.getElementById("date").value = "";
      document.getElementById("time").value = "";

      // OPTIONAL redirect
      // window.location.href = "main.html";
    });
}
