// Referencias
const modal = document.getElementById("miModal");
const abrir = document.getElementById("abrirModal");
const cerrar = document.getElementById("cerrarModal");

// Abrir modal
abrir.onclick = function (e) {
  e.preventDefault();
  modal.classList.add("show");
};

// Cerrar modal con la X
cerrar.onclick = function () {
  modal.classList.remove("show");
  setTimeout(() => (modal.style.display = "none"), 300);
};

// Cerrar modal si se hace clic fuera
window.onclick = function (e) {
  if (e.target === modal) {
    modal.classList.remove("show");
    setTimeout(() => (modal.style.display = "none"), 300);
  }
};

// Ajuste: al abrir, siempre reseteamos display:block
const observer = new MutationObserver(() => {
  if (modal.classList.contains("show")) {
    modal.style.display = "block";
  }
});
observer.observe(modal, { attributes: true, attributeFilter: ["class"] });
