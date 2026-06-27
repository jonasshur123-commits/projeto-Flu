document.addEventListener("DOMContentLoaded", function () {
    const linksMenu = document.querySelectorAll('nav a, .btn-primary');
    
    linksMenu.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const elementosHidden = document.querySelectorAll('.hidden');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } else {
                entry.target.classList.remove('show');
            }
        });
    }, {
        threshold: 0.15
    });

    elementosHidden.forEach(el => observer.observe(el));

    const form = document.getElementById('form-contato');
    const mensagemStatus = document.getElementById('mensagem-status');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const nome = document.getElementById('nome').value;

            mensagemStatus.innerHTML = `
                <div class="modal-sucesso">
                    Obrigado pelo contato, ${nome}! Sua proposta foi enviada com sucesso. 🚀
                </div>
            `;
            
            form.reset();

            setTimeout(() => {
                mensagemStatus.innerHTML = '';
            }, 5000);
        });
    }

    const statsCard = document.querySelector('.stat-card:nth-child(3) p');
    if (statsCard) {
        statsCard.setAttribute('data-target', '45');
        statsCard.textContent = '0';

        const animaContador = (elemento) => {
            const alvo = +elemento.getAttribute('data-target');
            const atualizar = () => {
                const atual = +elemento.textContent.replace('+', '');
                const incremento = Math.ceil(alvo / 30);
                if (atual < alvo) {
                    elemento.textContent = `+${atual + incremento}`;
                    setTimeout(atualizar, 40);
                } else {
                    elemento.textContent = `+${alvo}`;
                }
            };
            atualizar();
        };

        const observerStats = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animaContador(entry.target);
                    observerStats.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observerStats.observe(statsCard);
    }

    const navUl = document.querySelector('nav ul');
    if (navUl) {
        const liBotao = document.createElement('li');
        const btnTema = document.createElement('button');
        btnTema.id = 'btn-tema';
        btnTema.textContent = '☀️ Modo Claro';
        btnTema.style.background = 'none';
        btnTema.style.border = '1px solid currentColor';
        btnTema.style.padding = '5px 10px';
        btnTema.style.cursor = 'pointer';
        btnTema.style.borderRadius = '20px';
        btnTema.style.fontSize = '14px';
        btnTema.style.color = 'inherit';
        btnTema.style.marginLeft = '15px';
        btnTema.style.transition = 'all 0.3s ease';

        liBotao.appendChild(btnTema);
        navUl.appendChild(liBotao);

        const estiloTema = document.createElement('style');
        estiloTema.textContent = `
            body.modo-claro {
                background-color: #f8f9fa !important;
                color: #212529 !important;
            }
            body.modo-claro header, body.modo-claro footer {
                background-color: #ffffff !important;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            body.modo-claro header a, body.modo-claro header h1 {
                color: #212529 !important;
            }
            body.modo-claro .stat-card {
                background-color: #ffffff !important;
                color: #212529 !important;
                box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            }
            body.modo-claro section {
                background-color: #f8f9fa !important;
            }
            body.modo-claro #hero {
                background-color: #e9ecef !important;
                color: #212529 !important;
            }
        `;
        document.head.appendChild(estiloTema);

        btnTema.addEventListener('click', function () {
            document.body.classList.toggle('modo-claro');
            if (document.body.classList.contains('modo-claro')) {
                btnTema.textContent = '🌙 Modo Escuro';
            } else {
                btnTema.textContent = '☀️ Modo Claro';
            }
        });
    }
});