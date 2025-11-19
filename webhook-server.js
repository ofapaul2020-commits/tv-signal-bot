const express = require('express');
const fetch = require('node-fetch');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

app.post('/tv-webhook', async (req, res) => {
    try {
        const data = req.body;
        const signal = data.signal || 'UNKNOWN';
        const pair = data.pair || data.ticker || 'UNKNOWN';
        const price = data.price || '';
        const tf = data.tf || data.interval || '';
        const time = data.time || '';
        const reason = data.reason || '';

        const message = `📡 <b>${signal} SIGNAL</b>\nPair: ${pair}\nTF: ${tf}\nPrice: ${price}\nTime: ${time}\nReason: ${reason}`;

        await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: message,
                parse_mode: "HTML"
            })
        });

        res.status(200).json({status: "ok"});
    } catch (err) {
        console.error("Webhook error:", err);
        res.status(500).json({status: "error", error: err.toString()});
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
