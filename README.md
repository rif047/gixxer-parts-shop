# Gixxer Parts Shop — an AI Connect demo

A small motorcycle parts shop page with an AI chat that helps visitors
pick the right part. The chat is [TensorPass AI Connect](https://github.com/tensorpass/aiconnect):
each answer runs on the visitor's own ChatGPT, Claude, Gemini or
OpenRouter account through AI Wallet, so the shop pays nothing per
answer and holds no provider API key.

I ride and maintain a Suzuki Gixxer, so the shop sells the parts I
actually use: chain lube, brake pads, engine oil, an air filter, a
spark plug and a phone holder. Prices are sample prices in BDT.

## Run it

```bash
npm install
npm run build
npm start
```

Then open http://localhost:3000 and tap **Ask about a part**.
`npm run dev` runs the same app in development mode.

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

The page is built from small components, one per section, so each file
has one clear job. Read `app/page.js` top to bottom and you see the
whole site in order.

| File | What it does |
|---|---|
| `app/page.js` | Puts the sections together: header, hero, products, why us, help, footer, chat. A server component. |
| `components/Header.js` | The sticky top bar with the logo and nav links. |
| `components/Hero.js` | The big first section: headline, two buttons, trust stats. |
| `components/ProductCard.js` | One product card. The page makes one per product. |
| `components/WhyUs.js` | "Why shop with us" and "How the assistant helps" sections. |
| `components/Footer.js` | The bottom of the site. |
| `app/ShopChat.js` | The chat: `AiConnect` client, provider and popup. The only client component. |
| `app/layout.js` | The HTML shell and page title. |
| `app/globals.css` | All styles, pure CSS in page order, no CSS library. |
| `lib/products.js` | The six products. Used by the page and by the chat prompt. |
| `.env.example` | Where the free site key goes. |
