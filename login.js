document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const id = document.getElementById('idInput').value;
    const password = document.getElementById('passwordInput').value;
    const loginType = document.getElementById('loginType').value;

    if (id === "" || password === "") {
        alert("Insert ID and password");
        return;
    }

    const formData = new FormData();
    formData.append('id', id);
    formData.append('password', password);
    formData.append('login_type', loginType);

    fetch('login.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            window.location.href = 'dashboard.html';
        } else {
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There is some problem when login');
    });
});