// --- CONTADOR DE ME GUSTA ---// 
const likeButtons = document.querySelectorAll('.like-btn'); likeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const span = btn.querySelector('.like-count'); let current = parseInt(span.textContent);
        span.textContent = current + 1;
    });
});
// --- MODO OSCURO / CLARO --- 
const btnModo = document.getElementById('modoOscuroBtn'); let oscuro = true; btnModo.addEventListener('click', () => {
    if (oscuro) { document.body.style.backgroundColor = "white"; document.body.style.color = "black"; btnModo.textContent = "Modo Claro"; } else {
        document.body.style.backgroundColor = "black"; document.body.style.color = "white"; btnModo.textContent = "Modo Oscuro";
    } oscuro = !oscuro;
}
);