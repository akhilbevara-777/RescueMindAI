import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// CONSTANTS
// ============================================================
const NEON = "#00d4ff";
const NEON2 = "#7c3aed";
const DANGER = "#ff4757";
const WARN = "#ffa502";
const SUCCESS = "#2ed573";
const GOLD = "#eccc68";

const AGENTS = [
  { id:0, name:"Analysis Agent",   icon:"🔍", color:"#00d4ff", role:"Emergency Analysis",    desc:"Classifies type, severity & confidence" },
  { id:1, name:"Resource Agent",   icon:"🚒", color:"#7c3aed", role:"Resource Allocation",   desc:"Calculates ambulances, trucks & teams" },
  { id:2, name:"Prediction Agent", icon:"📊", color:"#ffa502", role:"Risk Prediction",       desc:"Forecasts 24h/72h incident trajectory" },
  { id:3, name:"Hospital Agent",   icon:"🏥", color:"#2ed573", role:"Hospital Finder",       desc:"Matches nearest specialist facilities" },
  { id:4, name:"Alert Agent",      icon:"🚨", color:"#ff4757", role:"Alert Generation",      desc:"Dispatches targeted notifications" },
  { id:5, name:"Decision Agent",   icon:"🧠", color:"#eccc68", role:"Decision Support",      desc:"Creates evacuation & action plans" },
  { id:6, name:"Analytics Agent",  icon:"📈", color:"#a29bfe", role:"Trend Analytics",       desc:"Detects patterns & generates insights" },
];

const LANGS = { en:"English", hi:"हिंदी", te:"తెలుగు", ta:"தமிழ்" };

const SAMPLE_INCIDENTS = [
  { id:1, x:255, y:175, type:"Fire",     risk:"Critical", label:"Begumpet",      color:"#ff4757" },
  { id:2, x:415, y:130, type:"Flood",    risk:"High",     label:"Secunderabad",  color:"#ffa502" },
  { id:3, x:310, y:250, type:"Medical",  risk:"Critical", label:"Nampally",      color:"#ff4757" },
  { id:4, x:475, y:205, type:"Accident", risk:"High",     label:"Abids",         color:"#ffa502" },
  { id:5, x:170, y:155, type:"Crime",    risk:"Medium",   label:"Ameerpet",      color:"#00d4ff" },
];

const TABS = [
  { id:"dashboard",  label:"Command Center",    icon:"⚡" },
  { id:"analyze",    label:"Emergency Intake",  icon:"🔬" },
  { id:"agents",     label:"Agent Hub",         icon:"🤖" },
  { id:"map",        label:"Incident Map",      icon:"🗺️"  },
  { id:"alerts",     label:"Alert Center",      icon:"🚨" },
  { id:"analytics",  label:"Analytics",         icon:"📊" },
  { id:"insights",   label:"AI Insights",       icon:"💡" },
  { id:"simulator",  label:"Resource Sim",      icon:"🎮" },
  { id:"history",    label:"Timeline",          icon:"📋" },
];

// ============================================================
// GLOBAL CSS
// ============================================================
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
.rm{background:#050b18;min-height:100vh;font-family:'Inter',sans-serif;color:#e0e6f0;overflow-x:hidden;}
.rm-hdr{background:linear-gradient(90deg,#050b18,#0a1628,#050b18);border-bottom:1px solid rgba(0,212,255,.3);padding:10px 24px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:200;backdrop-filter:blur(12px);}
.rm-logo{font-family:'Orbitron',monospace;font-size:18px;font-weight:900;background:linear-gradient(135deg,#00d4ff,#7c3aed);-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:2px;}
.rm-hdr-right{display:flex;align-items:center;gap:10px;}
.pill{display:flex;align-items:center;gap:6px;background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.3);border-radius:20px;padding:5px 12px;font-size:11px;color:#00d4ff;}
.live-dot{width:7px;height:7px;background:#00d4ff;border-radius:50%;animation:pulse 1.5s ease infinite;}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
.lang-sel{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:6px;color:#e0e6f0;font-size:12px;padding:4px 8px;cursor:pointer;outline:none;}
.rm-nav{background:rgba(5,11,24,.97);border-bottom:1px solid rgba(255,255,255,.05);padding:0 24px;display:flex;gap:2px;overflow-x:auto;}
.rm-nav::-webkit-scrollbar{height:3px;}
.rm-nav::-webkit-scrollbar-thumb{background:rgba(0,212,255,.3);border-radius:2px;}
.nav-btn{background:none;border:none;color:rgba(224,230,240,.45);cursor:pointer;padding:12px 14px;font-size:12px;white-space:nowrap;border-bottom:2px solid transparent;transition:all .2s;font-family:'Inter',sans-serif;display:flex;align-items:center;gap:5px;}
.nav-btn:hover{color:#00d4ff;}
.nav-btn.active{color:#00d4ff;border-bottom-color:#00d4ff;}
.content{padding:20px 24px;max-width:1440px;margin:0 auto;}
.glass{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:12px;}
.glass-neon{background:rgba(0,212,255,.04);border:1px solid rgba(0,212,255,.2);border-radius:12px;}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px;}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:16px;}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:16px;}
.g7{display:grid;grid-template-columns:repeat(7,1fr);gap:10px;margin-bottom:18px;}
@media(max-width:1100px){.g4{grid-template-columns:repeat(2,1fr);}.g7{grid-template-columns:repeat(4,1fr);}}
@media(max-width:700px){.g4,.g3,.g2,.g7{grid-template-columns:1fr 1fr;}.content{padding:14px;}}
.stat{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:16px;position:relative;overflow:hidden;transition:transform .2s;}
.stat:hover{transform:translateY(-2px);}
.stat::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;}
.stat.c-blue::before{background:linear-gradient(90deg,#00d4ff,transparent);}
.stat.c-red::before{background:linear-gradient(90deg,#ff4757,transparent);}
.stat.c-amber::before{background:linear-gradient(90deg,#ffa502,transparent);}
.stat.c-green::before{background:linear-gradient(90deg,#2ed573,transparent);}
.stat.c-purple::before{background:linear-gradient(90deg,#7c3aed,transparent);}
.stat.c-gold::before{background:linear-gradient(90deg,#eccc68,transparent);}
.slbl{font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:rgba(224,230,240,.35);margin-bottom:6px;}
.sval{font-family:'Orbitron',monospace;font-size:28px;font-weight:700;line-height:1;margin-bottom:2px;}
.ssub{font-size:11px;color:rgba(224,230,240,.35);}
.sec{font-family:'Orbitron',monospace;font-size:11px;font-weight:700;letter-spacing:2px;color:#00d4ff;text-transform:uppercase;margin-bottom:14px;display:flex;align-items:center;gap:8px;}
.sec::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(0,212,255,.3),transparent);}
.badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600;}
.badge.critical{background:rgba(255,71,87,.15);color:#ff4757;border:1px solid rgba(255,71,87,.3);}
.badge.high{background:rgba(255,165,2,.15);color:#ffa502;border:1px solid rgba(255,165,2,.3);}
.badge.medium{background:rgba(0,212,255,.15);color:#00d4ff;border:1px solid rgba(0,212,255,.3);}
.badge.low{background:rgba(46,213,115,.15);color:#2ed573;border:1px solid rgba(46,213,115,.3);}
.badge.stable{background:rgba(46,213,115,.15);color:#2ed573;border:1px solid rgba(46,213,115,.3);}
.badge.moderate{background:rgba(255,165,2,.15);color:#ffa502;border:1px solid rgba(255,165,2,.3);}
.badge.escalating{background:rgba(255,71,87,.15);color:#ff4757;border:1px solid rgba(255,71,87,.3);}
.ta{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:8px;color:#e0e6f0;font-family:'Inter',sans-serif;font-size:13px;padding:10px 14px;resize:none;outline:none;transition:border-color .2s;}
.ta:focus{border-color:rgba(0,212,255,.5);}
.ta::placeholder{color:rgba(224,230,240,.25);}
.inp{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:8px;color:#e0e6f0;font-family:'Inter',sans-serif;font-size:13px;padding:9px 14px;outline:none;transition:border-color .2s;}
.inp:focus{border-color:rgba(0,212,255,.5);}
.btn{background:linear-gradient(135deg,#00d4ff,#0088aa);border:none;border-radius:8px;color:#050b18;cursor:pointer;font-family:'Inter',sans-serif;font-size:13px;font-weight:600;padding:10px 20px;display:inline-flex;align-items:center;gap:7px;transition:all .2s;}
.btn:hover{filter:brightness(1.1);transform:translateY(-1px);}
.btn:disabled{opacity:.5;cursor:not-allowed;transform:none;}
.btn-g{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:8px;color:#e0e6f0;cursor:pointer;font-family:'Inter',sans-serif;font-size:12px;padding:7px 14px;transition:all .2s;}
.btn-g:hover{background:rgba(255,255,255,.08);}
.btn-danger{background:linear-gradient(135deg,#ff4757,#cc0000);border:none;border-radius:8px;color:#fff;cursor:pointer;font-family:'Inter',sans-serif;font-size:12px;font-weight:600;padding:8px 16px;display:inline-flex;align-items:center;gap:6px;}
.btn-voice{background:rgba(124,58,237,.15);border:1px solid rgba(124,58,237,.4);border-radius:8px;color:#a78bfa;cursor:pointer;font-family:'Inter',sans-serif;font-size:12px;padding:8px 14px;transition:all .2s;}
.btn-voice.active{background:rgba(255,71,87,.15);border-color:rgba(255,71,87,.4);color:#ff4757;animation:voicePulse .8s ease infinite;}
@keyframes voicePulse{0%,100%{box-shadow:0 0 0 0 rgba(255,71,87,.4)}50%{box-shadow:0 0 0 8px rgba(255,71,87,0)}}
.agent-card{background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:14px 12px;transition:all .3s;text-align:center;}
.agent-card.running{border-color:rgba(0,212,255,.5);background:rgba(0,212,255,.06);box-shadow:0 0 20px rgba(0,212,255,.1);}
.agent-card.done{border-color:rgba(46,213,115,.3);background:rgba(46,213,115,.04);}
.a-icon{font-size:26px;display:block;margin-bottom:6px;}
.a-name{font-size:12px;font-weight:600;margin-bottom:3px;}
.a-role{font-size:10px;color:rgba(224,230,240,.35);margin-bottom:8px;}
.a-status{font-size:10px;padding:2px 8px;border-radius:20px;display:inline-block;}
.a-status.idle{background:rgba(255,255,255,.05);color:rgba(224,230,240,.35);}
.a-status.running{background:rgba(0,212,255,.15);color:#00d4ff;animation:blink 1s ease infinite;}
.a-status.done{background:rgba(46,213,115,.15);color:#2ed573;}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.5}}
.alert-item{display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:8px;margin-bottom:8px;border:1px solid;animation:slideIn .3s ease;}
@keyframes slideIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}}
.alert-item.critical{background:rgba(255,71,87,.07);border-color:rgba(255,71,87,.22);}
.alert-item.high{background:rgba(255,165,2,.07);border-color:rgba(255,165,2,.22);}
.alert-item.medium{background:rgba(0,212,255,.05);border-color:rgba(0,212,255,.18);}
.adot{width:7px;height:7px;border-radius:50%;flex-shrink:0;margin-top:4px;}
.alert-item.critical .adot{background:#ff4757;}
.alert-item.high .adot{background:#ffa502;}
.alert-item.medium .adot{background:#00d4ff;}
.bar-row{display:flex;align-items:center;gap:8px;margin-bottom:7px;}
.bar-lbl{font-size:11px;color:rgba(224,230,240,.45);width:65px;text-align:right;flex-shrink:0;}
.bar-track{flex:1;background:rgba(255,255,255,.05);border-radius:3px;height:20px;overflow:hidden;}
.bar-fill{height:100%;border-radius:3px;display:flex;align-items:center;padding-left:8px;font-size:10px;font-weight:600;color:#050b18;transition:width 1.5s cubic-bezier(.4,0,.2,1);}
.bar-val{font-size:11px;color:rgba(224,230,240,.35);width:30px;flex-shrink:0;}
.rblock{background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.05);border-radius:8px;padding:14px;margin-bottom:10px;}
.rblock h4{font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:rgba(224,230,240,.35);margin-bottom:8px;}
.conf-bar{background:rgba(255,255,255,.05);border-radius:4px;height:5px;margin-top:6px;overflow:hidden;}
.conf-fill{height:100%;border-radius:4px;background:linear-gradient(90deg,#00d4ff,#7c3aed);transition:width 1.2s ease;}
.hrow{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.04);transition:background .15s;}
.hrow:hover{background:rgba(255,255,255,.02);}
.hrow:last-child{border-bottom:none;}
.scroll{overflow-y:auto;max-height:460px;}
.scroll::-webkit-scrollbar{width:3px;}
.scroll::-webkit-scrollbar-thumb{background:rgba(0,212,255,.25);border-radius:2px;}
.flow-node{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:10px 14px;text-align:center;transition:all .3s;}
.flow-node.active{border-color:#00d4ff;background:rgba(0,212,255,.08);box-shadow:0 0 15px rgba(0,212,255,.2);}
.flow-node.done{border-color:#2ed573;background:rgba(46,213,115,.06);}
.flow-arrow{color:rgba(224,230,240,.2);font-size:18px;display:flex;align-items:center;justify-content:center;}
.timeline-item{display:flex;gap:14px;margin-bottom:16px;position:relative;}
.timeline-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0;margin-top:4px;position:relative;z-index:1;}
.timeline-line{position:absolute;left:4px;top:14px;bottom:-16px;width:2px;background:rgba(255,255,255,.06);}
.tree-node{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:10px;font-size:12px;position:relative;}
.tree-node.root{border-color:rgba(0,212,255,.3);background:rgba(0,212,255,.05);}
.tree-node.branch{border-color:rgba(124,58,237,.3);background:rgba(124,58,237,.05);}
.tree-node.leaf{border-color:rgba(46,213,115,.3);background:rgba(46,213,115,.04);}
.sim-slider{width:100%;accent-color:#00d4ff;cursor:pointer;}
.thinking span{animation:dbounce 1.4s ease infinite;display:inline-block;}
.thinking span:nth-child(2){animation-delay:.2s;}
.thinking span:nth-child(3){animation-delay:.4s;}
@keyframes dbounce{0%,80%,100%{transform:scale(.8);opacity:.4}40%{transform:scale(1.2);opacity:1}}
.tooltip{position:relative;cursor:help;}
.tooltip:hover::after{content:attr(data-tip);position:absolute;bottom:120%;left:50%;transform:translateX(-50%);background:#0a1628;border:1px solid rgba(0,212,255,.3);border-radius:6px;padding:6px 10px;font-size:11px;color:#e0e6f0;white-space:nowrap;z-index:999;pointer-events:none;}
.map-svg-wrap{background:rgba(0,10,30,.8);border:1px solid rgba(0,212,255,.2);border-radius:12px;overflow:hidden;position:relative;}
.voice-wave{display:flex;align-items:center;gap:3px;height:24px;}
.voice-bar{width:3px;background:#ff4757;border-radius:2px;animation:wave 1s ease infinite;}
.voice-bar:nth-child(2){animation-delay:.1s;}
.voice-bar:nth-child(3){animation-delay:.2s;}
.voice-bar:nth-child(4){animation-delay:.3s;}
.voice-bar:nth-child(5){animation-delay:.15s;}
@keyframes wave{0%,100%{height:4px}50%{height:20px}}
.pie-svg{overflow:visible;}
.tag{font-size:10px;padding:2px 8px;border-radius:20px;background:rgba(0,212,255,.1);color:#00d4ff;display:inline-block;}
`;

// ============================================================
// AI API CALL — OpenRouter (Free) or Anthropic
// ============================================================
//
// ╔══════════════════════════════════════════════════════════╗
// ║  PASTE YOUR OPENROUTER KEY ON THE LINE BELOW, BETWEEN     ║
// ║  THE QUOTES. Get a free key at https://openrouter.ai      ║
// ║  (Sign up → Keys tab → Create Key → starts with -)║
// ╚══════════════════════════════════════════════════════════╝
const HARDCODED_OPENROUTER_KEY =" ";   // <-- PASTE KEY HERE"

const OPENROUTER_KEY = HARDCODED_OPENROUTER_KEY || window.OPENROUTER_API_KEY || window.AI_API_KEY || "";
const ANTHROPIC_KEY  = OPENROUTER_KEY ? "" : (window.ANTHROPIC_API_KEY || "");
const OPENROUTER_MODEL = window.OPENROUTER_MODEL || "meta-llama/llama-3.3-70b-instruct:free";

console.log(
  OPENROUTER_KEY
    ? `%c[RescueMind AI] ✅ Using OpenRouter — model: ${OPENROUTER_MODEL}`
    : `%c[RescueMind AI] ❌ No OpenRouter key found. Edit HARDCODED_OPENROUTER_KEY near the top of RescueMindAI.jsx.`,
  OPENROUTER_KEY ? "color:#2ed573;font-weight:bold" : "color:#ff4757;font-weight:bold"
);

// Pulls the first {...} block out of a string, even if the model
// added extra prose, markdown fences, or explanations around it.
function extractJson(text) {
  if (!text) return null;
  let cleaned = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) return null;
  cleaned = cleaned.slice(start, end + 1);
  try { return JSON.parse(cleaned); }
  catch (e) {
    console.error("[RescueMind AI] JSON parse failed:", e.message, "\nRaw text was:\n", cleaned);
    return null;
  }
}

// Wait helper for rate-limit backoff
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function callClaude(system, user, retries = 3) {
  // ── Try OpenRouter first (free models available) ──────────
  if (OPENROUTER_KEY) {
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${OPENROUTER_KEY}`,
            "HTTP-Referer": "http://localhost:5173",
            "X-Title": "RescueMind AI"
          },
          body: JSON.stringify({
            model: OPENROUTER_MODEL,
            max_tokens: 1000,
            messages: [
              { role: "system", content: system + "\n\nIMPORTANT: Respond with ONLY the raw JSON object. No markdown, no code fences, no explanation text before or after." },
              { role: "user",   content: user   }
            ]
          })
        });

        const d = await r.json();

        // Rate limited — wait and retry with exponential backoff
        if (r.status === 429 || d.error?.code === 429) {
          if (attempt < retries) {
            const waitMs = 3000 * Math.pow(2, attempt); // 3s, 6s, 12s
            console.warn(`[RescueMind AI] 429 rate limited. Retrying in ${waitMs/1000}s (attempt ${attempt+1}/${retries})...`);
            await sleep(waitMs);
            continue;
          }
          return { _debugError: "OpenRouter rate limit (429) — the free model is throttling requests. Wait 30-60 seconds and try again, or add $5 credit at openrouter.ai/credits to raise the limit from 20/min to 200/min." };
        }

        if (!r.ok || d.error) {
          console.error("[RescueMind AI] OpenRouter API error:", d.error || d);
          return { _debugError: `OpenRouter error: ${d.error?.message || r.statusText || "unknown"}` };
        }

        const txt = d.choices?.[0]?.message?.content || "";
        console.log("[RescueMind AI] OpenRouter raw response:", txt);

        const parsed = extractJson(txt);
        if (!parsed) {
          return { _debugError: "Could not parse JSON from model response. Check browser console (F12) for raw text." };
        }
        return parsed;

      } catch (e) {
        console.error("[RescueMind AI] OpenRouter request failed:", e);
        return { _debugError: `Network error calling OpenRouter: ${e.message}. This is often a CORS or invalid-key issue.` };
      }
    }
  }

  // ── Fallback: Anthropic API ───────────────────────────────
  if (ANTHROPIC_KEY) {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6", max_tokens: 1000,
          system, messages: [{ role: "user", content: user }]
        })
      });
      const d = await r.json();
      if (!r.ok || d.error) {
        console.error("[RescueMind AI] Anthropic API error:", d.error || d);
        return { _debugError: `Anthropic error: ${d.error?.message || r.statusText || "unknown"}` };
      }
      const txt = d.content?.[0]?.text || "";
      const parsed = extractJson(txt);
      if (!parsed) return { _debugError: "Could not parse JSON from Anthropic response." };
      return parsed;
    } catch (e) {
      console.error("[RescueMind AI] Anthropic request failed:", e);
      return { _debugError: `Anthropic API blocked this request (likely CORS — Anthropic doesn't allow direct browser calls). Get a free OpenRouter key instead at https://openrouter.ai and paste it into window.AI_API_KEY in index.html. Raw error: ${e.message}` };
    }
  }

  // ── No key set ──────────────────────────────────────────
  console.warn("[RescueMind AI] No API key set. Edit window.OPENROUTER_API_KEY in index.html.");
  return { _debugError: "No API key configured. Open index.html and paste your OpenRouter key into window.OPENROUTER_API_KEY." };
}

// Agent system prompts
const PROMPTS = {
  analysis:`You are the Emergency Analysis Agent for RescueMind AI. Analyze the emergency and return ONLY valid JSON (no markdown):
{"category":"Fire|Flood|Earthquake|Road Accident|Crime|Medical Emergency|Building Collapse|Chemical Leak","riskLevel":"Critical|High|Medium|Low","priority":"P1|P2|P3|P4","confidence":87,"affectedArea":"description","estimatedVictims":"range","immediateThreats":["threat1","threat2","threat3"],"summary":"Two sentence analysis of the situation.","decisionTree":{"root":"Emergency Type","branches":[{"condition":"condition1","outcome":"outcome1"},{"condition":"condition2","outcome":"outcome2"}]}}`,
  resources:`You are the Resource Allocation Agent. Return ONLY valid JSON:
{"ambulances":4,"fireTrucks":2,"policeUnits":6,"medicalTeams":3,"rescueTeams":2,"helicopters":1,"totalPersonnel":45,"estimatedCost":"$85,000","deploymentTime":"8-12 minutes","rationale":"One sentence rationale.","breakdown":{"medical":15,"fire":12,"police":18}}`,
  prediction:`You are the Prediction Agent. Return ONLY valid JSON:
{"currentStatus":"Stable|Moderate|Critical|Escalating","24hrForecast":"Stable|Moderate|Critical","72hrForecast":"Stable|Moderate|Critical","spreadRisk":"Low|Medium|High","casualtyRisk":"Low|Medium|High","economicImpact":"Low|Medium|High|Severe","peakLoadTime":"estimated time","confidenceScore":82,"keyFactors":["factor1","factor2","factor3"],"hourlyTrend":[30,45,62,78,65,50,40]}`,
  hospital:`You are the Hospital Recommendation Agent for Hyderabad. Return ONLY valid JSON:
{"primary":{"name":"Hospital Name","specialization":"Trauma|Burns|General|ICU","bedAvailability":24,"distance":"2.3 km","travelTime":"6 min","contact":"+91-40-2345-6789","rating":4.5},"secondary":{"name":"Second Hospital","specialization":"General","bedAvailability":18,"distance":"4.1 km","travelTime":"10 min","contact":"+91-40-9876-5432","rating":4.2},"tertiary":{"name":"Third Hospital","specialization":"General","bedAvailability":31,"distance":"6.8 km","travelTime":"15 min","contact":"+91-40-1234-5678","rating":3.9}}`,
  alerts:`You are the Alert Generation Agent. Return ONLY valid JSON:
{"alerts":[{"target":"Fire Department","level":"Critical","message":"Alert message under 15 words","channel":"Radio"},{"target":"Police Control Room","level":"High","message":"Alert message","channel":"Radio"},{"target":"Nearest Hospital","level":"High","message":"Alert message","channel":"Phone"},{"target":"Public Warning","level":"Medium","message":"Public alert","channel":"SMS"}],"broadcastTime":"now","alertCode":"RM-2024-XXXX"}`,
  decision:`You are the Decision Support Agent. Return ONLY valid JSON:
{"immediateActions":["Action 1 — specific and actionable","Action 2 — specific","Action 3 — specific"],"evacuationPlan":"Two sentence evacuation strategy with specific routes.","trafficDiversion":"Specific road diversion instruction.","safetyMeasures":["Measure 1","Measure 2","Measure 3"],"resourceDeployment":"One sentence deployment strategy.","communicationPlan":"Communication strategy.","estimatedResponseTime":"X minutes","commandCenter":"Specific location","explanation":"Two sentence explanation of WHY this decision was made by the AI."}`,
  analytics:`You are the Analytics Agent. Return ONLY valid JSON:
{"incidentPattern":"Recurring|Isolated|Seasonal|Random","similarIncidents24h":3,"riskTrend":"Increasing|Stable|Decreasing","hotspotZone":"Area name","recommendations":["Specific recommendation 1","Specific recommendation 2","Specific recommendation 3"],"categoryDistribution":{"Fire":23,"Flood":18,"Medical":34,"Accident":25},"avgResponseTime":"8.4 minutes","resolutionRate":"87%","weeklyTrend":[12,19,8,24,18,31,14],"keyInsight":"One sentence key insight about this incident pattern."}`
};

// ============================================================
// SMALL COMPONENTS
// ============================================================
function StatCard({label, value, sub, color="c-blue", icon}) {
  const colorMap = {"c-blue":NEON,"c-red":DANGER,"c-amber":WARN,"c-green":SUCCESS,"c-purple":NEON2,"c-gold":GOLD};
  return (
    <div className={`stat ${color}`}>
      <div className="slbl">{icon} {label}</div>
      <div className="sval" style={{color:colorMap[color]||NEON}}>{value}</div>
      {sub && <div className="ssub">{sub}</div>}
    </div>
  );
}

function Sec({children}) { return <div className="sec">{children}</div>; }

function Badge({level}) {
  if (!level) return null;
  const l = level.toLowerCase();
  return <span className={`badge ${l}`}>{level}</span>;
}

function Thinking() {
  return <span className="thinking"><span>●</span><span>●</span><span>●</span></span>;
}

function ConfBar({val}) {
  return (
    <div>
      <div className="conf-bar"><div className="conf-fill" style={{width:`${val||0}%`}} /></div>
      <div style={{fontSize:11,color:NEON,marginTop:3}}>{val||0}% confidence</div>
    </div>
  );
}

// ============================================================
// VOICE INPUT HOOK
// ============================================================
function useVoice(onResult) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const recRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSupported(true);
      recRef.current = new SpeechRecognition();
      recRef.current.continuous = false;
      recRef.current.interimResults = false;
      recRef.current.lang = "en-IN";
      recRef.current.onresult = (e) => {
        const txt = e.results[0][0].transcript;
        onResult(txt);
        setListening(false);
      };
      recRef.current.onerror = () => setListening(false);
      recRef.current.onend = () => setListening(false);
    }
  }, []);

  const toggle = () => {
    if (!supported || !recRef.current) return;
    if (listening) { recRef.current.stop(); setListening(false); }
    else { recRef.current.start(); setListening(true); }
  };

  return { listening, supported, toggle };
}

// ============================================================
// VOICE OUTPUT
// ============================================================
function speak(text, lang="en") {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const langMap = {en:"en-IN", hi:"hi-IN", te:"te-IN", ta:"ta-IN"};
  u.lang = langMap[lang] || "en-IN";
  u.rate = 0.95;
  window.speechSynthesis.speak(u);
}

// ============================================================
// DASHBOARD TAB
// ============================================================
function Dashboard({stats, alerts, history, input, setInput, onAnalyze, loading, setTab}) {
  return (
    <div>
      <div style={{marginBottom:20}}>
        <div style={{fontFamily:"'Orbitron',monospace",fontSize:10,letterSpacing:3,color:"rgba(224,230,240,.3)",marginBottom:4}}>LIVE SYSTEM STATUS</div>
        <div style={{fontFamily:"'Orbitron',monospace",fontSize:20,fontWeight:900,background:"linear-gradient(135deg,#00d4ff,#7c3aed)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Emergency Command Center</div>
      </div>

      <div className="g4">
        <StatCard label="Total Reports" value={stats.total} sub="All time" color="c-blue" icon="📡" />
        <StatCard label="Active Incidents" value={stats.active} sub="Live tracking" color="c-red" icon="🔴" />
        <StatCard label="Critical Cases" value={stats.critical} sub="Immediate action" color="c-amber" icon="⚠️" />
        <StatCard label="Resolved Today" value="31" sub="87% rate" color="c-green" icon="✅" />
        <StatCard label="High Risk" value={stats.high} sub="Priority response" color="c-amber" icon="🔶" />
        <StatCard label="Medium Risk" value={stats.medium} sub="Monitoring" color="c-blue" icon="🔷" />
        <StatCard label="Alerts Sent" value={stats.alertsSent} sub="Across all channels" color="c-purple" icon="📢" />
        <StatCard label="AI Confidence" value="91%" sub="Avg across agents" color="c-gold" icon="🤖" />
      </div>

      <div className="g2">
        <div className="glass" style={{padding:18}}>
          <Sec>Risk Distribution</Sec>
          {[["Critical",stats.critical,"#ff4757"],["High",stats.high,"#ffa502"],["Medium",stats.medium,"#00d4ff"],["Low",stats.low,"#2ed573"]].map(([l,v,c]) => (
            <div key={l} className="bar-row">
              <div className="bar-lbl">{l}</div>
              <div className="bar-track">
                <div className="bar-fill" style={{width:`${Math.round(v/stats.total*100)||1}%`, background:`linear-gradient(90deg,${c},${c}88)`}}>{v}</div>
              </div>
              <div className="bar-val">{Math.round(v/stats.total*100)||0}%</div>
            </div>
          ))}
        </div>

        <div className="glass" style={{padding:18}}>
          <Sec>Live Alert Feed</Sec>
          <div className="scroll" style={{maxHeight:200}}>
            {alerts.slice(0,4).map((a,i) => (
              <div key={i} className={`alert-item ${a.level?.toLowerCase()||"medium"}`}>
                <div className="adot" />
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,fontSize:12,marginBottom:2}}>{a.target}</div>
                  <div style={{fontSize:11,color:"rgba(224,230,240,.6)"}}>{a.message}</div>
                  <div style={{fontSize:10,color:"rgba(224,230,240,.3)",marginTop:3}}>{a.time}</div>
                </div>
                <Badge level={a.level} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass" style={{padding:18,marginBottom:16}}>
        <Sec>Quick Emergency Submission</Sec>
        <div style={{display:"flex",gap:10}}>
          <textarea className="ta" rows={2} style={{flex:1}} placeholder="Describe the emergency... (e.g., Building fire at Jubilee Hills road 36, people trapped)" value={input} onChange={e=>setInput(e.target.value)} />
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <button className="btn" onClick={onAnalyze} disabled={loading||!input.trim()}>
              {loading ? <Thinking/> : "⚡ Analyze"}
            </button>
            <button className="btn-g" onClick={()=>setTab("analyze")}>Full Form</button>
          </div>
        </div>
      </div>

      <div className="glass" style={{padding:18}}>
        <Sec>Recent Incidents</Sec>
        {history.slice(0,5).map(h => (
          <div key={h.id} className="hrow">
            <span style={{fontSize:18}}>{h.category==="Fire"?"🔥":h.category==="Flood"?"🌊":h.category?.includes("Medical")?"🏥":h.category==="Accident"||h.category?.includes("Road")?"🚗":"⚠️"}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:12,fontWeight:500}}>{h.message}</div>
              <div style={{fontSize:10,color:"rgba(224,230,240,.35)"}}>{h.category} • {h.time}</div>
            </div>
            <Badge level={h.risk} />
            <span style={{fontSize:10,padding:"2px 9px",borderRadius:20,marginLeft:8,background:h.status==="Resolved"?"rgba(46,213,115,.12)":"rgba(255,71,87,.12)",color:h.status==="Resolved"?SUCCESS:DANGER}}>{h.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// EMERGENCY INTAKE (with Voice)
// ============================================================
function AnalyzeTab({input, setInput, location, setLocation, onAnalyze, loading, results, lang}) {
  const voice = useVoice((txt) => setInput(prev => prev ? prev+" "+txt : txt));
  const [speaking, setSpeaking] = useState(false);

  const speakResults = () => {
    if (!results?.analysis) return;
    const a = results.analysis;
    const txt = `Emergency classified as ${a.category}, risk level ${a.riskLevel}, priority ${a.priority}. ${a.summary} ${results.resources ? `Resource deployment: ${results.resources.ambulances} ambulances, ${results.resources.fireTrucks} fire trucks, ${results.resources.policeUnits} police units.` : ""}`;
    speak(txt, lang);
    setSpeaking(true);
    setTimeout(()=>setSpeaking(false), 8000);
  };

  const scenarios = [
    {label:"🔥 Building Fire", text:"Multi-storey building on fire at Jubilee Hills Road No 36, multiple people trapped on 5th and 6th floors, heavy smoke spreading"},
    {label:"🌊 Flash Flood",   text:"Flash flooding in Kukatpally colony, water level rising rapidly, 20 families stranded on rooftops, rescue needed"},
    {label:"🚗 Highway Crash", text:"Major road accident on NH-44 near Shamirpet involving 3 vehicles, multiple critically injured, road blocked"},
    {label:"🏥 Cardiac Arrest",text:"Cardiac arrest patient unresponsive at LB Nagar market, bystander CPR in progress, AED unavailable"},
    {label:"☢️ Chemical Leak", text:"Chemical plant in Patancheru reporting ammonia gas leak, strong fumes spreading to residential areas 500m radius"},
  ];

  return (
    <div>
      <Sec>Emergency Intake Form</Sec>
      <div className="g2">
        <div>
          <div className="glass-neon" style={{padding:16,marginBottom:12}}>
            <div style={{fontSize:10,color:"rgba(224,230,240,.4)",marginBottom:7,letterSpacing:.5}}>EMERGENCY DESCRIPTION</div>
            <textarea className="ta" rows={5} placeholder="Describe the emergency in full detail — what happened, how many affected, immediate dangers, evolving situation..." value={input} onChange={e=>setInput(e.target.value)} />
            <div style={{display:"flex",gap:8,marginTop:8,alignItems:"center"}}>
              <button
                className={`btn-voice ${voice.listening?"active":""}`}
                onClick={voice.toggle}
                title={voice.supported?"Click to speak":"Voice not supported in this browser"}
                style={{display:"flex",alignItems:"center",gap:6}}
              >
                {voice.listening
                  ? <><div className="voice-wave">{[1,2,3,4,5].map(i=><div key={i} className="voice-bar" style={{animationDelay:`${i*.08}s`}}/>)}</div> Listening...</>
                  : "🎙️ Voice Input"}
              </button>
              {voice.listening && <span style={{fontSize:11,color:"#ff4757"}}>Speak now...</span>}
            </div>
          </div>

          <div className="glass-neon" style={{padding:14,marginBottom:12}}>
            <div style={{fontSize:10,color:"rgba(224,230,240,.4)",marginBottom:7}}>INCIDENT LOCATION</div>
            <input className="inp" value={location} onChange={e=>setLocation(e.target.value)} placeholder="Enter full address or area name..." />
          </div>

          <div style={{marginBottom:12}}>
            <div style={{fontSize:10,color:"rgba(224,230,240,.4)",marginBottom:7}}>QUICK SCENARIOS</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {scenarios.map((s,i)=>(
                <button key={i} className="btn-g" onClick={()=>setInput(s.text)}>{s.label}</button>
              ))}
            </div>
          </div>

          <button className="btn" style={{width:"100%",justifyContent:"center",padding:14,fontSize:14}} onClick={onAnalyze} disabled={loading||!input.trim()}>
            {loading ? <><Thinking /> &nbsp;All 7 Agents Processing...</> : "⚡ Launch Multi-Agent Analysis"}
          </button>
        </div>

        <div className="scroll" style={{maxHeight:560}}>
          {results ? (
            <>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <Sec>Analysis Results</Sec>
                <button
                  className="btn-g"
                  onClick={speakResults}
                  style={{fontSize:11,display:"flex",alignItems:"center",gap:5}}
                  title="Read results aloud"
                >
                  {speaking ? "🔊 Speaking..." : "🔊 Voice Output"}
                </button>
              </div>

              {results.analysis && (
                <div className="rblock">
                  <h4>🔍 Emergency Classification</h4>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}>
                    <Badge level={results.analysis.riskLevel} />
                    <span style={{background:"rgba(124,58,237,.15)",color:"#a78bfa",border:"1px solid rgba(124,58,237,.3)",borderRadius:20,padding:"3px 10px",fontSize:11}}>{results.analysis.category}</span>
                    <span style={{background:"rgba(255,255,255,.05)",color:"rgba(224,230,240,.5)",borderRadius:20,padding:"3px 10px",fontSize:11}}>{results.analysis.priority}</span>
                  </div>
                  <p style={{fontSize:13,lineHeight:1.6,marginBottom:8}}>{results.analysis.summary}</p>
                  <div style={{fontSize:10,color:"rgba(224,230,240,.4)"}}>AI Confidence</div>
                  <ConfBar val={results.analysis.confidence} />
                  {results.analysis.immediateThreats?.length > 0 && (
                    <div style={{marginTop:10}}>
                      <div style={{fontSize:10,color:"rgba(224,230,240,.4)",marginBottom:5}}>IMMEDIATE THREATS</div>
                      {results.analysis.immediateThreats.map((t,i)=>(
                        <div key={i} style={{fontSize:12,color:DANGER,marginBottom:3}}>⚡ {t}</div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {results.resources && (
                <div className="rblock">
                  <h4>🚒 Resource Allocation — ETA {results.resources.deploymentTime}</h4>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:8}}>
                    {[["🚑","Ambulances",results.resources.ambulances],["🚒","Fire Trucks",results.resources.fireTrucks],["🚔","Police",results.resources.policeUnits],["👨‍⚕️","Med Teams",results.resources.medicalTeams],["🪂","Rescue",results.resources.rescueTeams],["🚁","Helicopter",results.resources.helicopters]].map(([icon,lbl,val])=>(
                      <div key={lbl} style={{textAlign:"center",background:"rgba(255,255,255,.03)",borderRadius:6,padding:"8px 6px"}}>
                        <div style={{fontSize:16}}>{icon}</div>
                        <div style={{fontFamily:"'Orbitron',monospace",color:NEON,fontSize:16,fontWeight:700}}>{val}</div>
                        <div style={{fontSize:9,color:"rgba(224,230,240,.35)"}}>{lbl}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{fontSize:11,color:"rgba(224,230,240,.45)"}}>{results.resources.rationale}</div>
                  <div style={{fontSize:11,color:GOLD,marginTop:5}}>Est. Cost: {results.resources.estimatedCost}</div>
                </div>
              )}

              {results.hospital?.primary && (
                <div className="rblock">
                  <h4>🏥 Hospital Recommendation</h4>
                  {["primary","secondary","tertiary"].map((k,i)=> results.hospital[k] && (
                    <div key={k} style={{display:"flex",justifyContent:"space-between",marginBottom:8,paddingBottom:8,borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                      <div>
                        <div style={{fontSize:13,fontWeight:600}}>{results.hospital[k].name}</div>
                        <div style={{fontSize:11,color:"rgba(224,230,240,.4)"}}>{results.hospital[k].specialization} • {results.hospital[k].distance} • {results.hospital[k].bedAvailability} beds</div>
                        <div style={{fontSize:10,color:"rgba(224,230,240,.3)"}}>{results.hospital[k].contact}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontFamily:"'Orbitron',monospace",color:i===0?SUCCESS:NEON,fontSize:13}}>{results.hospital[k].travelTime}</div>
                        {i===0 && <span className="tag">PRIMARY</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {results.decision && (
                <div className="rblock">
                  <h4>🧠 Decision Support</h4>
                  {results.decision.immediateActions?.map((a,i)=>(
                    <div key={i} style={{display:"flex",gap:7,marginBottom:5,fontSize:12}}>
                      <span style={{color:NEON,flexShrink:0}}>{i+1}.</span><span>{a}</span>
                    </div>
                  ))}
                  {results.decision.explanation && (
                    <div style={{marginTop:10,padding:"8px 10px",background:"rgba(124,58,237,.08)",border:"1px solid rgba(124,58,237,.2)",borderRadius:6}}>
                      <div style={{fontSize:10,color:"#a78bfa",marginBottom:3}}>AI DECISION EXPLANATION</div>
                      <div style={{fontSize:12,color:"rgba(224,230,240,.7)"}}>{results.decision.explanation}</div>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <div style={{textAlign:"center",padding:"60px 0",opacity:.35}}>
              <div style={{fontSize:48,marginBottom:10}}>🤖</div>
              <div style={{fontFamily:"monospace",fontSize:11,letterSpacing:2,color:NEON}}>AWAITING EMERGENCY INPUT</div>
              <div style={{fontSize:11,marginTop:6}}>Submit a report to activate all 7 AI agents</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// AGENT HUB (Collaboration View + Decision Tree)
// ============================================================
function AgentsTab({agentStates, loading, results}) {
  const doneCount = agentStates.filter(a=>a.status==="done").length;
  const activeAgent = agentStates.find(a=>a.status==="running");

  // Collect any debug errors returned by agents
  const errors = agentStates
    .filter(a => a.result && a.result._debugError)
    .map(a => ({ name: a.name, msg: a.result._debugError }));

  return (
    <div>
      <Sec>Multi-Agent Collaboration Hub</Sec>

      {errors.length > 0 && (
        <div className="glass" style={{padding:14,marginBottom:18,border:"1px solid rgba(255,71,87,.4)",background:"rgba(255,71,87,.06)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
            <span style={{fontSize:16}}>⚠️</span>
            <span style={{color:DANGER,fontWeight:600,fontSize:13}}>AI API Error — agents ran but returned no data</span>
          </div>
          {errors.map((e,i)=>(
            <div key={i} style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4,paddingLeft:24}}>
              <strong style={{color:WARN}}>{e.name}:</strong> {e.msg}
            </div>
          ))}
          <div style={{fontSize:11,color:"rgba(224,230,240,.4)",marginTop:8,paddingLeft:24}}>
            Press F12 → Console tab for full details. Most common fix: open <code style={{color:NEON}}>frontend/index.html</code> and check your <code style={{color:NEON}}>window.OPENROUTER_API_KEY</code> value.
          </div>
        </div>
      )}

      {(loading || doneCount > 0) && (
        <div className="glass-neon" style={{padding:14,marginBottom:18,display:"flex",alignItems:"center",gap:12}}>
          <div className="live-dot" />
          <span style={{color:NEON,fontSize:12}}>
            {activeAgent ? `${activeAgent.name} is processing emergency data...` : doneCount===7 ? "All agents complete — emergency processed." : "Initializing agent network..."}
          </span>
          <span style={{marginLeft:"auto",fontFamily:"'Orbitron',monospace",fontSize:11,color:"rgba(224,230,240,.35)"}}>
            {doneCount}/7 complete
          </span>
        </div>
      )}

      {/* Agent Grid */}
      <div className="g7" style={{marginBottom:24}}>
        {agentStates.map((a) => (
          <div key={a.id} className={`agent-card ${a.status}`}>
            <span className="a-icon">{a.icon}</span>
            <div className="a-name">{a.name}</div>
            <div className="a-role">{a.role}</div>
            <span className={`a-status ${a.status}`}>
              {a.status==="idle"?"Standby":a.status==="running"?"Processing...":"Complete ✓"}
            </span>
          </div>
        ))}
      </div>

      {/* Flow Diagram */}
      <div className="glass" style={{padding:18,marginBottom:18}}>
        <Sec>Agent Collaboration Flow</Sec>
        <div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"wrap",justifyContent:"center"}}>
          {agentStates.map((a,i)=>(
            <div key={a.id} style={{display:"flex",alignItems:"center",gap:4}}>
              <div className={`flow-node ${a.status}`} style={{minWidth:90}}>
                <div style={{fontSize:16,marginBottom:3}}>{a.icon}</div>
                <div style={{fontSize:10,fontWeight:600}}>{a.name}</div>
                <div style={{fontSize:9,color:"rgba(224,230,240,.35)",marginTop:2}}>{a.role}</div>
              </div>
              {i < agentStates.length-1 && <div className="flow-arrow">→</div>}
            </div>
          ))}
        </div>
        <div style={{marginTop:12,display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap"}}>
          {[["Standby","rgba(255,255,255,.06)","rgba(224,230,240,.3)"],["Running","rgba(0,212,255,.15)","#00d4ff"],["Complete","rgba(46,213,115,.12)","#2ed573"]].map(([l,bg,c])=>(
            <div key={l} style={{display:"flex",alignItems:"center",gap:6,fontSize:11,color:"rgba(224,230,240,.5)"}}>
              <div style={{width:10,height:10,borderRadius:3,background:bg,border:`1px solid ${c}`}}/>
              {l}
            </div>
          ))}
        </div>
      </div>

      {/* AI Decision Tree */}
      {results?.analysis?.decisionTree && (
        <div className="glass" style={{padding:18,marginBottom:18}}>
          <Sec>AI Decision Tree</Sec>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
            <div className="tree-node root" style={{minWidth:200,textAlign:"center"}}>
              <div style={{fontSize:11,fontWeight:600,color:NEON}}>🔍 {results.analysis.decisionTree.root}</div>
              <div style={{fontSize:10,color:"rgba(224,230,240,.5)",marginTop:3}}>{results.analysis.category}</div>
            </div>
            <div style={{color:"rgba(224,230,240,.2)"}}>↓</div>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center"}}>
              {results.analysis.decisionTree.branches?.map((b,i)=>(
                <div key={i} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                  <div className="tree-node branch" style={{minWidth:140,textAlign:"center"}}>
                    <div style={{fontSize:10,color:"#a78bfa",marginBottom:3}}>IF: {b.condition}</div>
                  </div>
                  <div style={{color:"rgba(224,230,240,.2)"}}>↓</div>
                  <div className="tree-node leaf" style={{minWidth:140,textAlign:"center"}}>
                    <div style={{fontSize:10,color:SUCCESS}}>→ {b.outcome}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Agent Outputs Grid */}
      {results && (
        <div>
          <Sec>Agent Output Report</Sec>
          <div className="g2">
            {results.prediction && (
              <div className="glass" style={{padding:16}}>
                <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginBottom:8}}>📊 PREDICTION AGENT</div>
                <div style={{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"}}>
                  {[["Now",results.prediction.currentStatus],["24h",results.prediction["24hrForecast"]],["72h",results.prediction["72hrForecast"]]].map(([t,v])=>(
                    <div key={t} style={{textAlign:"center",flex:1}}>
                      <div style={{fontSize:9,color:"rgba(224,230,240,.35)",marginBottom:3}}>{t}</div>
                      <Badge level={v} />
                    </div>
                  ))}
                </div>
                {results.prediction.hourlyTrend && (
                  <svg viewBox="0 0 200 60" width="100%" style={{display:"block",margin:"8px 0"}}>
                    {results.prediction.hourlyTrend.map((v,i)=>{
                      const max=Math.max(...results.prediction.hourlyTrend);
                      const x=(i/(results.prediction.hourlyTrend.length-1))*190+5;
                      const y=55-(v/max)*50;
                      return i===0?null:<line key={i} x1={(i-1)/(results.prediction.hourlyTrend.length-1)*190+5} y1={55-(results.prediction.hourlyTrend[i-1]/max)*50} x2={x} y2={y} stroke={NEON} strokeWidth="1.5" strokeLinecap="round"/>;
                    })}
                    {results.prediction.hourlyTrend.map((v,i)=>{
                      const max=Math.max(...results.prediction.hourlyTrend);
                      const x=(i/(results.prediction.hourlyTrend.length-1))*190+5;
                      const y=55-(v/max)*50;
                      return <circle key={i} cx={x} cy={y} r="3" fill={NEON}/>;
                    })}
                  </svg>
                )}
                <div style={{fontSize:11,color:"rgba(224,230,240,.4)"}}>Key factors: {results.prediction.keyFactors?.join(", ")}</div>
              </div>
            )}

            {results.analytics && (
              <div className="glass" style={{padding:16}}>
                <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginBottom:8}}>📈 ANALYTICS AGENT</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                  {[["Pattern",results.analytics.incidentPattern],["Trend",results.analytics.riskTrend],["Response",results.analytics.avgResponseTime],["Resolution",results.analytics.resolutionRate]].map(([l,v])=>(
                    <div key={l} style={{background:"rgba(255,255,255,.03)",borderRadius:6,padding:"8px 10px"}}>
                      <div style={{fontSize:9,color:"rgba(224,230,240,.35)"}}>{l}</div>
                      <div style={{fontSize:12,fontWeight:600,color:NEON}}>{v||"-"}</div>
                    </div>
                  ))}
                </div>
                {results.analytics.keyInsight && (
                  <div style={{fontSize:11,color:"rgba(224,230,240,.6)",padding:"8px 10px",background:"rgba(124,58,237,.08)",borderRadius:6,borderLeft:`2px solid ${NEON2}`}}>
                    💡 {results.analytics.keyInsight}
                  </div>
                )}
              </div>
            )}

            {results.decision && (
              <div className="glass" style={{padding:16}}>
                <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginBottom:8}}>🧠 DECISION AGENT</div>
                <div style={{marginBottom:8}}>
                  <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginBottom:4}}>EVACUATION PLAN</div>
                  <p style={{fontSize:12,lineHeight:1.5}}>{results.decision.evacuationPlan}</p>
                </div>
                <div style={{marginBottom:8}}>
                  <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginBottom:4}}>COMMAND CENTER</div>
                  <div style={{fontSize:12,color:NEON}}>📍 {results.decision.commandCenter}</div>
                </div>
                {results.decision.safetyMeasures?.map((m,i)=>(
                  <div key={i} style={{fontSize:11,color:"rgba(224,230,240,.65)",marginBottom:3}}>▸ {m}</div>
                ))}
              </div>
            )}

            {results.hospital && (
              <div className="glass" style={{padding:16}}>
                <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginBottom:8}}>🏥 HOSPITAL AGENT</div>
                {["primary","secondary","tertiary"].map((k,i)=> results.hospital[k] && (
                  <div key={k} style={{display:"flex",justifyContent:"space-between",marginBottom:8,paddingBottom:8,borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                    <div>
                      <div style={{fontSize:12,fontWeight:500}}>{results.hospital[k].name}</div>
                      <div style={{fontSize:10,color:"rgba(224,230,240,.35)"}}>{results.hospital[k].specialization} • {results.hospital[k].distance}</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontFamily:"'Orbitron',monospace",color:i===0?SUCCESS:NEON,fontSize:12}}>{results.hospital[k].travelTime}</div>
                      <div style={{fontSize:9,color:"rgba(224,230,240,.3)"}}>{results.hospital[k].bedAvailability} beds</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {!results && !loading && (
        <div style={{textAlign:"center",padding:"40px 0",opacity:.35}}>
          <div style={{fontSize:48,marginBottom:10}}>🤖</div>
          <div style={{fontFamily:"monospace",fontSize:11,letterSpacing:2,color:NEON}}>ALL AGENTS ON STANDBY</div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// INCIDENT MAP
// ============================================================
function MapTab({incidents}) {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <Sec>Incident Heatmap — Hyderabad Metropolitan Area</Sec>
      <div className="map-svg-wrap" style={{marginBottom:14}}>
        <svg viewBox="0 0 680 380" width="100%" style={{display:"block"}}>
          <defs>
            <radialGradient id="hr" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ff4757" stopOpacity=".55"/><stop offset="100%" stopColor="#ff4757" stopOpacity="0"/></radialGradient>
            <radialGradient id="ha" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffa502" stopOpacity=".5"/><stop offset="100%" stopColor="#ffa502" stopOpacity="0"/></radialGradient>
            <radialGradient id="hb" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#00d4ff" stopOpacity=".4"/><stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/></radialGradient>
          </defs>
          {/* Grid */}
          {Array.from({length:14}).map((_,i)=><line key={`v${i}`} x1={i*50} y1={0} x2={i*50} y2={380} stroke="rgba(0,212,255,.05)" strokeWidth="1"/>)}
          {Array.from({length:9}).map((_,i)=><line key={`h${i}`} x1={0} y1={i*50} x2={680} y2={i*50} stroke="rgba(0,212,255,.05)" strokeWidth="1"/>)}
          {/* Roads */}
          <path d="M 70 190 L 610 190" stroke="rgba(255,255,255,.08)" strokeWidth="8" strokeLinecap="round"/>
          <path d="M 340 55 L 340 325" stroke="rgba(255,255,255,.08)" strokeWidth="8" strokeLinecap="round"/>
          <path d="M 120 95 L 560 285" stroke="rgba(255,255,255,.05)" strokeWidth="4"/>
          <path d="M 560 95 L 120 285" stroke="rgba(255,255,255,.04)" strokeWidth="3"/>
          {/* Heat zones */}
          <ellipse cx="255" cy="175" rx="80" ry="60" fill="url(#hr)"/>
          <ellipse cx="415" cy="130" rx="65" ry="50" fill="url(#ha)"/>
          <ellipse cx="310" cy="250" rx="55" ry="45" fill="url(#hr)"/>
          <ellipse cx="475" cy="205" rx="70" ry="55" fill="url(#hb)"/>
          <ellipse cx="170" cy="155" rx="50" ry="40" fill="url(#ha)"/>
          {/* Markers */}
          {[...SAMPLE_INCIDENTS, ...incidents].map((m,i)=>(
            <g key={i} style={{cursor:"pointer"}} onClick={()=>setSelected(selected?.id===m.id?null:m)}>
              <circle cx={m.x} cy={m.y} r={selected?.id===m.id?28:22} fill={m.color} fillOpacity=".15" style={{transition:"r .2s"}}/>
              <circle cx={m.x} cy={m.y} r={selected?.id===m.id?12:9} fill={m.color} fillOpacity=".35"/>
              <circle cx={m.x} cy={m.y} r={selected?.id===m.id?6:4.5} fill={m.color}/>
              <text x={m.x} y={m.y-20} textAnchor="middle" fill={m.color} fontSize="9" fontFamily="Inter">{m.label}</text>
            </g>
          ))}
          {/* Labels */}
          <text x="340" y="368" textAnchor="middle" fill="rgba(224,230,240,.12)" fontSize="11" fontFamily="Inter" letterSpacing="3">HYDERABAD METROPOLITAN AREA</text>
          <text x="648" y="38" textAnchor="middle" fill="rgba(0,212,255,.6)" fontSize="12" fontFamily="Inter" fontWeight="600">N ↑</text>
        </svg>

        {/* Map overlay */}
        <div style={{position:"absolute",top:10,left:10,background:"rgba(5,11,24,.92)",border:"1px solid rgba(0,212,255,.3)",borderRadius:8,padding:"10px 12px"}}>
          <div style={{fontSize:9,color:"rgba(224,230,240,.35)",marginBottom:5,letterSpacing:1}}>LEGEND</div>
          {[["#ff4757","Critical"],["#ffa502","High"],["#00d4ff","Medium"]].map(([c,l])=>(
            <div key={l} style={{display:"flex",alignItems:"center",gap:6,fontSize:10,color:"rgba(224,230,240,.6)",marginBottom:3}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:c}}/>{l}
            </div>
          ))}
        </div>

        {/* Selected popup */}
        {selected && (
          <div style={{position:"absolute",top:10,right:10,background:"rgba(5,11,24,.95)",border:`1px solid ${selected.color}55`,borderRadius:8,padding:"12px 14px",minWidth:160}}>
            <div style={{fontSize:12,fontWeight:600,color:selected.color,marginBottom:4}}>{selected.type}</div>
            <div style={{fontSize:11,color:"rgba(224,230,240,.6)",marginBottom:3}}>📍 {selected.label}</div>
            <Badge level={selected.risk} />
          </div>
        )}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:10}}>
        {SAMPLE_INCIDENTS.map(inc=>(
          <div key={inc.id} className="glass" style={{padding:12,borderLeft:`3px solid ${inc.color}`,cursor:"pointer"}} onClick={()=>setSelected(selected?.id===inc.id?null:inc)}>
            <div style={{fontSize:12,fontWeight:600,marginBottom:4}}>{inc.type}</div>
            <Badge level={inc.risk} />
            <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginTop:4}}>📍 {inc.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// ALERT CENTER
// ============================================================
function AlertsTab({alerts}) {
  const [filter, setFilter] = useState("All");
  const filtered = filter==="All" ? alerts : alerts.filter(a=>a.level===filter);
  return (
    <div>
      <Sec>Alert Center</Sec>
      <div className="g3">
        <StatCard label="🚨 Critical" value={alerts.filter(a=>a.level==="Critical").length} color="c-red" />
        <StatCard label="⚠️ High Priority" value={alerts.filter(a=>a.level==="High").length} color="c-amber" />
        <StatCard label="📡 Total Dispatched" value={alerts.length} color="c-blue" />
      </div>
      <div className="glass" style={{padding:16}}>
        <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
          {["All","Critical","High","Medium"].map(f=>(
            <button key={f} className={filter===f?"btn":"btn-g"} style={{fontSize:11,padding:"6px 14px"}} onClick={()=>setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="scroll">
          {filtered.length===0 && <div style={{textAlign:"center",padding:40,opacity:.4,fontSize:12}}>No alerts match this filter</div>}
          {filtered.map((a,i)=>(
            <div key={i} className={`alert-item ${a.level?.toLowerCase()||"medium"}`}>
              <div className="adot"/>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <span style={{fontWeight:600,fontSize:13}}>{a.target}</span>
                  <span style={{fontSize:10,color:"rgba(224,230,240,.3)"}}>{a.time}</span>
                </div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)"}}>{a.message}</div>
                {a.channel && <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginTop:3}}>via {a.channel}</div>}
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:5,alignItems:"flex-end",flexShrink:0}}>
                <Badge level={a.level} />
                <button className="btn-g" style={{fontSize:10,padding:"3px 8px"}}>ACK</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ANALYTICS CENTER
// ============================================================
function AnalyticsTab({results}) {
  const catData = results?.analytics?.categoryDistribution || {Fire:23,Flood:18,Medical:34,Accident:25};
  const total = Object.values(catData).reduce((a,b)=>a+b,0);
  const colors = {Fire:DANGER,Flood:NEON,Medical:SUCCESS,Accident:WARN,Crime:"#a29bfe"};
  const weekly = results?.analytics?.weeklyTrend || [12,19,8,24,18,31,14];
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const maxW = Math.max(...weekly);

  // Pie
  let cum=0;
  const slices = Object.entries(catData).map(([cat,val])=>{
    const pct=val/total;
    const start=cum*2*Math.PI-Math.PI/2;
    const end=(cum+pct)*2*Math.PI-Math.PI/2;
    cum+=pct;
    const r=55, cx=65, cy=65;
    const x1=cx+r*Math.cos(start), y1=cy+r*Math.sin(start);
    const x2=cx+r*Math.cos(end), y2=cy+r*Math.sin(end);
    return {cat,val,pct,x1,y1,x2,y2,large:pct>.5?1:0,color:colors[cat]||"#888"};
  });

  return (
    <div>
      <Sec>Analytics Center</Sec>
      <div className="g4">
        <StatCard label="⏱️ Avg Response" value="8.4m" sub="Target: 10m" color="c-green" />
        <StatCard label="✅ Resolution Rate" value="87%" sub="This month" color="c-blue" />
        <StatCard label="📈 Peak Hour" value="2-4 PM" sub="Daily pattern" color="c-amber" />
        <StatCard label="🔥 Hotspot Zone" value={results?.analytics?.hotspotZone||"Central"} sub="Zone analysis" color="c-red" />
      </div>

      <div className="g2">
        <div className="glass" style={{padding:18}}>
          <Sec>Category Distribution</Sec>
          <div style={{display:"flex",alignItems:"center",gap:18}}>
            <svg viewBox="0 0 130 130" width={130} height={130} className="pie-svg">
              {slices.map((s,i)=>(
                <path key={i} d={`M 65 65 L ${s.x1} ${s.y1} A 55 55 0 ${s.large} 1 ${s.x2} ${s.y2} Z`} fill={s.color} fillOpacity=".85" stroke="#050b18" strokeWidth="2"/>
              ))}
              <circle cx="65" cy="65" r="32" fill="#050b18"/>
              <text x="65" y="62" textAnchor="middle" fill={NEON} fontSize="14" fontFamily="Orbitron" fontWeight="700">{total}</text>
              <text x="65" y="74" textAnchor="middle" fill="rgba(224,230,240,.3)" fontSize="9" fontFamily="Inter">incidents</text>
            </svg>
            <div style={{flex:1}}>
              {Object.entries(catData).map(([cat,val])=>(
                <div key={cat} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7,fontSize:12}}>
                  <div style={{width:10,height:10,borderRadius:2,background:colors[cat]||"#888",flexShrink:0}}/>
                  <span style={{flex:1,color:"rgba(224,230,240,.7)"}}>{cat}</span>
                  <span style={{fontWeight:600}}>{val}</span>
                  <span style={{color:"rgba(224,230,240,.3)",fontSize:10}}>{Math.round(val/total*100)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass" style={{padding:18}}>
          <Sec>7-Day Incident Trend</Sec>
          <svg viewBox="0 0 280 140" width="100%" style={{overflow:"visible"}}>
            {[0,.25,.5,.75,1].map((v,i)=><line key={i} x1="15" y1={130-v*110} x2="265" y2={130-v*110} stroke="rgba(255,255,255,.04)" strokeWidth="1"/>)}
            {/* Area fill */}
            <path d={`M 15,130 ${weekly.map((v,i)=>`L ${(i/6)*250+15},${130-(v/maxW)*110}`).join(" ")} L 265,130 Z`} fill={NEON} fillOpacity=".06"/>
            <polyline points={weekly.map((v,i)=>`${(i/6)*250+15},${130-(v/maxW)*110}`).join(" ")} fill="none" stroke={NEON} strokeWidth="2" strokeLinejoin="round"/>
            {weekly.map((v,i)=>{
              const x=(i/6)*250+15, y=130-(v/maxW)*110;
              return <g key={i}>
                <circle cx={x} cy={y} r="4" fill={NEON}/>
                <text x={x} y={y-9} textAnchor="middle" fill={NEON} fontSize="9">{v}</text>
                <text x={x} y={144} textAnchor="middle" fill="rgba(224,230,240,.3)" fontSize="9">{days[i]}</text>
              </g>;
            })}
          </svg>
        </div>
      </div>

      {/* Bar chart */}
      <div className="glass" style={{padding:18,marginBottom:16}}>
        <Sec>Category Frequency (Bar Chart)</Sec>
        {Object.entries(catData).map(([cat,val])=>(
          <div key={cat} className="bar-row">
            <div className="bar-lbl">{cat}</div>
            <div className="bar-track">
              <div className="bar-fill" style={{width:`${Math.round(val/total*100)}%`, background:`linear-gradient(90deg,${colors[cat]||"#888"},${colors[cat]||"#888"}88)`}}>{val}</div>
            </div>
            <div className="bar-val">{Math.round(val/total*100)}%</div>
          </div>
        ))}
      </div>

      {results?.analytics?.recommendations && (
        <div className="glass" style={{padding:18}}>
          <Sec>AI Insights</Sec>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12}}>
            {results.analytics.recommendations.map((r,i)=>(
              <div key={i} style={{background:"rgba(255,255,255,.03)",borderRadius:8,padding:14,borderLeft:`3px solid ${NEON}`}}>
                <div style={{fontSize:11,color:NEON,marginBottom:4}}>INSIGHT {i+1}</div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.8)"}}>{r}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// AI INSIGHTS CENTER
// ============================================================
function InsightsTab({results}) {
  return (
    <div>
      <Sec>AI Insights Center</Sec>
      {!results ? (
        <div style={{textAlign:"center",padding:"60px 0",opacity:.35}}>
          <div style={{fontSize:48,marginBottom:10}}>💡</div>
          <div style={{fontFamily:"monospace",fontSize:11,letterSpacing:2,color:NEON}}>NO ACTIVE ANALYSIS</div>
          <div style={{fontSize:11,marginTop:6}}>Submit an emergency to generate AI insights</div>
        </div>
      ) : (
        <>
          <div className="g3" style={{marginBottom:16}}>
            {results.prediction && (
              <div className="glass" style={{padding:16,borderLeft:`3px solid ${NEON}`}}>
                <div style={{fontSize:11,color:NEON,marginBottom:8,fontWeight:600}}>📊 RISK PREDICTION</div>
                <div style={{marginBottom:6}}><Badge level={results.prediction.currentStatus}/></div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4}}>Spread Risk: <span style={{color:results.prediction.spreadRisk==="High"?DANGER:results.prediction.spreadRisk==="Medium"?WARN:SUCCESS}}>{results.prediction.spreadRisk}</span></div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4}}>Casualty Risk: <span style={{color:WARN}}>{results.prediction.casualtyRisk}</span></div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)"}}>Economic Impact: <span style={{color:NEON2}}>{results.prediction.economicImpact}</span></div>
              </div>
            )}
            {results.analytics && (
              <div className="glass" style={{padding:16,borderLeft:`3px solid ${WARN}`}}>
                <div style={{fontSize:11,color:WARN,marginBottom:8,fontWeight:600}}>📈 KEY TRENDS</div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4}}>Pattern: <span style={{color:NEON}}>{results.analytics.incidentPattern}</span></div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4}}>Risk Trend: <span style={{color:results.analytics.riskTrend==="Increasing"?DANGER:results.analytics.riskTrend==="Decreasing"?SUCCESS:NEON}}>{results.analytics.riskTrend}</span></div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4}}>Hotspot: <span style={{color:DANGER}}>{results.analytics.hotspotZone}</span></div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)"}}>Similar in 24h: <span style={{color:WARN}}>{results.analytics.similarIncidents24h}</span></div>
              </div>
            )}
            {results.decision && (
              <div className="glass" style={{padding:16,borderLeft:`3px solid ${SUCCESS}`}}>
                <div style={{fontSize:11,color:SUCCESS,marginBottom:8,fontWeight:600}}>🧠 DECISION INTELLIGENCE</div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4}}>Response Time: <span style={{color:SUCCESS}}>{results.decision.estimatedResponseTime}</span></div>
                <div style={{fontSize:12,color:"rgba(224,230,240,.7)",marginBottom:4}}>Command Center:</div>
                <div style={{fontSize:11,color:NEON}}>📍 {results.decision.commandCenter}</div>
                <div style={{marginTop:8}}>
                  <div style={{fontSize:10,color:"rgba(224,230,240,.35)",marginBottom:3}}>COMM PLAN</div>
                  <div style={{fontSize:11,color:"rgba(224,230,240,.6)"}}>{results.decision.communicationPlan}</div>
                </div>
              </div>
            )}
          </div>

          {/* Decision Explanation Panel */}
          {results.decision?.explanation && (
            <div className="glass" style={{padding:18,marginBottom:16,borderLeft:`4px solid ${NEON2}`}}>
              <Sec>Decision Explanation Panel</Sec>
              <p style={{fontSize:14,color:"rgba(224,230,240,.85)",lineHeight:1.7,marginBottom:12}}>{results.decision.explanation}</p>
              <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                {results.decision.immediateActions?.map((a,i)=>(
                  <div key={i} style={{background:"rgba(0,212,255,.06)",border:"1px solid rgba(0,212,255,.15)",borderRadius:8,padding:"8px 12px",fontSize:12,flex:"1 1 180px"}}>
                    <span style={{color:NEON,marginRight:6}}>{i+1}.</span>{a}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Risks */}
          {results.analysis?.immediateThreats && (
            <div className="glass" style={{padding:18,marginBottom:16}}>
              <Sec>Key Risks Identified</Sec>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                {results.analysis.immediateThreats.map((t,i)=>(
                  <div key={i} style={{background:"rgba(255,71,87,.08)",border:"1px solid rgba(255,71,87,.2)",borderRadius:8,padding:"10px 14px",flex:"1 1 160px"}}>
                    <div style={{fontSize:16,marginBottom:4}}>⚡</div>
                    <div style={{fontSize:12,color:DANGER}}>{t}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {results.analytics?.recommendations && (
            <div className="glass" style={{padding:18}}>
              <Sec>AI Recommendations</Sec>
              {results.analytics.recommendations.map((r,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                  <div style={{width:24,height:24,borderRadius:"50%",background:"rgba(0,212,255,.1)",border:"1px solid rgba(0,212,255,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:NEON,flexShrink:0,fontFamily:"'Orbitron',monospace",fontWeight:700}}>{i+1}</div>
                  <div style={{fontSize:13,color:"rgba(224,230,240,.8)",lineHeight:1.5}}>{r}</div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ============================================================
// RESOURCE SIMULATOR
// ============================================================
function SimulatorTab() {
  const [scenario, setScenario] = useState("Fire");
  const [severity, setSeverity] = useState(5);
  const [area, setArea] = useState(3);
  const [popDensity, setPopDensity] = useState(5);

  const calc = () => {
    const base = {
      Fire:     {amb:2,fire:3,police:4,med:2,rescue:1},
      Flood:    {amb:3,fire:1,police:3,med:3,rescue:4},
      Accident: {amb:4,fire:1,police:5,med:3,rescue:1},
      Medical:  {amb:6,fire:0,police:2,med:5,rescue:0},
      Earthquake:{amb:4,fire:2,police:4,med:4,rescue:5},
      Chemical: {amb:3,fire:2,police:5,med:4,rescue:2},
    };
    const b = base[scenario] || base.Fire;
    const mult = (severity/5)*(area/5*0.5+0.5)*(popDensity/5*0.5+0.5);
    return {
      amb: Math.round(b.amb*mult)+1,
      fire: Math.round(b.fire*mult),
      police: Math.round(b.police*mult)+1,
      med: Math.round(b.med*mult)+1,
      rescue: Math.round(b.rescue*mult),
      cost: Math.round((b.amb*mult+b.fire*mult+b.police*mult)*15000),
      eta: Math.round(4+area*1.5+severity*0.5),
    };
  };
  const r = calc();

  return (
    <div>
      <Sec>Resource Simulator — Emergency Digital Twin</Sec>
      <div className="g2">
        <div>
          <div className="glass" style={{padding:18,marginBottom:14}}>
            <Sec>Scenario Configuration</Sec>

            <div style={{marginBottom:16}}>
              <div style={{fontSize:11,color:"rgba(224,230,240,.4)",marginBottom:8}}>EMERGENCY TYPE</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {["Fire","Flood","Accident","Medical","Earthquake","Chemical"].map(s=>(
                  <button key={s} className={scenario===s?"btn":"btn-g"} style={{fontSize:12,padding:"7px 14px"}} onClick={()=>setScenario(s)}>
                    {s==="Fire"?"🔥":s==="Flood"?"🌊":s==="Accident"?"🚗":s==="Medical"?"🏥":s==="Earthquake"?"🌍":"☢️"} {s}
                  </button>
                ))}
              </div>
            </div>

            {[
              ["SEVERITY LEVEL",severity,setSeverity,"Low","Critical"],
              ["AFFECTED AREA (km²)",area,setArea,"1 km²","10 km²"],
              ["POPULATION DENSITY",popDensity,setPopDensity,"Rural","Urban"],
            ].map(([lbl,val,setter,lo,hi])=>(
              <div key={lbl} style={{marginBottom:16}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <span style={{fontSize:11,color:"rgba(224,230,240,.4)"}}>{lbl}</span>
                  <span style={{fontFamily:"'Orbitron',monospace",fontSize:12,color:NEON}}>{val}/10</span>
                </div>
                <input type="range" min={1} max={10} step={1} value={val} className="sim-slider" onChange={e=>setter(Number(e.target.value))} style={{width:"100%"}}/>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:"rgba(224,230,240,.25)",marginTop:3}}>
                  <span>{lo}</span><span>{hi}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="glass" style={{padding:16}}>
            <Sec>Digital Twin Visualization</Sec>
            <svg viewBox="0 0 260 120" width="100%">
              {/* Building/scene */}
              <rect x="100" y="30" width="60" height="80" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.15)" strokeWidth="1" rx="2"/>
              {scenario==="Fire" && <>
                <rect x="100" y="30" width="60" height="30" fill="rgba(255,71,87,.2)" stroke="rgba(255,71,87,.4)" strokeWidth="1" rx="2"/>
                {[110,130,150].map(x=><ellipse key={x} cx={x} cy={25} rx={6} ry={10} fill="#ffa502" fillOpacity=".7" style={{animation:"wave 1s ease infinite",animationDelay:`${x*0.05}s`}}/>)}
              </>}
              {scenario==="Flood" && <rect x="60" y="90" width="140" height="20" fill="rgba(0,212,255,.3)" stroke={NEON} strokeWidth="1"/>}
              {/* Resource units */}
              {Array.from({length:Math.min(r.amb,4)}).map((_,i)=><g key={i}><rect x={10+i*18} y={95} width={14} height={10} fill="rgba(255,71,87,.4)" stroke={DANGER} strokeWidth="1" rx="2"/><text x={17+i*18} y={103} textAnchor="middle" fill={DANGER} fontSize="7">🚑</text></g>)}
              {Array.from({length:Math.min(r.fire,3)}).map((_,i)=><g key={i}><rect x={10+i*18} y={78} width={14} height={10} fill="rgba(255,165,2,.3)" stroke={WARN} strokeWidth="1" rx="2"/><text x={17+i*18} y={86} textAnchor="middle" fill={WARN} fontSize="7">🚒</text></g>)}
              {Array.from({length:Math.min(r.police,3)}).map((_,i)=><g key={i}><rect x={10+i*18} y={61} width={14} height={10} fill="rgba(0,212,255,.2)" stroke={NEON} strokeWidth="1" rx="2"/><text x={17+i*18} y={69} textAnchor="middle" fill={NEON} fontSize="7">🚔</text></g>)}
              {/* Labels */}
              <text x="130" y="120" textAnchor="middle" fill="rgba(224,230,240,.2)" fontSize="8">INCIDENT SCENE</text>
              <text x="30" y="55" textAnchor="middle" fill="rgba(224,230,240,.2)" fontSize="8" transform="rotate(-90,30,55)">RESOURCES</text>
            </svg>
          </div>
        </div>

        <div>
          <div className="glass" style={{padding:18,marginBottom:14}}>
            <Sec>Simulated Resource Requirements</Sec>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              {[["🚑","Ambulances",r.amb,DANGER],["🚒","Fire Trucks",r.fire,WARN],["🚔","Police Units",r.police,NEON],["👨‍⚕️","Med Teams",r.med,SUCCESS],["🪂","Rescue Teams",r.rescue,NEON2],["👥","Total Personnel",Math.round((r.amb*4)+(r.fire*6)+(r.police*3)+(r.med*5)+(r.rescue*4)),GOLD]].map(([icon,lbl,val,col])=>(
                <div key={lbl} style={{textAlign:"center",background:"rgba(255,255,255,.03)",borderRadius:8,padding:"12px 8px",border:`1px solid ${col}22`}}>
                  <div style={{fontSize:20}}>{icon}</div>
                  <div style={{fontFamily:"'Orbitron',monospace",color:col,fontSize:22,fontWeight:700,margin:"4px 0"}}>{val}</div>
                  <div style={{fontSize:10,color:"rgba(224,230,240,.35)"}}>{lbl}</div>
                </div>
              ))}
            </div>

            <div style={{background:"rgba(0,0,0,.2)",borderRadius:8,padding:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{fontSize:12,color:"rgba(224,230,240,.5)"}}>Estimated Cost</span>
                <span style={{fontFamily:"'Orbitron',monospace",color:GOLD,fontSize:14}}>₹{(r.cost*83).toLocaleString()}</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{fontSize:12,color:"rgba(224,230,240,.5)"}}>Response ETA</span>
                <span style={{fontFamily:"'Orbitron',monospace",color:SUCCESS,fontSize:14}}>{r.eta} min</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <span style={{fontSize:12,color:"rgba(224,230,240,.5)"}}>Coverage Radius</span>
                <span style={{fontFamily:"'Orbitron',monospace",color:NEON,fontSize:14}}>{area} km²</span>
              </div>
            </div>
          </div>

          <div className="glass" style={{padding:18}}>
            <Sec>Resource Load Chart</Sec>
            {[["Ambulances",r.amb,12,DANGER],["Fire Trucks",r.fire,8,WARN],["Police Units",r.police,15,NEON],["Med Teams",r.med,10,SUCCESS],["Rescue Teams",r.rescue,8,NEON2]].map(([lbl,val,max,col])=>(
              <div key={lbl} className="bar-row">
                <div className="bar-lbl" style={{width:80}}>{lbl}</div>
                <div className="bar-track">
                  <div className="bar-fill" style={{width:`${Math.min(val/max*100,100)}%`,background:`linear-gradient(90deg,${col},${col}88)`}}>{val}</div>
                </div>
                <div className="bar-val">{Math.round(val/max*100)}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// INCIDENT TIMELINE
// ============================================================
function TimelineTab({history}) {
  return (
    <div>
      <Sec>Incident Timeline</Sec>
      <div className="glass" style={{padding:18}}>
        <div className="scroll" style={{maxHeight:600,paddingRight:8}}>
          {history.length === 0 && (
            <div style={{textAlign:"center",padding:40,opacity:.35,fontSize:12}}>No incidents recorded yet</div>
          )}
          {history.map((h,i)=>(
            <div key={h.id} className="timeline-item">
              <div style={{position:"relative",width:10,flexShrink:0}}>
                <div className="timeline-dot" style={{background:h.risk==="Critical"?DANGER:h.risk==="High"?WARN:NEON}} />
                {i<history.length-1 && <div className="timeline-line"/>}
              </div>
              <div style={{flex:1,paddingBottom:16}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500,marginBottom:2}}>{h.message}</div>
                    <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                      <span style={{fontSize:11,color:"rgba(224,230,240,.4)"}}>{h.category}</span>
                      <span style={{fontSize:10,color:"rgba(224,230,240,.3)"}}>•</span>
                      <span style={{fontSize:11,color:"rgba(224,230,240,.4)"}}>{h.location||"Hyderabad"}</span>
                    </div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,flexShrink:0,marginLeft:10}}>
                    <Badge level={h.risk} />
                    <span style={{fontSize:11,color:"rgba(224,230,240,.35)"}}>{h.time}</span>
                  </div>
                </div>
                <div style={{display:"flex",gap:8,alignItems:"center"}}>
                  <span style={{fontSize:10,padding:"2px 9px",borderRadius:20,background:h.status==="Resolved"?"rgba(46,213,115,.12)":"rgba(255,71,87,.12)",color:h.status==="Resolved"?SUCCESS:DANGER}}>{h.status}</span>
                  {h.category && <span className="tag">{h.category}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function RescueMindAI() {
  const [tab, setTab] = useState("dashboard");
  const [input, setInput] = useState("");
  const [location, setLocation] = useState("Hyderabad, Telangana");
  const [lang, setLang] = useState("en");
  const [loading, setLoading] = useState(false);
  const [agentStates, setAgentStates] = useState(AGENTS.map(a=>({...a,status:"idle",result:null})));
  const [results, setResults] = useState(null);
  const [liveTime, setLiveTime] = useState(new Date().toLocaleTimeString());
  const [mapIncidents, setMapIncidents] = useState([]);

  const [history, setHistory] = useState([
    {id:1, message:"Fire reported near Ameerpet metro", category:"Fire", risk:"High", time:"10:24 AM", location:"Ameerpet", status:"Resolved"},
    {id:2, message:"Road accident on NH-44 near Shamirpet", category:"Road Accident", risk:"Critical", time:"09:11 AM", location:"Shamirpet", status:"Active"},
    {id:3, message:"Medical emergency — cardiac arrest at market", category:"Medical Emergency", risk:"Critical", time:"08:45 AM", location:"LB Nagar", status:"Active"},
    {id:4, message:"Chemical smell reported in Patancheru MIDC", category:"Chemical Leak", risk:"High", time:"Yesterday", location:"Patancheru", status:"Resolved"},
  ]);

  const [alerts, setAlerts] = useState([
    {target:"Fire Department", level:"Critical", message:"Structural fire at Industrial Area — Deploy 3 units immediately", time:"10:42 AM", channel:"Radio"},
    {target:"Police Control Room", level:"High", message:"Traffic diversion required on NH-44 — Major accident site", time:"09:15 AM", channel:"Radio"},
    {target:"GHMC Disaster Cell", level:"Medium", message:"Flood risk elevated in low-lying areas — Prepare resources", time:"08:30 AM", channel:"SMS"},
  ]);

  const [stats, setStats] = useState({total:247, active:14, critical:12, high:38, medium:89, low:108, alertsSent:743});

  // Live clock + auto-refresh
  useEffect(() => {
    const t = setInterval(()=>setLiveTime(new Date().toLocaleTimeString()), 1000);
    return ()=>clearInterval(t);
  }, []);

  const resetAgents = () => setAgentStates(AGENTS.map(a=>({...a,status:"idle",result:null})));

  const setAgentStatus = (idx, status, result=null) => {
    setAgentStates(prev=>prev.map((a,i)=>i===idx?{...a,status,result}:a));
  };

  const runAgent = async (idx, key, ctx) => {
    setAgentStatus(idx,"running");
    const res = await callClaude(PROMPTS[key], ctx);
    setAgentStatus(idx,"done",res);
    // Brief pause between agents — free OpenRouter tier allows ~20 req/min.
    // This keeps us comfortably under that limit (≈8/min with 7 agents + buffer).
    await sleep(1500);
    return res;
  };

  const handleAnalyze = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setResults(null);
    resetAgents();
    setTab("agents");

    const ctx = `Emergency: ${input}\nLocation: ${location}`;
    const all = {};

    try {
      all.analysis  = await runAgent(0, "analysis",  ctx);
      const ctx2 = ctx + "\nAnalysis: " + JSON.stringify(all.analysis);
      all.prediction= await runAgent(2, "prediction", ctx2);
      all.resources = await runAgent(1, "resources",  ctx2);
      all.hospital  = await runAgent(3, "hospital",   ctx2);
      all.alerts    = await runAgent(4, "alerts",     ctx2);
      all.decision  = await runAgent(5, "decision",   ctx2);
      all.analytics = await runAgent(6, "analytics",  ctx2);
      setResults(all);

      // Update history
      const now = new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
      setHistory(prev=>[{id:prev.length+1, message:input.slice(0,70), category:all.analysis?.category||"Unknown", risk:all.analysis?.riskLevel||"Unknown", time:now, location, status:"Active"}, ...prev]);

      // Update stats
      setStats(prev=>({...prev, total:prev.total+1, active:prev.active+1,
        critical: all.analysis?.riskLevel==="Critical" ? prev.critical+1 : prev.critical,
        high: all.analysis?.riskLevel==="High" ? prev.high+1 : prev.high,
        alertsSent: prev.alertsSent+(all.alerts?.alerts?.length||0)*3
      }));

      // Add alerts
      if (all.alerts?.alerts) {
        setAlerts(prev=>[...all.alerts.alerts.map(a=>({...a,time:"Just now"})), ...prev]);
      }

      // Add map incident
      setMapIncidents(prev=>[...prev, {
        id:Date.now(), x:240+Math.random()*200, y:140+Math.random()*120,
        type:all.analysis?.category||"Unknown", risk:all.analysis?.riskLevel||"Medium",
        label:location.split(",")[0], color:all.analysis?.riskLevel==="Critical"?DANGER:all.analysis?.riskLevel==="High"?WARN:NEON
      }]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="rm">
        {/* HEADER */}
        <header className="rm-hdr">
          <div className="rm-logo">⚡ RESCUEMIND AI</div>
          <div className="rm-hdr-right">
            <select className="lang-sel" value={lang} onChange={e=>setLang(e.target.value)} title="Select language">
              {Object.entries(LANGS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select>
            <div className="pill"><div className="live-dot"/><span>LIVE</span></div>
            <div style={{fontFamily:"'Orbitron',monospace",fontSize:10,color:"rgba(224,230,240,.3)",letterSpacing:1}}>{liveTime}</div>
          </div>
        </header>

        {/* NAV */}
        <nav className="rm-nav">
          {TABS.map(t=>(
            <button key={t.id} className={`nav-btn ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}>
              {t.icon} {t.label}
            </button>
          ))}
        </nav>

        {/* CONTENT */}
        <main className="content">
          {tab==="dashboard" && <Dashboard stats={stats} alerts={alerts} history={history} input={input} setInput={setInput} onAnalyze={handleAnalyze} loading={loading} setTab={setTab}/>}
          {tab==="analyze"   && <AnalyzeTab input={input} setInput={setInput} location={location} setLocation={setLocation} onAnalyze={handleAnalyze} loading={loading} results={results} lang={lang}/>}
          {tab==="agents"    && <AgentsTab agentStates={agentStates} loading={loading} results={results}/>}
          {tab==="map"       && <MapTab incidents={mapIncidents}/>}
          {tab==="alerts"    && <AlertsTab alerts={alerts}/>}
          {tab==="analytics" && <AnalyticsTab results={results}/>}
          {tab==="insights"  && <InsightsTab results={results}/>}
          {tab==="simulator" && <SimulatorTab/>}
          {tab==="history"   && <TimelineTab history={history}/>}
        </main>
      </div>
    </>
  );
}
