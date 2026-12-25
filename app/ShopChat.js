'use client';

// This is the only client component, because the chat runs in the
// visitor's browser and talks to their AI Wallet. The page itself
// stays a server component.

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPopup, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { products } from '../lib/products';

// The system prompt tells the AI who it is and what the shop sells.
// The product list is written into the prompt, so the chat can only
// recommend parts that are really on this page.
const productLines = products
  .map((item) => `- ${item.name}, ${item.price} BDT. ${item.about}`)
  .join('\n');

const systemPrompt = `You are the friendly assistant of Gixxer Parts Shop, a small motorcycle parts shop.
Help visitors choose the right part from this list only:
${productLines}
If you are not sure a part fits, ask for the visitor's bike model and year first.
Keep answers short and simple. Prices are in BDT. Never invent a product or a price.`;

// The site key is public, so the NEXT_PUBLIC_ prefix is fine.
// Without a key the chat still works through AI Wallet or OpenRouter.
function createClient() {
  return new AiConnect({ siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY });
}

export function ShopChat() {
  // useState with a function builds the client once per page load.
  const [client] = useState(createClient);

  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPopup
        title="Parts assistant"
        launcherLabel="Ask about a part"
        system={systemPrompt}
        suggestions={[
          'Which engine oil is right for my Gixxer?',
          'My front brake feels weak. What should I check?',
          'What do I need for a long trip?',
        ]}
      />
    </AiConnectProvider>
  );
}
