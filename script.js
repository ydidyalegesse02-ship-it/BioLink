document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');

    // Toggle Tema
    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        themeBtn.innerText = isDark ? "☀️ Light" : "🌙 Dark";
    });

    // Animazione di entrata fluida
    const elements = document.querySelectorAll('.btn-link, .info-card, .contact-area');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'all 0.4s ease-out';
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 80 * index);
    });

    // Form finto invio
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Message sent successfully!");
        e.target.reset();
    });
});
