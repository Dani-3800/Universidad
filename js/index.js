const urlParams = new URLSearchParams(window.location.serch)
const lenguaje =urlParams.get('lang') || 'ES';

const config = document.createElement('script');
config.src = 'conf/config${lang}.json';
