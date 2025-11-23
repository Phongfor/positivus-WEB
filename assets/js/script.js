
// Hàm load header
     function loadHeader() {
         fetch('/assets/css/partials/header.html')  
             .then(response => {
                 console.log('Response status:', response.status);  
                 if (!response.ok) {
                     throw new Error(`HTTP error! status: ${response.status}`);
                 }
                 return response.text();
             })
             .then(data => {
                 document.getElementById('header-placeholder').innerHTML = data;
                  activateNavbar();
             })
             .catch(error => {
                 console.error('Lỗi khi load header:', error);
             });
     }
     

// Hàm load footer
function loadFooter() {
    fetch('/assets/css/partials/footer.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Không thể load footer');
            }
            return response.text();
        })
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
        })
        .catch(error => {
            console.error('Lỗi khi load footer:', error);
            
        });
}

function activateNavbar() {

    const navLinks = document.querySelectorAll('.nav_item a');
    const currentPath = window.location.pathname;

    navLinks.forEach(link => {
    if (link.getAttribute('href').includes(currentPath)) {
        link.parentElement.classList.add('active');
  }
});
}



document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    loadFooter();
});