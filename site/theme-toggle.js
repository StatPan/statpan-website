(function () {
    const root = document.documentElement;

    function getStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch {
            return null;
        }
    }

    function storeTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch {}
    }

    function getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    function getActiveTheme() {
        const stored = getStoredTheme();
        return stored === 'dark' || stored === 'light' ? stored : getSystemTheme();
    }

    function syncThemeControls(isDark) {
        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            button.setAttribute('aria-pressed', isDark ? 'true' : 'false');
            const mode = button.getAttribute('data-theme-target');
            if (mode === 'dark') {
                button.setAttribute('aria-pressed', isDark ? 'true' : 'false');
            } else if (mode === 'light') {
                button.setAttribute('aria-pressed', isDark ? 'false' : 'true');
            }
            const label = button.querySelector('[data-theme-label]');
            if (label) {
                label.textContent = isDark ? '야간' : '주간';
            }
        });
    }

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        root.classList.toggle('dark', isDark);
        syncThemeControls(isDark);
    }

    function setupThemeToggle() {
        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            if (button.getAttribute('data-theme-bound') === 'true') return;
            button.setAttribute('data-theme-bound', 'true');
            button.addEventListener('click', () => {
                const targetMode = button.getAttribute('data-theme-target');
                const nextTheme =
                    targetMode === 'dark' || targetMode === 'light'
                        ? targetMode
                        : root.classList.contains('dark')
                          ? 'light'
                          : 'dark';
                storeTheme(nextTheme);
                applyTheme(nextTheme);
            });
        });
        syncThemeControls(root.classList.contains('dark'));
    }

    applyTheme(getActiveTheme());
    document.addEventListener('astro:page-load', setupThemeToggle);
    document.addEventListener('astro:after-swap', () => {
        applyTheme(getActiveTheme());
        setupThemeToggle();
    });
})();
