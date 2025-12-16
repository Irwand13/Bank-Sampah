const user = JSON.parse(localStorage.getItem("user"));
if (!user) location.href = "login-user.html";

document.getElementById("uname").innerText = "Halo, " + user.name;
document.getElementById("uid").innerText = user.uid;
document.getElementById("point").innerText = user.point;

const historyEl = document.getElementById("history");

function renderHistory() {
  historyEl.innerHTML = "";
  user.history.forEach(h => {
    const li = document.createElement("li");
    li.innerText = `${h.time} - ${h.text}`;
    historyEl.appendChild(li);
  });
}

renderHistory();

function redeem(cost, reward) {
  if (user.point < cost) {
    alert("Poin tidak cukup");
    return;
  }

  user.point -= cost;

  user.history.unshift({
    time: new Date().toLocaleString(),
    text: `Menukar ${reward} (-${cost} poin)`
  });

  localStorage.setItem("user", JSON.stringify(user));
  document.getElementById("point").innerText = user.point;
  renderHistory();

  alert("Berhasil menukar " + reward);
}
