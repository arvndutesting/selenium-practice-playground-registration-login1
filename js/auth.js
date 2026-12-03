
(function () {
    const $ = id => document.getElementById(id);
    const msg = $('authMessage');

    $('year').textContent = new Date().getFullYear();

    const params = new URLSearchParams(location.search);
    const requestedNext = params.get('next');

    const allowedPages = [
        'forms.html',
        'alerts.html',
        'calendar.html',
        'interactions.html',
        'data.html'
    ];

    const safeNext = allowedPages.includes(requestedNext)
        ? requestedNext
        : 'forms.html';

    function show(which) {
        const reg = which === 'register';

        $('loginView').hidden = reg;
        $('registerView').hidden = !reg;

        $('loginTab').classList.toggle('active', !reg);
        $('registerTab').classList.toggle('active', reg);

        msg.textContent = '';
        msg.className = 'auth-message';
    }

    $('loginTab').onclick = () => show('login');
    $('registerTab').onclick = () => show('register');

    document.querySelectorAll('[data-switch]').forEach(button => {
        button.onclick = () => show(button.dataset.switch);
    });

    document.querySelectorAll('[data-toggle]').forEach(button => {
        button.onclick = () => {
            const field = $(button.dataset.toggle);
            const showPassword = field.type === 'password';
            field.type = showPassword ? 'text' : 'password';
            button.textContent = showPassword ? 'Hide' : 'Show';
            button.setAttribute('aria-label', `${showPassword ? 'Hide' : 'Show'} password`);
            button.setAttribute('aria-pressed', String(showPassword));
        };
    });

    function tell(text, success = false) {
        msg.textContent = text;
        msg.className = 'auth-message' + (success ? ' success' : '');
    }

    // Check Supabase connection
    if (!window.supabaseClient) {
        tell('Supabase connection missing. Check supabase.js.');
        return;
    }

    // REGISTER NEW USER
    $('registerForm').addEventListener('submit', async function (event) {
        event.preventDefault();

        const name = $('fullName').value.trim();
        const email = $('registerEmail').value.trim().toLowerCase();
        const password = $('registerPassword').value;

        if (password.length < 8) {
            tell('Password must contain at least 8 characters.');
            return;
        }

        try {
            tell('Creating your account...');

            const { data, error } =
                await window.supabaseClient.auth.signUp({
                    email: email,
                    password: password,
                    options: {
                        data: {
                            full_name: name
                        }
                    }
                });

            if (error) throw error;

            if (data.session) {
                tell('Registration successful! Opening your dashboard...', true);
                location.href = safeNext;
            } else {
                tell('Account created! Please check your email and confirm your registration before signing in.', true);
                show('login');
                $('loginEmail').value = email;
            }

        } catch (error) {
            tell(error.message || 'Registration failed. Please try again.');
        }
    });

    // LOGIN EXISTING USER
    $('loginForm').addEventListener('submit', async function (event) {
        event.preventDefault();

        const email = $('loginEmail').value.trim().toLowerCase();
        const password = $('loginPassword').value;

        try {
            tell('Signing you in...');

            const { data, error } =
                await window.supabaseClient.auth.signInWithPassword({
                    email: email,
                    password: password
                });

            if (error) throw error;

            tell('Login successful!', true);
            location.href = safeNext;

        } catch (error) {
            tell(error.message || 'Login failed. Check your email and password.');
        }
    });

    // Check existing login session
    window.supabaseClient.auth.getSession().then(({ data, error }) => {
        if (error) {
            console.error(error);
            return;
        }

        if (data.session) {
            location.replace(safeNext);
        }
    });

    if (params.get('mode') === 'register') {
        show('register');
    }

})();
