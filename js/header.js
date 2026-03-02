document.addEventListener('DOMContentLoaded', () => {
    // Utility function to get current page name
    const getPageName = () => {
        let path = window.location.pathname;
        let page = path.split('/').pop();
        if (!page || page === '') page = 'index.html';
        return page;
    };

    const currentPage = getPageName();

    const englishHeader = `
    <header class="header">
        <div class="container navbar">
            <a href="index.html" class="logo">
                <span class="arabic">جامعۃ المصطفیٰ بنات الرضویہ</span>
                <span class="english" style="font-size: 1.1rem; margin-top: 5px;">Jamia Tul Mustafa Banat Razviya</span>
            </a>

            <nav class="nav-links">
                <a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Home</a>
                <a href="jamia.html" class="${currentPage === 'jamia.html' ? 'active' : ''}">Jamia</a>
                <a href="hostel.html" class="${currentPage === 'hostel.html' ? 'active' : ''}">Hostel</a>
                <a href="iqra-online.html" class="${currentPage === 'iqra-online.html' ? 'active' : ''}">Online</a>
                <a href="admission.html" class="${currentPage === 'admission.html' ? 'active' : ''}">Admissions</a>
                <a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}" style="margin-right: 15px;">Contact</a>
                <a href="donate.html" class="btn btn-primary btn-glow ${currentPage === 'donate.html' ? 'active' : ''}" style="color: var(--primary-dark); padding: 8px 20px;">Donate</a>
            </nav>

            <div class="menu-btn">
                <i class="fas fa-bars"></i>
            </div>
        </div>
    </header>
    `;

    const headerContainer = document.getElementById('app-header');
    if (headerContainer) {
        headerContainer.innerHTML = englishHeader;
    }

    const headerElement = document.querySelector('.header');
    if (headerElement) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                headerElement.classList.add('scrolled');
            } else {
                headerElement.classList.remove('scrolled');
            }
        });

        if (window.scrollY > 50) {
            headerElement.classList.add('scrolled');
        }
    }

    // Mobile menu toggle
    const navLinks = document.querySelector('.nav-links');
    const menuBtn = document.querySelector('.menu-btn');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});
