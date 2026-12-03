
(async function () {

    const { data, error } =
        await window.supabaseClient.auth.getSession();

    if (error || !data.session) {
        const currentPage =
            location.pathname.split('/').pop() || 'index.html';

        location.replace(
            'auth.html?next=' + encodeURIComponent(currentPage)
        );
        return;
    }

    const user = data.session.user;

    function displayAccount() {

        const nav = document.querySelector('.header-inner');

        if (!nav || nav.querySelector('.account-chip')) return;

        const name =
            user.user_metadata?.full_name ||
            user.email ||
            'Member';

        const box = document.createElement('div');
        box.className = 'account-chip';

        const avatar = document.createElement('span');
        avatar.className = 'account-avatar';
        avatar.textContent = name.charAt(0).toUpperCase();

        const userName = document.createElement('span');
        userName.className = 'account-name';
        userName.textContent = name;

        const logout = document.createElement('button');
        logout.type = 'button';
        logout.textContent = 'Sign out';

        logout.addEventListener('click', async function () {

            const { error } =
                await window.supabaseClient.auth.signOut();

            if (error) {
                alert(error.message);
                return;
            }

            location.replace('auth.html');
        });

        box.append(avatar, userName, logout);
        nav.append(box);
    }

    // Handle both early and late script execution
    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            displayAccount,
            { once: true }
        );
    } else {
        displayAccount();
    }

})();
