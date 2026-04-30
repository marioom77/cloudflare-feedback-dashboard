// 30 mock feedback items spread across 5 channels
const MOCK_FEEDBACK = [
	{ text: "The new dashboard is incredibly fast! Loving the updates", source: "Twitter", theme: "UI/UX", urgency: "Low" },
	{ text: "Why is everything so slow lately? Can't load my data at all", source: "Twitter", theme: "Performance", urgency: "High" },
	{ text: "Just discovered the API documentation — it's actually quite thorough", source: "Twitter", theme: "Documentation", urgency: "Low" },
	{ text: "The mobile app keeps crashing every time I try to upload files", source: "Twitter", theme: "Bug Reports", urgency: "High" },
	{ text: "Pricing went up but honestly the features are worth it", source: "Twitter", theme: "Pricing", urgency: "Medium" },
	{ text: "Would love to see dark mode added to the dashboard someday", source: "Twitter", theme: "Feature Requests", urgency: "Low" },
	{ text: "Response times are getting really bad, something is definitely broken", source: "Discord", theme: "Performance", urgency: "High" },
	{ text: "Love the new collaboration features! Our whole team is hooked", source: "Discord", theme: "Feature Requests", urgency: "Low" },
	{ text: "The CSV export feature saved my life today, thank you so much!", source: "Discord", theme: "UI/UX", urgency: "Low" },
	{ text: "Getting 502 errors constantly — this is hitting our production environment", source: "Discord", theme: "Bug Reports", urgency: "High" },
	{ text: "Can we get a Slack integration? It would be incredibly helpful for our team", source: "Discord", theme: "Feature Requests", urgency: "Medium" },
	{ text: "The search functionality appears completely broken in Firefox browser", source: "Discord", theme: "Bug Reports", urgency: "Medium" },
	{ text: "Overall a solid product, just some minor UI inconsistencies here and there", source: "Discord", theme: "UI/UX", urgency: "Medium" },
	{ text: "I have been trying to cancel my subscription for 3 days with zero response", source: "Email", theme: "Pricing", urgency: "High" },
	{ text: "Your team onboarded us excellently — very impressed with the support quality", source: "Email", theme: "UI/UX", urgency: "Low" },
	{ text: "The annual plan pricing seems quite high compared to what competitors charge", source: "Email", theme: "Pricing", urgency: "Medium" },
	{ text: "We would like to request SSO and SAML integration for our enterprise account", source: "Email", theme: "Feature Requests", urgency: "High" },
	{ text: "The weekly email reports are exactly what I needed — excellent feature addition", source: "Email", theme: "UI/UX", urgency: "Low" },
	{ text: "Having trouble with the billing portal — getting a payment error every time", source: "Email", theme: "Bug Reports", urgency: "High" },
	{ text: "Dashboard is showing completely wrong metrics after the recent update rolled out", source: "Support", theme: "Bug Reports", urgency: "High" },
	{ text: "How do I export data to Excel? I cannot find that option anywhere in the app", source: "Support", theme: "Documentation", urgency: "Low" },
	{ text: "The API rate limits are far too restrictive for our enterprise use case needs", source: "Support", theme: "Performance", urgency: "Medium" },
	{ text: "Two-factor authentication keeps failing for multiple members on our team", source: "Support", theme: "Security", urgency: "High" },
	{ text: "Really happy with how quickly the support team resolved my issue yesterday!", source: "Support", theme: "UI/UX", urgency: "Low" },
	{ text: "Need help setting up webhooks — the documentation is very unclear on this", source: "Support", theme: "Documentation", urgency: "Medium" },
	{ text: "Memory leak detected in the dashboard component, tracked in issue #247", source: "GitHub", theme: "Bug Reports", urgency: "High" },
	{ text: "Opened a PR adding keyboard shortcuts for power users, would love a review", source: "GitHub", theme: "Feature Requests", urgency: "Medium" },
	{ text: "The WebSocket connection consistently drops after exactly ten minutes of use", source: "GitHub", theme: "Performance", urgency: "High" },
	{ text: "Suggestion: add bulk operations for managing multiple feedback items at once", source: "GitHub", theme: "Feature Requests", urgency: "Medium" },
	{ text: "REST API documentation needs significantly more code examples and sample payloads", source: "GitHub", theme: "Documentation", urgency: "Low" },
];

function getHTML() {
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Customer Feedback Dashboard</title>
<style>
:root {
  --primary: #1d4ed8;
  --primary-light: #3b82f6;
  --primary-dark: #1e3a8a;
  --bg: #f1f5f9;
  --card: #ffffff;
  --text: #1e293b;
  --muted: #64748b;
  --border: #e2e8f0;
  --pos: #059669; --pos-bg: #d1fae5;
  --neg: #dc2626; --neg-bg: #fee2e2;
  --neu: #6b7280; --neu-bg: #f3f4f6;
  --high: #dc2626; --high-bg: #fee2e2;
  --med: #d97706;  --med-bg: #fef3c7;
  --low: #059669;  --low-bg: #d1fae5;
  --shadow: 0 1px 3px rgba(0,0,0,.1),0 1px 2px rgba(0,0,0,.06);
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,.1),0 2px 4px -1px rgba(0,0,0,.06);
}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:var(--bg);color:var(--text);min-height:100vh}
/* ── NAV ── */
nav{background:linear-gradient(135deg,var(--primary-dark),var(--primary));color:#fff;padding:0 2rem;display:flex;align-items:center;justify-content:space-between;height:64px;box-shadow:0 2px 8px rgba(0,0,0,.25);position:sticky;top:0;z-index:100}
.nav-brand{display:flex;align-items:center;gap:.75rem}
.nav-brand .logo{font-size:1.75rem}
.nav-brand h1{font-size:1.2rem;font-weight:700;letter-spacing:-.025em}
.nav-brand p{font-size:.72rem;opacity:.75;margin-top:1px}
.nav-pill{background:rgba(255,255,255,.18);padding:.25rem .9rem;border-radius:20px;font-size:.75rem;font-weight:600}
/* ── MAIN ── */
main{max-width:1280px;margin:0 auto;padding:2rem}
/* ── ACTIONS ── */
.actions{display:flex;gap:1rem;margin-bottom:1.75rem;align-items:center;flex-wrap:wrap}
.actions h2{font-size:1.4rem;font-weight:700;flex:1}
.btn{display:inline-flex;align-items:center;gap:.45rem;padding:.6rem 1.2rem;border-radius:8px;font-size:.875rem;font-weight:600;cursor:pointer;border:none;transition:all .18s}
.btn-primary{background:var(--primary);color:#fff}
.btn-primary:hover{background:var(--primary-dark);transform:translateY(-1px);box-shadow:var(--shadow-md)}
.btn-secondary{background:#fff;color:var(--primary);border:2px solid var(--primary)}
.btn-secondary:hover{background:var(--primary);color:#fff;transform:translateY(-1px)}
.btn:disabled{opacity:.55;cursor:not-allowed;transform:none!important;box-shadow:none!important}
.status{padding:.75rem 1rem;border-radius:8px;font-size:.875rem;margin-bottom:1.25rem;display:none;border:1px solid var(--border)}
.status.show{display:block}
.status.ok{background:var(--pos-bg);color:var(--pos);border-color:var(--pos)}
.status.err{background:var(--neg-bg);color:var(--neg);border-color:var(--neg)}
.status.info{background:#eff6ff;color:var(--primary);border-color:#bfdbfe}
.cache-note{font-size:.72rem;color:var(--muted);text-align:right;margin-bottom:1rem}
/* ── STAT CARDS ── */
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;margin-bottom:1.5rem}
.stat-card{background:var(--card);border-radius:12px;padding:1.5rem;box-shadow:var(--shadow);border:1px solid var(--border);position:relative;overflow:hidden}
.stat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:var(--primary)}
.stat-card.pos::before{background:var(--pos)}
.stat-card.neg::before{background:var(--neg)}
.stat-card.urg::before{background:var(--high)}
.stat-icon{font-size:1.75rem;margin-bottom:.5rem}
.stat-value{font-size:2.25rem;font-weight:800;line-height:1}
.stat-label{font-size:.85rem;color:var(--muted);margin-top:.25rem;font-weight:500}
.stat-sub{font-size:.72rem;color:var(--muted);margin-top:.2rem}
/* ── TWO COL ── */
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem}
.card{background:var(--card);border-radius:12px;padding:1.5rem;box-shadow:var(--shadow);border:1px solid var(--border);margin-bottom:1.5rem}
.card-title{font-size:1rem;font-weight:700;margin-bottom:1.25rem;display:flex;align-items:center;gap:.5rem}
/* ── SOURCES ── */
.src-row{display:flex;align-items:center;gap:.75rem;margin-bottom:.875rem}
.src-icon{font-size:1.25rem;width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:var(--bg);border-radius:8px;flex-shrink:0}
.src-name{font-size:.875rem;font-weight:600;min-width:70px}
.src-bar-wrap{flex:1}
.src-bar-bg{background:var(--bg);border-radius:20px;height:8px;overflow:hidden}
.src-bar{background:linear-gradient(90deg,var(--primary-light),var(--primary));height:100%;border-radius:20px;transition:width .8s ease}
.src-count{font-size:.875rem;font-weight:700;min-width:24px;text-align:right}
/* ── SENTIMENT ── */
.sent-circles{display:flex;gap:1rem;justify-content:center;padding:.5rem 0}
.sent-item{text-align:center;flex:1}
.sent-circle{width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-direction:column;margin:0 auto .5rem;font-weight:800;font-size:1.4rem}
.sent-circle.positive{background:var(--pos-bg);color:var(--pos)}
.sent-circle.negative{background:var(--neg-bg);color:var(--neg)}
.sent-circle.neutral{background:var(--neu-bg);color:var(--neu)}
.sent-pct{font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
.sent-label{font-size:.875rem;font-weight:600;color:var(--muted)}
.sent-count{font-size:.72rem;color:var(--muted)}
/* ── THEMES ── */
.theme-row{margin-bottom:1rem}
.theme-hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:.375rem}
.theme-name{font-size:.875rem;font-weight:600}
.theme-cnt{font-size:.875rem;font-weight:700;color:var(--primary)}
.theme-bar-bg{background:var(--bg);border-radius:20px;height:10px;overflow:hidden}
.theme-bar{background:linear-gradient(90deg,var(--primary-light),var(--primary-dark));height:100%;border-radius:20px;transition:width .8s ease}
/* ── FEEDBACK LIST ── */
.fb-list{display:flex;flex-direction:column;gap:.75rem}
.fb-item{background:var(--bg);border-radius:10px;padding:1rem 1.25rem;border:1px solid var(--border)}
.fb-hdr{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin-bottom:.5rem}
.fb-src{font-size:.72rem;font-weight:600;color:var(--muted);display:flex;align-items:center;gap:.25rem;background:#fff;padding:.2rem .6rem;border-radius:20px;border:1px solid var(--border)}
.badge{font-size:.68rem;font-weight:700;padding:.2rem .6rem;border-radius:20px;text-transform:uppercase;letter-spacing:.05em}
.b-high{background:var(--high-bg);color:var(--high)}
.b-medium{background:var(--med-bg);color:var(--med)}
.b-low{background:var(--low-bg);color:var(--low)}
.b-positive{background:var(--pos-bg);color:var(--pos)}
.b-negative{background:var(--neg-bg);color:var(--neg)}
.b-neutral{background:var(--neu-bg);color:var(--neu)}
.b-pending{background:#f0f9ff;color:#0369a1}
.fb-text{font-size:.9rem;line-height:1.55;color:var(--text)}
.fb-meta{font-size:.72rem;color:var(--muted);margin-top:.4rem}
.fb-date{font-size:.72rem;color:#94a3b8;margin-left:auto}
/* ── UTILITIES ── */
.spinner{display:inline-block;width:22px;height:22px;border:3px solid var(--border);border-top-color:var(--primary);border-radius:50%;animation:spin .7s linear infinite;vertical-align:middle}
@keyframes spin{to{transform:rotate(360deg)}}
.loading-box{text-align:center;padding:3rem;color:var(--muted)}
.empty{text-align:center;padding:2.5rem;color:var(--muted)}
.empty .ei{font-size:2.5rem;margin-bottom:.75rem}
@media(max-width:768px){.stats-grid{grid-template-columns:repeat(2,1fr)}.grid-2{grid-template-columns:1fr}main{padding:1rem}}
</style>
</head>
<body>
<nav>
  <div class="nav-brand">
    <span class="logo">📊</span>
    <div>
      <h1>Customer Feedback Dashboard</h1>
      <p>Cloudflare Workers · D1 · Workers AI · KV</p>
    </div>
  </div>
  <span class="nav-pill">⚡ Cloudflare</span>
</nav>
<main>
  <div class="actions">
    <h2>Analytics Overview</h2>
    <button class="btn btn-secondary" onclick="setupData()" id="btnSetup">🗄️ Setup Data</button>
    <button class="btn btn-primary" onclick="analyzeData()" id="btnAnalyze">🤖 Analyze with AI</button>
  </div>

  <div class="status" id="statusEl"></div>
  <div class="cache-note" id="cacheNote"></div>

  <div class="stats-grid" id="statsGrid">
    <div class="loading-box" style="grid-column:1/-1"><div class="spinner"></div> Loading...</div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-title">📡 Feedback by Source</div>
      <div id="srcBreakdown"><div class="loading-box"><div class="spinner"></div></div></div>
    </div>
    <div class="card">
      <div class="card-title">💭 Sentiment Breakdown</div>
      <div id="sentBreakdown"><div class="loading-box"><div class="spinner"></div></div></div>
    </div>
  </div>

  <div class="card">
    <div class="card-title">🏷️ Top 5 Themes</div>
    <div id="themesEl"><div class="loading-box"><div class="spinner"></div></div></div>
  </div>

  <div class="card">
    <div class="card-title">🕐 Recent Feedback</div>
    <div id="recentEl"><div class="loading-box"><div class="spinner"></div></div></div>
  </div>
</main>

<script>
var ICONS = { Twitter:'🐦', Discord:'💬', Email:'📧', Support:'🎧', GitHub:'🐙' };
var SEMOJI = { Positive:'😊', Negative:'😞', Neutral:'😐' };

function showStatus(msg, type) {
  var el = document.getElementById('statusEl');
  el.textContent = msg;
  el.className = 'status show ' + (type || 'info');
  if (type === 'ok') setTimeout(function(){ el.className = 'status'; }, 5000);
}

async function setupData() {
  var btn = document.getElementById('btnSetup');
  btn.disabled = true; btn.textContent = '⏳ Setting up...';
  showStatus('Inserting 30 mock feedback items into D1 database...', 'info');
  try {
    var r = await fetch('/api/setup');
    var d = await r.json();
    if (d.success) {
      showStatus('✅ ' + d.inserted + ' items loaded into D1! Now click "Analyze with AI" to add sentiment scores.', 'ok');
      loadDashboard();
    } else { showStatus('❌ ' + (d.error || 'Setup failed'), 'err'); }
  } catch(e) { showStatus('❌ ' + e.message, 'err'); }
  btn.disabled = false; btn.textContent = '🗄️ Setup Data';
}

async function analyzeData() {
  var btn = document.getElementById('btnAnalyze');
  btn.disabled = true; btn.textContent = '⏳ Running AI...';
  showStatus('🤖 Workers AI is reading each feedback item and scoring its sentiment — takes ~20 seconds...', 'info');
  try {
    var r = await fetch('/api/analyze');
    var d = await r.json();
    if (d.success) {
      showStatus('✅ AI analyzed ' + d.analyzed + ' items! Sentiment scores saved to D1. KV cache cleared for fresh data.', 'ok');
      loadDashboard();
    } else { showStatus('❌ ' + (d.error || 'Analysis failed'), 'err'); }
  } catch(e) { showStatus('❌ ' + e.message, 'err'); }
  btn.disabled = false; btn.textContent = '🤖 Analyze with AI';
}

async function loadDashboard() {
  try {
    var r = await fetch('/api/dashboard');
    var d = await r.json();
    if (d.error) { showStatus('❌ ' + d.error, 'err'); return; }
    renderStats(d);
    renderSources(d.sources || []);
    renderSentiment(d.sentiment || []);
    renderThemes(d.themes || []);
    renderRecent(d.recent || []);
    var note = document.getElementById('cacheNote');
    note.textContent = d.fromCache
      ? '⚡ Data served from KV cache (refreshes every 5 minutes)'
      : '🔄 Fresh data pulled directly from D1 database';
  } catch(e) { showStatus('❌ Could not load: ' + e.message, 'err'); }
}

function renderStats(d) {
  var total = d.total || 0;
  var sent = d.sentiment || [];
  var pos = (sent.find(function(s){ return s.sentiment === 'Positive'; }) || {}).count || 0;
  var neg = (sent.find(function(s){ return s.sentiment === 'Negative'; }) || {}).count || 0;
  var analyzed = sent.reduce(function(a,s){ return a + s.count; }, 0);
  var pct = function(n){ return analyzed > 0 ? Math.round(n/analyzed*100) + '%' : '--'; };
  document.getElementById('statsGrid').innerHTML =
    '<div class="stat-card"><div class="stat-icon">📋</div><div class="stat-value">' + total + '</div><div class="stat-label">Total Feedback Items</div><div class="stat-sub">Across all channels</div></div>' +
    '<div class="stat-card pos"><div class="stat-icon">😊</div><div class="stat-value">' + pct(pos) + '</div><div class="stat-label">Positive Sentiment</div><div class="stat-sub">' + pos + ' items</div></div>' +
    '<div class="stat-card neg"><div class="stat-icon">😞</div><div class="stat-value">' + pct(neg) + '</div><div class="stat-label">Negative Sentiment</div><div class="stat-sub">' + neg + ' items</div></div>' +
    '<div class="stat-card urg"><div class="stat-icon">🚨</div><div class="stat-value">' + (d.highUrgency !== undefined ? d.highUrgency : '--') + '</div><div class="stat-label">High Urgency Items</div><div class="stat-sub">Need immediate attention</div></div>';
}

function renderSources(sources) {
  var el = document.getElementById('srcBreakdown');
  if (!sources.length) { el.innerHTML = '<div class="empty"><div class="ei">📭</div><p>No data yet — click Setup Data first</p></div>'; return; }
  var max = Math.max.apply(null, sources.map(function(s){ return s.count; }));
  el.innerHTML = sources.map(function(s) {
    var pct = Math.round(s.count / max * 100);
    return '<div class="src-row">' +
      '<div class="src-icon">' + (ICONS[s.source] || '📝') + '</div>' +
      '<div class="src-name">' + s.source + '</div>' +
      '<div class="src-bar-wrap"><div class="src-bar-bg"><div class="src-bar" style="width:' + pct + '%"></div></div></div>' +
      '<div class="src-count">' + s.count + '</div>' +
    '</div>';
  }).join('');
}

function renderSentiment(sentiment) {
  var el = document.getElementById('sentBreakdown');
  if (!sentiment.length) { el.innerHTML = '<div class="empty"><div class="ei">🤖</div><p>No AI analysis yet — click Analyze with AI</p></div>'; return; }
  var total = sentiment.reduce(function(a,s){ return a + s.count; }, 0);
  var order = ['Positive', 'Neutral', 'Negative'];
  el.innerHTML = '<div class="sent-circles">' + order.map(function(label) {
    var item = sentiment.find(function(s){ return s.sentiment === label; }) || { count: 0 };
    var pct = total > 0 ? Math.round(item.count / total * 100) : 0;
    return '<div class="sent-item">' +
      '<div class="sent-circle ' + label.toLowerCase() + '">' + (SEMOJI[label] || '?') + '<div class="sent-pct">' + pct + '%</div></div>' +
      '<div class="sent-label">' + label + '</div>' +
      '<div class="sent-count">' + item.count + ' items</div>' +
    '</div>';
  }).join('') + '</div>';
}

function renderThemes(themes) {
  var el = document.getElementById('themesEl');
  if (!themes.length) { el.innerHTML = '<div class="empty">No data yet.</div>'; return; }
  var max = themes[0].count;
  el.innerHTML = themes.map(function(t, i) {
    var pct = Math.round(t.count / max * 100);
    return '<div class="theme-row">' +
      '<div class="theme-hdr"><span class="theme-name">' + (i+1) + '. ' + t.theme + '</span><span class="theme-cnt">' + t.count + ' items</span></div>' +
      '<div class="theme-bar-bg"><div class="theme-bar" style="width:' + pct + '%"></div></div>' +
    '</div>';
  }).join('');
}

function renderRecent(items) {
  var el = document.getElementById('recentEl');
  if (!items.length) { el.innerHTML = '<div class="empty"><div class="ei">📭</div><p>No feedback yet — click Setup Data first</p></div>'; return; }
  el.innerHTML = '<div class="fb-list">' + items.map(function(item) {
    var icon = ICONS[item.source] || '📝';
    var urg = (item.urgency || 'Low').toLowerCase();
    var sentBadge = item.sentiment
      ? '<span class="badge b-' + item.sentiment.toLowerCase() + '">' + (SEMOJI[item.sentiment] || '') + ' ' + item.sentiment + '</span>'
      : '<span class="badge b-pending">⏳ Pending AI</span>';
    var date = item.created_at ? new Date(item.created_at).toLocaleDateString('en-US', { month:'short', day:'numeric' }) : '';
    return '<div class="fb-item">' +
      '<div class="fb-hdr">' +
        '<span class="fb-src">' + icon + ' ' + item.source + '</span>' +
        '<span class="badge b-' + urg + '">' + (item.urgency || 'Low') + ' Priority</span>' +
        sentBadge +
        '<span class="fb-date">' + date + '</span>' +
      '</div>' +
      '<div class="fb-text">' + item.text + '</div>' +
      '<div class="fb-meta">🏷️ ' + item.theme + '</div>' +
    '</div>';
  }).join('') + '</div>';
}

loadDashboard();
</script>
</body>
</html>`;
}

// ── Route handler ──────────────────────────────────────────────────────────────
export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);
		const path = url.pathname;

		if (path === '/') {
			return new Response(getHTML(), {
				headers: { 'Content-Type': 'text/html; charset=utf-8' },
			});
		}
		if (path === '/api/setup')     return handleSetup(env);
		if (path === '/api/analyze')   return handleAnalyze(env);
		if (path === '/api/dashboard') return handleDashboard(env, ctx);

		return new Response('Not Found', { status: 404 });
	},
};

// ── /api/setup — seeds D1 with 30 mock items ──────────────────────────────────
async function handleSetup(env) {
	try {
		await env.DB.prepare('DELETE FROM feedback').run();

		const stmt = env.DB.prepare(
			'INSERT INTO feedback (text, source, theme, urgency, created_at) VALUES (?, ?, ?, ?, ?)'
		);

		const now = Date.now();
		const batch = MOCK_FEEDBACK.map((item, i) => {
			// Spread items over the last 30 days so dates look realistic
			const d = new Date(now - i * 24 * 60 * 60 * 1000).toISOString();
			return stmt.bind(item.text, item.source, item.theme, item.urgency, d);
		});

		await env.DB.batch(batch);
		return Response.json({ success: true, inserted: MOCK_FEEDBACK.length });
	} catch (e) {
		return Response.json({ error: e.message }, { status: 500 });
	}
}

// ── /api/analyze — runs Workers AI on unanalyzed items, writes back to D1 ─────
async function handleAnalyze(env) {
	try {
		const { results } = await env.DB
			.prepare('SELECT id, text FROM feedback WHERE sentiment IS NULL')
			.all();

		if (!results.length) {
			return Response.json({ success: true, analyzed: 0, message: 'All items already analyzed' });
		}

		let analyzed = 0;

		// Process in batches of 5 to stay within CPU limits
		for (let i = 0; i < results.length; i += 5) {
			const chunk = results.slice(i, i + 5);
			await Promise.all(chunk.map(async (item) => {
				try {
					const aiResult = await env.AI.run('@cf/huggingface/distilbert-sst-2-int8', {
						text: item.text,
					});

					// distilbert returns [{label:"POSITIVE",score:0.99},{label:"NEGATIVE",score:0.01}]
					const arr = Array.isArray(aiResult) ? aiResult : [];
					const posScore = (arr.find(r => r.label === 'POSITIVE') || {}).score || 0;
					const negScore = (arr.find(r => r.label === 'NEGATIVE') || {}).score || 0;

					let sentiment, score;
					if (posScore >= 0.65) {
						sentiment = 'Positive'; score = posScore;
					} else if (negScore >= 0.65) {
						sentiment = 'Negative'; score = negScore;
					} else {
						sentiment = 'Neutral'; score = 0.5;
					}

					await env.DB.prepare(
						'UPDATE feedback SET sentiment = ?, sentiment_score = ? WHERE id = ?'
					).bind(sentiment, score, item.id).run();

					analyzed++;
				} catch {
					// If AI fails for one item, fall back to Neutral so setup still works
					await env.DB.prepare(
						'UPDATE feedback SET sentiment = ?, sentiment_score = ? WHERE id = ?'
					).bind('Neutral', 0.5, item.id).run();
					analyzed++;
				}
			}));
		}

		// Clear KV cache so the next dashboard load fetches fresh data
		await env.FEEDBACK_CACHE.delete('dashboard-data');

		return Response.json({ success: true, analyzed });
	} catch (e) {
		return Response.json({ error: e.message }, { status: 500 });
	}
}

// ── /api/dashboard — aggregates stats, caches in KV for 5 minutes ─────────────
async function handleDashboard(env, ctx) {
	try {
		// 1. Check KV cache first (like checking a sticky note before opening the filing cabinet)
		const cached = await env.FEEDBACK_CACHE.get('dashboard-data', 'json');
		if (cached) {
			return Response.json({ ...cached, fromCache: true });
		}

		// 2. Pull fresh data from D1
		const [total, sentiment, sources, themes, recent, highUrgency] = await Promise.all([
			env.DB.prepare('SELECT COUNT(*) as count FROM feedback').first(),
			env.DB.prepare('SELECT sentiment, COUNT(*) as count FROM feedback WHERE sentiment IS NOT NULL GROUP BY sentiment').all(),
			env.DB.prepare('SELECT source, COUNT(*) as count FROM feedback GROUP BY source ORDER BY count DESC').all(),
			env.DB.prepare('SELECT theme, COUNT(*) as count FROM feedback GROUP BY theme ORDER BY count DESC LIMIT 5').all(),
			env.DB.prepare('SELECT * FROM feedback ORDER BY created_at DESC LIMIT 10').all(),
			env.DB.prepare("SELECT COUNT(*) as count FROM feedback WHERE urgency = 'High'").first(),
		]);

		const data = {
			total: total.count,
			highUrgency: highUrgency.count,
			sentiment: sentiment.results,
			sources: sources.results,
			themes: themes.results,
			recent: recent.results,
			fromCache: false,
			timestamp: new Date().toISOString(),
		};

		// 3. Save to KV cache for 5 minutes (ctx.waitUntil = "do this after responding")
		ctx.waitUntil(
			env.FEEDBACK_CACHE.put('dashboard-data', JSON.stringify(data), { expirationTtl: 300 })
		);

		return Response.json(data);
	} catch (e) {
		return Response.json({ error: e.message }, { status: 500 });
	}
}
