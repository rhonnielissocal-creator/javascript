let contador = 0;

const valor = document.getElementById('numero');
const btnDiminuir = document.getElementById('diminuir');
const btnResetar = document.getElementById('resetar');
const btnAumentar = document.getElementById('aumentar');

btnAumentar.addEventListener('click', () => {
    contador++;
    valor.textContent = contador;
});

btnDiminuir.addEventListener('click', () => {
    contador--;
    valor.textContent = contador;
});

btnResetar.addEventListener('click', () => {
    contador = 0;
    valor.textContent = contador;
});
