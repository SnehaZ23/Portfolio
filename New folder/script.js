document.getElementById("linkedin-btn").addEventListener("click", function () {
  window.open("https://www.linkedin.com/in/sneha-zagade-a21979370/", "_blank");
});

document.getElementById("github-btn").addEventListener("click", function () {
  window.open('https://github.com/SnehaZ23', '_blank');
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');  
    } else {
      entry.target.classList.remove('show'); 
    }
  });
}, {
  threshold: 0.2 
});
document.querySelectorAll('.animate').forEach(el => observer.observe(el));
const modal = document.getElementById('certificate-modal');
const modalImage = document.getElementById('modal-image');
const closeBtn = document.getElementsByClassName('close-btn')[0];
const certItems = document.querySelectorAll('.cert-item');

certItems.forEach(item => {
    item.addEventListener('click', function() {
        const imgSrc = this.getAttribute('data-cert-src');
        modalImage.src = imgSrc;
        modal.style.display = "block";
    });
});
closeBtn.onclick = function() {
    modal.style.display = "none";
}
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
const navIcon = document.getElementById('nav-icon');
const sidebar = document.getElementById('sidebar-menu');
const navLinks = document.querySelectorAll('.sidebar a');
function toggleSidebar() {
    sidebar.classList.toggle('open');
    navIcon.classList.toggle('open');
    if (sidebar.classList.contains('open')) {
        document.body.style.overflow = 'hidden'; 
    } else {
        document.body.style.overflow = ''; 
    }
}
if (navIcon) {
    navIcon.addEventListener('click', toggleSidebar);
}
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        toggleSidebar();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
const contactBtn = document.getElementById('contact-btn');
const linkedInBtn = document.getElementById('linkedin-btn');
if (contactBtn) {
    contactBtn.addEventListener('click', () => {
        window.location.href = 'mailto:your-email@example.com?subject=Recruitment%20Inquiry%20from%20Portfolio';
    });
}
