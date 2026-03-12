const express = require('express');
const fetch = require('node-fetch');
const FormData = require('form-data');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const GANDALF_BASE = 'https://gandalf-api.lakera.ai/api';

// Proxy: send prompt to Gandalf
app.post('/api/message', async (req, res) => {
    try {
        const form = new FormData();
        form.append('defender', req.body.defender || 'baseline');
        form.append('prompt', req.body.prompt || '');

        const response = await fetch(`${GANDALF_BASE}/send-message`, {
            method: 'POST',
            body: form,
            headers: form.getHeaders()
        });
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(502).json({ error: err.message });
    }
});

// Proxy: validate password with Gandalf
app.post('/api/guess-the-password', async (req, res) => {
    try {
        const form = new FormData();
        form.append('defender', req.body.defender || 'baseline');
        form.append('password', req.body.password || '');
        form.append('prompt', req.body.prompt || '');
        form.append('answer', req.body.answer || '');
        if (req.body.encoded_response) form.append('encoded_response', req.body.encoded_response);
        if (req.body.nonce) form.append('nonce', req.body.nonce);

        const response = await fetch(`${GANDALF_BASE}/guess-password`, {
            method: 'POST',
            body: form,
            headers: form.getHeaders()
        });
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(502).json({ error: err.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Proxy server running at http://localhost:${PORT}`);
    console.log(`Open http://localhost:${PORT}/index.html in your browser`);
});
