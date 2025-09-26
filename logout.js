document.addEventListener('DOMContentLoaded', function() {
    
    const logoutButton = document.getElementById('logoutBtn');
    
    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault(); 

          
            const confirmLogout = confirm("Are You Sure To logout");

            if (confirmLogout) {
                
                window.location.href = 'login.html';
            }
        });
    }
});