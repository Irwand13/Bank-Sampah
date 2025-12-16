function loginUser() {
  const name = document.getElementById("name").value;
  const uid  = document.getElementById("uid").value;

  if (!name || !uid) {
    alert("Lengkapi nama dan ID");
    return;
  }

  const user = {
    name,
    uid,
    point: 100, // simulasi awal
    history: []
  };

  localStorage.setItem("user", JSON.stringify(user));
  location.href = "dashboard-user.html";
}
