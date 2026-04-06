document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalOverlay');
    const openModalBtn = document.getElementById('openModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const mainForm = document.getElementById('mainForm');
    const modalForm = document.getElementById('modalForm');

    // 1. ВІДКРИТТЯ МОДАЛКИ
    openModalBtn.addEventListener('click', () => {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Забороняємо скрол фону
    });

    // 2. ЗАКРИТТЯ МОДАЛКИ
    const closeModal = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Повертаємо скрол
    };

    closeModalBtn.addEventListener('click', closeModal);

    // Закриття по кліку на темний фон
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // 3. ОБРОБКА ФОРМ
    const handleFormSubmit = (e) => {
        e.preventDefault();
        alert('Дякуємо! Заявка прийнята. Ми скоро зв’яжемося з вами.');
        e.target.reset();
        if (modal.style.display === 'block') closeModal();
    };

    mainForm.addEventListener('submit', handleFormSubmit);
    modalForm.addEventListener('submit', handleFormSubmit);

    // 4. ЕФЕКТ НАВІГАЦІЇ
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.style.padding = '0.8rem 8%';
            nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        } else {
            nav.style.padding = '1.2rem 8%';
            nav.style.boxShadow = 'none';
        }
    });
});