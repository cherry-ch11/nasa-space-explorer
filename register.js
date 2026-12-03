const register = () => `
    <div class="container">
        <section class="page" aria-hidden="true"><img src="https://i.giphy.com/cxNYkvvsVddsm6iwEB.webp" alt=""></section>
        <form class="auth-form" novalidate>
            <div class="input-container form-title"><h1>REGISTER</h1></div>
            <div class="input-container"><i class="fa-solid fa-file-signature" aria-hidden="true"></i><label class="sr-only" for="register-name">Name</label><input id="register-name" type="text" name="name" placeholder="Name" autocomplete="name" required minlength="2"></div>
            <div class="input-container"><i class="fa-regular fa-message" aria-hidden="true"></i><label class="sr-only" for="register-email">Email</label><input id="register-email" type="email" name="email" placeholder="Email" autocomplete="email" required></div>
            <div class="input-container"><i class="fa-solid fa-lock" aria-hidden="true"></i><label class="sr-only" for="register-password">Password</label><input id="register-password" type="password" name="password" placeholder="Password (at least 8 characters)" autocomplete="new-password" required minlength="8"></div>
            <div class="input-container"><i class="fa-solid fa-lock" aria-hidden="true"></i><label class="sr-only" for="register-confirm">Confirm password</label><input id="register-confirm" type="password" name="confirmPassword" placeholder="Confirm password" autocomplete="new-password" required minlength="8"></div>
            <div class="button"><button type="submit">REGISTER</button></div>
            <p class="form-message" role="status" aria-live="polite"></p>
            <p class="form-switch">Already have an account? <a href="#login">Log in</a></p>
        </form>
    </div>`;

export const bindregister = () => {
    const form = document.querySelector('.auth-form');
    const button = form.querySelector('button');
    const message = form.querySelector('.form-message');
    const confirm = form.elements.confirmPassword;
    form.addEventListener('input', () => {
        const heart = document.createElement('span');
        heart.className = 'fallingEffect';
        heart.textContent = '\u{1F496}';
        heart.style.left = `${Math.random() * window.innerWidth}px`;
        heart.style.top = '50px';
        document.body.append(heart);
        window.setTimeout(() => heart.remove(), 1600);
    });
    confirm.addEventListener('input', () => confirm.setCustomValidity(confirm.value === form.elements.password.value ? '' : 'Passwords do not match.'));
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        message.textContent = '';
        if (confirm.value !== form.elements.password.value) confirm.setCustomValidity('Passwords do not match.');
        if (!form.reportValidity()) return;
        confirm.setCustomValidity('');
        const payload = { name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), password: form.elements.password.value };
        button.disabled = true;
        button.textContent = 'REGISTERING...';
        try {
            const response = await fetch('http://localhost:3000/users', { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } });
            if (response.status === 201) message.textContent = 'Registration successful. You can now log in.';
            else message.textContent = 'Registration failed. Please try again.';
        } catch {
            message.textContent = 'Could not connect to the registration server. Please try again.';
        } finally {
            button.disabled = false;
            button.textContent = 'REGISTER';
        }
    });
};
export default register;
