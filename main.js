// scroll reveal
const elementos = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, i) {
        if (entry.isIntersecting) {
            setTimeout(function() {
                entry.target.classList.add('visible');
            }, i * 80);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

elementos.forEach(function(el) {
    observer.observe(el);
});

// borda do header ao rolar
const header = document.querySelector('header');

window.addEventListener('scroll', function() {
    if (window.scrollY > 40) {
        header.style.borderBottomColor = 'rgba(74,140,114,0.28)';
    } else {
        header.style.borderBottomColor = 'rgba(74,140,114,0.12)';
    }
});

// feedback do formulario
function enviarForm(e) {
    e.preventDefault();

    const btn = e.target.querySelector('button[type="submit"]');

    btn.textContent = 'Mensagem enviada ✓';
    btn.style.background = '#16221e';
    btn.style.color = '#4a8c72';
    btn.style.border = '1px solid #2e5244';

    // reseta o botao depois de 3 segundos
    setTimeout(function() {
        btn.textContent = 'Enviar Mensagem';
        btn.style.cssText = '';
        e.target.reset();
    }, 3000);
}
