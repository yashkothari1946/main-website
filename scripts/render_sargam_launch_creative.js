const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const EDGE_PATH = fs.existsSync('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe')
  ? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  : 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe';

const ROOT_DIR = path.join(__dirname, '..');
const IMAGES_DIR = path.join(ROOT_DIR, 'images');
const SARGAM_ROOT = path.resolve(ROOT_DIR, '..', 'Sargam.vybtek.com');

const VYBTEK_LOGO_PATH = path.join(IMAGES_DIR, 'logo.png');
const VYBTEK_LOGO_BASE64 = 'data:image/png;base64,' + fs.readFileSync(VYBTEK_LOGO_PATH).toString('base64');

const SARGAM_ICON_PATH = path.join(SARGAM_ROOT, 'public', 'logo.png');
const SARGAM_ICON_BASE64 = 'data:image/png;base64,' + fs.readFileSync(SARGAM_ICON_PATH).toString('base64');

const BG_PHOTO_PATH = path.join(IMAGES_DIR, 'generated_sargam_launch_bg.jpg');
const BG_PHOTO_BASE64 = 'data:image/jpeg;base64,' + fs.readFileSync(BG_PHOTO_PATH).toString('base64');

// Official Sargam SVG mark extracted directly from E:\Vybtek\development\Sargam.vybtek.com\src\components\Logo.tsx
const SARGAM_SVG_MARK = `
<svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="6" y="26" width="8" height="16" rx="4" fill="#4E1E7A" />
  <rect x="20" y="16" width="8" height="26" rx="4" fill="#4E1E7A" />
  <rect x="34" y="6" width="8" height="36" rx="4" fill="#4E1E7A" />
  <circle cx="38" cy="10" r="6" fill="#F5B73B" />
</svg>
`;

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1080px;
    height: 1080px;
    position: relative;
    overflow: hidden;
    background: #FAF6EE;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  }
  .bg-photo {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1080px;
    object-fit: cover;
    object-position: center bottom;
    filter: contrast(1.03) saturate(1.03);
  }
  /* Soft warm-paper atmospheric fade at top and bottom preserving all faces & studio table details */
  .top-fade {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 410px;
    background: linear-gradient(180deg, rgba(250, 246, 238, 0.94) 0%, rgba(250, 246, 238, 0.72) 55%, rgba(250, 246, 238, 0.0) 100%);
    z-index: 2;
  }
  .bottom-fade {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 150px;
    background: linear-gradient(0deg, rgba(255, 255, 255, 0.98) 0%, rgba(250, 246, 238, 0.92) 56%, rgba(250, 246, 238, 0.0) 100%);
    z-index: 2;
  }
  .content {
    position: absolute;
    inset: 0;
    padding: 40px 52px 34px 52px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    z-index: 10;
  }
  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  /* Sargam official UI logo inside crisp white glass island */
  .sargam-logo-box {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: #FFFFFF;
    padding: 10px 22px 10px 16px;
    border-radius: 16px;
    border: 1px solid rgba(78, 30, 122, 0.14);
    box-shadow: 0 8px 24px rgba(18, 13, 31, 0.08);
  }
  .sargam-wordmark-wrap {
    display: flex;
    flex-direction: column;
  }
  .sargam-wordmark {
    font-family: 'Fraunces', Georgia, serif;
    font-size: 29px;
    font-weight: 600;
    color: #120D1F;
    line-height: 1;
    letter-spacing: -0.5px;
  }
  .sargam-sub {
    font-size: 10.5px;
    font-weight: 700;
    color: #4E1E7A;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    margin-top: 3px;
  }
  /* VybTek parent brand logo inside crisp white badge */
  .vybtek-logo-box {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #FFFFFF;
    padding: 10px 20px;
    border-radius: 16px;
    border: 1px solid #E2E8F0;
    box-shadow: 0 8px 24px rgba(18, 13, 31, 0.08);
  }
  .built-by-tag {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #64748B;
    border-right: 1.5px solid #CBD5E1;
    padding-right: 10px;
  }
  .vybtek-logo {
    height: 30px;
    display: block;
  }

  .hero-headline-box {
    text-align: center;
    margin-top: 22px;
  }
  .launch-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #FEF4DF;
    border: 1.5px solid #F5B73B;
    color: #6E3500;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 6px 18px;
    border-radius: 999px;
    margin-bottom: 14px;
    box-shadow: 0 4px 12px rgba(245, 183, 59, 0.18);
  }
  .launch-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4E1E7A;
  }
  .super-title {
    font-family: 'Fraunces', Georgia, serif;
    font-size: 62px;
    font-weight: 700;
    line-height: 1.03;
    letter-spacing: -1.5px;
    color: #120D1F;
    margin-bottom: 12px;
  }
  .super-title .accent-italic {
    font-style: italic;
    color: #4E1E7A;
  }
  .super-subtitle {
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 3.2px;
    color: #4E1E7A;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }
  .super-subtitle::before, .super-subtitle::after {
    content: '';
    display: inline-block;
    width: 34px;
    height: 2.5px;
    background: #F5B73B;
    border-radius: 2px;
  }
  .pill-features {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 16px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid rgba(78, 30, 122, 0.16);
    color: #120D1F;
    font-size: 13px;
    font-weight: 700;
    padding: 8px 15px;
    border-radius: 999px;
    box-shadow: 0 4px 12px rgba(18, 13, 31, 0.06);
  }
  .pill svg {
    width: 15px;
    height: 15px;
    flex-shrink: 0;
  }
  .pill-highlight {
    background: #4E1E7A;
    border-color: #4E1E7A;
    color: #FFFFFF;
  }

  .footer-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 2px solid rgba(78, 30, 122, 0.14);
    padding-top: 15px;
  }
  .footer-left {
    display: flex;
    align-items: center;
    gap: 22px;
    color: #332944;
    font-size: 15px;
    font-weight: 600;
  }
  .footer-left strong {
    color: #120D1F;
    font-weight: 800;
  }
  .footer-item {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }
  .footer-item svg {
    width: 16px;
    height: 16px;
    color: #4E1E7A;
    flex-shrink: 0;
  }
  .cta-pill {
    background: linear-gradient(135deg, #4E1E7A 0%, #3D1563 100%);
    color: #FFFFFF;
    font-size: 15px;
    font-weight: 800;
    padding: 13px 26px;
    border-radius: 999px;
    border: 2px solid #F5B73B;
    box-shadow: 0 8px 22px rgba(78, 30, 122, 0.30);
    letter-spacing: 0.2px;
  }
</style>
</head>
<body>
  <img src="${BG_PHOTO_BASE64}" class="bg-photo" />
  <div class="top-fade"></div>
  <div class="bottom-fade"></div>

  <div class="content">
    <div>
      <div class="header-row">
        <div class="sargam-logo-box">
          ${SARGAM_SVG_MARK}
          <div class="sargam-wordmark-wrap">
            <span class="sargam-wordmark">Sargam</span>
            <span class="sargam-sub">sargam.vybtek.com</span>
          </div>
        </div>

        <div class="vybtek-logo-box">
          <span class="built-by-tag">Launched By</span>
          <img src="${VYBTEK_LOGO_BASE64}" class="vybtek-logo" />
        </div>
      </div>

      <div class="hero-headline-box">
        <div class="launch-eyebrow">
          <span class="launch-dot"></span>
          Introducing Our Custom Audio Song Maker
        </div>
        <h1 class="super-title">
          Create <span class="accent-italic">Custom Audio Songs</span><br/>
          With Their Names
        </h1>
        <div class="super-subtitle">Weddings &middot; Sangeet &middot; Birthdays &middot; Milestones</div>
        <div class="pill-features">
          <div class="pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="#4E1E7A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            Edit Every Lyric First
          </div>
          <div class="pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="#4E1E7A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            22 Languages &amp; Vibes
          </div>
          <div class="pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="#4E1E7A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
            Studio MP3 in Minutes
          </div>
          <div class="pill pill-highlight">
            <svg viewBox="0 0 24 24" fill="none" stroke="#F5B73B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
            Starting Just ₹149
          </div>
        </div>
      </div>
    </div>

    <div class="footer-row">
      <div class="footer-left">
        <div class="footer-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <strong>sargam.vybtek.com</strong>
        </div>
        <div class="footer-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <strong>+91 8000530501</strong>
        </div>
        <div class="footer-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <strong>support@vybtek.com</strong>
        </div>
      </div>
      <div class="cta-pill">Create Your Song →</div>
    </div>
  </div>
</body>
</html>`;

const scratchDir = path.join(ROOT_DIR, 'scratch');
if (!fs.existsSync(scratchDir)) fs.mkdirSync(scratchDir, { recursive: true });

const outPng = path.join(IMAGES_DIR, 'creatives', 'sargam_launch_linkedin.png');
const tmpHtml = path.join(scratchDir, 'render_sargam_launch.html');
fs.writeFileSync(tmpHtml, html, 'utf8');

console.log('Rendering sargam_launch_linkedin.png...');
execSync(`"${EDGE_PATH}" --headless --disable-gpu --virtual-time-budget=3000 --screenshot="${outPng}" --window-size=1080,1080 "file:///${tmpHtml.replace(/\\/g, '/')}"`);
console.log(`✓ Rendered ${outPng} (${fs.statSync(outPng).size} bytes)`);

const artifactDir = 'C:\\Users\\rahul\\.gemini\\antigravity\\brain\\607423aa-3d4a-4686-8589-69199dc24e02';
fs.copyFileSync(outPng, path.join(artifactDir, 'sargam_launch_linkedin.png'));
console.log('✓ Copied to artifact directory.');
