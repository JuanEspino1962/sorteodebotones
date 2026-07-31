function chooseDestiny() {
    const buttonsContainer = document.getElementById('choice-buttons');
    const resultContainer = document.getElementById('result-container');
    const resultMessage = document.getElementById('result-message');
    const subtitle = document.querySelector('.subtitle');

    // Ocultamos los botones y el subtítulo
    buttonsContainer.classList.add('hidden');
    subtitle.classList.add('hidden');

    // Probabilidad del 50% de ganar o perder
    const isWin = Math.random() >= 0.5;

    // Establecemos el mensaje y el estilo de victoria o derrota
    if (isWin) {
        resultMessage.textContent = '¡Has ganado! 🎉';
        resultMessage.className = 'win';
    } else {
        resultMessage.textContent = 'Has perdido... 💀';
        resultMessage.className = 'lose';
    }

    // Mostramos el resultado
    resultContainer.classList.remove('hidden');
}

function resetGame() {
    const buttonsContainer = document.getElementById('choice-buttons');
    const resultContainer = document.getElementById('result-container');
    const subtitle = document.querySelector('.subtitle');

    // Ocultamos el resultado
    resultContainer.classList.add('hidden');

    // Mostramos de nuevo los botones y el subtítulo
    buttonsContainer.classList.remove('hidden');
    subtitle.classList.remove('hidden');
}
