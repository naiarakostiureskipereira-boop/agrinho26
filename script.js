// Seleciona o botão e o parágrafo de informação do HTML
const botao = document.getElementById('botaoClima');
const infoClima = document.getElementById('infoClima');

// Adiciona um evento de clique ao botão
botao.addEventListener('click', function() {
    // Texto que vai aparecer na tela
    infoClima.innerHTML = "❄️ Alerta do Sistema: Temperatura de 2°C detectada. O ônibus escolar está a 5 minutos do seu ponto. Saia de casa apenas agora para evitar o frio!";
    
    // Muda o estilo para aparecer na tela com uma cor de aviso
    infoClima.className = "mostrar-clima";
});