document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const passwordConfirm = document.getElementById('password_confirm').value;

    if (password !== passwordConfirm) {
        document.getElementById('message').textContent = "パスワードが一致しません";
        return;
    }

    const response = await fetch('/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: email, password: password, password_confirm: passwordConfirm })
    });

    const result = await response.json();
    
    if (result.success) {
      location.href = "/home";
    } else {
      document.getElementById('message').textContent = "メールアドレスはすでに使用されています";
    }

});