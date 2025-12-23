// تفعيل القائمة على الموبايل
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
const contactBtn = document.querySelector('.contact-btn');
const contactModal = document.getElementById('contactModal');
const closeModal = document.querySelector('.close-modal');

// فتح/إغلاق القائمة على الموبايل
menuToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    this.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth <= 992) {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
        
        // إزالة النشط من جميع الروابط
        document.querySelectorAll('.nav-link').forEach(item => {
            item.classList.remove('active');
        });
        
        // إضافة النشط للرابط الحالي
        this.classList.add('active');
        
        // إذا كان الرابط ضمن قائمة منسدلة
        if (this.closest('.dropdown')) {
            const dropdown = this.closest('.dropdown');
            dropdown.classList.toggle('active');
        }
    });
});

// فتح نافذة الاتصال
if (contactBtn) {
    contactBtn.addEventListener('click', function(e) {
        e.preventDefault();
        contactModal.style.display = 'flex';
    });
}

// إغلاق نافذة الاتصال
if (closeModal) {
    closeModal.addEventListener('click', function() {
        contactModal.style.display = 'none';
    });
}

// إغلاق النافذة عند النقر خارجها
window.addEventListener('click', function(e) {
    if (e.target === contactModal) {
        contactModal.style.display = 'none';
    }
});

// إغلاق القائمة المنسدلة عند النقر خارجها (للموبايل)
document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown') && window.innerWidth <= 992) {
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});