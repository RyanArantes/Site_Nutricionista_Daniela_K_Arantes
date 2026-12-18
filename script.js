// Marca que o JavaScript está ativo (o CSS só esconde elementos animados nesse caso)
document.documentElement.classList.add('js');

// ---------- Animação de entrada ao rolar ----------
const elementosParaAnimar = document.querySelectorAll('.revelar');

if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('aparecer');
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    elementosParaAnimar.forEach((elemento) => observador.observe(elemento));
} else {
    elementosParaAnimar.forEach((elemento) => elemento.classList.add('aparecer'));
}

// ---------- Menu no celular ----------
const botaoMenu = document.querySelector('.menu-botao');
const menu = document.querySelector('.menu');

function fecharMenu() {
    menu.classList.remove('menu--aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.querySelector('.visualmente-oculto').textContent = 'Abrir menu';
}

botaoMenu.addEventListener('click', () => {
    const aberto = menu.classList.toggle('menu--aberto');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.querySelector('.visualmente-oculto').textContent = aberto ? 'Fechar menu' : 'Abrir menu';
});

menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu));

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('menu--aberto')) {
        fecharMenu();
        botaoMenu.focus();
    }
});

// ---------- Sombra no topo e link ativo no menu ----------
const topo = document.getElementById('topo');
window.addEventListener('scroll', () => {
    topo.classList.toggle('topo--rolado', window.scrollY > 10);
}, { passive: true });

const linksMenu = document.querySelectorAll('.menu ul a');
if ('IntersectionObserver' in window) {
    const observadorSecoes = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                linksMenu.forEach((link) => {
                    link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id);
                });
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main section[id]').forEach((secao) => observadorSecoes.observe(secao));
}

// ---------- Ano atual no rodapé ----------
document.getElementById('ano').textContent = new Date().getFullYear();
