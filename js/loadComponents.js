document.addEventListener("DOMContentLoaded", function() {
    const cacheBuster = '?v=' + new Date().getTime();

    function sanitizeFetchedHtml(html) {
        // Live Server injects reload scripts into fetched .html files, which breaks SVG parsing.
        return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '').trim();
    }

    function injectComponent(html, placeholderId) {
        const placeholder = document.getElementById(placeholderId);
        if (!placeholder) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(sanitizeFetchedHtml(html), 'text/html');
        const fragment = document.createDocumentFragment();

        Array.from(doc.body.childNodes).forEach(function(node) {
            if (node.nodeName !== 'SCRIPT') {
                fragment.appendChild(document.importNode(node, true));
            }
        });

        placeholder.replaceWith(fragment);
    }

    function loadComponent(url, placeholderId) {
        return fetch(url + cacheBuster)
            .then(function(res) {
                if (!res.ok) throw new Error('Component not found: ' + url);
                return res.text();
            })
            .then(function(html) {
                injectComponent(html, placeholderId);
            });
    }

    Promise.all([
        loadComponent('components/header.html', 'header-placeholder').catch(function(err) {
            console.warn(err);
        }),
        loadComponent('components/footer.html', 'footer-placeholder').catch(function(err) {
            console.warn(err);
        })
    ]).then(function() {
        document.dispatchEvent(new Event('componentsLoaded'));
    });
});
