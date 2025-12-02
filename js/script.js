console.log("JavaScript externo carregado.");

const btnNewCharSheet = document.getElementById("BtnNewCharSheet");
const btnNewEnemySheet = document.getElementById("BtnNewEnemySheet");
const btnBattleScene = document.getElementById("BtnBattleScene");

btnNewCharSheet.addEventListener("click", () => {
    window.location.href = "pages/charSheet.html";
});

btnNewEnemySheet.addEventListener("click", () => {
    window.location.href = "inimigo.html";
});

btnBattleScene.addEventListener("click", () => {
    window.location.href = "combate.html";
});