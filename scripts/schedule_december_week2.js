const fetch = globalThis.fetch;
const BUFFER_ENDPOINT = 'https://mcp.buffer.com/mcp';
const API_KEY = process.env.BUFFER_API_KEY || 'EXvKj9N-hO_FicegWEvENJ6I0gjMYBpwpJaxPklXOIS';

const CONFIG = {
  orgId: '6acddd7d94df59e6008804d8',
  channels: {
    linkedin: '6acdde02778b240e2ff4402c',
    facebook: '6acdde2d778b240e2ff44139'
  }
};

async function callMcpTool(name, args) {
  const payload = {
    jsonrpc: '2.0',
    id: Date.now(),
    method: 'tools/call',
    params: { name, arguments: args }
  };
  const res = await fetch(BUFFER_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'application/json, text/event-stream'
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || JSON.stringify(data.error));
  return data.result;
}

const NEW_CAMPAIGNS = [
  {
    topic: 'Predictable B2B Sales Flywheel: Escaping Feast-or-Famine Cycles',
    time: '2026-12-06T05:00:00.000Z', // Sun Dec 6, 10:30 AM IST
    image: 'https://raw.githubusercontent.com/yashkothari1946/main-website/main/images/creatives/b2b_marketing_flywheel.png',
    altText: 'Predictable B2B Sales Flywheel by VybTek IT Solutions',
    linkedinText: `Why do most B2B service firms get trapped in a frustrating "feast-or-famine" cycle?

When client work peaks, sales and marketing stop. When projects wrap up, the pipeline is bone dry, forcing frantic discounting to stay afloat.

Predictable revenue doesn't happen by accident—it is an engineered flywheel:
🔄 Stage 1: Continuous Inbound Engine (GEO search, authoritative content, and precision ads).
🔄 Stage 2: Instant Lead Qualification (AI triage and automated discovery scheduling).
🔄 Stage 3: Frictionless Proposals & Onboarding (Structured scopes with transparent milestones).
🔄 Stage 4: Compounding Retention (Automated client nurturing and upsell triggers).

At VybTek IT Solutions, we build and run full-cycle B2B growth engines so your pipeline compounds month after month.

Break the feast-or-famine cycle once and for all.

👉 Let's architect your predictable B2B sales flywheel: https://vybtek.com/services/digital-marketing
📞 Call / WhatsApp: +91 8000530501
📩 Email: support@vybtek.com

#B2BMarketing #SalesFlywheel #BusinessGrowth #LeadGeneration #PipelineVelocity #VybTekITSolutions #TechConsulting #PredictableRevenue`,
    facebookText: `Tired of the "feast-or-famine" revenue rollercoaster in your business? 🔄📈

When you're busy delivering client work, marketing often stops—leading to dry spells a few months later.

With VybTek's Predictable B2B Sales Flywheel:
✅ 24/7 automated lead attraction through search and targeted ads
✅ Instant inquiry response & qualification within seconds
✅ Smooth client onboarding workflows that compound referrals

Build a marketing pipeline that never sleeps!

👉 Discover how we engineer predictable growth:
🌐 Visit: https://vybtek.com/services/digital-marketing
📞 Call / WhatsApp: +91 8000530501
📩 Email: support@vybtek.com

#VybTekITSolutions #BusinessGrowth #SalesAutomation #LeadGeneration #B2BMarketing #ScaleYourBusiness #DigitalStrategy`
  },
  {
    topic: 'Digital Marketing Services by VybTek: Tech-Driven Growth Architecture',
    time: '2026-12-07T12:00:00.000Z', // Mon Dec 7, 5:30 PM IST
    image: 'https://raw.githubusercontent.com/yashkothari1946/main-website/main/images/creatives/digital_marketing_services_hero.png',
    altText: 'Digital Marketing Services by VybTek IT Solutions',
    linkedinText: `Digital marketing in 2026 is no longer about generic social posts and vanity metrics—it is a technical engineering discipline.

At VybTek IT Solutions, we blend elite software engineering with revenue-driven marketing architecture:
🚀 Search Modernization: Generative Engine Optimization (GEO) & high-authority SEO so your brand is recommended by AI search engines.
🎯 High-Intent Paid Acquisition: Data-driven Meta and Google Ad funnels focused strictly on booked pipeline.
🌐 High-Speed Conversion Platforms: Next.js web applications engineered for sub-second load times and frictionless user journeys.
📲 Conversational Commerce: Official WhatsApp Business API automations that convert visitors into scheduled meetings 24/7.

Partner with an IT and growth team that measures success in pipeline, revenue, and compounding brand equity.

👉 Ready to accelerate your business growth? Explore our complete marketing suite: https://vybtek.com/services/digital-marketing
📞 Call / WhatsApp: +91 8000530501
📩 Email: support@vybtek.com

#DigitalMarketing #GrowthEngineering #TechLeadership #GEO #SoftwareDevelopment #VybTekITSolutions #B2BGrowth #EnterpriseSolutions`,
    facebookText: `Ready to accelerate your business growth with modern digital marketing? 🚀💼

Marketing today requires more than just posts—it requires an integrated digital growth engine.

At VybTek IT Solutions, we provide complete end-to-end digital growth services:
✨ Generative Engine Optimization (GEO & SEO)
✨ High-ROI Google & Meta Performance Ads
✨ Fast, custom websites & conversion portals
✨ Automated WhatsApp & CRM lead follow-ups

Let's build a digital marketing machine that drives real inquiries and revenue.

👉 Get started today:
🌐 Visit: https://vybtek.com/services/digital-marketing
📞 Call / WhatsApp: +91 8000530501
📩 Email: support@vybtek.com

#VybTekITSolutions #DigitalMarketing #BusinessGrowth #SEO #OnlineMarketing #WebDevelopment #MarketingSolutions`
  }
];

async function run() {
  console.log('=== Scheduling Extended Campaigns (Dec 6 & Dec 7) ===\n');
  for (const c of NEW_CAMPAIGNS) {
    console.log(`Scheduling: "${c.topic}" at ${c.time}`);
    // LinkedIn
    await callMcpTool('create_post', {
      channelId: CONFIG.channels.linkedin,
      schedulingType: 'automatic',
      mode: 'customScheduled',
      dueAt: c.time,
      text: c.linkedinText,
      assets: [{ image: { url: c.image, metadata: { altText: c.altText } } }]
    });
    console.log(`  ✓ LinkedIn Post Scheduled`);

    // Facebook
    await callMcpTool('create_post', {
      channelId: CONFIG.channels.facebook,
      schedulingType: 'automatic',
      mode: 'customScheduled',
      dueAt: c.time,
      text: c.facebookText,
      metadata: { facebook: { type: 'post' } },
      assets: [{ image: { url: c.image, metadata: { altText: c.altText } } }]
    });
    console.log(`  ✓ Facebook Post Scheduled`);
    console.log('--------------------------------------------------');
  }
  console.log('Campaigns through December 7 successfully queued in Buffer!');
}

run().catch(console.error);
