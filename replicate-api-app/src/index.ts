import express from 'express';
import { callFluxKontext } from './api/fluxKontext';
import { callRecraftCrispUpscale } from './api/recraftCrispUpscale';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post('/api/flux-kontext', async (req, res) => {
    try {
        const response = await callFluxKontext(req.body);
        res.json(response);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/recraft-crisp-upscale', async (req, res) => {
    try {
        const response = await callRecraftCrispUpscale(req.body);
        res.json(response);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});