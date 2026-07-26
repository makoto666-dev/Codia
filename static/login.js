document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const response = await fetch('/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: email, password: password })
    });

    const result = await response.json();
    
    if (result.success) {
      location.href = "/home";

    } else {
      document.getElementById('message').textContent = "メールアドレスまたはパスワードが違います";
    }

});