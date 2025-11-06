// Subaru Recommendation Webhook (Railway)
// Node/Express server for Dialogflow ES webhook
import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// Health check
app.get("/", (_req, res) => res.send("OK"));

// Dialogflow webhook endpoint
app.post("/", (req, res) => {
  const p = (req.body?.queryResult?.parameters) ?? {};

  const norm = (v) => (Array.isArray(v) ? v[0] : v ?? "").toString().toLowerCase();
  const terrain = norm(p.terrain);
  const travel_frequency = norm(p.travel_frequency);
  const towing = norm(p.towing);
  const storage = norm(p.storage);
  const companions = norm(p.companions).replace(/\s+/g, "_");
  const comfort = norm(p.comfort_vs_efficiency);
  const tech = norm(p.safety_vs_tech);

  let rec = "", why = "";

  // Rules (first match wins)
  if (towing === "medium") { rec = "Subaru Ascent"; why = "extra towing headroom and stability."; }
  else if (storage === "lots" && (companions === "pets" || companions === "grandkids")) { rec = "Subaru Ascent"; why = "roomy cabin and flexible seating for companions and gear."; }
  else if (terrain === "mountain" && travel_frequency !== "occasional") { rec = "Subaru Outback"; why = "adventure-friendly for elevation and mixed surfaces."; }
  else if (terrain === "mixed" && storage !== "light") { rec = "Subaru Outback"; why = "great on park roads and scenic back routes."; }
  else if (comfort === "efficiency" && towing !== "medium" && storage !== "lots") { rec = "Subaru Forester"; why = "efficient and easy to pack for lighter travel."; }
  else if (travel_frequency === "occasional" && storage === "light" && companions === "spouse_only") { rec = "Subaru Forester"; why = "simple weekend trips with a small footprint."; }
  else if (tech === "safety" && comfort === "comfort" && (companions === "pets" || companions === "grandkids")) { rec = "Subaru Ascent"; why = "calm ride and excellent safety for family & pets."; }
  else if (tech === "technology" && comfort === "balanced" && terrain === "highway") { rec = "Subaru Forester"; why = "pleasant highway cruising with helpful tech features."; }
  else if (terrain === "highway" && travel_frequency === "seasonal" && storage === "moderate") { rec = "Subaru Outback"; why = "comfortable for long seasonal touring."; }
  else {
    if ((companions !== "spouse_only" && storage !== "light") || storage === "lots") { rec = "Subaru Ascent"; why = "extra room for comfort and gear."; }
    else if (terrain === "mountain" || terrain === "mixed") { rec = "Subaru Outback"; why = "adventure-friendly versatility."; }
    else { rec = "Subaru Forester"; why = "efficient, comfortable, and easy to drive."; }
  }

  const text =
    `Based on your travel style, I recommend the **${rec}**. ` +
    `It fits your **${terrain}** trips, **${storage}** storage needs, and travel with **${companions.replace("_"," ")}**. ` +
    `It offers ${why}\n\nWant trim suggestions or pet-friendly accessories?`;

  res.json({ fulfillmentText: text });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("✅ Webhook listening on " + PORT));