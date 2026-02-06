// include.js — charge header/footer réutilisables et ajuste les chemins
document.addEventListener('DOMContentLoaded', () => {
    const isInPages = location.pathname.includes('/pages/') || location.pathname.includes('\\\pages\\');
    const prefix = isInPages ? '../' : '';

    function loadInclude(name, placeholderId) {
        const path = prefix + 'includes/' + name + '.html';
        fetch(path)
            .then(res => {
                if (!res.ok) throw new Error('Not found: ' + path);
                return res.text();
            })
            .then(html => {
                const container = document.getElementById(placeholderId);
                if (!container) return;
                container.innerHTML = html;

                // ajuster les liens marqués avec data-link
                container.querySelectorAll('[data-link]').forEach(a => {
                    a.setAttribute('href', prefix + a.getAttribute('data-link'));
                });

                // ajuster les images marquées avec data-src
                container.querySelectorAll('[data-src]').forEach(img => {
                    img.setAttribute('src', prefix + img.getAttribute('data-src'));
                });
            })
            .catch(err => console.warn('[include.js] include failed', err));
    }

    loadInclude('header', 'site-header');
    loadInclude('footer', 'site-footer');
});
