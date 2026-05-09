const cards = document.querySelectorAll('.contact-card');
const dropzones = document.querySelectorAll('.dropzone');

cards.forEach(card => {
    card.addEventListener('dragstart', (e) => {
        card.classList.add('dragging');
        // Usamos um nome de chave simples 'cardid'
        e.dataTransfer.setData('cardid', card.id);
    });

    card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
    });
});

dropzones.forEach(zone => {
    zone.addEventListener('dragover', (e) => {
        e.preventDefault(); // ESSENCIAL para permitir o drop
        zone.classList.add('dragover');
    });

    zone.addEventListener('dragleave', () => {
        zone.classList.remove('dragover');
    });

    zone.addEventListener('drop', (e) => {
        e.preventDefault(); 
        zone.classList.remove('dragover');

        // Buscamos a chave 'cardid'
        const idEncontrado = e.dataTransfer.getData('cardid');
        const elementoCard = document.getElementById(idEncontrado);
        const nomeGrupo = zone.getAttribute('data-label');

        if (elementoCard) {
            const nomePessoa = elementoCard.querySelector('span').innerText;
            alert(`Sucesso! ${nomePessoa} movido para: ${nomeGrupo}`);
            elementoCard.remove(); // Remove para dar feedback de conclusão
        }
    });
});