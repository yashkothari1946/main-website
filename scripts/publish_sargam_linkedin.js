const fetch = globalThis.fetch;
const BUFFER_ENDPOINT = 'https://mcp.buffer.com/mcp';
const API_KEY = process.env.BUFFER_API_KEY || 'EXvKj9N-hO_FicegWEvENJ6I0gjMYBpwpJaxPklXOIS';

const ORG_ID = '6acddd7d94df59e6008804d8';
const LINKEDIN_CHANNEL_ID = '6acdde02778b240e2ff4402c';
const IMAGE_URL = 'https://raw.githubusercontent.com/yashkothari1946/main-website/main/images/creatives/sargam_launch_linkedin.png';

const LINKEDIN_POST_TEXT = `Introducing Sargam by VybTek — Turn Your Family & Milestone Stories Into Custom Audio Songs

Most gifts get forgotten in a week. A song written with someone's real name, family jokes, and shared memories plays at the Sangeet, birthday table, or anniversary dinner for years.

Today, we are proud to launch Sargam (https://sargam.vybtek.com) — VybTek's very own personalized audio song-making platform built for weddings, Sangeets, birthdays, anniversaries, and life's biggest milestones.

How Sargam works — with your full creative control:
• Share Their Story (2 min): Add names, up to 8 relatives or friends, inside jokes, language, culture, and musical vibe.
• Approve & Edit Every Lyric Line (~5 min): Tweak any word yourself with rhythm warnings or use up to 3 rewrites — nothing gets sung until you say yes to the lyrics.
• 22 Languages & Cultural Styles: Hindi, Hinglish, Punjabi, English, Marathi, Gujarati, Tamil, Telugu, and more — crafted to sound genuinely natural, never generic.
• Studio-Ready MP3 in Minutes: Produced and emailed ready to play, backed by 48-hour human revision review on song orders.

Simple One-Time Pricing (No Subscriptions):
• Lyrics Only: ₹149
• Short Song (60–120 sec): ₹499
• Full Song (120–180 sec): ₹799

Try a name live or create your first custom song right now:
👉 Create Your Song: https://sargam.vybtek.com
💍 Wedding & Sangeet Studio: https://sargam.vybtek.com/wedding-songs
🎧 Hear Real Samples: https://sargam.vybtek.com/samples

Built with ❤️ by VybTek (https://vybtek.com)
📞 WhatsApp / Call: +91 8000530501 | 📩 support@vybtek.com

#SargamByVybTek #VybTek #ProductLaunch #CustomSongs #AudioSongs #WeddingTech #SangeetSongs #PersonalizedGifts #BuiltInIndia #AudioAI`;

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
  if (data.result?.isError) throw new Error(data.result.content?.[0]?.text || JSON.stringify(data.result));
  return JSON.parse(data.result.content[0].text);
}

async function waitForAssetReady(assetId) {
  for (let i = 0; i < 10; i++) {
    const assetsRes = await callMcpTool('list_assets', { organizationId: ORG_ID, first: 20 });
    const list = assetsRes.edges ? assetsRes.edges.map(e => e.node) : (Array.isArray(assetsRes) ? assetsRes : assetsRes.assets || []);
    const found = list.find(a => a.id === assetId);
    if (found && found.status === 'ready') return found;
    if (found && found.status === 'error') throw new Error('Asset processing failed: ' + JSON.stringify(found));
    await new Promise(r => setTimeout(r, 1500));
  }
  return null;
}

async function run() {
  console.log('1. Uploading Sargam creative image to Buffer assets...');
  let assetObj = null;
  try {
    const uploadRes = await callMcpTool('upload_asset', {
      organizationId: ORG_ID,
      url: IMAGE_URL,
      name: 'sargam_launch_linkedin.png'
    });
    console.log('   Upload response:', JSON.stringify(uploadRes));
    if (uploadRes.status === 'processing') {
      console.log('   Asset processing, polling until ready...');
      assetObj = await waitForAssetReady(uploadRes.id);
    } else {
      assetObj = uploadRes;
    }
  } catch (err) {
    console.warn('   upload_asset note:', err.message);
  }

  console.log('2. Publishing Sargam launch post immediately to VybTek LinkedIn...');
  const imageAssetPayload = assetObj?.id
    ? {
        image: {
          id: assetObj.id,
          metadata: { altText: 'Sargam by VybTek — Create Custom Audio Songs With Their Names (sargam.vybtek.com)' }
        }
      }
    : {
        image: {
          url: IMAGE_URL,
          metadata: { altText: 'Sargam by VybTek — Create Custom Audio Songs With Their Names (sargam.vybtek.com)' }
        }
      };

  const postRes = await callMcpTool('create_post', {
    channelId: LINKEDIN_CHANNEL_ID,
    schedulingType: 'automatic',
    mode: 'shareNow',
    text: LINKEDIN_POST_TEXT,
    assets: [imageAssetPayload]
  });

  console.log('✓ LinkedIn post created & published via Buffer!');
  console.log(JSON.stringify(postRes, null, 2));
}

run().catch(err => {
  console.error('FAILED:', err.message);
  process.exit(1);
});
