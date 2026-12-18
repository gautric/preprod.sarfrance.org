// Test navigateur des pages générées, sans serveur ni appel réseau réel.
// Prérequis : Chrome et playwright-core (uniquement pour les tests).
// Usage : node scripts/test_contact.cjs <répertoire du build Hugo>
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright-core');

const root = path.resolve(process.argv[2] || 'public');
const origin = 'https://site.test';
const fields = { nom: 'Test', prenom: 'Contact', email: 'test@example.invalid', objet: 'information', message: 'Message fictif' };

async function check(browser, prefix, mode) {
    const ctx = await browser.newContext({ javaScriptEnabled: mode !== 'sans-js', serviceWorkers: 'block' });
    try {
        const page = await ctx.newPage();
        const url = `${origin}${prefix}contact/`;
        const payloads = [];
        const unexpected = [];
        let api;
        // Intercepter toutes les requêtes : seuls les fichiers du build et l’API simulée répondent.
        await ctx.route('**/*', async route => {
            const req = route.request();
            const u = new URL(req.url());
            if (Object.keys(fields).some(key => u.searchParams.has(key))) unexpected.push('Champs dans une URL');
            if (api && req.url() === api && req.method() === 'POST' && req.resourceType() === 'fetch') {
                payloads.push(req.postDataJSON());
                return route.fulfill({ json: { ok: true } });
            }
            if (req.method() !== 'GET') unexpected.push(`Méthode inattendue : ${req.method()}`);
            if (u.origin !== origin || req.method() !== 'GET') return route.abort();
            if (mode === 'script-bloque' && /\/contact\.[^/]*js$/.test(u.pathname)) return route.abort();
            const file = path.join(root, u.pathname, u.pathname.endsWith('/') ? 'index.html' : '');
            return route.fulfill({ path: file });
        });
        if (mode === 'actif') {
            await page.addInitScript(() => {
                window.turnstile = { render: () => 0, getResponse: () => 'jeton-fictif' };
            });
        }
        await page.goto(url);
        const form = page.locator('form.contact-form');
        assert.equal(await form.count(), 1);
        const ids = await page.locator('[id]').evaluateAll(els => els.map(el => el.id));
        assert.equal(new Set(ids).size, ids.length, 'Identifiants HTML en double');
        assert.equal(await form.evaluate(el => el.method), 'post', 'Le repli natif ne doit jamais être GET');
        const fallback = page.locator('main a[href^="mailto:"]').first();
        assert.ok(await fallback.isVisible(), 'Le courriel du secrétariat doit rester visible');
        assert.equal(await fallback.getAttribute('href'), 'mailto:' + (await fallback.innerText()).trim());
        if (mode === 'actif') {
            api = await page.locator('[data-contact-api]').getAttribute('data-contact-api');
            assert.ok(api);
            for (const [name, value] of Object.entries(fields)) {
                const field = form.locator(`[name="${name}"]`);
                if (name === 'objet') await field.selectOption(value);
                else await field.fill(value);
            }
            await form.locator('[type=submit]').focus();
            await Promise.all([page.waitForURL(origin + prefix), page.keyboard.press('Enter')]);
            assert.deepEqual(payloads, [{ ...fields, 'cf-turnstile-response': 'jeton-fictif' }]);
        } else {
            assert.ok(await form.isHidden(), 'Le formulaire doit rester inaccessible sans son gestionnaire');
            assert.equal(page.url(), url);
            assert.equal(payloads.length, 0);
        }
        assert.deepEqual(unexpected, []);
        console.log(`OK ${prefix}contact/ : ${mode}`);
    } finally {
        await ctx.close();
    }
}

(async () => {
    const browser = await chromium.launch({ channel: 'chrome' });
    try {
        for (const prefix of ['/', '/en/']) {
            for (const mode of ['actif', 'sans-js', 'script-bloque']) await check(browser, prefix, mode);
        }
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
