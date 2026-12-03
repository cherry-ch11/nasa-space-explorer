const login = () => `
    <div class="container">
        <section class="page" aria-hidden="true"><img src="https://i.giphy.com/vRHKYJFbMNapxHnp6x.webp" alt=""></section>
        <form class="auth-form">
            <div class="input-container form-title"><h1>LOGIN</h1></div>
            <div class="input-container"><i class="fa-regular fa-message" aria-hidden="true"></i><label class="sr-only" for="login-email">Email</label><input id="login-email" type="email" name="email" placeholder="Email" autocomplete="email" required></div>
            <div class="input-container"><i class="fa-solid fa-lock" aria-hidden="true"></i><label class="sr-only" for="login-password">Password</label><input id="login-password" type="password" name="password" placeholder="Password" autocomplete="current-password" required></div>
            <div class="button"><button type="submit">LOGIN</button></div>
            <p class="form-message" role="status" aria-live="polite"></p>
            <p class="form-switch">New here? <a href="#register">Create an account</a></p>
        </form>
    </div>`;

export const bindlogin = () => {
    const form = document.querySelector('.auth-form');
    const button = form.querySelector('button');
    const message = form.querySelector('.form-message');
    form.addEventListener('input', () => {
        const heart = document.createElement('span');
        heart.className = 'fallingEffect';
        heart.textContent = '\u{1F496}';
        heart.style.left = `${Math.random() * window.innerWidth}px`;
        heart.style.top = '50px';
        document.body.append(heart);
        window.setTimeout(() => heart.remove(), 1600);
    });
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        message.textContent = '';
        button.disabled = true;
        button.textContent = 'SIGNING IN...';
        try {
            const response = await fetch('http://localhost:3000/users');
            if (!response.ok) throw new Error('Server error');
            const users = await response.json();
            const user = users.find((item) => item.email === form.elements.email.value.trim());
            if (user?.password === form.elements.password.value) location.hash = '#home';
            else message.textContent = 'Email or password is incorrect.';
        } catch {
            message.textContent = 'Could not connect to the login server. Please try again.';
        } finally {
            button.disabled = false;
            button.textContent = 'LOGIN';
        }
    });
};
export default login;
