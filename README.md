# Gixxer Parts Shop — an AI Connect demo

A small motorcycle parts shop page with an AI chat that helps visitors
pick the right part. The chat is [TensorPass AI Connect](https://github.com/tensorpass/aiconnect):
each answer runs on the visitor's own ChatGPT, Claude, Gemini or
OpenRouter account through AI Wallet, so the shop pays nothing per
answer and holds no provider API key.

I ride and maintain a Suzuki Gixxer, so the shop sells the parts I
actually use: chain lube, brake pads, engine oil, an air filter, a
spark plug and a phone holder. Prices are sample prices in BDT.

- Live: https://gixxer-parts-shop.vercel.app/
- Code: https://github.com/rif047/gixxer-parts-shop

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000 and tap **Ask about a part**.
For a production run: `npm run build`, then `npm start`.

To answer, the visitor connects their AI in the chat window: with the
AI Wallet browser extension, or by signing in with OpenRouter or
TensorPass in the connect window.

## The site key (optional, free)

Every site can have a free site key. It turns on free answers for
visitors without a wallet, Sign in with TensorPass, and the listing in
TensorPass Explore. Create one and put it in `.env.local`:

```bash
npx @tensorpass/aiconnect site-key your-domain.example
```

or create it at https://plan.tensorpass.app/sites. Then:

```bash
NEXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_...
```

The key is public (it starts with `tpk_`), so it is safe in the
browser. Next.js inlines it at build time, so run `npm run build`
again after adding it. Without a key the demo still runs: the chat
answers through AI Wallet or OpenRouter, and the browser console
warns that the key is missing.

## How the AI Connect part works

`app/ShopChat.js` is the only client component. It creates one
`AiConnect` client with the site key, wraps the chat in
`AiConnectProvider`, and renders `AiChatPopup` with a system prompt
and three suggestion questions.

The system prompt lists the six products with prices, so the chat
recommends only parts that are really on the page and asks for the
bike model when it is not sure a part fits. There is no MCP server in
this demo; that is the natural next step for a bigger, live catalog.

## Files

The design is deliberately restrained: warm off-white background, real
product photos, large type and generous spacing. The premium feel comes
from the photos, the type sizes and the white space, not from
decoration. There are no gradients, badges or template sections.

| File | What it does |
|---|---|
| `app/page.js` | The whole page top to bottom: hero, parts, assistant, about. A server component. |
| `components/Header.js` | Thin dark bar, shop name and three links. |
| `components/Hero.js` | Headline and buttons on the left, bike photo on the right. |
| `components/ProductCard.js` | One product card: photo, name, one line, price. |
| `components/Assistant.js` | How the assistant works, with one example question and answer. |
| `components/Footer.js` | Shop name and the sample price note. |
| `app/ShopChat.js` | The chat: `AiConnect` client, provider and popup. The only client component. |
| `app/layout.js` | The HTML shell and page title. |
| `app/globals.css` | All styles, pure CSS, no CSS library. |
| `lib/products.js` | The six products: name, price, one line, photo. Used by the page and by the chat prompt. |
| `public/images/` | Product and hero photos, local files. |
| `.env.example` | Where the free site key goes. |
| `public/.well-known/tensorpass-site.txt` | One line with the site key, so TensorPass can verify the domain. |

Photos are plain `img` tags, not `next/image`. They are local files,
so a simple `img` keeps the code easy to read for a beginner.

## Change a product or a price

Edit `lib/products.js` only. That one list feeds both the page and
the chat prompt, so they always agree. To add a product, copy one
block, change the name, price and one line, and put its photo in
`public/images/`.

## Photo sources

Real product photos, downloaded and stored locally in `public/images/`:

- `hero.jpg` — Suzuki Gixxer, via BikeDekho (https://www.bikedekho.com/suzuki/gixxer/images)
- `chain-lube.jpg` — chain lubricant spray can, via Summit Racing (https://www.summitracing.com/parts/luc-10393-1)
- `brake-pads.jpg` — motorcycle brake pads, via Canadian Tire (https://preview-www.canadiantire.ca/fr/pdp/961304-plq-frn-bm-1271708p.1271976.html)
- `engine-oil.jpg` — 10W-40 motorcycle engine oil bottle, via eBay listing photo
- `air-filter.jpg` — motorcycle air filter, via Dark Horse Motorcycle Parts (https://darkhorsemotorcycleparts.com/twin-power-air-filter-880-519-tr592004)
- `spark-plug.jpg` — NGK iridium spark plug, via Bosento (https://korean.bosento.com/sale-54443532-original-ngk-motorcycle-iridium-spark-plugs-93921-cpr6eaix-9s-for-honda-wave-125.html)
- `phone-holder.jpg` — phone holder on a motorcycle handlebar, via Inspire Uplift seller photo
