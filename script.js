function checkPassword() {
  const password = document.getElementById("password").value;
  const result = document.getElementById("result");

  if (password.length < 6) {
    result.textContent = "Fraca ❌";
    result.style.color = "red";
  } else if (password.length < 10) {
    result.textContent = "Média ⚠️";
    result.style.color = "orange";
  } else {
    result.textContent = "Forte ✅";
    result.style.color = "green";
  }
}