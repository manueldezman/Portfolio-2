# How SEDA Revolutionizes Solana Perps Feeds

by Abdulganiy Adeleke, published on Oct 12, 2025

I took a look into SEDA, and here is what I understand.

A perps market cannot list a new token without a price feed. Here is the traditional path with BAT on [pumpdotfun](https://x.com/pumpdotfun):

The protocol asks an oracle such as Chainlink for a BAT/USD feed. Chainlink nodes pull prices from exchanges, validate across nodes, and publish after consensus. That first feed takes three to four months of source integration, node updates, and governance. Only then can the market list BAT.

![Traditional oracle flow](/blog/seda/before%20SEDA.jpeg)

The SEDA path:

A SEDA Oracle Program reads Jupiter's on-chain pricing data, so the token is listed within seconds of launch. As volume grows, [PythNetwork](https://x.com/PythNetwork) adds aggregated prices from market makers and off-chain exchanges.

What I understand so far is that the difference is where the work happens. A traditional feed needs a new integration for each asset. A SEDA Oracle Program runs the price logic against data Jupiter already publishes, so a new token can reuse that feed instead of waiting for one to be built.

That speed has a trade-off. The feed is only as good as Jupiter's prices, and a program that reads them inherits their stale ticks and outages. Check how SEDA handles a bad price before you rely on it for settlement.

![SEDA flow](/blog/seda/with%20SEDA.jpeg)
