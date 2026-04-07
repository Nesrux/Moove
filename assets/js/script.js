// Verifica se o usuário já aceitou os cookies anteriormente
if (!localStorage.getItem('cookiesAccepted')) {
    document.getElementById('cookie-banner').style.display = 'flex';
}

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true'); // Salva a escolha no navegador
    document.getElementById('cookie-banner').style.display = 'none'; // Esconde o banner
}