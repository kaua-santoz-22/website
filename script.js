function abrirSidebar() {
  document.getElementById("sidebar").classList.add("ativa");
}

function fecharSidebar() {
  document.getElementById("sidebar").classList.remove("ativa");
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}






function login() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const erro = document.getElementById("erro");

  erro.textContent = ""; // limpa erro anterior

  if (usuario === "pablo" && senha === "1234") {
    alert("Login realizado com sucesso!");
    window.location.href = "test.html"; // volta pro seu site
  } else {
    erro.textContent = "Usuário ou senha incorretos!";
  }
}

