document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // prevents the form from submitting normally

    const id = document.getElementById('idInput').value;
    const password = document.getElementById('passwordInput').value;
    const loginType = document.getElementById('loginType').value;

    // A basic check to ensure fields are not empty
    if (id === "" || password === "") {
        alert("আইডি এবং পাসওয়ার্ড পূরণ করুন।");
        return;
    }

    // Prepare data to send to PHP
    const formData = new FormData();
    formData.append('id', id);
    formData.append('password', password);
    formData.append('login_type', loginType);

    // Send data to PHP using fetch API
    fetch('login.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Redirect to dashboard page on successful login
            window.location.href = 'dashboard.html';
        } else {
            alert(data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('লগইন করার সময় কোনো সমস্যা হয়েছে।');
    });
});