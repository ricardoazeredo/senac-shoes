// Aguarda o documento HTML ser totalmente carregado
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleciona todos os botões que têm a classe 'btn-carrinho'
    const botoesCarrinho = document.querySelectorAll('.btn-carrinho');

    // Para cada botão encontrado, adiciona um evento de clique
    botoesCarrinho.forEach(botao => {
        botao.addEventListener('click', () => {
            // Exibe um alerta simples na tela
            alert('Produto adicionado ao carrinho com sucesso!');
        });
    });

    // Sistema de Avaliação por Estrelas
    const starRatings = document.querySelectorAll('.star-rating');
    
    starRatings.forEach(ratingContainer => {
        const stars = ratingContainer.querySelectorAll('.star');
        const ratingValue = ratingContainer.querySelector('.rating-value');
        let currentRating = parseInt(ratingContainer.getAttribute('data-rating')) || 0;

        // Atualiza visualmente as estrelas
        const updateStars = (rating) => {
            stars.forEach(star => {
                const value = parseInt(star.getAttribute('data-value'));
                if (value <= rating) {
                    star.classList.add('active');
                    star.classList.remove('far');
                    star.classList.add('fas');
                } else {
                    star.classList.remove('active');
                    star.classList.add('far');
                    star.classList.remove('fas');
                }
            });
            ratingValue.textContent = rating;
        };

        // Inicializa as estrelas com a avaliação atual
        updateStars(currentRating);

        // Evento de hover para pré-visualizar a avaliação
        stars.forEach(star => {
            star.addEventListener('mouseenter', () => {
                const hoverValue = parseInt(star.getAttribute('data-value'));
                stars.forEach(s => {
                    const sValue = parseInt(s.getAttribute('data-value'));
                    if (sValue <= hoverValue) {
                        s.classList.add('hover');
                    } else {
                        s.classList.remove('hover');
                    }
                });
            });

            // Clique para registrar a avaliação
            star.addEventListener('click', () => {
                currentRating = parseInt(star.getAttribute('data-value'));
                ratingContainer.setAttribute('data-rating', currentRating);
                updateStars(currentRating);
                console.log(`Avaliação registrada: ${currentRating} estrelas`);
            });
        });

        // Remove hover ao sair do container
        ratingContainer.addEventListener('mouseleave', () => {
            stars.forEach(star => {
                star.classList.remove('hover');
            });
        });
    });

});