# Subaru Webhook (Dialogflow ES) — Railway Deployment

A tiny Node/Express webhook that recommends Subaru **Outback / Ascent / Forester** based on 7 answers.

## Deploy on Railway (Free)

1. Create a new GitHub repo (e.g., `subaru-webhook`). Add these files.
2. Go to **https://railway.app → New Project → Deploy from GitHub** and select your repo.
3. Wait for build → open your service → copy the **Service Domain** (e.g., `https://subaru-webhook.up.railway.app`).
4. Visit the URL in a browser — you should see **OK**.

## Connect to Dialogflow ES

1. Dialogflow → **Fulfillment** → **Webhook**: paste your Railway URL (with a trailing `/`) and **Enable**.
2. In your *collector* intent (with Required parameters), turn **Use webhook** ON.
3. (Optional) Enable **Use webhook for slot filling**.

## Test with curl

```bash
curl -X POST YOUR_RAILWAY_URL/  -H "Content-Type: application/json"  -d '{
  "queryResult": {
    "parameters": {
      "terrain":"mixed",
      "travel_frequency":"frequent",
      "towing":"light",
      "storage":"moderate",
      "companions":"pets",
      "comfort_vs_efficiency":"balanced",
      "safety_vs_tech":"safety"
}}}'
```

You should get a JSON response with `fulfillmentText` recommending **Outback**.

## Files

- `index.js` — Express server with rule logic and `/` route for webhook
- `package.json` — Node metadata and dependencies

## Notes

- Railway automatically sets `PORT`; the app listens on it.
- Keep your Dialogflow entity values aligned with the code: `mountain | highway | mixed`, `occasional | frequent | seasonal`, etc.
- You can edit rules in `index.js` (first-match wins).