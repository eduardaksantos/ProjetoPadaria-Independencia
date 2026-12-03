// 1. BANNER ROTATIVO (Troca de imagens)
const images = document.querySelectorAll('.hero-bg');
let currentIndex = 0;

function changeImage() {
    if (images.length === 0) return;

    // Remove a classe 'active' da imagem atual
    images[currentIndex].classList.remove('active');

    // Avança para o próximo índice (volta para 0 no final)
    currentIndex = (currentIndex + 1) % images.length;

    // Adiciona a classe 'active' na nova imagem
    images[currentIndex].classList.add('active');
}

// Troca de imagem a cada 1,5 segundos (1500ms)
setInterval(changeImage, 1500);

// 2. EFEITO DE LUZ NO MOUSE (Adaptado para a seção #sobre)
const sobreSection = document.getElementById("sobre");

if (sobreSection) {
    const bg = window.getComputedStyle(sobreSection).backgroundColor;

    sobreSection.addEventListener("mousemove", (e) => {
        const rect = sobreSection.getBoundingClientRect();
        const xPercent = Math.round(((e.clientX - rect.left) / rect.width) * 100);
        const yPercent = Math.round(((e.clientY - rect.top) / rect.height) * 100);

        sobreSection.style.background = 
            `radial-gradient(circle at ${xPercent}% ${yPercent}%, rgba(230, 184, 92, 0.18) 0%, transparent 45%), ${bg}`;
    });

    // Volta ao fundo normal quando o mouse sai da seção
    sobreSection.addEventListener("mouseleave", () => {
        sobreSection.style.background = bg;
    });
}

// 3. CLICAR NO PRODUTO PARA PEDIR NO WHATSAPP
const produtos = document.querySelectorAll('.item-produto');
const telefoneWhatsApp = "5511991244616";

produtos.forEach((produto) => {
    produto.addEventListener('click', () => {
        const titulo = produto.querySelector('h4');
        const nomeProduto = titulo ? titulo.textContent.trim() : "este produto";

        const mensagem = `Olá! Gostaria de saber se tem ${nomeProduto} disponível.`;
        const url = `https://wa.me/${telefoneWhatsApp}?text=${encodeURIComponent(mensagem)}`;

        window.open(url, '_blank');
    });
});