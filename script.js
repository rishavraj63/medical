// Page Navigation
const pages = {
    login: document.getElementById('login-page'),
    worker: document.getElementById('worker-page'),
    doctor: document.getElementById('doctor-page'),
    admin: document.getElementById('admin-page')
};

function showPage(pageName) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    pages[pageName].classList.add('active');
}

// Login Form Handler
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const role = document.getElementById('role').value;
    
    if (role === 'worker') {
        showPage('worker');
    } else if (role === 'doctor') {
        showPage('doctor');
    } else if (role === 'admin') {
        showPage('admin');
    }
    
    // Reset form
    this.reset();
});

// Logout Function
function logout() {
    showPage('login');
}

// Initialize with login page
showPage('login');