const SOURCES = [
  {
    id: "alt",
    name: "Alt",
    tier: "market_data",
    credential_keys: ["ALT_EMAIL", "ALT_PASSWORD", "ALT_API_KEY"],
    allowed_use: "operator-approved research and proposal enrichment"
  },
  {
    id: "marketmovers",
    name: "Market Movers",
    tier: "market_data",
    credential_keys: ["MARKETMOVERS_EMAIL", "MARKETMOVERS_PASSWORD", "MARKETMOVERS_API_KEY"],
    allowed_use: "operator-approved research and proposal enrichment"
  },
  {
    id: "card_ladder",
    name: "Card Ladder",
    tier: "market_data",
    credential_keys: ["CARD_LADDER_EMAIL", "CARD_LADDER_PASSWORD", "CARD_LADDER_API_KEY"],
    allowed_use: "operator-approved research and proposal enrichment"
  }
];

function manifest(env = process.env) {
  return SOURCES.map((source) => ({
    id: source.id,
    name: source.name,
    tier: source.tier,
    allowed_use: source.allowed_use,
    configured: source.credential_keys.some((key) => Boolean(env[key]))
  }));
}

module.exports = { SOURCES, manifest };

