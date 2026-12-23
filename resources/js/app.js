const icons = {
	home: '<svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
	vip: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
	mining: '<svg viewBox="0 0 24 24"><path d="m14 4 6 6M4 20l8.4-8.4M8 5l11 11M5 8l11 11M3 21l4-4"/><path d="m13 3 2-2 6 6-2 2"/></svg>',
	team: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6V20"/></svg>',
	user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
	refresh: '<svg viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3"/></svg>',
	eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
	deposit: '<svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>',
	withdraw: '<svg viewBox="0 0 24 24"><path d="M12 16V4m-5 5 5-5 5 5"/><path d="M4 17v3h16v-3"/></svg>',
	transfer: '<svg viewBox="0 0 24 24"><path d="M4 7h15l-3-3m4 13H5l3 3"/></svg>',
	statement: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3"/></svg>',
	arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
	lock: '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></svg>',
	help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.6 1.4c-.9 1.1-2.2 1.3-2.2 3M12 17.5h.01"/></svg>',
	bell: '<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
	shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/></svg>',
	event: '<svg viewBox="0 0 24 24"><path d="M5 4h14v17H5zM8 2v4m8-4v4M8 10h8M8 14h5"/></svg>',
	about: '<svg viewBox="0 0 24 24"><path d="M4 20V5l8-2 8 2v15H4zM8 8h8M8 12h8M8 16h5"/></svg>',
	app: '<svg viewBox="0 0 24 24"><path d="M7 3h10v18H7zM10 6h4M10 18h4"/></svg>',
	invite: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0M16 11h5m-2.5-2.5v5"/></svg>',
	settings: '<svg viewBox="0 0 24 24"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/><path d="m19.4 15 .1.1-1.6 2.8-.2-.1a2 2 0 0 0-2.8 1.1V19h-3.2v-.2a2 2 0 0 0-2.8-1.1l-.2.1-1.6-2.8.1-.1a2 2 0 0 0 0-3.2l-.1-.1 1.6-2.8.2.1a2 2 0 0 0 2.8-1.1V7h3.2v.2a2 2 0 0 0 2.8 1.1l.2-.1 1.6 2.8-.1.1a2 2 0 0 0 0 3.2z"/></svg>',
	theme: '<svg viewBox="0 0 24 24"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5z"/></svg>',
	chat: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
	paperclip: '<svg viewBox="0 0 24 24"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
	send: '<svg viewBox="0 0 24 24"><path d="m22 2-11 11M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
	image: '<svg viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
	reply: '<svg viewBox="0 0 24 24"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>',
	trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
	at: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>',
	camera: '<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
	whatsapp: '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none;"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.04.9 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.08 1.15 1.03 2.12 1.35 2.42 1.5.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.74-.16 1.42z"/></svg>',
};

let savedTheme = localStorage.getItem('dpx-theme');
if (savedTheme === 'light' && !sessionStorage.getItem('dpx_explicit_light')) {
	localStorage.removeItem('dpx-theme');
	savedTheme = null;
}
const initialTheme = savedTheme === 'light' ? 'light' : 'dark';
document.documentElement.dataset.theme = initialTheme;
const state = {
	token: sessionStorage.getItem('dp_token'),
	page: 'home',
	profile: null,
	home: null,
	prices: [],
	vip: null,
	products: [],
	ownedProducts: [],
	depositPaymentMethod: null,
	mining: null,
	miningTab: 'rounds',
	miningHistory: null,
	miningRounds: null,
	miningRoundsLoadingMore: false,
	miningPollTimer: null,
	stakeInputAmount: '10',
	miningLastStatus: null,
	team: null,
	teamLevel: 1,
	teamMembers: null,
	teamMembersPage: 1,
	miningHistoryPage: 1,
	adminClientPage: 1,
	adminTxStatus: 'pending',
	pwaPrompt: null,
	pwaInstalled: false,
	navSeq: 0,
	adminDepositPage: 1,
	adminWithdrawalPage: 1,
	adminPurchasePage: 1,
	hiddenBalance: false,
	modal: null,
	homeRefreshTimer: null,
	chatType: 'group',
	chatTargetUser: null,
	chatMessages: [],
	chatThreads: [],
	chatPollTimer: null,
	chatLoadError: null,
	chatImageObjectUrls: [],
	chatImageObserver: null,
	chatReplyingTo: null,
	chatAttachmentFile: null,
	chatAttachmentPreview: null,
	chatMembersList: [],
	chatShowTags: false,
	selectedCurrency: ['USD', 'EUR', 'UGX'].includes(localStorage.getItem('dpx-currency')) ? localStorage.getItem('dpx-currency') : null,
	currencyRates: { USD: 1, EUR: 0.92, UGX: 3750 },
	pendingCurrencyAction: null,
};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const icon = (name) => icons[name] || '';
const amount = (value, digits = 2) => { const number = Number(value); return Number.isFinite(number) ? number.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '—'; };
const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'UGX'];
const CURRENCY_META = {
	USD: { code: 'USD', symbol: '$', name: 'US Dollar' },
	EUR: { code: 'EUR', symbol: '€', name: 'Euro' },
	UGX: { code: 'UGX', symbol: 'UGX', name: 'Ugandan Shilling' },
};
const hasChosenCurrency = () => Boolean(
	(state.selectedCurrency && SUPPORTED_CURRENCIES.includes(state.selectedCurrency))
	|| (state.profile?.display_currency && SUPPORTED_CURRENCIES.includes(state.profile.display_currency))
);
const activeCurrency = () => {
	const code = state.selectedCurrency || state.profile?.display_currency || 'USD';
	return SUPPORTED_CURRENCIES.includes(code) ? code : 'USD';
};
const rateFor = (code = activeCurrency()) => {
	const c = String(code || 'USD').toUpperCase();
	if (c === 'USD') return 1;
	const r = Number(state.currencyRates?.[c]);
	return Number.isFinite(r) && r > 0 ? r : (c === 'EUR' ? 0.92 : 3750);
};
const fromUsd = (usdValue, code = activeCurrency()) => {
	const n = Number(usdValue);
	return Number.isFinite(n) ? n * rateFor(code) : NaN;
};
const money = (usdValue, code = activeCurrency(), customDigits = null) => {
	const c = SUPPORTED_CURRENCIES.includes(code) ? code : 'USD';
	const converted = fromUsd(usdValue, c);
	if (!Number.isFinite(converted)) return '—';
	const digits = customDigits !== null ? customDigits : (c === 'UGX' ? (Math.abs(converted) > 0 && Math.abs(converted) < 10 ? 2 : 0) : 2);
	const formatted = converted.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
	if (c === 'USD') return `$${formatted} USD`;
	if (c === 'EUR') return `€${formatted} EUR`;
	return `${formatted} UGX`;
};
const moneyInput = (usdValue, code = activeCurrency(), roundMode = 'ceil') => {
	const c = SUPPORTED_CURRENCIES.includes(code) ? code : 'USD';
	const converted = fromUsd(usdValue, c);
	if (!Number.isFinite(converted)) return '0';
	if (c === 'UGX') return String(roundMode === 'floor' ? Math.floor(converted) : Math.ceil(converted));
	return (roundMode === 'floor' ? Math.floor(converted * 100) / 100 : Math.ceil(converted * 100) / 100).toFixed(2);
};
const maskedAmount = (value) => state.hiddenBalance ? '••••••' : money(value);
function updateCurrencyBadge() {
	const el = $('#top-currency-label');
	if (!el) return;
	const c = activeCurrency();
	const meta = CURRENCY_META[c] || CURRENCY_META.USD;
	el.textContent = c === 'UGX' ? 'UGX ▾' : `${meta.symbol} ${c} ▾`;
}
function syncCurrencyRates(payload) {
	const rates = payload?.rates || payload;
	if (!rates) return;
	if (Number(rates.EUR) > 0) state.currencyRates.EUR = Number(rates.EUR);
	if (Number(rates.UGX) > 0) state.currencyRates.UGX = Number(rates.UGX);
	updateCurrencyBadge();
}
function productPayoutStorageKey() {
	if (!state.profile?.id) throw new Error('Please sign in again before saving payout details.');
	return `dpx-product-payout-details-${state.profile.id}`;
}
function readProductPayoutDetails() {
	if (!state.profile?.id) return null;
	const key = productPayoutStorageKey();
	const stored = localStorage.getItem(key);
	if (!stored) return null;

	let details;
	try {
		details = JSON.parse(stored);
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
		localStorage.removeItem(key);
		return null;
	}

	if (!details || !['mtn', 'airtel'].includes(details.payout_method) || typeof details.phone !== 'string' || typeof details.account_name !== 'string') {
		localStorage.removeItem(key);
		return null;
	}

	return details;
}
const SOCIAL_CHANNELS = [
	{ key: 'X', label: 'X', title: 'Share on X (Twitter)' },
	{ key: 'f', label: 'f', title: 'Share on Facebook' },
	{ key: 'Telegram', label: 'Telegram', title: 'Share on Telegram' },
	{ key: 'in', label: 'in', title: 'Share on LinkedIn' },
	{ key: 'WhatsApp', label: 'WhatsApp', title: 'Share on WhatsApp' },
	{ key: 'Instagram', label: 'Instagram', title: 'Copy link & open Instagram' },
	{ key: 'TikTok', label: 'TikTok', title: 'Copy link & open TikTok' },
];

async function copyToClipboard(text) {
	if (!text) return false;
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch { }
	try {
		const area = document.createElement('textarea');
		area.value = text;
		area.setAttribute('readonly', '');
		area.style.position = 'fixed';
		area.style.opacity = '0';
		document.body.appendChild(area);
		area.select();
		const ok = document.execCommand('copy');
		area.remove();
		return ok;
	} catch {
		return false;
	}
}

function getShareInviteUrl() {
	const code = state.team?.invite_code || state.profile?.invite_code || '';
	if (code) {
		return `${window.location.origin}/#/reg?invite_code=${encodeURIComponent(code)}`;
	}
	return state.profile?.invite_link || state.team?.invite_link || window.location.origin;
}

function renderSocialShareButtons(includeNativeShare = false) {
	const nativeButton = includeNativeShare ? '<button type="button" data-action="share" data-share="Invite link" title="Share invite link">Share</button>' : '';
	return nativeButton + SOCIAL_CHANNELS.map((channel) => `<button type="button" data-action="share" data-share="${safe(channel.key)}" title="${safe(channel.title)}" aria-label="${safe(channel.title)}">${safe(channel.label)}</button>`).join('');
}

function extractInviteCodeFromUrl() {
	const searchParams = new URLSearchParams(window.location.search);
	const fromSearch = searchParams.get('invite_code') || searchParams.get('ref') || searchParams.get('code') || searchParams.get('invite');
	if (fromSearch) return fromSearch.trim();
	const hash = window.location.hash || '';
	const queryIndex = hash.indexOf('?');
	if (queryIndex !== -1) {
		const hashParams = new URLSearchParams(hash.slice(queryIndex + 1));
		const fromHash = hashParams.get('invite_code') || hashParams.get('ref') || hashParams.get('code') || hashParams.get('invite');
		if (fromHash) return fromHash.trim();
	}
	const slashMatch = hash.match(/#\/(?:reg|register|invite)\/([a-zA-Z0-9_-]+)/);
	if (slashMatch && slashMatch[1]) return slashMatch[1].trim();
	return '';
}

function openInviteRegistrationIfPresent() {
	if (state.token) return;
	const inviteCode = extractInviteCodeFromUrl();
	const isRegHash = (window.location.hash || '').startsWith('#/reg');
	if (inviteCode || isRegHash) {
		authForm('register', inviteCode);
	}
}

const formatDailyOutput = (val) => { if (!val) return `+${money(0)}`; const clean = String(val).replace(/^\++/, '').trim(); return `+${clean}`; };
const productImages = {
	1: '/images/products/mining/bronze.webp',
	2: '/images/products/mining/graphite.webp',
	3: '/images/products/mining/silver.webp',
	4: '/images/products/mining/gold.webp',
	5: '/images/products/mining/diamond.webp',
	6: '/images/products/mining/monaco-diamond.webp',
	7: '/images/products/mining/colored-diamond.webp',
	8: '/images/products/mining/green-mineral.webp',
};

async function api(path, options = {}) {
	const headers = { Accept: 'application/json', ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}), ...options.headers };
	if (state.token) headers.Authorization = `Bearer ${state.token}`;
	const response = await fetch(`/api/${path.replace(/^\//, '')}`, { ...options, headers });
	const data = await response.json().catch(() => ({}));
	if (!response.ok) {
		if (response.status === 401 && state.token) clearSession();
		throw new Error(data.errors ? Object.values(data.errors).flat().join(' ') : data.message || `Request failed (${response.status})`);
	}
	return data;
}

function renderIcons() { $$('[data-icon]').forEach((element) => { element.innerHTML = icon(element.dataset.icon); }); }
function updateThemeToggle() {
	const light = document.documentElement.dataset.theme === 'light';
	const toggle = $('#theme-toggle');
	if (!toggle) return;
	toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
	toggle.title = light ? 'Switch to dark theme' : 'Switch to light theme';
	toggle.innerHTML = icon('theme');
}
function toggleTheme() {
	const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
	const theme = current === 'light' ? 'dark' : 'light';
	document.documentElement.dataset.theme = theme;
	localStorage.setItem('dpx-theme', theme);
	if (theme === 'light') {
		sessionStorage.setItem('dpx_explicit_light', '1');
	} else {
		sessionStorage.removeItem('dpx_explicit_light');
	}
	updateThemeToggle();
}
function setNav() { $$('[data-page]').forEach((button) => button.classList.toggle('is-active', button.dataset.page === state.page)); }
function updateIdentity() {
	const identity = state.profile?.identity_masked || 'Guest account';
	const initial = identity[0]?.toUpperCase() || 'G';
	const avatarUrl = state.profile?.avatar_url;
	const avatarHtml = avatarUrl ? `<img src="${safe(avatarUrl)}" alt="Avatar">` : initial;
	if ($('#sidebar-identity')) $('#sidebar-identity').textContent = identity;
	if ($('#sidebar-status')) $('#sidebar-status').textContent = state.profile ? `VIP ${state.home?.vip?.level ?? 'member'}` : 'Sign in to connect';
	if ($('#sidebar-avatar')) $('#sidebar-avatar').innerHTML = avatarHtml;
	if ($('#top-avatar')) $('#top-avatar').innerHTML = avatarHtml;
	if ($('#top-identity')) $('#top-identity').textContent = state.profile ? identity : 'Sign in';
	const topIdentityBtn = $('.identity-button');
	if (topIdentityBtn) {
		topIdentityBtn.classList.toggle('is-signed-in', !!state.profile);
		topIdentityBtn.title = state.profile ? `Signed in as ${identity} (Click to manage)` : 'Click to sign in';
	}
	$$('[data-admin-only]').forEach((element) => { element.hidden = !state.profile?.is_admin; });
}
function heading(kicker, title, subtitle, trailing = '') { return `<div class="page-heading page-enter"><div><p class="eyebrow">${safe(kicker)}</p><h1>${safe(title)}</h1>${subtitle ? `<p class="page-subtitle">${safe(subtitle)}</p>` : ''}</div>${trailing}</div>`; }
function pageLoading() { $('#page-content').innerHTML = '<div class="loading-line" aria-label="Loading"></div>'; }
function emptyPanel(message) { return `<div class="empty-state">${safe(message)}</div>`; }
function renderPagination(paginator, action, extraDataset = {}) {
	if (!paginator || typeof paginator.total === 'undefined' || paginator.total <= 0) return '';
	const current = Number(paginator.current_page || 1);
	const last = Number(paginator.last_page || 1);
	const from = paginator.from ?? 1;
	const to = paginator.to ?? paginator.total;
	const total = paginator.total;

	if (last <= 1) {
		return `
			<div class="pagination-wrap">
				<div class="pagination-summary">Showing <strong>${from}</strong>–<strong>${to}</strong> of <strong>${total}</strong> entries</div>
			</div>
		`;
	}

	const extraAttrs = Object.entries(extraDataset).map(([k, v]) => `data-${k}="${safe(v)}"`).join(' ');

	const pages = [];
	const delta = 2;
	const left = Math.max(1, current - delta);
	const right = Math.min(last, current + delta);

	for (let i = 1; i <= last; i++) {
		if (i === 1 || i === last || (i >= left && i <= right)) {
			pages.push(i);
		} else if (pages[pages.length - 1] !== '...') {
			pages.push('...');
		}
	}

	const pageButtons = pages.map((p) => {
		if (p === '...') return `<span class="pagination-ellipsis">…</span>`;
		const active = p === current ? 'is-active' : '';
		return `<button type="button" class="pagination-btn ${active}" data-action="${safe(action)}" data-page="${p}" ${extraAttrs}>${p}</button>`;
	}).join('');

	const prevDisabled = current <= 1 ? 'disabled' : '';
	const nextDisabled = current >= last ? 'disabled' : '';

	return `
		<div class="pagination-wrap">
			<div class="pagination-summary">Showing <strong>${from}</strong>–<strong>${to}</strong> of <strong>${total}</strong> entries</div>
			<div class="pagination-nav">
				<button type="button" class="pagination-btn" data-action="${safe(action)}" data-page="${current - 1}" ${prevDisabled} ${extraAttrs}>« Prev</button>
				${pageButtons}
				<button type="button" class="pagination-btn" data-action="${safe(action)}" data-page="${current + 1}" ${nextDisabled} ${extraAttrs}>Next »</button>
			</div>
		</div>
	`;
}
function withdrawalRows(rows = []) {
	return rows.map((row) => {
		const avatar = `<span class="withdraw-avatar withdraw-avatar-${safe(row.avatar_variant || 1)}">${row.avatar_url ? `<img src="${safe(row.avatar_url)}" alt="">` : safe(row.avatar_initial || '?')}</span>`;
		return `<div class="withdraw-row">${avatar}<div class="withdraw-member"><strong>${safe(row.user)}</strong><span>withdrew</span></div><b>${money(row.amount)}</b></div>`;
	}).join('');
}
function sessionPrompt() { return state.profile ? '' : `<button class="connect-inline" data-action="auth">${icon('lock')} Sign in to load your account data ${icon('arrow')}</button>`; }

async function shareToSocial(platform) {
	const inviteCode = state.team?.invite_code || state.profile?.invite_code || '';
	const baseOrigin = window.location.origin;
	const inviteLink = inviteCode
		? `${baseOrigin}/#/reg?invite_code=${encodeURIComponent(inviteCode)}`
		: (state.team?.invite_link || state.profile?.invite_link || `${baseOrigin}/#/reg`);

	const p = String(platform || '').toLowerCase().trim();
	const shareTitle = 'DigiPowerX Digital Mining';
	const shareMsg = inviteCode
		? `🔥 Join me on DigiPowerX! Start digital mining today and earn daily income.\nUse my invite code: ${inviteCode}\nSign up: ${inviteLink}`
		: `🔥 Join DigiPowerX! Start digital mining today and earn daily income.\nSign up: ${inviteLink}`;

	// Always copy link to clipboard first
	await copyToClipboard(inviteLink);

	let targetUrl = '';
	if (p === 'telegram' || p === 'tg') {
		targetUrl = `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent(shareMsg)}`;
		toast('Opening Telegram... Link copied to clipboard!');
	} else if (p === 'whatsapp' || p === 'wa') {
		targetUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMsg)}`;
		toast('Opening WhatsApp... Link copied to clipboard!');
	} else if (p === 'x' || p === 'twitter') {
		targetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMsg)}`;
		toast('Opening X (Twitter)... Link copied to clipboard!');
	} else if (p === 'f' || p === 'facebook' || p === 'fb') {
		targetUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(inviteLink)}&quote=${encodeURIComponent(shareMsg)}`;
		toast('Opening Facebook... Link copied to clipboard!');
	} else if (p === 'in' || p === 'linkedin') {
		targetUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(inviteLink)}`;
		toast('Opening LinkedIn... Link copied to clipboard!');
	} else if (p === 'instagram' || p === 'ig') {
		toast('Invite link copied! Opening Instagram to share in your story or bio...');
		targetUrl = 'https://www.instagram.com/';
	} else if (p === 'tiktok') {
		toast('Invite link copied! Opening TikTok to share in your profile or message...');
		targetUrl = 'https://www.tiktok.com/';
	} else {
		if (navigator.share) {
			try {
				await navigator.share({
					title: shareTitle,
					text: shareMsg,
					url: inviteLink,
				});
				toast('Shared successfully!');
				return;
			} catch (err) {
				if (err.name !== 'AbortError') {
					toast('Invite link copied to clipboard!');
				}
				return;
			}
		}
		toast('Invite link copied to clipboard!');
		return;
	}

	if (targetUrl) {
		const win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
		if (!win) {
			toast('Popup blocked by browser. Link was copied to your clipboard!');
		}
	}
}

function renderTopMinersHtml(topMinersList = []) {
	const list = (topMinersList || []).slice(0, 10);
	if (!list.length) {
		return '';
	}
	const podiumMiners = list.slice(0, 3);

	const podiumHtml = podiumMiners.length ? `
		<div class="miners-grid-podium">
			${podiumMiners.map((m) => `
				<div class="podium-card rank-${m.rank}">
					<span class="podium-rank-badge">${m.rank === 1 ? '🥇 #1' : m.rank === 2 ? '🥈 #2' : '🥉 #3'}</span>
					<div class="podium-miner-meta">
						<span class="withdraw-avatar withdraw-avatar-${m.avatar_variant || 1}" style="position:relative;overflow:hidden;">
							<span style="display:grid;place-items:center;width:100%;height:100%;">${safe(m.avatar_initial || 'M')}</span>
							${m.avatar_url ? `<img src="${safe(m.avatar_url)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.remove()">` : ''}
						</span>
						<div style="min-width:0;">
							<div class="podium-miner-name">${safe(m.user)}</div>
							<div class="podium-machine">${safe(m.machine)}</div>
						</div>
					</div>
					<div class="podium-stats">
						<div><span>Daily:</span> <strong>${m.daily_output_usd ? `+${money(m.daily_output_usd)}` : formatDailyOutput(m.daily_output)}</strong></div>
						<div><span>Hashrate:</span> <b style="color:var(--lime);">${safe(m.hashrate)}</b></div>
					</div>
				</div>
			`).join('')}
		</div>
	` : '';

	const minerRowsHtml = list.map((m) => `
		<div class="miner-row">
			<span class="miner-rank rank-${m.rank}">${m.rank === 1 ? '🥇' : m.rank === 2 ? '🥈' : m.rank === 3 ? '🥉' : `#${m.rank}`}</span>
			<div class="miner-info">
				<span class="withdraw-avatar withdraw-avatar-${m.avatar_variant || 1}" style="position:relative;overflow:hidden;width:28px;height:28px;font-size:10px;">
					<span style="display:grid;place-items:center;width:100%;height:100%;">${safe(m.avatar_initial || 'M')}</span>
					${m.avatar_url ? `<img src="${safe(m.avatar_url)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.remove()">` : ''}
				</span>
				<strong>${safe(m.user)}</strong>
			</div>
			<div class="miner-equipment">
				<strong>${safe(m.machine)}</strong>
				<small>${safe(m.hashrate)}</small>
			</div>
			<div class="miner-output">
				<strong>${m.daily_output_usd ? `+${money(m.daily_output_usd)}` : formatDailyOutput(m.daily_output)}</strong>
				<small>Daily output</small>
			</div>
			<div class="miner-total">
				<b style="color:var(--ink);">${m.total_mined_usd ? money(m.total_mined_usd) : safe(m.total_mined)}</b>
				<small style="display:block;color:var(--muted);font-size:9px;">Total mined</small>
			</div>
			<div class="miner-status">
				<span class="tag tag-good" style="font-size:9px;padding:3px 6px;">⚡ Mining Round</span>
			</div>
		</div>
	`).join('');

	return `
		<article class="top-miners-card">
			<div class="top-miners-header">
				<div class="top-miners-title">
					<span class="coin-badge" style="background:#25D36620;color:#25D366;border-color:#25D36650;">⚡</span>
					<div>
						<h3>Top Miners &amp; Round Leaders</h3>
						<p>Real-time The Mine winners, hashrate and mining output</p>
					</div>
				</div>
				<button class="primary-button" data-page="mining" style="padding:6px 14px;font-size:11px;min-height:30px;">Enter The Mine ⚡</button>
			</div>
			${podiumHtml}
			<div class="miners-list-table">
				${minerRowsHtml || emptyPanel('No active round miners reporting yet.')}
			</div>
		</article>
	`;
}

function renderHome() {
	const home = state.home;
	const wallet = home?.wallets;
	const vip = home?.vip;
	const activeEquipment = home?.active_equipment;
	const balance = (value) => wallet ? maskedAmount(value) : '—';
	if (home?.currencies) syncCurrencyRates(home.currencies);
	const cur = activeCurrency();
	const ugxPerUsd = rateFor('UGX');
	const eurPerUsd = rateFor('EUR');
	const usdPerEur = eurPerUsd > 0 ? 1 / eurPerUsd : 1.087;

	const miningForexCard = `
		<article class="market-asset forex-asset-card">
			<div class="market-asset-title">
				<span class="coin-badge forex-badge" style="background:#d3ef7520;color:var(--lime);border-color:#d3ef7550;font-weight:700;">$€</span>
				<strong>Supported Display Currencies</strong>
				<small>USD · EUR · UGX · Live Exchange Rates</small>
				<button class="text-button" data-action="choose-currency" style="margin-left:auto;font-size:11px;font-weight:700;color:var(--lime);padding:3px 9px;border:1px solid var(--line);border-radius:4px;background:#171c19;">Currency: ${safe(cur)} ⇄</button>
			</div>
			<div class="exchange-grid">
				<div class="exchange-card">
					<strong>USD · Base Currency</strong>
					<span>$1.00 USD</span>
					<small class="positive">Platform Base · 1 USD</small>
				</div>
				<div class="exchange-card">
					<strong>EUR · Conversion Rate</strong>
					<span>€${amount(eurPerUsd, 4)} EUR</span>
					<small class="positive">1 USD = €${amount(eurPerUsd, 4)} (1 EUR ≈ $${amount(usdPerEur, 2)})</small>
				</div>
				<div class="exchange-card">
					<strong>UGX · Conversion Rate</strong>
					<span>${amount(ugxPerUsd, 0)} UGX</span>
					<small class="positive">1 USD = ${amount(ugxPerUsd, 0)} UGX</small>
				</div>
				<div class="exchange-card">
					<strong>Your Active Currency</strong>
					<span>${safe(cur)}</span>
					<small class="positive">Click above to switch anytime</small>
				</div>
			</div>
		</article>
	`;

	const topMinersCard = renderTopMinersHtml(home?.top_miners || []);
	const withdrawals = withdrawalRows(home?.withdraw_log || []);
	const greeting = state.profile ? `Welcome back, ${safe((state.profile.identity_masked || 'member').split('@')[0])}` : 'Build your digital future';
	const heroActions = state.profile
		? `<button class="hero-button hero-button-primary" data-page="products">Explore products ${icon('arrow')}</button><button class="hero-button hero-button-secondary" data-page="mining">View mining ${icon('arrow')}</button>`
		: `<button class="hero-button hero-button-primary" data-action="auth">Join DigiPowerX ${icon('arrow')}</button><button class="hero-button hero-button-secondary" data-page="products">Explore products ${icon('arrow')}</button>`;
	$('#page-content').innerHTML = `<section class="welcome-hero has-video page-enter"><video class="hero-video" src="/videos/mining-bg.mp4" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video><div class="hero-video-shade"></div><div class="hero-glow"></div><div class="hero-copy"><span class="hero-kicker"><i></i> Digital growth, made clearer</span><h1>${greeting}</h1><p>Discover mineral products, transparent manual administration and a growing digital ecosystem built to help you move with confidence.</p><div class="hero-actions">${heroActions}</div><div class="hero-trust"><span>${icon('shield')} Manual review</span><span>${icon('eye')} Clear balances</span><span>${icon('team')} Community rewards</span></div></div><div class="hero-orbit"><div class="orbit-ring orbit-ring-one"></div><div class="orbit-ring orbit-ring-two"></div><div class="orbit-core"><span>DPX</span><small>POWER</small></div><span class="orbit-tag orbit-tag-one">PRODUCTS</span><span class="orbit-tag orbit-tag-two">MINING</span><span class="orbit-tag orbit-tag-three">TEAM</span></div></section>
		<section class="welcome-strip page-enter"><div><span class="eyebrow">Start here</span><h2>One platform. More ways to grow.</h2><p>Choose a mineral product, track your activity, and build your network at your own pace.</p></div><div class="welcome-strip-links"><button data-page="products"><span class="welcome-link-icon">${icon('vip')}</span><span><strong>Mineral products</strong><small>Own your next opportunity</small></span>${icon('arrow')}</button><button data-page="team"><span class="welcome-link-icon">${icon('invite')}</span><span><strong>Invite &amp; earn</strong><small>Grow with your community</small></span>${icon('arrow')}</button></div></section>
		<section class="page-enter" style="margin-bottom:14px;background:linear-gradient(135deg,#18251e,#131e17);border:1px solid #25D36633;border-radius:10px;padding:14px 18px;display:grid;gap:12px;">
			<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
				<div style="display:flex;align-items:center;gap:12px;">
					<div style="width:38px;height:38px;border-radius:50%;background:#25D366;color:#101312;display:flex;align-items:center;justify-content:center;font-size:18px;">💬</div>
					<div>
						<strong style="color:var(--ink);font-size:13px;display:flex;align-items:center;gap:6px;">Community &amp; Member Group Chat</strong>
						<p style="color:var(--muted);font-size:11px;margin:2px 0 0 0;">Live community group chat for everyone. Share screenshots, tag members, and ask questions.</p>
					</div>
				</div>
				<button class="primary-button" data-page="chat" style="padding:7px 16px;font-size:12px;background:#25D366;color:#101312;font-weight:700;">Join Chat 💬</button>
			</div>
			${((home?.whatsapp_numbers && home.whatsapp_numbers.length) || (state.profile?.is_admin && !state.profile?.is_super_admin)) ? `
			<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid #25D36626;">
				<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
					<div style="width:38px;height:38px;border-radius:8px;background:#25D366;color:#ffffff;display:flex;align-items:center;justify-content:center;flex:0 0 38px;padding:7px;">${icon('whatsapp')}</div>
					<div>
						<div style="font-size:11px;color:#86efac;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;">Official WhatsApp Support</div>
						<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;">
							${(home?.whatsapp_numbers || []).length
								? (home.whatsapp_numbers || []).map((num) => {
									const digits = String(num).replace(/[^\d]/g, '');
									return `<a href="https://wa.me/${safe(digits)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:6px;background:#25D3661f;border:1px solid #25D36666;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;letter-spacing:0.3px;">${safe(num)}</a>`;
								}).join('')
								: `<span style="color:var(--muted);font-size:12px;">No WhatsApp numbers set yet.</span>`
							}
						</div>
					</div>
				</div>
				${(state.profile?.is_admin && !state.profile?.is_super_admin) ? `<button type="button" class="text-button" data-action="edit-whatsapp" style="border:1px solid var(--line);padding:6px 12px;border-radius:6px;">Edit WhatsApp</button>` : ''}
			</div>` : ''}
		</section>
		<section class="home-grid page-enter" aria-label="Account overview"><article class="panel wallet-panel"><div class="wallet-top"><span class="label">Total assets (${safe(cur)})</span><button class="icon-button" data-action="toggle-balance" aria-label="Toggle balance visibility">${icon('eye')}</button></div><div class="wallet-total">${balance(wallet?.total_assets)}</div><div class="wallet-breakdown"><div><strong>${balance(wallet?.invest)}</strong><span>Invest wallet</span></div><div><strong>${balance(wallet?.commission)}</strong><span>Commission wallet</span></div></div>${sessionPrompt()}</article>
			<article class="panel vip-panel"><div><div class="vip-panel-top"><span class="label">${activeEquipment ? 'Active Equipment' : 'Product'}</span><span class="vip-symbol">${icon('vip')}</span></div><div class="vip-tier">${safe(activeEquipment?.product_name || vip?.name || 'Choose a product')}</div><div class="vip-meta">${activeEquipment ? `Indicative: ${money(activeEquipment.daily_income)}/day · Active` : vip ? `Level ${safe(vip.level)} · ${money(vip.deposit_amount)} active` : 'Explore products and choose a plan that fits you.'}</div></div><button class="panel-link" data-page="products"><span>Explore products</span>${icon('arrow')}</button></article></section>
		<section class="quick-actions page-enter" aria-label="Quick actions">${[['deposit', 'Deposit', 'Add funds', 'deposit'], ['withdraw', 'Withdraw', 'Request payout', 'withdraw'], ['events', 'Events', 'Platform updates', 'event'], ['faq', 'FAQ', 'Help center', 'help'], ['invite', 'Invite', 'Earn with referrals', 'invite'], ['about', 'About', 'Learn more', 'about'], ['app', 'App', 'Download app', 'app']].map(([action, label, subtitle, iconName]) => `<button class="quick-action" data-action="${action}"><span class="quick-action-icon">${icon(iconName)}</span><span><strong>${label}</strong><small>${subtitle}</small></span></button>`).join('')}</section>
		${home ? `<section class="section-heading"><div><h2>Withdraw log</h2><p>Recent opt-in member withdrawals</p></div></section><section class="withdraw-list">${withdrawals || emptyPanel('No public withdrawals yet.')}</section>` : ''}
		<section class="section-heading"><div><h2>Currencies &amp; conversion rates</h2><p>Official USD, EUR &amp; UGX conversion rates</p></div><button class="text-button" data-action="choose-currency">Change currency (${safe(cur)})</button></section>
		<section class="market-assets">${miningForexCard}</section>
		${topMinersCard}
		<section class="share-panel"><h2>Share your link &amp; earn</h2><div class="social-row">${renderSocialShareButtons()}</div></section>`;
	renderIcons();
	setNav();
}

function renderProducts() {
	const cur = activeCurrency();
	const cards = state.products.map((product, index) => {
		const owned = state.ownedProducts.find((purchase) => purchase.product_id === product.id && ['pending', 'active'].includes(purchase.status));
		const action = owned ? `<span class="product-status">${safe(owned.status === 'active' ? 'Active product' : 'Awaiting admin approval')}</span>` : `<button class="primary-button product-action" data-action="${state.token ? 'product-purchase' : 'auth'}" data-product-id="${safe(product.id)}">${state.token ? `Buy · ${money(product.cost_price)}` : 'Sign in to buy'} ${icon('arrow')}</button>`;
		return `<article class="product-card page-enter"><div class="product-card-visual" style="--product-image: url('${safe(product.image_path)}')"><img class="product-image" src="${safe(product.image_path)}" alt="${safe(product.name)} mineral product"><span class="product-number">PRODUCT ${String(index + 1).padStart(2, '0')}</span></div><div class="product-card-body"><div class="product-card-heading"><div><p class="eyebrow">Mineral product</p><h2>${safe(product.name)}</h2></div><span class="product-badge">${safe(product.code)}</span></div><p class="product-description">${safe(product.tagline || 'Activation after payment verification.')}</p><div class="product-details"><div><span>Product price</span><strong>${money(product.cost_price)}</strong></div><div><span>Indicative daily</span><strong>${money(product.daily_income)}/day</strong></div><div><span>Duration</span><strong>${product.duration_days ? `${safe(product.duration_days)} days` : 'Open'}</strong></div></div>${action}</div></article>`;
	}).join('');
	$('#page-content').innerHTML = `${heading('Products', 'Mineral products', `Prices and daily earnings shown in ${cur}. Pay from your wallet or send the converted amount and submit your transaction ID.`)}<section class="product-grid">${cards || emptyPanel('No products are currently available.')}</section>`;
	renderIcons(); setNav();
}

function drawStakeTrendChart() {
	const canvas = $('#stake-trend-chart');
	if (!canvas) return;

	const context = canvas.getContext('2d');
	if (!context) return;

	const deviceScale = Math.max(1, window.devicePixelRatio || 1);
	const width = Math.max(320, Math.round(canvas.getBoundingClientRect().width || 640));
	const height = 300;
	canvas.width = Math.round(width * deviceScale);
	canvas.height = Math.round(height * deviceScale);
	canvas.style.height = `${height}px`;
	context.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
	context.clearRect(0, 0, width, height);

	const rounds = (state.miningRounds?.data || [])
		.filter((round) => round.status === 'settled')
		.reverse();
	const liveRound = state.mining?.round?.status === 'running'
		? state.mining.round
		: null;

	if (liveRound && !rounds.some((round) => round.id === liveRound.id)) {
		rounds.push({
			...liveRound,
			status: 'running',
			tick_ms: state.mining?.rules?.tick_ms || 500,
		});
	}

	const roundPoints = [];

	rounds.forEach((round) => {
		const indices = (Array.isArray(round.index_series_ppm) ? round.index_series_ppm : [])
			.map(Number)
			.filter((index) => Number.isFinite(index) && index > 0);
		if (!indices.length) return;

		const closingIndex = indices[indices.length - 1];
		roundPoints.push({
			usd: closingIndex / 1000000,
			ugx: 1000000 / closingIndex,
		});
	});

	if (!roundPoints.length) {
		context.fillStyle = '#8c9890';
		context.font = '12px "DM Sans", sans-serif';
		context.textAlign = 'center';
		context.fillText('Waiting for live or settled round data.', width / 2, height / 2);
		return;
	}

	const margin = { top: 18, right: 14, bottom: 30, left: 62 };
	const plotWidth = width - margin.left - margin.right;
	const plotHeight = height - margin.top - margin.bottom;
	const logValues = roundPoints.flatMap((point) => [Math.log(point.usd), Math.log(point.ugx)]);
	const rawMin = Math.min(...logValues);
	const rawMax = Math.max(...logValues);
	const padding = Math.max((rawMax - rawMin) * 0.12, 0.005);
	const minLogValue = rawMin - padding;
	const maxLogValue = rawMax + padding;
	const logValueRange = Math.max(maxLogValue - minLogValue, 0.01);
	const yFor = (value) => margin.top + ((maxLogValue - Math.log(value)) / logValueRange) * plotHeight;
	const xFor = (index) => margin.left + (roundPoints.length === 1 ? 0.5 : index / (roundPoints.length - 1)) * plotWidth;

	context.font = '10px "DM Sans", sans-serif';
	context.textBaseline = 'middle';
	for (let grid = 0; grid <= 4; grid += 1) {
		const y = margin.top + (plotHeight * grid) / 4;
		const labelValue = Math.exp(maxLogValue - (logValueRange * grid) / 4);
		context.strokeStyle = '#2a332d';
		context.beginPath();
		context.moveTo(margin.left, y);
		context.lineTo(width - margin.right, y);
		context.stroke();
		context.fillStyle = '#8c9890';
		context.textAlign = 'right';
		context.fillText(`${labelValue.toFixed(3)}x`, margin.left - 8, y);
	}

	if (minLogValue <= 0 && maxLogValue >= 0) {
		const baselineY = yFor(1);
		context.strokeStyle = '#68746d';
		context.setLineDash([4, 4]);
		context.beginPath();
		context.moveTo(margin.left, baselineY);
		context.lineTo(width - margin.right, baselineY);
		context.stroke();
		context.setLineDash([]);
	}

	const colors = { usd: '#6ed4a7', ugx: '#8dc5f8' };
	['usd', 'ugx'].forEach((side) => {
		context.strokeStyle = colors[side];
		context.lineWidth = 1.5;
		context.beginPath();
		roundPoints.forEach((point, index) => {
			const x = xFor(index);
			const y = yFor(point[side]);
			if (index === 0) {
				context.moveTo(x, y);
			} else {
				context.lineTo(x, y);
			}
		});
		context.stroke();

		const markerInterval = Math.max(1, Math.ceil(roundPoints.length / 50));
		roundPoints.forEach((point, index) => {
			if (index % markerInterval !== 0 && index !== roundPoints.length - 1) return;
			context.fillStyle = colors[side];
			context.beginPath();
			context.arc(xFor(index), yFor(point[side]), 2, 0, Math.PI * 2);
			context.fill();
		});
	});

	context.fillStyle = '#8c9890';
	context.font = '9px "DM Sans", sans-serif';
	context.textAlign = 'left';
	context.fillText('OLDER ROUNDS', margin.left, height - 9);
	context.textAlign = 'right';
	context.fillText(liveRound ? 'NEWER ROUNDS · LIVE' : 'NEWER ROUNDS', width - margin.right, height - 9);
}

function drawStakeOutcomeChart() {
	const canvas = $('#stake-outcome-chart');
	if (!canvas) return;

	const context = canvas.getContext('2d');
	if (!context) return;

	const entries = (state.miningHistory?.data || [])
		.filter((stake) => ['cashed', 'lost'].includes(stake.status))
		.map((stake) => ({
			roundId: stake.stake_round_id,
			result: Number(stake.payout || 0) - Number(stake.amount || 0),
		}))
		.reverse();
	const deviceScale = Math.max(1, window.devicePixelRatio || 1);
	const containerWidth = Math.max(320, Math.round(canvas.parentElement?.getBoundingClientRect().width || 640));
	const width = Math.max(containerWidth, entries.length * 52);
	const height = 300;
	canvas.style.width = `${width}px`;
	canvas.style.height = `${height}px`;
	canvas.width = Math.round(width * deviceScale);
	canvas.height = Math.round(height * deviceScale);
	context.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
	context.clearRect(0, 0, width, height);

	if (!entries.length) {
		context.fillStyle = '#8c9890';
		context.font = '12px "DM Sans", sans-serif';
		context.textAlign = 'center';
		context.fillText('No settled wins or losses yet.', width / 2, height / 2);
		return;
	}

	const currency = activeCurrency();
	const currencyRate = rateFor(currency);
	const formatCompactAmount = (value) => {
		const converted = Math.abs(value) * currencyRate;
		const sign = value > 0 ? '+' : value < 0 ? '-' : '';
		const prefix = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '';
		if (converted >= 1000000) {
			return `${sign}${prefix}${(converted / 1000000).toFixed(1)}M`;
		}
		if (converted >= 1000) {
			return `${sign}${prefix}${(converted / 1000).toFixed(1)}K`;
		}

		return `${sign}${prefix}${converted.toFixed(currency === 'UGX' ? 0 : 2)}`;
	};
	const margin = { top: 24, right: 14, bottom: 38, left: 66 };
	const plotWidth = width - margin.left - margin.right;
	const plotHeight = height - margin.top - margin.bottom;
	const maxResult = Math.max(...entries.map((entry) => Math.abs(entry.result)), 0.01);
	const halfRange = maxResult * 1.2;
	const zeroY = margin.top + plotHeight / 2;
	const yFor = (value) => zeroY - (value / halfRange) * (plotHeight / 2);
	const slotWidth = plotWidth / entries.length;
	const barWidth = Math.max(7, Math.min(28, slotWidth * 0.55));

	context.font = '9px "DM Sans", sans-serif';
	context.textBaseline = 'middle';
	[-1, -0.5, 0, 0.5, 1].forEach((fraction) => {
		const value = maxResult * fraction;
		const y = yFor(value);
		context.strokeStyle = fraction === 0 ? '#68746d' : '#2a332d';
		context.beginPath();
		context.moveTo(margin.left, y);
		context.lineTo(width - margin.right, y);
		context.stroke();
		context.fillStyle = '#8c9890';
		context.textAlign = 'right';
		context.fillText(formatCompactAmount(value), margin.left - 8, y);
	});

	entries.forEach((entry, index) => {
		const x = margin.left + (index + 0.5) * slotWidth;
		const outcomeY = yFor(entry.result);
		const barTop = Math.min(zeroY, outcomeY);
		const barHeight = Math.max(Math.abs(outcomeY - zeroY), 2);
		const color = entry.result > 0 ? '#6ed4a7' : entry.result < 0 ? '#fb7185' : '#8c9890';

		context.fillStyle = color;
		context.fillRect(x - barWidth / 2, barTop, barWidth, barHeight);
		context.fillStyle = '#c4cdc5';
		context.font = '8px "DM Sans", sans-serif';
		context.textAlign = 'center';
		const valueLabelY = entry.result >= 0
			? Math.max(margin.top + 6, barTop - 8)
			: Math.min(height - margin.bottom + 5, barTop + barHeight + 8);
		context.fillText(formatCompactAmount(entry.result), x, valueLabelY, slotWidth - 2);
		context.fillStyle = '#8c9890';
		context.fillText(`#${entry.roundId}`, x, height - 17, slotWidth - 2);
	});
}

function stakeMaskMetrics(round, myStake) {
	const stakeUsd = Number(myStake?.amount || 0);
	const mult = round?.status === 'running' ? Number(round.multipliers?.[myStake.side] || 1) : 1;
	const liveUsd = stakeUsd * mult;
	const isLoss = liveUsd < stakeUsd - 1e-6;
	const diffPct = ((mult - 1) * 100).toFixed(2);
	const signPrefix = mult >= 1 ? '+' : '';
	return { stakeUsd, mult, liveUsd, isLoss, diffPct, signPrefix };
}

function renderStakeVideoCard(round, myStake) {
	const m = stakeMaskMetrics(round, myStake);
	const statusNote = round?.status === 'open'
		? `Staked <strong>${money(myStake.amount)}</strong> on <strong>${safe(myStake.side?.toUpperCase())}</strong> · Starting in ${Math.ceil(Number(round.seconds_to_start ?? 0))}s...`
		: `Mining active: <strong>${money(myStake.amount)}</strong> on <strong>${safe(myStake.side?.toUpperCase())}</strong> · Status: <strong>${safe(myStake.status)}</strong>`;
	return `<div class="stake-video-wrap">
		<div class="stake-video-stage">
			<video class="stake-video-bg" src="/videos/stake-mining.mp4" autoplay muted loop playsinline preload="auto"></video>
			<div id="stake-video-mask" class="stake-video-mask ${m.isLoss ? 'is-loss' : 'is-gain'}">
				<strong id="stake-mask-amount">${money(m.liveUsd)}</strong>
				<small id="stake-mask-meta">${safe(m.mult.toFixed(4))}x (${m.signPrefix}${m.diffPct}%)</small>
			</div>
		</div>
		<p id="stake-video-caption" class="stake-video-caption">${statusNote}</p>
	</div>`;
}

function updateStakeVideoMask(round, myStake) {
	if (!myStake) return;
	const maskEl = $('#stake-video-mask');
	if (!maskEl) return;
	const m = stakeMaskMetrics(round, myStake);
	maskEl.classList.toggle('is-loss', m.isLoss);
	maskEl.classList.toggle('is-gain', !m.isLoss);
	const amtEl = $('#stake-mask-amount');
	if (amtEl) amtEl.textContent = money(m.liveUsd);
	const metaEl = $('#stake-mask-meta');
	if (metaEl) metaEl.textContent = `${m.mult.toFixed(4)}x (${m.signPrefix}${m.diffPct}%)`;
	const capEl = $('#stake-video-caption');
	if (capEl) {
		capEl.innerHTML = round?.status === 'open'
			? `Staked <strong>${money(myStake.amount)}</strong> on <strong>${safe(myStake.side?.toUpperCase())}</strong> · Starting in ${Math.ceil(Number(round.seconds_to_start ?? 0))}s...`
			: `Mining active: <strong>${money(myStake.amount)}</strong> on <strong>${safe(myStake.side?.toUpperCase())}</strong> · Status: <strong>${safe(myStake.status)}</strong>`;
	}
}

function renderMining(inPlaceOnly = false) {
	const mining = state.mining;
	const round = mining?.round;
	const isAdult = mining?.adult_confirmed;
	const limits = mining?.limits;
	const myStake = round?.my_stake;
	const tab = state.miningTab || 'rounds';

	let statusBadge = '<span class="tag">No active round</span>';
	if (mining?.paused) statusBadge = '<span class="tag danger-button">Paused</span>';
	else if (round?.status === 'open') statusBadge = `<span class="tag tag-good">Open · Starts in ${Math.ceil(Number(round.seconds_to_start ?? 0))}s</span>`;
	else if (round?.status === 'running') statusBadge = `<span class="tag tag-good">Live Round · Tick ${safe(round.tick ?? 0)}</span>`;
	else if (round?.status === 'settled') statusBadge = '<span class="tag">Settled</span>';
	else if (round?.status === 'void') statusBadge = '<span class="tag">Void (Refunded)</span>';

	const arenaEl = $('#mining-arena-section');
	if (inPlaceOnly && arenaEl && round && state.miningLastStatus === round.status && state.miningLastStake === (myStake ? myStake.status : null) && ['arena', 'rounds', 'history'].includes(tab)) {
		state.miningLastRoundId = round.id;
		const badge = $('#mining-status-badge');
		if (badge) badge.innerHTML = statusBadge;

		const limitsEl = $('#mining-daily-limits');
		if (limitsEl) limitsEl.innerHTML = `Daily Limit: <b>${money(limits?.daily_limit || 0)}</b> · Staked Today: <b>${money(limits?.staked_today || 0)}</b>`;

		if (round?.status === 'open') {
			const roundIdEl = $('#mining-round-id');
			if (roundIdEl) roundIdEl.textContent = `Round #${round.id}`;
			const seedEl = $('#mining-seed-hash');
			if (seedEl) seedEl.textContent = `Seed: ${safe(round.server_seed_hash?.slice(0, 16) || '')}...`;
			const countdownEl = $('#mining-countdown-title');
			if (countdownEl) countdownEl.textContent = `Starting in ${Math.ceil(Number(round.seconds_to_start ?? 0))}s`;
			const playersEl = $('#mining-players-text');
			if (playersEl) playersEl.innerHTML = `Players in pool: <b>${safe(round.players ?? 0)}</b>`;
			const sidesEl = $('#mining-side-totals');
			if (sidesEl) sidesEl.innerHTML = `USD Side: <b>${money(round.side_totals?.usd || 0)}</b> | UGX Side: <b>${money(round.side_totals?.ugx || 0)}</b>`;
		} else if (round?.status === 'running') {
			const mUSD = round.multipliers?.usd || '1.0000';
			const mUGX = round.multipliers?.ugx || '1.0000';
			const usdEl = $('#mining-usd-multiplier');
			if (usdEl) usdEl.textContent = `${safe(mUSD)}x`;
			const ugxEl = $('#mining-ugx-multiplier');
			if (ugxEl) ugxEl.textContent = `${safe(mUGX)}x`;
			const poolEl = $('#mining-pool-total');
			if (poolEl) poolEl.innerHTML = `Pool: <b>${money(round.pool_total)}</b>`;
			const capEl = $('#mining-cap-total');
			if (capEl) capEl.innerHTML = `Payout Cap: <b>${money(round.cap_total)} (${safe(mining?.rules?.payout_cap_pct || 90)}%)</b>`;
			const timeEl = $('#mining-time-left');
			if (timeEl) timeEl.innerHTML = `Time Left: <b>${Math.ceil(Number(round.seconds_left ?? 0))}s</b>`;
		}
		updateStakeVideoMask(round, myStake);
		if (tab === 'rounds') drawStakeTrendChart();
		return;
	}

	const cur = activeCurrency();
	state.miningLastStatus = round?.status;
	state.miningLastRoundId = round?.id;
	state.miningLastStake = myStake ? myStake.status : null;
	const currentInp = $('#stake-amount-input');
	const stakeInputWasFocused = document.activeElement === currentInp;
	if (currentInp && currentInp.dataset.currency === cur) {
		state.stakeInputAmount = currentInp.value;
	} else if (state.stakeInputCurrency !== cur) {
		state.stakeInputAmount = moneyInput(10, cur);
		state.stakeInputCurrency = cur;
	}

	let arenaBody = '';
	if (!state.token) {
		arenaBody = `<div class="empty-state">Sign in to participate in The Mine.<br><br><button class="primary-button" data-action="auth">Sign in ${icon('arrow')}</button></div>`;
	} else if (!isAdult) {
		arenaBody = `<div class="info-banner"><span>${icon('shield')}</span><span><strong>Age Verification Required:</strong> You must confirm you are 18+ to enter rounds.</span></div>
			<button class="primary-button" data-action="stake-confirm-adult-modal">Confirm 18+ to Play</button>`;
	} else if (round?.status === 'running') {
		const mUSD = round.multipliers?.usd || '1.0000';
		const mUGX = round.multipliers?.ugx || '1.0000';
		const myStakeHtml = myStake ? `${renderStakeVideoCard(round, myStake)}
			${myStake.status === 'active' ? `<button class="primary-button" style="width:100%;margin-top:10px;font-size:14px;min-height:46px;" data-action="stake-cashout">Cash Out Now</button>` : '<p class="form-note">Cash-out requested. Settling at tick close...</p>'}` : `<p class="form-note">Round is live. You can enter the next round once this round settles.</p>`;

		arenaBody = `<div class="metric-grid" style="grid-template-columns:1fr 1fr;margin:12px 0;">
				<div class="metric-card" style="border-color:#6ed4a744;text-align:center;">
					<span style="font-weight:700;color:var(--lime);">USD Multiplier</span>
					<strong id="mining-usd-multiplier" style="font-size:32px;color:var(--lime);">${safe(mUSD)}x</strong>
					<small>Pool Staked: ${money(round.side_totals?.usd || 0)}</small>
				</div>
				<div class="metric-card" style="border-color:#536044;text-align:center;">
					<span style="font-weight:700;color:#8dc5f8;">UGX Multiplier</span>
					<strong id="mining-ugx-multiplier" style="font-size:32px;color:#8dc5f8;">${safe(mUGX)}x</strong>
					<small>Pool Staked: ${money(round.side_totals?.ugx || 0)}</small>
				</div>
			</div>
			<div style="display:flex;justify-content:space-between;color:var(--muted);font-size:11px;margin-bottom:10px;">
				<span id="mining-pool-total">Pool: <b>${money(round.pool_total)}</b></span>
				<span id="mining-cap-total">Payout Cap: <b>${money(round.cap_total)} (${safe(mining?.rules?.payout_cap_pct || 90)}%)</b></span>
				<span id="mining-time-left">Time Left: <b>${Math.ceil(Number(round.seconds_left ?? 0))}s</b></span>
			</div>
			${myStakeHtml}`;
	} else if (round?.status === 'open') {
		const minStakeLocal = moneyInput(mining?.rules?.min_stake || 1, cur, 'ceil');
		const maxStakeLocal = moneyInput(mining?.rules?.max_stake || 500, cur, 'floor');
		const myStakeHtml = myStake ? renderStakeVideoCard(round, myStake)
			: `<div style="display:grid;gap:12px;margin-top:14px;">
				<label class="form-field">Stake Amount (${safe(cur)})
					<input id="stake-amount-input" data-currency="${safe(cur)}" type="number" min="${safe(minStakeLocal)}" max="${safe(maxStakeLocal)}" step="${cur === 'UGX' ? '1' : '0.01'}" value="${safe(state.stakeInputAmount ?? moneyInput(10, cur))}">
				</label>
				<div style="display:flex;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
					${[5, 10, 25, 50, 100].map(v => { const lv = moneyInput(v, cur); return `<button type="button" class="segment-button" data-action="set-stake-amount" data-val="${safe(lv)}">${money(v)}</button>`; }).join('')}
				</div>
				<div id="stake-feedback" class="stake-alert${state.stakeFeedback ? ` is-${state.stakeFeedback.type}` : ''}" ${state.stakeFeedback ? '' : 'hidden'}>${state.stakeFeedback ? safe(state.stakeFeedback.message) : ''}</div>
				<div class="stake-side-grid">
					<button type="button" class="primary-button stake-side-btn is-usd" data-action="stake-enter" data-side="usd">Mine Now (USD Side)</button>
					<button type="button" class="primary-button stake-side-btn is-ugx" data-action="stake-enter" data-side="ugx">Mine Now (UGX Side)</button>
				</div>
			</div>`;

		arenaBody = `<div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0;">
				<div>
					<p class="eyebrow" id="mining-round-id">Round #${safe(round.id)}</p>
					<h2 id="mining-countdown-title" style="margin:4px 0;font-size:24px;">Starting in ${Math.ceil(Number(round.seconds_to_start ?? 0))}s</h2>
					<p id="mining-players-text" class="mining-copy">Players in pool: <b>${safe(round.players ?? 0)}</b></p>
				</div>
				<div style="text-align:right;">
					<span class="label">Side Totals</span>
					<div id="mining-side-totals" style="font-size:12px;margin-top:4px;">USD Side: <b>${money(round.side_totals?.usd || 0)}</b> | UGX Side: <b>${money(round.side_totals?.ugx || 0)}</b></div>
				</div>
			</div>
			${myStakeHtml}`;
	} else {
		arenaBody = `<div class="empty-state">${mining?.paused ? 'Rounds are paused by administration.' : 'Preparing next round...'}</div>`;
	}

	let tabContent = '';
	if (tab === 'history') {
		const historyRows = (state.miningHistory?.data || []).map(s => `
			<div class="list-row">
				<span>#${safe(s.id)}</span>
				<strong>${money(s.amount)} on ${safe(s.side?.toUpperCase())}</strong>
				<span><b class="tag ${s.status === 'cashed' ? 'tag-good' : s.status === 'lost' ? 'danger-button' : ''}">${safe(s.status)}</b></span>
				<span>${s.payout && Number(s.payout) > 0 ? `+${money(s.payout)}` : (s.status === 'cashed' ? money(s.payout) : '—')}</span>
				<span>${safe(String(s.created_at || '').slice(0, 16))}</span>
			</div>
		`).join('');
		tabContent = `<section class="panel" style="padding:16px;margin-bottom:12px;overflow:hidden;">
			<div style="display:flex;gap:16px;flex-wrap:wrap;margin:0 0 10px;color:var(--muted);font-size:10px;">
				<span style="display:inline-flex;align-items:center;gap:6px;"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#6ed4a7;"></i>Won</span>
				<span style="display:inline-flex;align-items:center;gap:6px;"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#fb7185;"></i>Lost</span>
				<span>Net result per settled round (${safe(activeCurrency())})</span>
			</div>
			<div style="width:100%;overflow-x:auto;"><canvas id="stake-outcome-chart" role="img" aria-label="Net winnings and losses for settled stake rounds"></canvas></div>
		</section><section class="panel list-panel">${historyRows || emptyPanel('No stakes placed yet.')}</section>${renderPagination(state.miningHistory, 'mining-history-page')}`;
	} else if (tab === 'rounds') {
		const liveTag = round?.status === 'running'
			? `<span class="tag tag-good">LIVE · Round #${safe(round.id)}</span>`
			: '';
		tabContent = `<section class="panel" style="padding:16px;overflow:hidden;">
			${liveTag ? `<div style="display:flex;justify-content:flex-end;margin-bottom:8px;">${liveTag}</div>` : ''}
			<div style="display:flex;gap:16px;flex-wrap:wrap;margin:12px 0;color:var(--muted);font-size:10px;">
				<span style="display:inline-flex;align-items:center;gap:6px;"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#6ed4a7;"></i>USD-side multiplier (x)</span>
				<span style="display:inline-flex;align-items:center;gap:6px;"><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#8dc5f8;"></i>UGX-side multiplier (x)</span>
			</div>
			<div style="width:100%;overflow:hidden;"><canvas id="stake-trend-chart" role="img" aria-label="USD and UGX round-end multiplier trend on a logarithmic scale" style="display:block;width:100%;height:300px;"></canvas></div>
			${state.miningRounds?.current_page < state.miningRounds?.last_page ? `<div style="display:flex;justify-content:center;margin-top:12px;"><button class="secondary-button" data-action="mining-rounds-more" ${state.miningRoundsLoadingMore ? 'disabled' : ''}>${state.miningRoundsLoadingMore ? 'Loading older rounds...' : 'Load older rounds'}</button></div>` : ''}
		</section>`;
	}

	const investUsd = state.profile?.invest_balance ?? state.home?.wallets?.invest ?? 0;
	const commissionUsd = state.profile?.total_commission ?? state.home?.wallets?.commission ?? state.profile?.commission_balance ?? 0;

	const forexBanner = state.token ? `
		<section class="panel" style="margin-bottom:14px;background:var(--card-bg,#1a201c);border:1px solid var(--line);border-radius:8px;padding:14px 16px;">
			<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
				<div>
					<div style="font-size:11px;font-weight:700;color:var(--lime);letter-spacing:0.5px;text-transform:uppercase;">Active Currency: ${safe(cur)}</div>
					<div style="font-size:12px;color:var(--muted);margin-top:2px;">
						1 USD = <b>€${amount(rateFor('EUR'), 4)} EUR</b> &nbsp;|&nbsp;
						1 USD = <b>${amount(rateFor('UGX'), 0)} UGX</b>
					</div>
				</div>
				<div style="display:flex;gap:6px;">
					<button class="primary-button" data-action="choose-currency" style="padding:6px 14px;font-size:12px;min-height:34px;">Switch Currency (${safe(cur)}) ⇄</button>
				</div>
			</div>
			<div style="display:grid;grid-template-columns:repeat(2, 1fr);gap:10px;background:rgba(0,0,0,0.25);padding:10px 12px;border-radius:6px;font-size:11px;">
				<div><span style="color:var(--muted);">Invest Wallet:</span><br><strong style="font-size:13px;color:var(--lime);">${money(investUsd)}</strong></div>
				<div><span style="color:var(--muted);">Commission Wallet:</span><br><strong style="font-size:13px;color:var(--ink);">${money(commissionUsd)}</strong></div>
			</div>
		</section>` : '';

	const megaWeekend = mining?.mega_weekend;
	const megaWeekendBanner = (megaWeekend && megaWeekend.enabled) ? `
		<section class="panel" style="margin-bottom:14px;background:linear-gradient(135deg, rgba(234,179,8,0.22), rgba(110,212,167,0.18));border:1px solid #facc15;border-radius:8px;padding:14px 16px;">
			<div style="display:flex;align-items:center;gap:12px;">
				<span style="font-size:26px;">⚡</span>
				<div style="flex:1;">
					<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
						<strong style="color:#facc15;font-size:13px;letter-spacing:0.5px;text-transform:uppercase;">Mega Weekend Active</strong>
						<span class="tag tag-good" style="background:#facc15;color:#000;font-weight:700;font-size:10px;">${safe(megaWeekend.payout_cap_pct || 96)}% WIN PAYOUT CAP</span>
					</div>
					<p style="margin:3px 0 0;font-size:12px;color:#eee;">
						${safe(megaWeekend.banner_text || 'Boosted Mining Yields & High-Multiplier Rounds Active! House margin reduced to minimal levels.')}
					</p>
				</div>
			</div>
		</section>` : '';

	$('#page-content').innerHTML = `
		${heading('Arena', 'Mining Rounds', '')}
		${megaWeekendBanner}
		${forexBanner}
		<section id="mining-arena-section" class="mining-hero" style="display:block;margin-bottom:16px;">
			<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:14px;">
				<div style="display:flex;align-items:center;gap:10px;">
					<strong>The Mine</strong>
					<span id="mining-status-badge">${statusBadge}</span>
				</div>
				${round?.server_seed_hash ? `<small id="mining-seed-hash" style="color:var(--muted);font-family:monospace;" title="Committed before round opens">Seed: ${safe(round.server_seed_hash.slice(0, 16))}...</small>` : ''}
			</div>
			${arenaBody}
		</section>

		${state.token ? `
		<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border:1px solid var(--line);border-radius:6px;background:var(--panel);margin-bottom:16px;font-size:11px;">
			<span id="mining-daily-limits">Daily Limit: <b>${money(limits?.daily_limit || 0)}</b> · Staked Today: <b>${money(limits?.staked_today || 0)}</b></span>
			<div style="display:flex;gap:8px;">
				<button class="text-button" data-action="stake-limit-modal">Set Daily Limit</button>
				<button class="text-button" data-action="stake-exclude-modal">Self-Exclude</button>
			</div>
		</div>` : ''}

		<div class="segmented" style="margin-bottom:12px;">
			<button class="segment-button ${tab === 'rounds' ? 'is-active' : ''}" data-mining-tab="rounds">USD/UGX Trend</button>
			<button class="segment-button ${tab === 'history' ? 'is-active' : ''}" data-mining-tab="history">My Stakes</button>
			<button class="segment-button ${tab === 'arena' ? 'is-active' : ''}" data-mining-tab="arena">Live Arena</button>
		</div>

		${tabContent}
	`;
	renderIcons();
	setNav();
	if (stakeInputWasFocused) {
		const nextInp = $('#stake-amount-input');
		if (nextInp) {
			nextInp.focus({ preventScroll: true });
		}
	}
	if (tab === 'rounds') drawStakeTrendChart();
	if (tab === 'history') drawStakeOutcomeChart();
}

function formatChatMentions(text) {
	if (!text) return '';
	return safe(text).replace(/@([a-zA-Z0-9_\-\.]+)/g, '<span class="chat-mention" data-action="quick-tag" data-user="$1">@$1</span>');
}

function scrollChatToBottom(smooth = true) {
	const stream = $('#chat-stream');
	if (stream) {
		stream.scrollTo({ top: stream.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
	}
}

function chatUsernameHue(username) {
	const normalizedUsername = String(username || 'Member').trim().toLowerCase();
	let hash = 2166136261;
	for (let index = 0; index < normalizedUsername.length; index += 1) {
		hash ^= normalizedUsername.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return (hash >>> 0) % 360;
}

function clearChatImageObjectUrls() {
	state.chatImageObserver?.disconnect();
	state.chatImageObserver = null;
	state.chatImageObjectUrls.forEach((url) => URL.revokeObjectURL(url));
	state.chatImageObjectUrls = [];
}

function clearChatDraft() {
	if (state.chatAttachmentPreview?.startsWith('blob:')) URL.revokeObjectURL(state.chatAttachmentPreview);
	state.chatReplyingTo = null;
	state.chatAttachmentFile = null;
	state.chatAttachmentPreview = null;
	state.chatShowTags = false;
}

async function loadPrivateChatImage(imageWrap) {
	imageWrap.dataset.privateImageLoaded = 'true';
	try {
		const response = await fetch(imageWrap.dataset.privateImageUrl, {
			headers: { Accept: 'image/*', Authorization: `Bearer ${state.token}` },
		});
		if (response.status === 401) {
			clearSession();
			throw new Error('Your session expired. Sign in again to view this image.');
		}
		if (!response.ok) throw new Error(`Private image request failed (${response.status}).`);

		const objectUrl = URL.createObjectURL(await response.blob());
		state.chatImageObjectUrls.push(objectUrl);
		const image = $('img.chat-bubble-image', imageWrap);
		image.src = objectUrl;
		image.dataset.imgUrl = objectUrl;
		image.hidden = false;
		$('.chat-image-loading', imageWrap)?.remove();
	} catch (error) {
		console.error('Unable to load private chat image.', error);
		const placeholder = $('.chat-image-loading', imageWrap);
		if (placeholder) placeholder.textContent = 'Private image could not be loaded.';
	}
}

function loadPrivateChatImages(container) {
	const imageWraps = $$('.chat-image-wrap[data-private-image-url]:not([data-private-image-loaded])', container);
	if (!imageWraps.length) return;

	if (!('IntersectionObserver' in window)) {
		imageWraps.forEach((imageWrap) => loadPrivateChatImage(imageWrap));
		return;
	}

	if (!state.chatImageObserver) {
		state.chatImageObserver = new IntersectionObserver((entries, observer) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					observer.unobserve(entry.target);
					loadPrivateChatImage(entry.target);
				}
			});
		}, { root: container, rootMargin: '160px' });
	}

	imageWraps.forEach((imageWrap) => state.chatImageObserver.observe(imageWrap));
}

function renderChatBubble(msg) {
	const isMine = Boolean(msg.is_me);
	const isStaff = Boolean(msg.is_staff);
	const senderHue = chatUsernameHue(msg.user_name);
	const senderInitial = safe(msg.user_avatar || 'M');
	const senderAvatarHtml = msg.user_avatar_url
		? `<img src="${safe(msg.user_avatar_url)}" alt="">`
		: senderInitial;

	let replyHtml = '';
	if (msg.reply_to) {
		replyHtml = `
			<div class="chat-reply-quote" data-action="focus-chat-message" data-msg-id="${safe(msg.reply_to.id)}">
				<div class="chat-quote-sender" style="--chat-user-hue:${chatUsernameHue(msg.reply_to.user_name)}">${safe(msg.reply_to.user_name)}</div>
				<div class="chat-quote-text">${msg.reply_to.image_url ? '📷 [Photo] ' : ''}${safe(msg.reply_to.message || '')}</div>
			</div>
		`;
	}

	let imageHtml = '';
	if (msg.image_url) {
		const isPrivateImage = msg.type === 'private' && String(msg.image_url).startsWith('/api/chat/messages/');
		imageHtml = isPrivateImage
			? `
				<div class="chat-image-wrap" data-private-image-url="${safe(msg.image_url)}">
					<div class="chat-image-loading">Loading private image…</div>
					<img class="chat-bubble-image" data-action="view-image" data-img-url="" alt="Shared private photo" loading="lazy" hidden>
				</div>
			`
			: `
				<div class="chat-image-wrap">
					<img src="${safe(msg.image_url)}" class="chat-bubble-image" data-action="view-image" data-img-url="${safe(msg.image_url)}" alt="Shared photo" loading="lazy">
				</div>
			`;
	}

	const textHtml = msg.message ? `<div class="chat-msg-text">${formatChatMentions(msg.message)}</div>` : '';

	const actionsHtml = `
		<div class="chat-msg-actions">
			<button type="button" class="chat-action-icon" data-action="reply-chat-message" data-msg-id="${safe(msg.id)}" title="Reply">${icon('reply')}</button>
			${state.chatType === 'group' ? `<button type="button" class="chat-action-icon" data-action="tag-chat-user" data-user="${safe(msg.user_name)}" title="Tag">${icon('at')}</button>` : ''}
			${(isMine || state.profile?.is_admin) ? `<button type="button" class="chat-action-icon" data-action="delete-chat-message" data-msg-id="${safe(msg.id)}" title="Delete">${icon('trash')}</button>` : ''}
		</div>
	`;

	return `
		<div class="chat-bubble-row ${isMine ? 'mine' : 'theirs'}" id="chat-msg-${safe(msg.id)}">
			<div class="chat-avatar" style="width:32px;height:32px;font-size:12px;flex-shrink:0;">${senderAvatarHtml}</div>
			<div class="chat-bubble ${isMine ? 'mine' : 'theirs'}">
				${actionsHtml}
				${!isMine ? `
					<div class="chat-sender-header">
						<span class="chat-sender-name" style="--chat-user-hue:${senderHue}" ${state.chatType === 'group' ? `data-action="tag-chat-user" data-user="${safe(msg.user_name)}"` : ''}>${safe(msg.user_name)}</span>
						${isStaff ? `<span class="chat-staff-badge">Staff</span>` : ''}
					</div>` : ''}
				${replyHtml}
				${imageHtml}
				${textHtml}
				<div class="chat-bubble-meta">
					<span>${safe(msg.time_clock || '')}</span>
					<span style="display:inline-flex;">${isMine ? '✓✓' : ''}</span>
				</div>
			</div>
		</div>
	`;
}

function appendChatMessages(newMsgs) {
	const stream = $('#chat-stream');
	if (!stream) return;
	const nearBottom = stream.scrollHeight - stream.scrollTop - stream.clientHeight < 140;
	newMsgs.forEach((msg) => {
		if (!$(`#chat-msg-${msg.id}`, stream)) {
			stream.insertAdjacentHTML('beforeend', renderChatBubble(msg));
		}
	});
	loadPrivateChatImages(stream);
	if (nearBottom) {
		scrollChatToBottom(true);
	}
}

function renderChatInputPreview() {
	const box = $('#chat-previews-container');
	if (!box) return;

	let previewContent = '';
	if (state.chatReplyingTo) {
		previewContent += `
			<div class="chat-preview-box">
				<div class="chat-preview-content">
					<span style="color:#25D366;">${icon('reply')}</span>
					<div>
						<strong style="color:var(--ink);">${safe(state.chatReplyingTo.user_name)}</strong>
						<div style="color:var(--muted);font-size:10px;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
							${state.chatReplyingTo.image_url ? '📷 [Photo] ' : ''}${safe(state.chatReplyingTo.message || '')}
						</div>
					</div>
				</div>
				<button type="button" class="chat-preview-close" data-action="cancel-chat-reply">✕</button>
			</div>
		`;
	}

	if (state.chatAttachmentPreview) {
		previewContent += `
			<div class="chat-preview-box">
				<div class="chat-preview-content">
					<img src="${safe(state.chatAttachmentPreview)}" class="chat-preview-thumb" alt="Preview">
					<div>
						<strong style="color:var(--ink);">Picture attached</strong>
						<div style="color:var(--muted);font-size:10px;">Ready to send with message</div>
					</div>
				</div>
				<button type="button" class="chat-preview-close" data-action="cancel-chat-attachment">✕</button>
			</div>
		`;
	}

	box.innerHTML = previewContent;
}

function renderPrivateChatInbox() {
	const threads = state.chatThreads || [];
	const threadRows = threads.map((thread) => `
		<button type="button" class="chat-inbox-thread" data-action="open-private-thread" data-user-id="${safe(thread.user_id)}">
			<span class="chat-inbox-avatar">${safe((thread.user_name || 'C').slice(0, 1).toUpperCase())}</span>
			<span class="chat-inbox-copy">
				<span class="chat-inbox-title">${safe(thread.user_name || 'Customer')}</span>
				<span class="chat-inbox-meta">${safe(thread.user_email || '')} · ${safe(thread.updated_at || '')}</span>
				<span class="chat-inbox-preview">${safe(thread.last_sender || 'Conversation')}: ${safe(thread.last_message || '')}</span>
			</span>
			<span class="chat-inbox-count">${safe(thread.total_messages || 0)} messages</span>
		</button>
	`).join('');

	$('#page-content').innerHTML = `
		${heading('Chat & Community', 'Private support inbox', 'Conversations are shared with authorized support staff.')}
		<section class="chat-container chat-inbox-container">
			<header class="chat-header">
				<div>
					<div class="chat-header-title">Customer conversations</div>
					<div class="chat-header-sub">Select a customer to review and reply.</div>
				</div>
				<button type="button" class="chat-tab-btn" data-action="switch-chat-tab" data-tab="group">Community group</button>
			</header>
			<div class="chat-inbox-list">
				${state.chatLoadError ? emptyPanel('Unable to load the support inbox. Please try again.') : threadRows || emptyPanel('No private conversations yet.')}
			</div>
		</section>
	`;

	renderIcons();
	setNav();
}

function renderChat() {
	const isGroup = (state.chatType || 'group') === 'group';
	if (!isGroup && state.profile?.is_admin && !state.chatTargetUser) {
		renderPrivateChatInbox();
		return;
	}

	const title = isGroup ? 'DigiPowerX Community' : 'Private Support Conversation';
	const subtitle = isGroup
		? '438+ active miners · Public community group'
		: state.profile?.is_admin
			? 'Shared with authorized support staff.'
			: 'Private to you and authorized support staff.';
	const otherMsg = !isGroup ? (state.chatMessages || []).find((m) => !m.is_me && m.user_avatar_url) : null;
	const headerAvatarHtml = (!isGroup && otherMsg?.user_avatar_url)
		? `<img src="${safe(otherMsg.user_avatar_url)}" alt="">`
		: (isGroup ? '👥' : '💬');

	const messagesHtml = (state.chatMessages || []).map((msg) => renderChatBubble(msg)).join('');

	let tagsBar = '';
	if (state.chatShowTags && isGroup) {
		const tagList = state.chatMembersList.length ? state.chatMembersList : ['Admin', 'Support', 'Everyone'];
		tagsBar = `
			<div style="display:flex;gap:6px;overflow-x:auto;padding:8px 14px;background:#141a16;border-top:1px solid var(--line);flex-shrink:0;">
				<span style="color:var(--muted);font-size:11px;display:flex;align-items:center;">Quick tag:</span>
				${tagList.map(t => `<button type="button" class="segment-button" data-action="quick-tag" data-user="${safe(t)}" style="padding:2px 8px;font-size:11px;border-radius:12px;">@${safe(t)}</button>`).join('')}
			</div>
		`;
	}

	const inputBarHtml = state.token ? `
		<div id="chat-previews-container"></div>
		${tagsBar}
		<form id="chat-send-form" class="chat-input-bar">
			<input type="file" id="chat-file-input" accept="image/*" style="display:none;">
			<button type="button" class="chat-btn-tool" data-action="chat-pick-file" title="Attach picture">
				${icon('paperclip')}
			</button>
			${isGroup ? `<button type="button" class="chat-btn-tool" data-action="chat-toggle-tags" title="Tag members">${icon('at')}</button>` : ''}
			<textarea id="chat-input-text" class="chat-input" rows="1" placeholder="${isGroup ? 'Type a message... (Type @ to tag members)' : 'Write a private message to support...'}" required></textarea>
			<button type="submit" class="chat-btn-send" title="Send message">
				${icon('send')}
			</button>
		</form>
	` : `
		<div style="padding:14px;background:rgba(25,32,28,0.95);text-align:center;border-top:1px solid var(--line);">
			<span style="color:var(--muted);font-size:12px;margin-right:10px;">Sign in to send messages and pictures</span>
			<button class="primary-button" data-action="auth" style="padding:6px 14px;font-size:12px;">Sign in</button>
		</div>
	`;

	$('#page-content').innerHTML = `
		${heading('Chat & Community', isGroup ? 'Group Chat' : 'Private Support Chat', isGroup ? 'Connect with everyone, share pictures, tag members, and quote replies.' : 'Messages are private to you and authorized support staff.')}
		<section class="chat-container">
			<header class="chat-header">
				<div class="chat-header-user">
					<div class="chat-avatar-wrap">
						<div class="chat-avatar">${headerAvatarHtml}</div>
						${isGroup ? '<span class="chat-online-dot"></span>' : ''}
					</div>
					<div>
						<div class="chat-header-title">
							${title}
							${!isGroup ? `<span class="chat-staff-badge" style="background:#25D366;color:#101312;">Private</span>` : ''}
						</div>
						<div class="chat-header-sub">
							<span>${isGroup ? '🟢' : icon('lock')}</span>
							<span>${subtitle}</span>
						</div>
					</div>
				</div>
				${!isGroup && state.profile?.is_admin ? '<button type="button" class="chat-tab-btn" data-action="private-chat-inbox">Back to inbox</button>' : ''}
				${isGroup && state.profile?.is_admin ? '<button type="button" class="chat-tab-btn danger-button" data-action="clear-group-chat" title="Delete all messages in group chat">Clear chat</button>' : ''}
				<div class="chat-tabs">
					<button type="button" class="chat-tab-btn ${isGroup ? 'is-active' : ''}" data-action="switch-chat-tab" data-tab="group">Group for Everyone</button>
					<button type="button" class="chat-tab-btn ${!isGroup ? 'is-active' : ''}" data-action="switch-chat-tab" data-tab="private">Private Chat</button>
				</div>
			</header>

			<div class="chat-stream" id="chat-stream">
				<div class="chat-date-separator">${isGroup ? 'Official DigiPowerX Group' : 'Private support conversation'}</div>
				${state.chatLoadError ? emptyPanel('Unable to load messages. Please try again.') : messagesHtml || emptyPanel('No messages yet. Say hello and share an update!')}
			</div>

			${inputBarHtml}
		</section>
	`;

	renderIcons();
	setNav();
	renderChatInputPreview();
	loadPrivateChatImages($('#chat-stream'));
	setTimeout(() => scrollChatToBottom(false), 50);
}

async function pollChat() {
	if (state.page !== 'chat') {
		clearInterval(state.chatPollTimer);
		state.chatPollTimer = null;
		return;
	}
	try {
		if (state.chatType === 'private' && state.profile?.is_admin && !state.chatTargetUser) {
			const data = await api('admin/chat/private-threads');
			state.chatThreads = data.threads || [];
			renderPrivateChatInbox();
			return;
		}

		const type = state.chatType || 'group';
		const lastMsg = state.chatMessages && state.chatMessages.length ? state.chatMessages[state.chatMessages.length - 1] : null;
		const afterId = lastMsg ? lastMsg.id : 0;
		const params = new URLSearchParams({ type, after_id: afterId });
		if (type === 'private' && state.chatTargetUser) params.set('target_user_id', state.chatTargetUser);
		const data = await api(`chat/messages?${params.toString()}`);
		if (data.messages && data.messages.length > 0) {
			state.chatMessages.push(...data.messages);
			appendChatMessages(data.messages);
		}
	} catch (error) {
		console.error('Unable to refresh chat.', error);
	}
}

function startChatPolling() {
	clearInterval(state.chatPollTimer);
	const isInbox = state.chatType === 'private' && state.profile?.is_admin && !state.chatTargetUser;
	state.chatPollTimer = setInterval(pollChat, isInbox ? 10000 : 2500);
}

async function sendChatMessage() {
	const textInput = $('#chat-input-text');
	const text = textInput ? textInput.value.trim() : '';
	const file = state.chatAttachmentFile;
	if (!text && !file) return;

	const btn = $('.chat-btn-send');
	if (btn) btn.disabled = true;

	try {
		const formData = new FormData();
		formData.append('type', state.chatType || 'group');
		if (state.chatType === 'private' && state.chatTargetUser) {
			formData.append('target_user_id', state.chatTargetUser);
		}
		if (text) formData.append('message', text);
		if (file) formData.append('image', file);
		if (state.chatReplyingTo) formData.append('reply_to_id', state.chatReplyingTo.id);

		const res = await api('chat/messages', { method: 'POST', body: formData });
		if (res.chat_message) {
			state.chatMessages.push(res.chat_message);
			appendChatMessages([res.chat_message]);
			scrollChatToBottom(true);
		}

		if (textInput) {
			textInput.value = '';
			textInput.style.height = 'auto';
		}
		state.chatReplyingTo = null;
		state.chatAttachmentFile = null;
		state.chatAttachmentPreview = null;
		renderChatInputPreview();
	} catch (error) {
		toast(error.message);
	} finally {
		if (btn) btn.disabled = false;
	}
}

function renderTeam() {
	if (!state.token || !state.profile) {
		$('#page-content').innerHTML = `${heading('Referral network', 'My team', 'Track your referrals and the commissions they generate.')}
		<section class="panel page-enter" style="text-align:center;padding:52px 24px;max-width:540px;margin:28px auto;border-radius:12px;border:1px solid var(--line);">
			<div style="width:58px;height:58px;border-radius:50%;background:rgba(211,239,117,0.1);color:var(--lime);display:grid;place-items:center;margin:0 auto 16px;">
				${icon('lock')}
			</div>
			<h2 style="font:600 22px var(--display);margin-bottom:8px;">Sign in required</h2>
			<p style="color:var(--muted);font-size:12px;line-height:1.6;margin:0 auto 24px;max-width:400px;">
				Your referral team, invite link, member list, and commission earnings are private and available only after signing in to your account.
			</p>
			<button class="primary-button" data-action="auth" style="min-width:180px;margin:0 auto;">Sign in / Register</button>
		</section>`;
		renderIcons();
		setNav();
		return;
	}
	const stats = state.team?.stats;
	const levels = stats?.levels || [];
	const selected = levels.find((item) => Number(item.level) === state.teamLevel);
	const members = state.teamMembers?.data || [];
	const memberRows = members.map((member) => `<div class="list-row"><span>${safe(member.joined_at || 'Member')}</span><strong>${safe(member.user)}</strong><span>${member.valid ? '<span class="tag tag-good">Active</span>' : '<span class="tag">Pending</span>'}</span><span>${money(member.deposited)}</span></div>`).join('');
	const inviteLink = state.team?.invite_link || state.profile?.invite_link || '';
	$('#page-content').innerHTML = `${heading('Referral network', 'My team', 'Track your referrals and the commissions they generate.')}<section class="invite-panel"><div class="invite-copy"><strong>Grow your network</strong><span>Invite code: <b>${safe(state.team?.invite_code || '')}</b></span></div><div class="invite-link"><code>${safe(inviteLink)}</code><button data-action="copy-invite">Copy</button></div><div class="social-row">${renderSocialShareButtons(true)}</div></section>
		<div class="metric-grid"><div class="metric-card"><span>Team size</span><strong>${amount(stats?.team_size, 0)}</strong></div><div class="metric-card"><span>Referral commissions</span><strong>${money(stats?.ref_commissions)}</strong></div><div class="metric-card"><span>Team deposits</span><strong>${money(stats?.team_deposits)}</strong></div><div class="metric-card"><span>Team withdrawals</span><strong>${money(stats?.team_withdrawals)}</strong></div></div>
		<section class="section-heading"><div><h2>Referral levels</h2><p style="color:var(--lime);font-weight:600;">Earn 10% (Level 1), 5% (Level 2), and 1% (Level 3) instant commission on every invited member's first product purchase.</p></div><button class="text-button" data-action="commissions">View commissions</button></section><div class="metric-grid">${[[1, 10, '#16a34a', '#ffffff'], [2, 5, '#2563eb', '#ffffff'], [3, 1, '#eab308', '#101312']].map(([number, pct, bg, fg]) => { const level = levels.find((item) => Number(item.level) === number); return `<button class="metric-card level-select ${state.teamLevel === number ? 'is-selected' : ''}" data-team-level="${number}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;"><span>Level ${number}</span><b style="background:${bg};color:${fg};font-weight:800;font-size:12px;padding:3px 10px;border-radius:999px;">${pct}%</b></div><strong>${level ? `${amount(level.count, 0)} members` : '0 members'}</strong><span class="metric-sub">${level ? `${amount(level.valid, 0)} valid` : '0 valid'} · First product</span></button>`; }).join('')}</div>
		<section class="section-heading"><div><h2>Level ${state.teamLevel} members</h2><p>${selected ? `${selected.valid} valid · ${selected.count} total` : 'Referral members'}</p></div></section><section class="panel list-panel">${memberRows || emptyPanel('No members at this level yet.')}</section>${renderPagination(state.teamMembers, 'team-members-page')}`;
	setNav();
}

function menuButton(iconName, label, action) { return `<button data-action="${action}"><span class="menu-icon">${icon(iconName)}</span><span>${safe(label)}</span><span class="menu-chevron">›</span></button>`; }
function renderMe() {
	const profile = state.profile;
	const cur = activeCurrency();
	const ownedCards = profile ? state.ownedProducts.filter((purchase) => purchase.status === 'active').map((purchase) => {
		const image = purchase.product?.image_path || productImages[purchase.product?.sort_order] || productImages[purchase.product_id] || '/images/products/mining/bronze.webp';
		const name = purchase.product?.name || 'Product';
		return `<article class="panel"><div class="section-heading"><div class="owned-product-header"><img class="owned-product-thumb" src="${safe(image)}" alt="${safe(name)}"><div><h2>${safe(name)}</h2><p>Active since ${safe(String(purchase.activated_at || '').slice(0, 10))}</p></div></div><span class="tag tag-good">Active</span></div><div class="metric-grid"><div class="metric-card"><span>Daily income</span><strong>${money(purchase.daily_income)}</strong></div><div class="metric-card"><span>Earned</span><strong>${money(purchase.earned_amount)}</strong></div><div class="metric-card"><span>Available to withdraw</span><strong>${money(purchase.available_to_cash_out)}</strong></div></div><button class="primary-button" data-action="product-cashout" data-purchase-id="${safe(purchase.id)}" data-available="${safe(purchase.available_to_cash_out)}">Withdraw funds</button></article>`;
	}).join('') : '';

	const avatarHtml = profile?.avatar_url
		? `<img src="${safe(profile.avatar_url)}" alt="Avatar">`
		: safe((profile?.identity_masked || 'G')[0].toUpperCase());

	const avatarBlock = `
		<div class="profile-avatar-wrap">
			<span class="avatar profile-avatar" id="me-avatar">${avatarHtml}</span>
			${profile ? `
				<button type="button" class="avatar-camera-btn" data-action="pick-avatar" title="Upload profile picture" aria-label="Upload profile picture">
					${icon('camera')}
				</button>
				<input type="file" id="avatar-input" accept="image/jpeg,image/png,image/jpg,image/webp,image/gif" style="display:none">
			` : ''}
		</div>
	`;

	const avatarActions = profile ? `
		<div class="avatar-actions">
			<button type="button" class="avatar-action-btn" data-action="pick-avatar">Change photo</button>
			${profile.avatar_url ? `<button type="button" class="avatar-action-btn danger" data-action="remove-avatar">Remove photo</button>` : ''}
		</div>
	` : '';

	const investUsd = state.home?.wallets?.invest ?? profile?.invest_balance ?? 0;
	const commissionUsd = state.home?.wallets?.commission ?? profile?.total_commission ?? profile?.commission_balance ?? 0;

	$('#page-content').innerHTML = `${heading('Personal workspace', 'My account', 'Manage your wallets, preferred currency, profile and account security.')}<section class="profile-hero">${avatarBlock}<div><h2>${safe(profile?.identity_masked || 'Guest account')}</h2><p>${profile ? `Invite code ${safe(profile.invite_code)} · Currency: ${safe(cur)} · ${profile.totp_enabled ? 'Authenticator enabled' : 'Authenticator not enabled'}` : 'Sign in to connect your account and load real wallet data.'}</p>${avatarActions}</div></section>
		${profile?.is_admin ? `
		<section class="panel page-enter" style="margin-bottom:16px;border:1px solid #6ed4a7;background:linear-gradient(135deg,rgba(26,55,36,0.9),rgba(17,35,23,0.95));padding:16px 20px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
			<div>
				<span class="eyebrow" style="color:var(--lime);">Staff Workspace</span>
				<h2 style="font:600 18px var(--display);margin:2px 0 4px 0;color:#fff;">${safe(profile.admin_role === 'manager' ? 'Customer Manager Console' : profile.is_super_admin ? 'Super Administrator Console' : 'Operations Admin Console')}</h2>
				<p style="color:var(--muted);font-size:12px;margin:0;">Open your administrative console to view customers, equipment ownership, and client actions.</p>
			</div>
			<button class="primary-button" data-page="admin" style="padding:10px 22px;font-weight:700;background:var(--lime);color:#101312;">Open Console →</button>
		</section>` : ''}
		${profile ? `<div class="metric-grid"><div class="metric-card"><span>Invest wallet</span><strong>${money(investUsd)}</strong></div><div class="metric-card"><span>Commission wallet</span><strong>${money(commissionUsd)}</strong></div><button type="button" class="metric-card" data-action="choose-currency" style="text-align:left;cursor:pointer;"><span>Preferred currency</span><strong style="color:var(--lime);">${safe(cur)} · Switch ⇄</strong></button></div>` : `<div class="info-banner"><span>${icon('lock')}</span><span>Your private account information is shown after you sign in.</span></div>`}
		${profile ? `
		<div style="display:flex;justify-content:space-between;align-items:center;background:linear-gradient(135deg,rgba(26,55,36,0.8),rgba(17,35,23,0.9));border:1px solid #25D36644;border-radius:8px;padding:12px 16px;margin:14px 0 16px 0;">
			<div>
				<strong style="color:#6ed4a7;font-size:13px;display:flex;align-items:center;gap:6px;">${icon('chat')} Private Support Chat</strong>
				<p style="color:var(--muted);font-size:11px;margin:2px 0 0 0;">Private conversation visible to you and authorized support staff.</p>
			</div>
			<button class="primary-button" data-action="open-private-chat" style="padding:6px 14px;font-size:12px;background:#25D366;color:#101312;font-weight:700;">Open Chat 💬</button>
		</div>` : ''}
		${ownedCards ? `<p class="account-section-title">Owned products</p><section class="stacked-panels">${ownedCards || emptyPanel('No active products yet.')}</section>` : ''}
		${profile?.is_admin ? `<p class="account-section-title">Administration</p><section class="account-menu"><button data-page="admin"><span class="menu-icon">${icon('settings')}</span><span>Staff Management Console</span><span class="menu-chevron">›</span></button></section>` : ''}
		<p class="account-section-title">Wallet &amp; currency</p><section class="account-menu">${menuButton('transfer', `Preferred currency (${cur})`, 'choose-currency')}${menuButton('deposit', 'Deposit funds', 'deposit')}${menuButton('withdraw', 'Withdraw funds', 'withdraw')}${menuButton('transfer', 'Transfer between wallets', 'transfer')}${menuButton('statement', 'Statements', 'statements')}${menuButton('statement', 'Deposit history', 'deposit-history')}${menuButton('statement', 'Withdrawal history', 'withdrawal-history')}</section><p class="account-section-title">Security and support</p><section class="account-menu">${menuButton('chat', 'Private 1-on-1 Support Chat', 'open-private-chat')}${menuButton('lock', 'Security PIN', 'set-pin')}${menuButton('shield', profile?.totp_enabled ? 'Disable Authenticator' : 'Enable Authenticator', 'totp')}${menuButton('user', 'Change password', 'password')}${menuButton('bell', 'Notifications', 'notifications')}${menuButton('help', 'FAQ and support', 'faq')}</section>
		${profile ? '<button class="secondary-button logout-button" data-action="logout">Sign out</button>' : '<button class="primary-button logout-button" data-action="auth">Sign in or create an account</button>'}`;
	renderIcons(); setNav();
}
function renderAdmin() {
	const role = state.profile?.admin_role || (state.profile?.is_super_admin ? 'super_admin' : 'admin');
	const isSuperAdmin = role === 'super_admin';
	const isOpsAdmin = role === 'admin';
	const isCustomerManager = role === 'manager';

	const activeTab = state.adminTab || 'clients';
	const overview = state.admin?.overview || {};
	const clients = state.admin?.clients?.data || [];
	const clientStats = state.admin?.clientStats || {};
	const products = state.admin?.products || [];
	const prices = state.admin?.prices || [];
	const purchases = state.admin?.purchases?.data || [];
	const deposits = state.admin?.deposits?.data || [];
	const withdrawals = state.admin?.withdrawals?.data || [];
	const adminsList = state.admin?.adminsList || [];
	const currentFilter = state.adminClientFilter || 'all';
	const searchQuery = state.adminClientSearch || '';

	let roleBadge = '<span class="admin-role-badge admin">⚡ Operations Admin</span>';
	let roleDesc = 'Full operational authority: approve/reject deposits, cash-out withdrawals, product & VIP purchases, manage products, VIP rebates, and market prices.';
	if (isSuperAdmin) {
		roleBadge = '<span class="admin-role-badge super_admin">👑 Super Administrator</span>';
		roleDesc = 'Full system oversight (TLS benchmark). Operations are executed by Operations Admin. You manage and edit staff accounts.';
	} else if (isCustomerManager) {
		roleBadge = '<span class="admin-role-badge manager">🤝 Customer Manager</span>';
		roleDesc = 'Customer console (TLS benchmark): monitor clients, view equipment ownership, assign products paid by clients, and support chat.';
	}

	// Tab bar
	const tabsHtml = `
		<div class="admin-nav-tabs">
			<button class="admin-nav-tab ${activeTab === 'clients' ? 'active' : ''}" data-action="switch-admin-tab" data-admin-tab="clients">👥 Customers & Machines</button>
			${!isCustomerManager ? `<button class="admin-nav-tab ${activeTab === 'transactions' ? 'active' : ''}" data-action="switch-admin-tab" data-admin-tab="transactions">💳 Transactions & Approvals</button>` : ''}
			${!isCustomerManager ? `<button class="admin-nav-tab ${activeTab === 'catalog' ? 'active' : ''}" data-action="switch-admin-tab" data-admin-tab="catalog">⛏️ Mining & Equipment</button>` : ''}
			${isSuperAdmin ? `<button class="admin-nav-tab ${activeTab === 'admins' ? 'active' : ''}" data-action="switch-admin-tab" data-admin-tab="admins">🛡️ Staff Roster</button>` : ''}
		</div>
	`;

	let tabContent = '';

	if (activeTab === 'clients') {
		// TLS-style Customers View
		const productOptions = products.map((p) => `<option value="${safe(p.id)}">${safe(p.name)} — $${amount(p.cost_price)} USD</option>`).join('');

		const clientCards = clients.map((client) => {
			const activeProducts = client.active_products || [];
			const productsListHtml = activeProducts.length > 0
				? activeProducts.map((p) => `
					<div class="mini-lock">
						<div class="mini-lock-info">
							<img class="mini-lock-thumb" src="${safe(p.image_url || '/images/products/mining/bronze.webp')}" alt="">
							<div>
								<p><b>${safe(p.product_name)}</b>${!isCustomerManager && p.principal !== null ? ` ($${amount(p.principal)} USD)` : ''}</p>
								<small>${p.days_left !== null ? p.days_left + ' days left' : 'Ongoing'} · $${amount(p.daily_income)} USD/day${!isCustomerManager && p.earned_so_far !== null ? ` · $${amount(p.earned_so_far)} USD earned` : ''}</small>
							</div>
						</div>
					</div>
				`).join('')
				: '<p style="margin:0;font-size:12px;color:var(--muted)">No equipment currently running for this client.</p>';

			return `
				<details class="client-card">
					<summary>
						<strong>
							${safe(client.name || 'Client')}
							${client.archived_at ? '<b class="tag">Archived</b>' : client.is_active ? '<b class="tag tag-good">Active</b>' : '<b class="tag">Disabled</b>'}
						</strong>
						<div class="client-summary-meta">
							<span>${safe(client.phone || client.email || '—')}</span>
							<span><b>${client.active_products_count || 0}</b> machines</span>
							${!isCustomerManager && client.total_earned !== null ? `<span>$${amount(client.total_earned)} USD earned</span>` : ''}
						</div>
					</summary>
					<div class="client-body">
						${!isCustomerManager ? `
						<div class="client-stats-strip">
							<span>Invest Balance: <b>$${amount(client.invest_balance)} USD</b></span>
							<span>Commission: <b>$${amount(client.commission_balance)} USD</b></span>
							<span>Total Held: <b>$${amount(client.total_balance)} USD</b></span>
							<span>Joined: <b>${client.created_at ? new Date(client.created_at).toLocaleDateString() : '—'}</b></span>
						</div>` : `
						<div class="client-stats-strip">
							<span>Joined: <b>${client.created_at ? new Date(client.created_at).toLocaleDateString() : '—'}</b></span>
							<span>Status: <b>${client.is_active ? 'Active' : 'Disabled'}</b></span>
						</div>`}

						<div>
							<strong style="display:block;margin-bottom:6px;font-size:12px;color:var(--ink)">Active Equipment</strong>
							${productsListHtml}
						</div>

						<form class="add-lock-form" data-action="assign-product-form" data-client-id="${safe(client.id)}">
							<select name="product_id" required ${isSuperAdmin ? 'disabled' : ''}>
								<option value="">Add a lock/product this client paid for…</option>
								${productOptions}
							</select>
							<button class="primary-button" type="submit" ${isSuperAdmin ? 'disabled title="Super admin does not modify"' : ''}>+ Assign Equipment</button>
						</form>

						<div class="admin-client-actions" style="margin-top:6px">
							<button class="text-button" data-action="open-client-chat" data-client-id="${safe(client.id)}" data-client-name="${safe(client.name || client.phone || 'Client')}">💬 Message Client</button>
							${isOpsAdmin && !client.archived_at ? `
								<button class="text-button" data-action="toggle-client" data-client-id="${safe(client.id)}">${client.is_active ? 'Deactivate' : 'Activate'}</button>
								<button class="text-button danger-button" data-action="archive-client" data-client-id="${safe(client.id)}">Delete Client</button>
							` : ''}
						</div>
					</div>
				</details>
			`;
		}).join('');

		tabContent = `
			<section class="metric-grid admin-metrics" style="margin-bottom:16px">
				<div class="metric-card"><span>Total Clients</span><strong>${amount(clientStats.total || 0, 0)}</strong></div>
				<div class="metric-card"><span>With Equipment</span><strong>${amount(clientStats.with_product || 0, 0)}</strong></div>
				<div class="metric-card"><span>Without Equipment</span><strong>${amount(clientStats.without_product || 0, 0)}</strong></div>
				${!isCustomerManager ? `<div class="metric-card"><span>Active Equipment Value</span><strong>$${amount(clientStats.active_value || 0)} USD</strong></div>` : ''}
			</section>

			<div class="filter-pills">
				<button class="filter-pill ${currentFilter === 'all' ? 'active' : ''}" data-action="filter-clients" data-filter="all">All Clients <span class="filter-pill-count">${clientStats.total || 0}</span></button>
				<button class="filter-pill ${currentFilter === 'with_product' ? 'active' : ''}" data-action="filter-clients" data-filter="with_product">With Equipment <span class="filter-pill-count">${clientStats.with_product || 0}</span></button>
				<button class="filter-pill ${currentFilter === 'without_product' ? 'active' : ''}" data-action="filter-clients" data-filter="without_product">Without Equipment <span class="filter-pill-count">${clientStats.without_product || 0}</span></button>
			</div>

			<div style="display:flex;gap:8px;margin-bottom:14px">
				<input id="admin-client-search-input" type="text" class="chat-input" style="height:38px;min-height:38px;padding:6px 14px;font-size:12px" placeholder="Search client by phone, email, or name..." value="${safe(searchQuery)}">
				<button class="primary-button" data-action="search-clients-btn" style="padding:6px 16px;white-space:nowrap">Search</button>
				${searchQuery ? `<button class="text-button" data-action="clear-client-search">Clear</button>` : ''}
			</div>

			<section class="catalog">
				${clientCards || emptyPanel('No clients matching this filter.')}
			</section>
			${renderPagination(state.admin?.clients, 'admin-client-page')}
		`;
	} else if (activeTab === 'transactions') {
		const superAdminNotice = isSuperAdmin ? `<div class="info-banner" style="margin-bottom:14px"><span>👁️ <b>Super Administrator Oversight</b>: Real-time monitoring of all financial operations. Action buttons are reserved for operational administrators.</span></div>` : '';
		const currentTxStatus = state.adminTxStatus || 'pending';
		const statusPills = `
			<div class="filter-pills" style="margin-bottom:14px">
				<button class="filter-pill ${currentTxStatus === 'pending' ? 'active' : ''}" data-action="filter-admin-tx-status" data-status="pending">Pending Only</button>
				<button class="filter-pill ${currentTxStatus === 'all' ? 'active' : ''}" data-action="filter-admin-tx-status" data-status="all">All Records</button>
				<button class="filter-pill ${currentTxStatus === 'confirmed' ? 'active' : ''}" data-action="filter-admin-tx-status" data-status="confirmed">Confirmed / Paid</button>
				<button class="filter-pill ${currentTxStatus === 'rejected' ? 'active' : ''}" data-action="filter-admin-tx-status" data-status="rejected">Rejected</button>
			</div>
		`;

		const depositRows = deposits.map((d) => `
			<div class="admin-table-row">
				<strong>$${amount(d.amount)} USD${d.submitted_currency && d.submitted_currency !== 'USD' && d.submitted_amount ? `<small style="display:block;color:var(--lime);">Paid: ${amount(d.submitted_amount, d.submitted_currency === 'UGX' ? 0 : 2)} ${safe(d.submitted_currency)}</small>` : ''}</strong>
				<span>${safe(d.user?.email || d.user?.phone)}</span>
				<span>TX ${safe(d.txid || '—')} · ${safe(d.payment_method || 'Mobile')}</span>
				<span>${safe(d.status)}</span>
				<span>
					${d.status === 'pending' && isOpsAdmin ? `
						<button class="text-button" data-action="confirm-deposit" data-deposit-id="${safe(d.id)}">Confirm</button>
						<button class="text-button danger-button" data-action="reject-deposit" data-deposit-id="${safe(d.id)}">Reject</button>
					` : isSuperAdmin ? '<span class="tag">Oversight</span>' : '—'}
				</span>
			</div>
		`).join('');

		const withdrawalRows = withdrawals.map((w) => `
			<div class="admin-table-row">
				<strong>$${amount(w.amount)} USD</strong>
				<span>${safe(w.user?.email || w.user?.phone)}<small>Send to: ${safe((w.payout_method || w.network || 'Payout').toUpperCase())} · ${safe(w.phone || w.address || '—')} · ${safe(w.account_name || '—')}</small></span>
				<span>Net: $${amount(w.net_amount)} USD${w.payout_currency && w.payout_currency !== 'USD' && w.payout_amount ? ` <b style="color:var(--lime);">(${amount(w.payout_amount, w.payout_currency === 'UGX' ? 0 : 2)} ${safe(w.payout_currency)})</b>` : ''} (${safe(w.wallet)})</span>
				<span>${safe(w.status)}</span>
				<span>
					${w.status === 'pending' && isOpsAdmin ? `
						<button class="text-button" data-action="approve-withdrawal" data-withdrawal-id="${safe(w.id)}">Approve</button>
						<button class="text-button danger-button" data-action="reject-withdrawal" data-withdrawal-id="${safe(w.id)}">Reject</button>
					` : w.status === 'approved' && isOpsAdmin ? `
						<button class="text-button" data-action="complete-withdrawal" data-withdrawal-id="${safe(w.id)}">Mark Paid</button>
						<button class="text-button danger-button" data-action="reject-withdrawal" data-withdrawal-id="${safe(w.id)}">Reject</button>
					` : isSuperAdmin ? '<span class="tag">Oversight</span>' : '—'}
				</span>
			</div>
		`).join('');

		const purchaseRows = purchases.map((purchase) => `
			<div class="admin-table-row">
				<strong>${safe(purchase.product?.name)}<small>$${amount(purchase.principal)} USD</small></strong>
				<span>${safe(purchase.user?.email || purchase.user?.phone)}</span>
				<span>${purchase.payment_method === 'wallet' ? 'Wallet payment' : `${safe(String(purchase.payment_method || 'Payment').toUpperCase())} · ${safe(purchase.payment_number || 'Number unavailable')} · TX ${safe(purchase.transaction_id || '—')}`}</span>
				<span>${safe(purchase.status)}</span>
				<span>
					${purchase.status === 'pending' && isOpsAdmin ? `
						<button class="text-button" data-action="activate-purchase" data-purchase-id="${safe(purchase.id)}">Activate</button>
						<button class="text-button danger-button" data-action="reject-purchase" data-purchase-id="${safe(purchase.id)}">Reject</button>
					` : isSuperAdmin ? '<span class="tag">Oversight</span>' : '—'}
				</span>
			</div>
		`).join('');

		tabContent = `
			${superAdminNotice}
			${statusPills}
			<section class="metric-grid admin-metrics" style="margin-bottom:16px">
				<div class="metric-card"><span>Total Users</span><strong>${amount(overview.users, 0)}</strong></div>
				<div class="metric-card"><span>Confirmed Deposits</span><strong>$${amount(overview.deposits_confirmed)} USD</strong></div>
				<div class="metric-card"><span>Pending Deposits</span><strong>${amount(overview.pending_deposits, 0)}</strong></div>
				<div class="metric-card"><span>Pending Withdrawals</span><strong>$${amount(overview.pending_withdrawals)} USD</strong></div>
				<div class="metric-card"><span>Completed Withdrawals</span><strong>$${amount(overview.withdrawals_completed)} USD</strong></div>
				<div class="metric-card"><span>Net Position</span><strong>$${amount(overview.net_position)} USD</strong></div>
			</section>

			<section class="admin-section" style="background:#171f24;border:1px solid #d3ef7544;border-radius:10px;padding:16px 20px;margin-bottom:20px;">
				<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
					<div>
						<h2 style="font-size:15px;margin:0;display:flex;align-items:center;gap:8px;">💱 Currency Conversion Rates (Base: $1.00 USD)</h2>
						<p style="color:var(--muted);font-size:12px;margin:4px 0 0 0;">All prices and wallets are stored in USD. Set the manual conversion rates for customers who choose EUR or UGX.</p>
					</div>
					${isOpsAdmin ? `<button class="primary-button" data-action="edit-currency-rates" style="padding:6px 14px;font-size:12px;">Edit Rates ⚙️</button>` : ''}
				</div>
				<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:14px;">
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:var(--lime);font-weight:700;">USD · Default Base Currency</small>
						<div style="font-size:14px;font-weight:700;margin-top:2px;">1 USD = $1.00 USD</div>
						<div style="font-size:11px;color:var(--muted);">Single stored ledger currency</div>
					</div>
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:#8dc5f8;font-weight:700;">EUR · Euro Rate</small>
						<div style="font-size:14px;font-weight:700;margin-top:2px;">1 USD = €${amount(state.admin?.currencyRates?.EUR ?? state.currencyRates.EUR, 4)} EUR</div>
						<div style="font-size:11px;color:var(--muted);">Manual admin EUR conversion</div>
					</div>
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:#facc15;font-weight:700;">UGX · Ugandan Shilling Rate</small>
						<div style="font-size:14px;font-weight:700;margin-top:2px;">1 USD = ${amount(state.admin?.currencyRates?.UGX ?? state.currencyRates.UGX, 0)} UGX</div>
						<div style="font-size:11px;color:var(--muted);">Manual admin UGX conversion</div>
					</div>
				</div>
			</section>

			<section class="admin-section" style="background:#171f24;border:1px solid #25D36644;border-radius:10px;padding:16px 20px;margin-bottom:20px;">
				<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
					<div style="display:flex;align-items:center;gap:10px;">
						<span style="width:30px;height:30px;border-radius:6px;background:#25D366;color:#fff;display:inline-flex;align-items:center;justify-content:center;padding:5px;">${icon('whatsapp')}</span>
						<div>
							<h2 style="font-size:15px;margin:0;">WhatsApp Support Numbers</h2>
							<p style="color:var(--muted);font-size:12px;margin:2px 0 0 0;">Displayed prominently below Community Group Chat on the Home page.</p>
						</div>
					</div>
					${isOpsAdmin ? `<button class="primary-button" data-action="edit-whatsapp" style="padding:6px 14px;font-size:12px;">Edit Numbers ⚙️</button>` : ''}
				</div>
				<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
					${(state.admin?.whatsappNumbers || []).length
						? (state.admin.whatsappNumbers || []).map((n) => `<span class="tag tag-good" style="font-size:13px;font-weight:700;">${safe(n)}</span>`).join('')
						: '<span style="color:var(--muted);font-size:12px;">No WhatsApp numbers configured yet.</span>'}
				</div>
			</section>

			<section class="admin-section" style="background:#171f24;border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin-bottom:20px;">
				<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
					<div>
						<h2 style="font-size:15px;margin:0;display:flex;align-items:center;gap:8px;">💸 Deposit &amp; Withdrawal Limits &amp; Fee</h2>
						<p style="color:var(--muted);font-size:12px;margin:4px 0 0 0;">Minimum deposit, minimum withdrawal (USD), and withdrawal deduction percentage. Converted automatically for EUR and UGX.</p>
					</div>
					${isOpsAdmin ? `<button class="primary-button" data-action="edit-withdrawal-min" style="padding:6px 14px;font-size:12px;">Edit Settings ⚙️</button>` : ''}
				</div>
				<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-top:14px;">
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:var(--teal);font-weight:700;">Min Deposit (USD)</small>
						<div style="font-size:15px;font-weight:700;margin-top:2px;">$${amount(state.admin?.withdrawalSettings?.deposit_min ?? 5, 2)} USD</div>
						<div style="font-size:11px;color:var(--muted);">${money(state.admin?.withdrawalSettings?.deposit_min ?? 5, 'UGX')}</div>
					</div>
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:var(--lime);font-weight:700;">Min Withdrawal (USD)</small>
						<div style="font-size:15px;font-weight:700;margin-top:2px;">$${amount(state.admin?.withdrawalSettings?.min ?? 5, 2)} USD</div>
						<div style="font-size:11px;color:var(--muted);">${money(state.admin?.withdrawalSettings?.min ?? 5, 'UGX')}</div>
					</div>
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:#8dc5f8;font-weight:700;">Min Withdrawal (EUR)</small>
						<div style="font-size:15px;font-weight:700;margin-top:2px;">${money(state.admin?.withdrawalSettings?.min ?? 5, 'EUR')}</div>
					</div>
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:#f87171;font-weight:700;">Deduction Fee (%)</small>
						<div style="font-size:15px;font-weight:700;margin-top:2px;">${amount(state.admin?.withdrawalSettings?.fee_pct ?? 7, 2)}%</div>
					</div>
				</div>
			</section>

			<section class="admin-section" style="background:#17221a;border:1px solid #25D36640;border-radius:10px;padding:16px 20px;margin-bottom:20px;">
				<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
					<div>
						<h2 style="font-size:15px;margin:0;display:flex;align-items:center;gap:8px;">📱 Receiving Deposit Details (MTN, Airtel, Binance)</h2>
						<p style="color:var(--muted);font-size:12px;margin:4px 0 0 0;">Official mobile money numbers and Binance ID displayed to users for deposit payments.</p>
					</div>
					${isOpsAdmin ? `<button class="primary-button" data-action="edit-payment-methods" style="padding:6px 14px;font-size:12px;">Edit Numbers ⚙️</button>` : ''}
				</div>
				<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:14px;">
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:var(--lime);font-weight:700;">MTN Mobile Money</small>
						<div style="font-size:14px;font-weight:700;margin-top:2px;">${safe(state.admin?.paymentMethods?.mtn?.number || '0770000000')}</div>
						<div style="font-size:11px;color:var(--muted);">${safe(state.admin?.paymentMethods?.mtn?.account_name || 'DigiPowerX')}</div>
					</div>
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:#ff6b6b;font-weight:700;">Airtel Money</small>
						<div style="font-size:14px;font-weight:700;margin-top:2px;">${safe(state.admin?.paymentMethods?.airtel?.number || '0750000000')}</div>
						<div style="font-size:11px;color:var(--muted);">${safe(state.admin?.paymentMethods?.airtel?.account_name || 'DigiPowerX')}</div>
					</div>
					<div style="background:#101312;padding:10px 14px;border-radius:6px;border:1px solid var(--line);">
						<small style="color:var(--teal);font-weight:700;">Binance</small>
						<div style="font-size:12px;font-weight:600;margin-top:2px;overflow:hidden;text-overflow:ellipsis;">${safe(state.admin?.paymentMethods?.trc20?.number || 'Not configured')}</div>
						<div style="font-size:11px;color:var(--muted);">${safe(state.admin?.paymentMethods?.trc20?.account_name || 'DigiPowerX')}</div>
					</div>
				</div>
			</section>

			<section class="admin-section">
				<div class="section-heading"><div><h2>Deposits</h2><p>Review deposit transaction references and credit balances.</p></div></div>
				<div class="admin-table">
					<div class="admin-table-head"><span>Amount</span><span>Member</span><span>Reference</span><span>Status</span><span>Action</span></div>
					${depositRows || emptyPanel('No deposits matching status.')}
				</div>
				${renderPagination(state.admin?.deposits, 'admin-deposit-page')}
			</section>

			<section class="admin-section">
				<div class="section-heading"><div><h2>Cash Out Requests (Withdrawals)</h2><p>Review user cash outs and approve or submit paid confirmations.</p></div></div>
				<div class="admin-table">
					<div class="admin-table-head"><span>Requested</span><span>Member</span><span>Net & Wallet</span><span>Status</span><span>Action</span></div>
					${withdrawalRows || emptyPanel('No cash-out requests matching status.')}
				</div>
				${renderPagination(state.admin?.withdrawals, 'admin-withdrawal-page')}
			</section>

			<section class="admin-section">
				<div class="section-heading"><div><h2>Equipment Purchases</h2><p>Verify payment proofs before activating machines.</p></div></div>
				<div class="admin-table">
					<div class="admin-table-head"><span>Machine</span><span>Member</span><span>TXID</span><span>Status</span><span>Action</span></div>
					${purchaseRows || emptyPanel('No equipment purchases matching status.')}
				</div>
				${renderPagination(state.admin?.purchases, 'admin-purchase-page')}
			</section>
		`;
	} else if (activeTab === 'catalog') {
		const stakeSummary = state.admin.stakeSummary || {};
		const stakeSettings = stakeSummary.settings || {};
		const megaWeekend = stakeSummary.mega_weekend || {};
		const isPaused = Boolean(stakeSummary.paused);
		const recentRounds = state.admin.stakeRounds?.data || [];

		const stakeRoundRows = recentRounds.slice(0, 8).map((r) => `
			<div class="admin-table-row" style="display:grid;grid-template-columns:1fr 1fr 1.2fr 1.2fr 1.2fr 1fr;gap:8px;font-size:12px;padding:8px 12px;border-bottom:1px solid #222;align-items:center;">
				<strong>#${safe(r.id)}</strong>
				<span><span class="tag ${r.status === 'settled' ? 'tag-good' : r.status === 'running' ? 'tag-good' : ''}">${safe(r.status)}</span></span>
				<span>$${amount(r.pool_total || 0)} USD</span>
				<span>$${amount(r.paid_total || 0)} USD</span>
				<span style="color:var(--lime);font-weight:600;">$${amount(r.house_take || 0)} USD</span>
				<span>${safe(r.players || 0)} players</span>
			</div>
		`).join('');

		const productRows = products.map((product) => `
			<div class="admin-table-row product-admin-row" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px;border-bottom:1px solid #222;">
				<div style="min-width:180px;display:flex;align-items:center;gap:10px;">
					<img src="${safe(product.image_path || '/images/products/mining/bronze.webp')}" style="width:36px;height:36px;border-radius:6px;object-fit:cover;border:1px solid #333;" alt="">
					<div>
						<strong>${safe(product.name)}</strong>
						<div style="font-size:11px;color:var(--muted);">${safe(product.code)} · ${product.is_active ? '<span style="color:var(--lime);font-weight:600;">Active</span>' : '<span style="color:#e06c75;font-weight:600;">Inactive</span>'}</div>
					</div>
				</div>
				<label style="flex:1;min-width:110px;">Price (USD)<input data-product-field="cost_price" data-product-id="${safe(product.id)}" type="number" min="0.01" step="any" value="${safe(product.cost_price)}" ${!isOpsAdmin ? 'disabled' : ''}></label>
				<label style="flex:1;min-width:110px;">Daily income (USD)<input data-product-field="daily_income" data-product-id="${safe(product.id)}" type="number" min="0" step="any" value="${safe(product.daily_income)}" ${!isOpsAdmin ? 'disabled' : ''}></label>
				<label style="flex:1;min-width:70px;">Days<input data-product-field="duration_days" data-product-id="${safe(product.id)}" type="number" min="1" value="${safe(product.duration_days || '')}" ${!isOpsAdmin ? 'disabled' : ''}></label>
				${isOpsAdmin ? `
					<div style="display:flex;gap:6px;align-items:center;">
						<button class="text-button" data-action="save-product" data-product-id="${safe(product.id)}" title="Save inline updates">Save</button>
						<button class="text-button" data-action="edit-product-modal" data-product-id="${safe(product.id)}" title="Edit full equipment details">Edit</button>
						<button class="text-button danger-button" data-action="delete-product" data-product-id="${safe(product.id)}" title="Delete or deactivate equipment">Delete</button>
					</div>
				` : '—'}
			</div>
		`).join('');

		tabContent = `
			<section class="admin-section">
				<div class="section-heading" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
					<div>
						<h2>⚡ The Mine Engine &amp; Strategy</h2>
						<p>Real-time simulated mining rounds, provably fair engine parameters, and platform risk margins.</p>
					</div>
					<div style="display:flex;align-items:center;gap:10px;">
						<span class="tag ${isPaused ? 'danger-button' : 'tag-good'}" style="font-size:12px;padding:5px 12px;">
							${isPaused ? '🛑 Engine Paused' : '⚡ Engine Active (Running)'}
						</span>
						${isOpsAdmin ? `
							<button class="primary-button" data-action="toggle-stake-pause" data-paused="${isPaused ? '1' : '0'}" style="font-size:12px;padding:6px 14px;background:${isPaused ? 'var(--lime);color:#000;' : '#e55353;color:#fff;'}">
								${isPaused ? '▶️ Resume Engine' : '⏸️ Pause Engine'}
							</button>
						` : ''}
					</div>
				</div>

				<div class="metric-grid admin-metrics" style="margin:14px 0;">
					<div class="metric-card"><span>Settled Rounds</span><strong>${safe(stakeSummary.rounds_settled || 0)}</strong></div>
					<div class="metric-card"><span>Total Pool Staked</span><strong>${money(stakeSummary.total_staked || 0)}</strong></div>
					<div class="metric-card"><span>Total Paid to Miners</span><strong>${money(stakeSummary.total_paid_out || 0)}</strong></div>
					<div class="metric-card"><span>House Take (Margin)</span><strong style="color:var(--lime);">${money(stakeSummary.house_take || 0)}</strong></div>
					<div class="metric-card"><span>Stakes In Play</span><strong>${money(stakeSummary.in_play || 0)}</strong></div>
					<div class="metric-card"><span>Void / Refunded</span><strong>${safe(stakeSummary.rounds_void || 0)}</strong></div>
				</div>

				<div class="panel" style="background:#17221b;border:1px solid ${megaWeekend.enabled ? '#facc15' : 'var(--line)'};padding:16px 18px;border-radius:10px;margin:18px 0;">
					<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
						<div style="flex:1;min-width:260px;">
							<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
								<span style="font-size:22px;">⚡</span>
								<strong style="color:#facc15;font-size:15px;letter-spacing:0.5px;text-transform:uppercase;">Mega Weekend Promotion Mode</strong>
								<span class="tag ${megaWeekend.enabled ? 'tag-good' : ''}" style="font-size:11px;background:${megaWeekend.enabled ? '#facc15;color:#000;font-weight:700;' : ''}">
									${megaWeekend.enabled ? '🔥 ACTIVE NOW (Boosted Yields)' : '⚪ Inactive (Normal Weekday Mode)'}
								</span>
							</div>
							<p style="margin:6px 0 0;font-size:12px;color:var(--muted);line-height:1.5;">
								When active, rounds run with a boosted win cap of <b>${safe(megaWeekend.payout_cap_pct || 96)}%</b> (House margin drops to ${100 - Number(megaWeekend.payout_cap_pct || 96)}%) and displays a live promotional banner across all miners.
							</p>
						</div>
						${isOpsAdmin ? `
							<button class="primary-button" data-action="toggle-mega-weekend" data-enabled="${megaWeekend.enabled ? '1' : '0'}" style="font-size:13px;padding:9px 20px;white-space:nowrap;background:${megaWeekend.enabled ? '#e55353;color:#fff;' : '#facc15;color:#000;font-weight:700;'}">
								${megaWeekend.enabled ? '🛑 Turn Off Mega Weekend' : '⚡ Activate Mega Weekend'}
							</button>
						` : ''}
					</div>
				</div>

				<form id="admin-stake-settings-form" class="admin-form" style="margin-top:16px;">
					<h3 style="font-size:14px;font-weight:700;margin-bottom:10px;color:var(--foreground);">Strategy Parameters &amp; House Controls</h3>
					<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:14px;">
						<label class="form-field">Payout Cap (%) <small style="color:var(--muted);">(House takes remaining ${100 - Number(stakeSettings.payout_cap_pct || 90)}%)</small>
							<input name="payout_cap_pct" type="number" step="1" min="50" max="99" value="${safe(stakeSettings.payout_cap_pct || 90)}" ${!isOpsAdmin ? 'disabled' : ''} required>
						</label>
						<label class="form-field">Round Countdown (Seconds)
							<input name="open_seconds" type="number" step="1" min="5" max="120" value="${safe(stakeSettings.open_seconds || 15)}" ${!isOpsAdmin ? 'disabled' : ''} required>
						</label>
						<label class="form-field">Min Stake (USD)
							<input name="min_stake" type="number" step="any" min="0.1" value="${safe(stakeSettings.min_stake || 1)}" ${!isOpsAdmin ? 'disabled' : ''} required>
						</label>
						<label class="form-field">Max Stake (USD)
							<input name="max_stake" type="number" step="any" min="1" value="${safe(stakeSettings.max_stake || 500)}" ${!isOpsAdmin ? 'disabled' : ''} required>
						</label>
						<label class="form-field">Default Daily Limit (USD)
							<input name="default_daily_limit" type="number" step="1" min="1" value="${safe(stakeSettings.default_daily_limit || 100)}" ${!isOpsAdmin ? 'disabled' : ''} required>
						</label>
						<label class="form-field">Volatility (Basis Points)
							<input name="volatility_bp" type="number" step="1" min="10" max="500" value="${safe(stakeSettings.volatility_bp || 60)}" ${!isOpsAdmin ? 'disabled' : ''} required>
						</label>
					</div>
					${isOpsAdmin ? `<button class="primary-button" type="submit" style="margin-top:14px;">Save Mining Strategy Controls</button>` : ''}
				</form>

				<div style="margin-top:20px;">
					<h3 style="font-size:14px;font-weight:700;margin-bottom:10px;color:var(--foreground);">Recent Live Rounds</h3>
					<div class="admin-table">
						<div class="admin-table-head" style="display:grid;grid-template-columns:1fr 1fr 1.2fr 1.2fr 1.2fr 1fr;gap:8px;">
							<span>Round</span><span>Status</span><span>Total Pool</span><span>Paid Out</span><span>House Take</span><span>Participants</span>
						</div>
						${stakeRoundRows || emptyPanel('No rounds have completed yet.')}
					</div>
				</div>
			</section>

			<section class="admin-section">
				<div class="section-heading" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
					<div><h2>Mining Equipment Catalog</h2><p>Price, daily return, duration, and status for equipment.</p></div>
					${isOpsAdmin ? `<button class="primary-button" data-action="new-product-modal" style="font-size:12px;padding:8px 16px;white-space:nowrap;">➕ Add Equipment</button>` : ''}
				</div>
				<div class="admin-table">${productRows || emptyPanel('No products configured.')}</div>
			</section>

			<section class="admin-section">
				<div class="section-heading"><div><h2>Publish Announcement</h2><p>Control the ticker and event notices displayed to clients.</p></div></div>
				<form id="admin-announcement-form" class="admin-form">
					<label class="form-field">Title<input name="title" required maxlength="255" ${!isOpsAdmin ? 'disabled' : ''}></label>
					<label class="form-field">Message<textarea name="body" rows="3" ${!isOpsAdmin ? 'disabled' : ''}></textarea></label>
					<label class="form-field">Type<select name="kind" ${!isOpsAdmin ? 'disabled' : ''}><option value="event">Event (with image)</option><option value="ticker">Ticker</option><option value="notice">Notice</option></select></label>
					<label class="form-field">Image (optional, from your device)<input id="announcement-image-file" name="image" type="file" accept="image/*" ${!isOpsAdmin ? 'disabled' : ''}></label>
					<label class="form-check"><input name="is_active" type="checkbox" checked ${!isOpsAdmin ? 'disabled' : ''}><span>Visible to clients</span></label>
					${isOpsAdmin ? `<button class="primary-button" type="submit">Publish Announcement</button>` : ''}
				</form>
				<div class="admin-table" style="margin-top:16px;">
					${(state.admin?.announcements || []).map((a) => `
						<div class="admin-table-row">
							<div style="display:flex;align-items:center;gap:10px;min-width:0;">
								${a.image_path ? `<img class="mini-lock-thumb" src="${safe(a.image_path)}" alt="">` : ''}
								<div style="min-width:0;"><strong>${safe(a.title)}</strong><div style="font-size:11px;color:var(--muted);">${safe(a.kind)} · ${a.is_active ? 'Active' : 'Hidden'}</div></div>
							</div>
							<span>${isOpsAdmin ? `<button type="button" class="text-button danger-button" data-action="delete-announcement" data-announcement-id="${safe(a.id)}">Delete</button>` : '—'}</span>
						</div>
					`).join('') || emptyPanel('No announcements published yet.')}
				</div>
			</section>
		`;
	} else if (activeTab === 'admins' && isSuperAdmin) {
		const adminCards = adminsList.map((admin) => `
			<div class="admin-roster-card">
				<div class="admin-roster-info">
					<strong>
						${safe(admin.name)}
						<span class="admin-role-badge ${safe(admin.admin_role)}">${safe(admin.role_label)}</span>
						${admin.is_active ? '<b class="tag tag-good">Active</b>' : '<b class="tag">Disabled</b>'}
					</strong>
					<span>${safe(admin.email || admin.phone || 'No direct contact')} · Added ${admin.created_at ? new Date(admin.created_at).toLocaleDateString() : '—'}</span>
				</div>
				<div class="row-actions">
					${!admin.is_super_admin ? `
						<button class="text-button" data-action="toggle-admin-user" data-admin-id="${safe(admin.id)}">${admin.is_active ? 'Deactivate' : 'Activate'}</button>
						<button class="text-button" data-action="edit-admin-role" data-admin-id="${safe(admin.id)}" data-admin-name="${safe(admin.name)}" data-admin-role="${safe(admin.admin_role)}">Edit Role</button>
					` : '<span class="tag">Super Admin (Primary)</span>'}
				</div>
			</div>
		`).join('');

		tabContent = `
			<section class="admin-section">
				<div class="section-heading">
					<div>
						<h2>Administrator & Manager Roster</h2>
						<p>Super Administrator privilege: Add, configure, and manage Operations Admins and Customer Managers.</p>
					</div>
				</div>
				<div class="catalog">${adminCards || emptyPanel('No other staff accounts configured.')}</div>
			</section>

			<section class="admin-section">
				<div class="section-heading">
					<div>
						<h2>Create Administrator Account</h2>
						<p>Select the administrator category to assign the appropriate privilege scope.</p>
					</div>
				</div>
				<form id="create-admin-form" class="admin-form">
					<label class="form-field">Name<input name="name" required maxlength="120" placeholder="e.g. John Okello"></label>
					<label class="form-field">Email<input name="email" type="email" placeholder="e.g. john@powerdig.com"></label>
					<label class="form-field">Phone<input name="phone" placeholder="e.g. 256700000000"></label>
					<label class="form-field">Role
						<select name="role" required>
							<option value="admin">Operations Admin (Full transactions, withdrawals, deposits, approvals, product & VIP edits, rebates)</option>
							<option value="manager">Customer Manager (Customer list with/without product, equipment assignment, chat, support — no transactions)</option>
						</select>
					</label>
					<label class="form-field">Password<input name="password" type="password" required minlength="8"></label>
					<label class="form-field">Confirm Password<input name="password_confirmation" type="password" required minlength="8"></label>
					<p class="form-note" data-form-error></p>
					<button class="primary-button" type="submit">Create Staff Account</button>
				</form>
			</section>
		`;
	}

	$('#page-content').innerHTML = `
		<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
			<div>
				<p class="kicker">Manager Console (TLS Reference)</p>
				<h1 style="display:flex;align-items:center;gap:10px">Control Panel ${roleBadge}</h1>
				<p style="font-size:12px;color:var(--muted)">${roleDesc}</p>
			</div>
		</div>
		${tabsHtml}
		${tabContent}
	`;

	renderIcons(); setNav();
}
function render() { updateIdentity(); if (state.page === 'products') renderProducts(); else if (state.page === 'mining') renderMining(); else if (state.page === 'chat') renderChat(); else if (state.page === 'team') renderTeam(); else if (state.page === 'me') renderMe(); else if (state.page === 'admin') renderAdmin(); else renderHome(); }

async function loadPage(page = state.page) {
	const seq = ++state.navSeq;
	closeModal();
	if (state.page === 'chat' && page !== 'chat') clearChatDraft();
	if (page === 'chat') {
		clearChatImageObjectUrls();
		state.chatLoadError = null;
	}
	state.page = page; setNav(); pageLoading();
	if (page !== 'mining' && state.miningPollTimer) {
		clearInterval(state.miningPollTimer);
		state.miningPollTimer = null;
	}
	if (page !== 'chat' && state.chatPollTimer) {
		clearInterval(state.chatPollTimer);
		state.chatPollTimer = null;
	}
	if (page !== 'home' && state.homeRefreshTimer) {
		clearInterval(state.homeRefreshTimer);
		state.homeRefreshTimer = null;
	}
	if (page === 'home') {
		renderHome();
		startHomeRefresh();
	}
	try {
		if (page === 'home') {
			const requests = [api(state.token ? 'home' : 'home-public').then((home) => {
				state.home = home;
				state.prices = home.prices || state.prices;
				if (home.forex) state.forexRates = home.forex;
			}).catch((error) => { if (state.token) toast(error.message); })];
			await Promise.all(requests);
		} else if (page === 'products') { state.products = await api('products'); state.ownedProducts = state.token ? await api('products/owned') : []; }
		else if (page === 'chat') {
			const type = state.chatType || 'group';
			if (type === 'private' && state.profile?.is_admin && !state.chatTargetUser) {
				const inbox = await api('admin/chat/private-threads');
				state.chatThreads = inbox.threads || [];
				state.chatMessages = [];
				state.chatMembersList = [];
			} else {
				const params = new URLSearchParams({ type });
				if (type === 'private' && state.chatTargetUser) params.set('target_user_id', state.chatTargetUser);
				const [chatData, membersData] = await Promise.all([
					api(`chat/messages?${params.toString()}`),
					type === 'group'
						? api('chat/members').catch((error) => {
							console.error('Unable to load chat members.', error);
							return { members: [] };
						})
						: Promise.resolve({ members: [] })
				]);
				state.chatMessages = chatData.messages || [];
				state.chatMembersList = membersData.members || [];
			}
			startChatPolling();
		}
		else if (page === 'me' && state.token) state.ownedProducts = await api('products/owned');
		else if (page === 'admin') {
			if (!state.profile?.is_admin) throw new Error('Administrator access required.');
			const role = state.profile?.admin_role || (state.profile?.is_super_admin ? 'super_admin' : 'admin');
			state.adminTab = state.adminTab || 'clients';
			if (role === 'manager' && state.adminTab === 'transactions') state.adminTab = 'clients';
			if (!state.profile?.is_super_admin && state.adminTab === 'admins') state.adminTab = 'clients';

			const clientFilter = state.adminClientFilter || 'all';
			const clientSearch = state.adminClientSearch || '';

			const clientParams = new URLSearchParams({ filter: clientFilter, page: state.adminClientPage || 1 });
			if (clientSearch) clientParams.set('q', clientSearch);

			const reqs = [
				(role === 'super_admin' || role === 'admin') ? api('admin/overview').catch(() => ({})) : Promise.resolve({}),
				api('admin/products').catch(() => []),
				api(`admin/users?${clientParams.toString()}`).catch(() => ({ clients: { data: [] }, stats: {} })),
			];

			if (role === 'super_admin' || role === 'admin') {
				const txStatus = state.adminTxStatus || 'pending';
				const txStatusQ = txStatus === 'all' ? '' : `status=${txStatus}&`;
				reqs.push(api('admin/prices').catch(() => ({})));
				reqs.push(api(`admin/purchases?${txStatusQ}page=${state.adminPurchasePage || 1}`).catch(() => ({ data: [] })));
				reqs.push(api(`admin/deposits?${txStatusQ}page=${state.adminDepositPage || 1}`).catch(() => ({ data: [] })));
				reqs.push(api(`admin/withdrawals?${txStatusQ}page=${state.adminWithdrawalPage || 1}`).catch(() => ({ data: [] })));
				reqs.push(api('admin/stake/summary').catch(() => ({})));
				reqs.push(api('admin/stake/rounds?page=1').catch(() => ({ data: [] })));
				reqs.push(api('admin/payment-methods').catch(() => ({})));
				reqs.push(api('admin/currency-rates').catch(() => ({})));
				reqs.push(api('admin/withdrawal-settings').catch(() => ({})));
				reqs.push(api('admin/announcements').catch(() => []));
				reqs.push(api('admin/whatsapp').catch(() => ({ numbers: [] })));
			}
			if (role === 'super_admin') {
				reqs.push(api('super-admin/admins').catch(() => []));
			}

			const results = await Promise.all(reqs);
			state.admin = {
				overview: results[0] || {},
				products: results[1] || [],
				clientsData: results[2] || { clients: { data: [] }, stats: {} },
				clients: results[2]?.clients || { data: [] },
				clientStats: results[2]?.stats || {},
			};
			if (role === 'super_admin' || role === 'admin') {
				state.admin.prices = results[3]?.prices || [];
				state.admin.purchases = results[4] || { data: [] };
				state.admin.deposits = results[5] || { data: [] };
				state.admin.withdrawals = results[6] || { data: [] };
				state.admin.stakeSummary = results[7] || {};
				state.admin.stakeRounds = results[8] || { data: [] };
				state.admin.paymentMethods = results[9] || {};
				state.admin.currencyRates = results[10]?.rates || null;
				if (results[10]?.rates) syncCurrencyRates(results[10]);
				state.admin.withdrawalSettings = results[11] || { min: 5 };
				state.admin.announcements = results[12] || [];
				state.admin.whatsappNumbers = results[13]?.numbers || [];
			}
			if (role === 'super_admin') {
				state.admin.adminsList = results[14] || [];
			}
		}
		else if (page === 'mining' && state.token) {
			const tab = state.miningTab || 'rounds';
			const reqs = [
				api('mining/current').then((data) => { state.mining = data; }),
				api('forex/rates').then((data) => { state.forexRates = data; }).catch(() => { }),
				api('me').then((data) => { state.profile = data; }).catch(() => { })
			];
			if (tab === 'history') reqs.push(api(`mining/history?page=${state.miningHistoryPage || 1}`).then((data) => { state.miningHistory = data; }));
			else if (tab === 'rounds') reqs.push(api('mining/rounds?status=settled&page=1').then((data) => { state.miningRounds = data; }));
			await Promise.all(reqs);
			startMiningRefresh();
		}
		else if (page === 'team' && state.token) {
			const [team, members] = await Promise.all([
				api('team'),
				api(`team/level/${state.teamLevel}?page=${state.teamMembersPage || 1}`)
			]);
			state.team = team;
			state.teamMembers = members;
		}
	} catch (error) {
		if (seq !== state.navSeq || state.page !== page) return;
		toast(error.message);
		if (page === 'chat') {
			state.chatLoadError = error.message;
			state.chatMessages = [];
			state.chatThreads = [];
		}
	}
	if (seq !== state.navSeq || state.page !== page) return;
	render();
}
async function refreshMining() {
	if (state.page !== 'mining' || !state.token) {
		clearInterval(state.miningPollTimer);
		state.miningPollTimer = null;
		return;
	}
	if (state.modal) return;
	try {
		const previousRound = state.mining?.round;
		const nextMining = await api('mining/current');
		if (state.page !== 'mining' || state.modal) return;
		state.mining = nextMining;
		const currentRound = state.mining?.round;
		const justSettled = previousRound?.status === 'running'
			&& currentRound?.status === 'open'
			&& currentRound.id !== previousRound.id;
		if (justSettled && state.miningTab === 'rounds') {
			try {
				const rounds = await api('mining/rounds?status=settled&page=1');
				if (state.page !== 'mining' || state.modal) return;
				state.miningRounds = rounds;
			} catch (error) {
				console.error('Unable to refresh settled-round trend data.', error);
			}
		}
		if (state.page !== 'mining' || state.modal) return;
		renderMining(true);
	} catch {
		// Silent background poll
	}
}
function startMiningRefresh() {
	clearInterval(state.miningPollTimer);
	state.miningPollTimer = setInterval(refreshMining, state.miningTab === 'rounds' ? 1000 : 2500);
}
async function refreshHomeLiveFeed() {
	if (state.page !== 'home') {
		clearInterval(state.homeRefreshTimer);
		state.homeRefreshTimer = null;
		return;
	}
	if (state.modal) return;
	try {
		const home = await api(state.token ? 'home' : 'home-public');
		if (state.page !== 'home' || state.modal) return;
		state.home = { ...state.home, ...home };
		state.prices = home.prices || state.prices;
		if (home.forex) state.forexRates = home.forex;

		// 1. Refresh live withdrawal log
		const list = $('.withdraw-list');
		if (list) {
			list.innerHTML = withdrawalRows(home.withdraw_log || []) || emptyPanel('No public withdrawals yet.');
		}

		// 2. Refresh live top 10 miners leaderboard
		const topMinersCard = $('.top-miners-card');
		if (topMinersCard) {
			topMinersCard.outerHTML = renderTopMinersHtml(home.top_miners || []);
		}
	} catch (error) {
		console.error('Unable to refresh home feed.', error);
	}
}
function startHomeRefresh() {
	clearInterval(state.homeRefreshTimer);
	state.homeRefreshTimer = setInterval(refreshHomeLiveFeed, 6000);
}
async function loadProfile() { if (!state.token) return; try { state.profile = await api('me'); adoptProfileCurrency(); } catch { clearSession(); } }
function adoptProfileCurrency() {
	const saved = state.profile?.display_currency;
	if (saved && SUPPORTED_CURRENCIES.includes(saved)) {
		state.selectedCurrency = saved;
		localStorage.setItem('dpx-currency', saved);
	} else if (state.token && state.selectedCurrency) {
		api('account/currency', { method: 'PUT', body: JSON.stringify({ currency: state.selectedCurrency }) }).then(() => { if (state.profile) state.profile.display_currency = state.selectedCurrency; }).catch(() => { });
	}
	updateCurrencyBadge();
}
function clearSession() { state.token = null; state.profile = null; state.home = null; sessionStorage.removeItem('dp_token'); updateIdentity(); }
function toast(message) { const element = $('#toast'); element.textContent = message; element.classList.add('is-visible'); clearTimeout(toast.timer); toast.timer = setTimeout(() => element.classList.remove('is-visible'), 3300); }
function showModal(content, kind) {
	state.modal = kind;
	const modalContent = $('#modal-content');
	modalContent.innerHTML = content;
	$('#modal-backdrop').hidden = false;
}
function closeModal() { $('#modal-backdrop').hidden = true; $('#modal-content').innerHTML = ''; state.modal = null; }

function showCurrencyModal(reason = 'first') {
	const current = hasChosenCurrency() ? activeCurrency() : null;
	const rates = state.currencyRates;
	const options = SUPPORTED_CURRENCIES.map((code) => {
		const meta = CURRENCY_META[code];
		const detail = code === 'USD' ? 'Default currency · all prices are set in USD' : code === 'EUR' ? `1 USD = €${amount(rates.EUR, 4)}` : `1 USD = ${amount(rates.UGX, 0)} UGX`;
		return `<button type="button" class="payment-method-option${current === code ? ' is-selected' : ''}" data-action="select-currency" data-currency="${code}" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:12px 14px;text-align:left;"><span><strong style="font-size:14px;">${meta.symbol === 'UGX' ? 'UGX' : meta.symbol} ${code}</strong><small style="display:block;color:var(--muted);margin-top:2px;">${safe(meta.name)} · ${safe(detail)}</small></span>${current === code ? '<span class="tag tag-good">Selected</span>' : ''}</button>`;
	}).join('');
	showModal(`<p class="eyebrow">${reason === 'first' ? 'Welcome to DigiPowerX' : 'Currency'}</p><h2 id="modal-title">Choose your preferred currency</h2><p class="modal-intro">All prices are set in USD. Pick the currency you want to see and use — amounts are converted at the official DigiPowerX rates. You can change this any time.</p><div class="form-stack" style="gap:10px;">${options}</div>`, 'currency-choice');
}

async function chooseCurrency(code) {
	const c = String(code || '').toUpperCase();
	if (!SUPPORTED_CURRENCIES.includes(c)) return;
	state.selectedCurrency = c;
	localStorage.setItem('dpx-currency', c);
	state.stakeInputCurrency = null;
	if (state.token) {
		try {
			await api('account/currency', { method: 'PUT', body: JSON.stringify({ currency: c }) });
			if (state.profile) state.profile.display_currency = c;
		} catch (error) {
			toast(error.message);
		}
	}
	updateCurrencyBadge();
	closeModal();
	toast(`Currency set to ${c}.`);
	if (state.page === 'mining' || state.page === 'admin') await loadPage(state.page);
	else render();
}

async function loadCurrencyRates() {
	try {
		syncCurrencyRates(await api('currencies'));
	} catch (error) {
		console.error('Unable to load currency rates.', error);
	}
}

// First action for any visitor: ask for a preferred currency before anything else can be clicked.
document.addEventListener('click', (event) => {
	if (hasChosenCurrency()) return;
	if (event.target.closest('#modal-backdrop')) return;
	if (event.target.closest('[data-action="toggle-theme"]')) return;
	event.preventDefault();
	event.stopPropagation();
	event.stopImmediatePropagation();
	showCurrencyModal('first');
}, true);

function authForm(mode = 'login', prefillInviteCode = '') {
	const registering = mode === 'register';
	const inviteCodeValue = prefillInviteCode || extractInviteCodeFromUrl();
	showModal(`<p class="eyebrow">DigiPowerX account</p><h2 id="modal-title">${registering ? 'Create account' : 'Welcome back'}</h2><p class="modal-intro">${registering ? 'Create your member account to connect to the platform.' : 'Sign in to view your account and activity.'}</p><form class="form-stack" id="auth-form" data-mode="${mode}"><label class="form-field">Email or phone<input name="identifier" autocomplete="username" required placeholder="you@example.com"></label><label class="form-field">Password<input type="password" name="password" autocomplete="${registering ? 'new-password' : 'current-password'}" minlength="8" required placeholder="At least 8 characters"></label>${registering ? `<label class="form-field">Confirm password<input type="password" name="password_confirmation" autocomplete="new-password" minlength="8" required></label><label class="form-field">Invite code <span class="label">Optional</span><input name="invite_code" inputmode="numeric" value="${safe(inviteCodeValue)}" placeholder="6-digit code"></label><label class="form-check"><input type="checkbox" name="accept_terms" required><span>I accept the terms and risk acknowledgement. Earnings are not guaranteed.</span></label>` : '<label class="form-field">Authenticator code <span class="label">If enabled</span><input name="totp_code" inputmode="numeric" autocomplete="one-time-code" placeholder="6-digit code"></label>'}<p class="form-note" data-form-error></p><button class="primary-button" type="submit">${registering ? 'Create account' : 'Sign in'}</button></form><button class="form-switch" data-action="auth-switch">${registering ? 'Already have an account? Sign in' : 'New here? Create an account'}</button>`, 'auth');
}

function actionForm(action, options = {}) {
	const forms = {
		deposit: {
			title: options.productName ? `Pay for ${safe(options.productName)}` : 'Deposit funds',
			intro: 'Send the exact amount to the provider number or Binance ID below, then enter your transaction ID. Your account is credited once matched.',
			fields: (() => {
				const allMethods = (options.methods && options.methods.length) ? options.methods : [
					{ key: 'mtn', name: 'MTN Mobile Money', number: '0770000000', account_name: 'DigiPowerX', currency: 'UGX' },
					{ key: 'airtel', name: 'Airtel Money', number: '0750000000', account_name: 'DigiPowerX', currency: 'UGX' },
					{ key: 'trc20', name: 'Binance', number: '', account_name: 'DigiPowerX', currency: 'USDT' },
				];
				const cur = activeCurrency();
				const filtered = allMethods.filter((m) => (cur === 'UGX' ? ['mtn', 'airtel'].includes(m.key) : m.key === 'trc20'));
				const methods = filtered.length ? filtered : allMethods;
				const first = methods[0];
				const selectedMethod = methods.find((method) => method.key === state.depositPaymentMethod) || first;
				state.depositPaymentMethod = selectedMethod.key;
				return `<div class="form-field" id="deposit-payment-methods"><span>1. Payment method</span><div class="payment-method-options" role="group" aria-label="Payment method">${methods.map((m) => `<button type="button" class="payment-method-option${m.key === selectedMethod.key ? ' is-selected' : ''}" data-deposit-method="${safe(m.key)}" data-number="${safe(m.number)}" data-name="${safe(m.name)}" data-account="${safe(m.account_name || 'DigiPowerX')}" aria-pressed="${m.key === selectedMethod.key}">${safe(m.name)}</button>`).join('')}</div><input type="hidden" name="payment_method" id="deposit-payment-method" value="${safe(selectedMethod.key)}"></div>` +
					`<div class="result-box" style="margin-top:2px; display:grid; gap:6px;">` +
					`<div style="display:flex; justify-content:space-between; align-items:center;"><span style="color:var(--muted); font-size:10px;">Provider:</span><strong id="deposit-provider-label" style="color:var(--ink); font-size:11px;">${safe(selectedMethod.name)}</strong></div>` +
					`<div style="display:flex; justify-content:space-between; align-items:center;"><span style="color:var(--muted); font-size:10px;">${selectedMethod.key === 'trc20' || selectedMethod.key === 'binance' || selectedMethod.name === 'Binance' ? 'Binance ID:' : 'Receiving number:'}</span><div style="display:flex; align-items:center; gap:6px;"><code id="deposit-number-label" style="color:var(--lime); font-size:10px; word-break:break-all;">${safe(selectedMethod.number)}</code><button type="button" class="form-switch" style="padding:0; text-decoration:underline; cursor:pointer;" id="deposit-copy-number">Copy</button></div></div>` +
					`<div style="display:flex; justify-content:space-between; align-items:center;"><span style="color:var(--muted); font-size:10px;">Account name:</span><strong id="deposit-account-label" style="color:var(--ink); font-size:11px;">${safe(selectedMethod.account_name || 'DigiPowerX')}</strong></div>` +
					`</div>` +
					`<label class="form-field">2. Amount (${safe(activeCurrency())})<input name="amount" type="number" id="deposit-amount" min="${safe(moneyInput(options.min || 5))}" value="${safe(options.amount || '')}" step="any" placeholder="Minimum ${safe(money(options.min || 5))}" autocomplete="off" required></label>` +
					`<label class="form-field">3. Transaction ID / Reference<input name="transaction_id" id="deposit-txid" required minlength="4" maxlength="120" placeholder="Enter reference from SMS or TX hash" autocomplete="off"></label>` +
					`<label class="form-check" style="margin-top:4px;"><input type="checkbox" name="confirmed" required><span>I confirm that I have sent the exact amount to the provided number / wallet.</span></label>`;
			})(),
			submit: 'Submit deposit',
		},
		withdraw: (() => {
			const cur = activeCurrency();
			const isUgx = cur === 'UGX';
			const providerOptions = isUgx
				? '<option value="mtn">MTN Mobile Money</option><option value="airtel">Airtel Money</option>'
				: '<option value="trc20">Binance</option>';
			const destinationField = isUgx
				? `<label class="form-field">Mobile Money phone number<input id="withdraw-phone" name="phone" type="tel" value="${safe(options.phone || state.profile?.phone || '')}" placeholder="e.g. 0770000000" autocomplete="off" required></label>`
				: `<label class="form-field">Binance ID<input id="withdraw-address" name="address" type="text" placeholder="Enter your Binance ID" autocomplete="off" required></label><label class="form-field">Name on Binance<input id="withdraw-account-name" name="account_name" type="text" placeholder="Enter the name registered to this Binance ID" autocomplete="name" maxlength="80" required></label>`;
			const payoutDesc = isUgx ? 'Mobile Money account' : 'Binance account';
			return {
				title: 'Request withdrawal',
				intro: `Minimum ${money(options.min || 5)} · ${safe(options.fee_pct || '0')}% fee. Amounts are in ${safe(cur)}. Payout is processed manually to your ${payoutDesc}.`,
				fields: `<label class="form-field">Wallet<select id="withdraw-wallet" name="wallet"><option value="commission">Commission · ${money(options.available?.commission)}</option><option value="invest">Invest · ${money(options.available?.invest)}</option></select></label><label class="form-field">Payout provider<select id="withdraw-payout-method" name="payout_method">${providerOptions}</select></label>${destinationField}<label class="form-field">Amount (${safe(cur)})<input id="withdraw-amount" name="amount" type="number" min="${safe(moneyInput(options.min || 5))}" step="any" placeholder="Minimum ${safe(money(options.min || 5))}" autocomplete="off" required></label><label class="form-field">Security PIN<input id="withdraw-pin" name="pin" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password" required></label>${state.profile?.totp_enabled ? '<label class="form-field">Authenticator code<input id="withdraw-totp" name="totp_code" inputmode="numeric" maxlength="8" autocomplete="one-time-code" required></label>' : ''}`,
				submit: 'Submit withdrawal',
			};
		})(),
		transfer: { title: 'Transfer between wallets', intro: `Move eligible funds between your own wallets. Amounts are in ${safe(activeCurrency())}. Locked principal cannot be transferred.`, fields: `<label class="form-field">From<select name="from"><option value="commission">Commission</option><option value="invest">Invest</option></select></label><label class="form-field">To<select name="to"><option value="invest">Invest</option><option value="commission">Commission</option></select></label><label class="form-field">Amount (${safe(activeCurrency())})<input name="amount" type="number" min="0.01" step="any" required></label><label class="form-field">Security PIN<input name="pin" type="password" inputmode="numeric" maxlength="6" required></label>${state.profile?.totp_enabled ? '<label class="form-field">Authenticator code<input name="totp_code" inputmode="numeric" maxlength="8" required></label>' : ''}`, submit: 'Transfer funds' },
		'set-pin': (() => {
			const hasPin = Boolean(state.profile?.has_pin);
			const totp = Boolean(hasPin && state.profile?.totp_enabled);
			return {
				title: hasPin ? 'Change security PIN' : 'Set security PIN',
				intro: hasPin
					? 'Enter your current PIN, then choose and confirm a new six-digit PIN.'
					: 'Create and confirm a six-digit PIN to protect sensitive wallet actions.',
				fields: `${hasPin ? '<label class="form-field">Current PIN<input name="current_pin" type="password" inputmode="numeric" minlength="6" maxlength="6" autocomplete="off" required></label>' : ''}<label class="form-field">New PIN<input name="new_pin" type="password" inputmode="numeric" minlength="6" maxlength="6" autocomplete="new-password" required></label><label class="form-field">Confirm new PIN<input name="new_pin_confirmation" type="password" inputmode="numeric" minlength="6" maxlength="6" autocomplete="new-password" required></label><label class="form-field">Account password<input name="password" type="password" autocomplete="current-password" required></label>${totp ? '<label class="form-field">Authenticator code<input name="totp_code" inputmode="numeric" maxlength="8" autocomplete="one-time-code" required></label>' : ''}`,
				submit: 'Save PIN',
			};
		})(),
		password: { title: 'Change password', intro: 'Use a unique password with at least eight characters.', fields: `<label class="form-field">Current password<input name="current_password" type="password" required></label><label class="form-field">New password<input name="password" type="password" minlength="8" required></label><label class="form-field">Confirm new password<input name="password_confirmation" type="password" minlength="8" required></label>${state.profile?.totp_enabled ? '<label class="form-field">Authenticator code<input name="totp_code" inputmode="numeric" maxlength="8" required></label>' : ''}`, submit: 'Update password' },
	};
	const config = forms[action];
	showModal(`<p class="eyebrow">Account action</p><h2 id="modal-title">${config.title}</h2><p class="modal-intro">${config.intro}</p><form class="form-stack" id="action-form" data-action="${action}">${config.fields}<p class="form-note" data-form-error></p><button class="primary-button" type="submit">${config.submit}</button></form>`, action);
}

function updateForexPreview() {
	const from = $('#forex-from-select')?.value;
	const to = $('#forex-to-select')?.value;
	const amt = parseFloat($('#forex-amount-input')?.value || 0);
	const preview = $('#forex-estimated-receive');
	if (!preview) return;
	if (!amt || amt <= 0 || from === to) {
		preview.textContent = from === to ? 'Select different currencies' : '—';
		return;
	}
	const usdRate = Number(state.forexRates?.rates?.USD?.rate || state.forexRates?.USD_UGX || 4046.18);
	const eurRate = Number(state.forexRates?.rates?.EUR?.rate || state.forexRates?.EUR_UGX || 4465.57);
	let estimated = 0;
	let symbol = to;
	if (from === 'UGX' && to === 'USD') { estimated = amt / usdRate; symbol = '$ USD'; }
	else if (from === 'UGX' && to === 'EUR') { estimated = amt / eurRate; symbol = '€ EUR'; }
	else if (from === 'USD' && to === 'UGX') { estimated = amt * usdRate; symbol = 'UGX'; }
	else if (from === 'EUR' && to === 'UGX') { estimated = amt * eurRate; symbol = 'UGX'; }
	else if (from === 'USD' && to === 'EUR') { estimated = (amt * usdRate) / eurRate; symbol = '€ EUR'; }
	else if (from === 'EUR' && to === 'USD') { estimated = (amt * eurRate) / usdRate; symbol = '$ USD'; }
	preview.textContent = `≈ ${estimated.toLocaleString('en-US', { minimumFractionDigits: symbol === 'UGX' ? 0 : 2, maximumFractionDigits: symbol === 'UGX' ? 0 : 4 })} ${symbol}`;
}

function forexConvertModal() {
	const usdRate = Number(state.forexRates?.rates?.USD?.rate || state.forexRates?.USD_UGX || 4046.18);
	const eurRate = Number(state.forexRates?.rates?.EUR?.rate || state.forexRates?.EUR_UGX || 4465.57);
	const investUgx = state.profile?.invest_balance ?? state.home?.wallets?.invest ?? 0;
	const usdBal = state.profile?.usd_balance ?? 0;
	const eurBal = state.profile?.eur_balance ?? 0;

	showModal(`
		<p class="eyebrow">Forex Exchange</p>
		<h2 id="modal-title">Convert Mining Currency</h2>
		<p class="modal-intro">Convert UGX to USD/EUR for mining rounds, or convert your mining winnings back to UGX at live market rates.</p>
		<div style="background:var(--panel-hover,#111);padding:10px 12px;border-radius:6px;font-size:12px;margin-bottom:14px;border:1px solid var(--line);">
			<div>Live Market Rate: <strong>1 USD ≈ ${amount(usdRate, 0)} UGX</strong> &nbsp;·&nbsp; <strong>1 EUR ≈ ${amount(eurRate, 0)} UGX</strong></div>
			<div style="color:var(--muted);font-size:11px;margin-top:4px;">Available: <b>${amount(investUgx)} UGX</b> · <b>$${amount(usdBal, 2)} USD</b> · <b>€${amount(eurBal, 2)} EUR</b></div>
		</div>
		<form class="form-stack" id="forex-convert-form">
			<label class="form-field">From Currency
				<select name="from" id="forex-from-select">
					<option value="UGX">UGX (Invest Wallet: ${amount(investUgx)} UGX)</option>
					<option value="USD">USD (Mining: $${amount(usdBal, 2)})</option>
					<option value="EUR">EUR (Mining: €${amount(eurBal, 2)})</option>
				</select>
			</label>
			<label class="form-field">To Currency
				<select name="to" id="forex-to-select">
					<option value="USD">USD (For Mining)</option>
					<option value="EUR">EUR (For Mining)</option>
					<option value="UGX">UGX (Invest Wallet)</option>
				</select>
			</label>
			<label class="form-field">Amount to Convert
				<input name="amount" id="forex-amount-input" type="number" step="any" min="0.000001" required placeholder="Enter amount">
			</label>
			<div class="result-box" style="font-size:12px;margin:4px 0 10px 0;">
				Estimated Receive: <strong id="forex-estimated-receive" style="color:var(--lime);">—</strong>
			</div>
			<p class="form-note" data-form-error></p>
			<button class="primary-button" type="submit">Convert Currency</button>
		</form>
	`, 'forex-convert');
}

async function loadStatementsModal(page = 1) {
	const result = await api(`statements?page=${page}`);
	const rows = (result.data || []).map((row) => `<div class="list-row"><span>${safe(row.created_at || '')}</span><strong>${safe(row.type || 'Activity')}</strong><span>${money(row.amount)}</span><span>${safe(row.wallet || '')}</span></div>`).join('');
	showModal(`<p class="eyebrow">Wallet activity</p><h2 id="modal-title">Statements</h2><p class="modal-intro">Your ledger entries.</p><section class="panel list-panel">${rows || emptyPanel('No transactions yet.')}</section>${renderPagination(result, 'modal-statements-page')}`, 'statements');
}

async function loadCommissionsModal(page = 1) {
	const result = await api(`team/commissions?page=${page}`);
	const rows = (result.data || []).map((row) => `<div class="list-row"><span>${safe(row.created_at || '')}</span><strong>Referral commission</strong><span>${money(row.amount)}</span><span>${safe(row.wallet || '')}</span></div>`).join('');
	showModal(`<p class="eyebrow">Referral earnings</p><h2 id="modal-title">Commissions</h2><p class="modal-intro">Commissions credited from confirmed activity.</p><section class="panel list-panel">${rows || emptyPanel('No commissions yet.')}</section>${renderPagination(result, 'modal-commissions-page')}`, 'commissions');
}

async function loadNotificationsModal(page = 1) {
	const result = await api(`notifications?page=${page}`);
	const rows = (result.data || []).map((row) => `<div class="list-row"><span>${safe(row.created_at || '')}</span><strong>${safe(row.title)}</strong><span>${safe(row.body || '')}</span></div>`).join('');
	showModal(`<p class="eyebrow">Updates</p><h2 id="modal-title">Notifications</h2><p class="modal-intro">Account notices and updates.</p><section class="panel list-panel">${rows || emptyPanel('You have no notifications.')}</section>${renderPagination(result, 'modal-notifications-page')}`, 'notifications');
}

async function loadDepositsHistoryModal(page = 1) {
	const result = await api(`deposits?page=${page}`);
	const rows = (result.data || []).map((d) => `<div class="list-row"><span>${safe(d.created_at || '')}</span><strong>${money(d.amount)}</strong><span>TX: ${safe(d.txid || 'Pending')}</span><span><b class="tag ${d.status === 'confirmed' ? 'tag-good' : d.status === 'rejected' ? 'danger-button' : ''}">${safe(d.status)}</b></span></div>`).join('');
	showModal(`<p class="eyebrow">Wallet history</p><h2 id="modal-title">Deposit History</h2><p class="modal-intro">Your submitted deposits and approvals.</p><section class="panel list-panel">${rows || emptyPanel('No deposits recorded.')}</section>${renderPagination(result, 'modal-deposits-page')}`, 'deposits-history');
}

async function loadWithdrawalsHistoryModal(page = 1) {
	const result = await api(`withdrawals?page=${page}`);
	const rows = (result.data || []).map((w) => `<div class="list-row"><span>${safe(w.created_at || '')}</span><strong>${money(w.amount)}</strong><span>Net: ${money(w.net_amount)}</span><span><b class="tag ${w.status === 'completed' ? 'tag-good' : w.status === 'rejected' ? 'danger-button' : ''}">${safe(w.status)}</b></span></div>`).join('');
	showModal(`<p class="eyebrow">Wallet history</p><h2 id="modal-title">Withdrawal History</h2><p class="modal-intro">Your payout requests and status.</p><section class="panel list-panel">${rows || emptyPanel('No withdrawals recorded.')}</section>${renderPagination(result, 'modal-withdrawals-page')}`, 'withdrawals-history');
}

async function startAction(action, options = {}) {
	const publicActions = ['faq', 'about', 'app'];
	if (!state.token && !publicActions.includes(action)) { authForm(); return; }
	if (action === 'deposit') actionForm(action, { ...await api('deposit/options'), ...options });
	else if (action === 'withdraw') actionForm(action, await api('withdraw/options'));
	else if (['transfer', 'set-pin', 'password'].includes(action)) actionForm(action);
	else if (action === 'statements') await loadStatementsModal(1);
	else if (action === 'commissions') await loadCommissionsModal(1);
	else if (action === 'notifications') await loadNotificationsModal(1);
	else if (action === 'deposit-history') await loadDepositsHistoryModal(1);
	else if (action === 'withdrawal-history') await loadWithdrawalsHistoryModal(1);
	else if (action === 'faq') {
		const result = await api('faqs');
		const rows = (Array.isArray(result) ? result : result.data || []).map((item) => `<div class="faq-item"><strong>${safe(item.question)}</strong><p>${safe(item.answer)}</p></div>`).join('');
		showModal(`<p class="eyebrow">Help center</p><h2 id="modal-title">FAQs</h2><p class="modal-intro">Answers to common questions.</p><div class="faq-list">${rows || emptyPanel('No FAQs are published yet.')}</div>`, 'faq');
	} else if (['events', 'about', 'app'].includes(action)) {
		const result = await api(action);
		let content = '';
		if (action === 'events') {
			const isOpsAdmin = Boolean(state.profile?.is_admin && !state.profile?.is_super_admin);
			content = (Array.isArray(result) ? result : result.data || []).map((item) => `<div class="faq-item"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;"><strong>${safe(item.title)}</strong>${isOpsAdmin ? `<button type="button" class="text-button danger-button" data-action="delete-announcement" data-announcement-id="${safe(item.id)}" data-from-events="1">Delete</button>` : ''}</div>${item.body || item.content ? `<p>${safe(item.body || item.content)}</p>` : ''}${item.image_path ? `<img src="${safe(item.image_path)}" alt="${safe(item.title)}" style="width:100%;max-height:240px;object-fit:cover;border-radius:6px;margin-top:8px;">` : ''}</div>`).join('');
		} else if (action === 'app') {
			const downloadUrl = typeof result === 'string' ? result : result?.download_url;
			const validUrl = downloadUrl && /^https?:\/\//i.test(downloadUrl);
			const installed = isStandaloneMode() || state.pwaInstalled;
			const parts = [];
			if (installed) {
				parts.push(`<div class="info-banner"><span>${icon('shield')}</span><span><strong>Installed:</strong> DigiPowerX is already installed and running as an app on your device.</span></div>`);
			} else if (state.pwaPrompt) {
				parts.push(`<div class="info-banner"><span>${icon('app')}</span><span>Install <strong>DigiPowerX</strong> to your home screen for one-tap full-screen access with no browser bar.</span></div><button class="primary-button" type="button" data-action="pwa-install">Install DigiPowerX App</button>`);
			} else if (isIosDevice()) {
				parts.push(`<div class="info-banner"><span>${icon('app')}</span><span>Install <strong>DigiPowerX</strong> on your iPhone or iPad in 2 quick steps:</span></div><div class="faq-item"><strong>1. Tap Share in Safari</strong><p>Tap the Share button (square with an up arrow) at the bottom or top of Safari.</p></div><div class="faq-item"><strong>2. Tap Add to Home Screen</strong><p>Scroll down, choose <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.</p></div>`);
			} else {
				parts.push(`<div class="info-banner"><span>${icon('app')}</span><span>To install <strong>DigiPowerX</strong> as an app, open your browser menu (&#8942;) and choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.</span></div>`);
			}
			if (validUrl) {
				parts.push(`<div class="faq-item"><strong>Direct download</strong><p><a href="${safe(downloadUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--lime);text-decoration:underline;">Download DigiPowerX App package</a></p></div>`);
			}
			content = parts.join('');
		} else {
			const aboutText = typeof result === 'string' ? result : result?.text || result?.description || '';
			const pdfUrl = result?.download_url || '';
			const pdfName = result?.pdf_name || 'DigiPowerX-Guide.pdf';
			const isOpsAdmin = Boolean(state.profile?.is_admin && !state.profile?.is_super_admin);
			const parts = [];
			if (aboutText) {
				parts.push(`<div class="info-banner"><span>${icon('about')}</span><span>${safe(aboutText)}</span></div>`);
			} else if (!pdfUrl) {
				parts.push(`<div class="info-banner"><span>${icon('about')}</span><span>Information is not available yet.</span></div>`);
			}
			if (pdfUrl) {
				parts.push(`<div class="faq-item"><strong>System Guide (PDF)</strong><p>${safe(pdfName)}</p><a class="primary-button" href="${safe(pdfUrl)}" download="${safe(pdfName)}" style="margin-top:8px;display:inline-flex;text-decoration:none;">Download PDF</a></div>`);
				if (!isOpsAdmin) {
					const link = document.createElement('a');
					link.href = pdfUrl;
					link.download = pdfName;
					document.body.appendChild(link);
					link.click();
					link.remove();
				}
			}
			if (isOpsAdmin) {
				parts.push(`<form class="form-stack" id="about-pdf-form" style="margin-top:10px;padding-top:12px;border-top:1px solid var(--line);"><label class="form-field">Upload System PDF (Admin)<input name="pdf" type="file" accept="application/pdf,.pdf" required></label><label class="form-field">Short description (optional)<textarea name="text" rows="2" placeholder="Optional summary about the system">${safe(aboutText)}</textarea></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">${pdfUrl ? 'Replace About PDF' : 'Upload About PDF'}</button></form>`);
			}
			content = parts.join('');
		}
		showModal(`<p class="eyebrow">DigiPowerX</p><h2 id="modal-title">${action === 'events' ? 'Events and updates' : action === 'app' ? 'Install DigiPowerX App' : 'About us'}</h2><div class="faq-list">${content || emptyPanel('Nothing is published yet.')}</div>`, action);
	} else if (action === 'pwa-install') {
		if (!state.pwaPrompt) {
			toast('Open your browser menu and select Install app.');
			return;
		}
		const promptEvent = state.pwaPrompt;
		state.pwaPrompt = null;
		await promptEvent.prompt();
		const choice = await promptEvent.userChoice.catch(() => ({ outcome: 'dismissed' }));
		if (choice?.outcome === 'accepted') {
			state.pwaInstalled = true;
			closeModal();
			toast('DigiPowerX App installed!');
		} else {
			toast('Install cancelled. You can install anytime from App.');
		}
	} else if (action === 'totp') {
		if (state.profile?.totp_enabled) {
			if (!state.profile.has_pin) {
				showModal(`<p class="eyebrow">Account security</p><h2 id="modal-title">Set a security PIN first</h2><p class="modal-intro">A security PIN is required to disable your authenticator.</p><button class="primary-button" type="button" data-action="set-pin">Set security PIN</button>`, 'totp-disable');
				return;
			}
			showModal(`<p class="eyebrow">Account security</p><h2 id="modal-title">Disable authenticator</h2><p class="modal-intro">Confirm your security PIN and authenticator code to disable two-factor sign-in.</p><form class="form-stack" id="totp-disable-form"><label class="form-field">Security PIN<input name="pin" type="password" inputmode="numeric" maxlength="6" required></label><label class="form-field">Authenticator code<input name="totp_code" inputmode="numeric" maxlength="8" required></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Disable authenticator</button></form>`, 'totp-disable');
		} else {
			const result = await api('account/totp/setup', { method: 'POST' });
			showModal(`<p class="eyebrow">Account security</p><h2 id="modal-title">Authenticator setup</h2><p class="modal-intro">Add this secret to your authenticator app, then verify a code to enable it.</p><div class="result-box">${safe(result.secret)}</div><form class="form-stack" id="totp-form"><label class="form-field">Verification code<input name="code" inputmode="numeric" required></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Enable authenticator</button></form>`, 'totp');
		}
	}
}

async function submitAuth(form) {
	const data = Object.fromEntries(new FormData(form).entries());
	const mode = form.dataset.mode;
	const errorElement = $('[data-form-error]', form);
	const button = $('button[type="submit"]', form);
	button.disabled = true; errorElement.textContent = '';
	try {
		let response;
		if (mode === 'register') response = await api('auth/register', { method: 'POST', body: JSON.stringify({ email: data.identifier.includes('@') ? data.identifier : null, phone: data.identifier.includes('@') ? null : data.identifier, password: data.password, password_confirmation: data.password_confirmation, invite_code: data.invite_code || null, display_currency: activeCurrency(), accept_terms: data.accept_terms === 'on' ? 1 : 0, accept_risk: data.accept_terms === 'on' ? 1 : 0 }) });
		else response = await api('auth/login', { method: 'POST', body: JSON.stringify({ identifier: data.identifier, password: data.password, totp_code: data.totp_code || null, display_currency: hasChosenCurrency() ? activeCurrency() : null }) });
		state.token = response.token; sessionStorage.setItem('dp_token', response.token); state.profile = response.user;
		adoptProfileCurrency();
		if (mode === 'register' && window.location.hash.startsWith('#/reg')) {
			window.history.replaceState(null, '', window.location.pathname + window.location.search);
		}
		closeModal(); toast(mode === 'register' ? 'Account created.' : 'Signed in.'); await loadPage(state.page);
	} catch (error) { errorElement.textContent = error.message; }
	finally { button.disabled = false; }
}

async function submitAction(form) {
	const data = Object.fromEntries(new FormData(form).entries());
	const action = form.dataset.action;
	const errorElement = $('[data-form-error]', form);
	const button = $('button[type="submit"]', form);
	errorElement.textContent = ''; button.disabled = true;
	try {
		let result;
		if (action === 'deposit') {
			result = await api('deposits', { method: 'POST', body: JSON.stringify({ ...data, currency: activeCurrency() }) });
			toast('Deposit submitted. A manager will match the transaction and credit your account.');
			closeModal();
			await loadPage(state.page);
			return;
		}
		if (action === 'withdraw') result = await api('withdrawals', { method: 'POST', body: JSON.stringify({ ...data, currency: activeCurrency() }) });
		else if (action === 'transfer') result = await api('transfer', { method: 'POST', body: JSON.stringify({ ...data, currency: activeCurrency() }) });
		else if (action === 'set-pin') {
			if (!/^\d{6}$/.test(data.new_pin || '')) throw new Error('New PIN must be exactly 6 digits.');
			if (data.new_pin !== data.new_pin_confirmation) throw new Error('New PIN and confirmation do not match.');
			result = await api('account/pin', { method: 'POST', body: JSON.stringify(data) });
			if (state.profile) state.profile.has_pin = true;
		}
		else if (action === 'password') result = await api('account/password', { method: 'POST', body: JSON.stringify(data) });
		toast(result?.message || 'Request submitted.'); closeModal(); await loadPage(state.page);
	} catch (error) { errorElement.textContent = error.message; }
	finally { button.disabled = false; }
}

document.addEventListener('click', async (event) => {
	const depositMethodButton = event.target.closest('[data-deposit-method]');
	if (depositMethodButton) {
		const form = depositMethodButton.closest('#action-form');
		if (form?.dataset.action === 'deposit') {
			state.depositPaymentMethod = depositMethodButton.dataset.depositMethod;
			$('#deposit-payment-method', form).value = state.depositPaymentMethod;
			const provider = $('#deposit-provider-label');
			const number = $('#deposit-number-label');
			const account = $('#deposit-account-label');
			if (provider) provider.textContent = depositMethodButton.dataset.name || state.depositPaymentMethod.toUpperCase();
			if (number) number.textContent = depositMethodButton.dataset.number || '';
			if (account) account.textContent = depositMethodButton.dataset.account || 'DigiPowerX';
			$$('.payment-method-option', form).forEach((button) => {
				const isSelected = button === depositMethodButton;
				button.classList.toggle('is-selected', isSelected);
				button.setAttribute('aria-pressed', String(isSelected));
			});
			return;
		}
	}
	const pageButton = event.target.closest('[data-page]');
	if (pageButton) { closeModal(); await loadPage(pageButton.dataset.page); return; }
	const levelButton = event.target.closest('[data-team-level]');
	if (levelButton) { state.teamLevel = Number(levelButton.dataset.teamLevel); state.teamMembersPage = 1; await loadPage('team'); return; }
	const statusButton = event.target.closest('[data-mining-status]');
	if (statusButton) { state.miningStatus = statusButton.dataset.miningStatus; await loadPage('mining'); return; }
	const miningTabBtn = event.target.closest('[data-mining-tab]');
	if (miningTabBtn) {
		state.miningTab = miningTabBtn.dataset.miningTab;
		state.miningHistoryPage = 1;
		await loadPage('mining');
		return;
	}
	const button = event.target.closest('[data-action]:not(form)');
	if (!button) return;
	const action = button.dataset.action;
	try {
		if (action === 'auth') {
			if (state.token && state.profile) {
				showModal(`
					<p class="eyebrow">Connected Account</p>
					<h2 id="modal-title">${safe(state.profile.name || state.profile.identity_masked)}</h2>
					<p class="modal-intro" style="margin-bottom:14px;">${safe(state.profile.email || state.profile.phone || 'Signed in member')}</p>
					<div style="padding:12px 14px;border:1px solid var(--line);border-radius:6px;background:#111613;margin-bottom:18px;font-size:11px;">
						<div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span style="color:var(--muted);">Invite code:</span><b>${safe(state.profile.invite_code || '—')}</b></div>
						<div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">Status:</span><span style="color:var(--lime);font-weight:600;">Signed in</span></div>
					</div>
					<div style="display:grid;gap:8px;">
						<button class="primary-button" data-page="me" data-action="close-modal">Open My Account</button>
						<button class="secondary-button" data-action="logout" style="color:var(--red);">Sign out</button>
					</div>
				`, 'account-status');
			} else {
				authForm();
			}
		}
		else if (action === 'toggle-theme') toggleTheme();
		else if (action === 'choose-currency') showCurrencyModal('change');
		else if (action === 'select-currency') await chooseCurrency(button.dataset.currency);
		else if (action === 'edit-currency-rates') {
			const rates = state.admin?.currencyRates || state.currencyRates;
			showModal(`<p class="eyebrow">Currency conversion</p><h2 id="modal-title">Set conversion rates</h2><p class="modal-intro">All prices and wallets are stored in USD. Enter how much of each currency equals <strong>1 USD</strong>. Customers who pick EUR or UGX see and pay amounts converted at these rates.</p><form class="form-stack" id="currency-rates-form"><label class="form-field">1 USD = how many EUR?<input name="EUR" type="number" min="0.000001" step="any" value="${safe(rates?.EUR ?? 0.92)}" required></label><label class="form-field">1 USD = how many UGX?<input name="UGX" type="number" min="0.000001" step="any" value="${safe(rates?.UGX ?? 3750)}" required></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Save conversion rates</button></form>`, 'currency-rates');
		}
		else if (action === 'edit-whatsapp') {
			const currentNums = state.admin?.whatsappNumbers || state.home?.whatsapp_numbers || [];
			showModal(`<p class="eyebrow">WhatsApp Support</p><h2 id="modal-title">Edit WhatsApp Numbers</h2><p class="modal-intro">Enter one or more official WhatsApp numbers (one per line or separated by commas, including country code e.g. <strong>+256700000000</strong>).</p><form class="form-stack" id="whatsapp-form"><label class="form-field">WhatsApp Numbers<textarea name="numbers" rows="3" placeholder="+256700000000&#10;+256750000000">${safe(currentNums.join('\n'))}</textarea></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Save WhatsApp Numbers</button></form>`, 'whatsapp');
		}
		else if (action === 'edit-withdrawal-min') {
			const currentMin = state.admin?.withdrawalSettings?.min ?? 5;
			const currentDepositMin = state.admin?.withdrawalSettings?.deposit_min ?? 5;
			const currentFee = state.admin?.withdrawalSettings?.fee_pct ?? 7;
			showModal(`<p class="eyebrow">Deposit &amp; withdrawal policy</p><h2 id="modal-title">Limits &amp; deduction fee</h2><p class="modal-intro">Set the minimum deposit and withdrawal limits in <strong>USD</strong> (converted automatically for EUR and UGX) and the withdrawal deduction percentage.</p><form class="form-stack" id="withdrawal-min-form"><label class="form-field">Minimum deposit (USD)<input name="deposit_min" type="number" min="0.01" step="any" value="${safe(currentDepositMin)}" required></label><label class="form-field">Minimum withdrawal (USD)<input name="min" type="number" min="0.01" step="any" value="${safe(currentMin)}" required></label><label class="form-field">Withdrawal deduction (%)<input name="fee_pct" type="number" min="0" max="50" step="0.1" value="${safe(currentFee)}" required></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Save settings</button></form>`, 'withdrawal-min');
		}
		else if (action === 'auth-switch') authForm($('#auth-form')?.dataset.mode === 'login' ? 'register' : 'login');
		else if (action === 'close-modal') closeModal();
		else if (action === 'toggle-balance') { state.hiddenBalance = !state.hiddenBalance; renderHome(); }
		else if (action === 'product-deposit') await startAction('deposit', { amount: button.dataset.productMin, productName: button.dataset.productName });
		else if (action === 'product-purchase') {
			if (!state.token) { authForm(); return; }
			const product = state.products.find((item) => String(item.id) === button.dataset.productId);
			const options = await api('deposit/options');
			const cur = activeCurrency();
			const methods = (options.methods || []).filter((method) => (cur === 'UGX' ? ['mtn', 'airtel'].includes(method.key) : ['trc20', 'binance'].includes(method.key)));
			if (!methods.length) throw new Error(`No ${cur} payment options are configured. Please contact support.`);
			const methodOptions = methods.map((method) => {
				const isBinance = ['trc20', 'binance'].includes(method.key);
				const name = isBinance ? 'Binance' : method.name;
				return `<option value="${safe(method.key)}" data-number="${safe(method.number)}" data-account="${safe(method.account_name || 'DigiPowerX')}">${safe(name)}</option>`;
			}).join('');
			showModal(`<p class="eyebrow">Product payment · ${money(product?.cost_price)}</p><h2 id="modal-title">Buy ${safe(product?.name || 'product')}</h2><p class="modal-intro">Choose a payment option and send exactly <strong>${money(product?.cost_price)}</strong>, or pay from your wallet. Your product starts earning after an administrator verifies your payment.</p><form class="form-stack" id="product-purchase-form" data-product-id="${safe(button.dataset.productId)}"><label class="form-field">Payment option<select name="payment_source" id="product-payment-source" required><option value="">Choose payment option</option>${methodOptions}<option value="invest">Invest wallet</option><option value="commission">Commission wallet</option></select></label><label class="form-field payment-number-field" id="product-payment-number-field" hidden><span id="product-payment-number-label">Payment number</span><input id="product-payment-number" type="text" readonly placeholder="Choose payment option above"></label><label class="form-field" id="product-payment-account-field" hidden><span id="product-payment-account-label">Registered name on line</span><input id="product-payment-account" type="text" readonly placeholder="Registered account name"></label><label class="form-field" id="product-transaction-field" hidden>Transaction ID<input name="transaction_id" id="product-transaction-id" maxlength="120" autocomplete="off"></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Submit purchase for approval</button></form>`, 'product-purchase');
		}
		else if (action === 'product-cashout') {
			const options = await api('withdraw/options');
			const available = Number(button.dataset.available || 0);
			const minWithdrawal = Number(options.min || 5);
			const canWithdraw = available >= minWithdrawal;
			const savedPayoutDetails = readProductPayoutDetails();
			const savedProviderName = savedPayoutDetails?.payout_method === 'mtn' ? 'MTN Mobile Money' : 'Airtel Money';
			const savedDetailsField = savedPayoutDetails
				? `<label class="form-field">Saved payout details<select name="saved_payout_details" id="product-saved-payout-details"><option value="">Enter details manually</option><option value="saved">${safe(`${savedProviderName} · ${savedPayoutDetails.phone} · ${savedPayoutDetails.account_name}`)}</option></select></label>`
				: '';
			const availabilityMessage = canWithdraw
				? `Available: ${money(available)} · Minimum: ${money(minWithdrawal)} · ${safe(options.fee_pct || '0')}% fee.`
				: `At least ${money(minWithdrawal)} in product earnings is required to withdraw.`;
			showModal(`<p class="eyebrow">Product earnings</p><h2 id="modal-title">Withdraw funds</h2><p class="modal-intro">Enter the amount you want to withdraw; it can be less than your available earnings. The administrator will send approved funds to the Mobile Money number below.</p><p class="form-note">${availabilityMessage}</p><form class="form-stack" id="product-cashout-form" data-purchase-id="${safe(button.dataset.purchaseId)}">${savedDetailsField}<label class="form-field">Amount to withdraw (${safe(activeCurrency())})<input name="amount" type="number" min="${safe(moneyInput(minWithdrawal))}" step="any" placeholder="Enter the amount you want to withdraw" required></label><label class="form-field">Payout provider<select name="payout_method" required><option value="">Choose MTN or Airtel</option><option value="mtn">MTN Mobile Money</option><option value="airtel">Airtel Money</option></select></label><label class="form-field">Mobile Money number where the administrator should send your money<input name="phone" type="tel" autocomplete="tel" placeholder="e.g. 0770000000 or +256..." required></label><label class="form-field">Account holder name on that number<input name="account_name" type="text" autocomplete="name" maxlength="80" placeholder="Enter the name registered to this number" required></label><label class="form-check"><input name="remember_payout_details" type="checkbox"><span>Remember provider, number and name on this device. The amount is never saved.</span></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit" ${canWithdraw ? '' : 'disabled'}>Request withdrawal</button></form>`, 'product-cashout');
		}
		else if (action === 'invite') await loadPage('team');
		else if (['events', 'about', 'app'].includes(action)) await startAction(action);
		else if (action === 'share') await shareToSocial(button.dataset.share);
		else if (action === 'save-admin-prices') {
			const overrides = {};
			$$('.admin-price-row', $('#admin-price-form')).forEach((row) => {
				const price = $('input[name="price"]', row);
				const change = $('input[name="change_pct"]', row);
				const enabled = $('input[name="enabled"]', row);
				const symbol = price.dataset.symbol;
				const exchange = price.dataset.exchange;
				overrides[symbol] ??= {};
				overrides[symbol][exchange] = { enabled: enabled.checked, price: price.value || null, change_pct: change.value || 0 };
			});
			await api('admin/prices', { method: 'PUT', body: JSON.stringify({ overrides }) });
			toast('Price controls saved.'); await loadPage('admin');
		}
		else if (action === 'toggle-client') {
			await api(`admin/users/${button.dataset.clientId}/toggle`, { method: 'POST' });
			toast('Client status updated.'); await loadPage('admin');
		}
		else if (action === 'archive-client') {
			if (!window.confirm('Archive and anonymize this client? Financial records will be preserved and the client will not be able to sign in.')) return;
			await api(`admin/users/${button.dataset.clientId}`, { method: 'DELETE' });
			toast('Client archived.'); await loadPage('admin');
		}
		else if (action === 'save-product') {
			const productId = button.dataset.productId;
			const fields = $$(`[data-product-id="${productId}"]`);
			const payload = Object.fromEntries(fields.map((field) => [field.dataset.productField, field.value || null]));
			const product = state.admin.products.find((item) => String(item.id) === productId);
			await api(`admin/products/${productId}`, { method: 'PUT', body: JSON.stringify({ code: product.code, name: product.name, image_path: product.image_path, tagline: product.tagline, sort_order: product.sort_order, is_active: product.is_active, ...payload }) });
			toast('Product updated.'); await loadPage('admin');
		}
		else if (action === 'new-product-modal') {
			showModal(`
				<p class="eyebrow">Catalog Management</p>
				<h2 id="modal-title">Add New Equipment</h2>
				<p class="modal-intro">Create a new equipment package for clients to purchase.</p>
				<form class="form-stack" id="product-manage-form">
					<label class="form-field">Equipment Name<input name="name" placeholder="e.g. Platinum Miner" required maxlength="120"></label>
					<label class="form-field">Unique Code<input name="code" placeholder="e.g. PLATINUM" required maxlength="50" style="text-transform:uppercase;"></label>
					<label class="form-field">Price (USD)<input name="cost_price" type="number" step="any" min="0.01" placeholder="e.g. 40" required></label>
					<label class="form-field">Daily Income (USD)<input name="daily_income" type="number" step="any" min="0" placeholder="e.g. 1.2" required></label>
					<label class="form-field">Duration (Days)<input name="duration_days" type="number" min="1" max="3650" value="30" placeholder="e.g. 30"></label>
					<div class="form-field">
						<span>Product Picture (from your device)</span>
						<div style="display:flex;align-items:center;gap:12px;margin-top:6px;">
							<img id="product-image-preview" class="owned-product-thumb" src="/images/products/mining/bronze.webp" alt="Preview">
							<input id="product-image-file" name="image" type="file" accept="image/*" style="flex:1;">
						</div>
						<input type="hidden" name="image_path" value="/images/products/mining/bronze.webp">
					</div>
					<label class="form-field">Tagline<input name="tagline" value="Daily mining yield with instant activation after payment verification."></label>
					<label class="form-field">Sort Order<input name="sort_order" type="number" min="0" value="1"></label>
					<label class="form-check"><input type="checkbox" name="is_active" checked><span>Active and visible in catalog</span></label>
					<p class="form-note" data-form-error></p>
					<button class="primary-button" type="submit">Create Equipment</button>
				</form>
			`, 'product-manage');
		}
		else if (action === 'edit-product-modal') {
			const productId = button.dataset.productId;
			const product = state.admin.products.find((item) => String(item.id) === productId);
			if (!product) return;
			const previewSrc = product.image_path || '/images/products/mining/bronze.webp';
			showModal(`
				<p class="eyebrow">Catalog Management</p>
				<h2 id="modal-title">Edit ${safe(product.name)}</h2>
				<p class="modal-intro">Modify equipment specifications, price, picture, and visibility.</p>
				<form class="form-stack" id="product-manage-form" data-product-id="${safe(product.id)}">
					<label class="form-field">Equipment Name<input name="name" value="${safe(product.name)}" required maxlength="120"></label>
					<label class="form-field">Unique Code<input name="code" value="${safe(product.code)}" required maxlength="50" style="text-transform:uppercase;"></label>
					<label class="form-field">Price (USD)<input name="cost_price" type="number" step="any" min="0.01" value="${safe(product.cost_price)}" required></label>
					<label class="form-field">Daily Income (USD)<input name="daily_income" type="number" step="any" min="0" value="${safe(product.daily_income)}" required></label>
					<label class="form-field">Duration (Days)<input name="duration_days" type="number" min="1" max="3650" value="${safe(product.duration_days || '')}" placeholder="Indefinite if empty"></label>
					<div class="form-field">
						<span>Product Picture (choose a new image to replace)</span>
						<div style="display:flex;align-items:center;gap:12px;margin-top:6px;">
							<img id="product-image-preview" class="owned-product-thumb" src="${safe(previewSrc)}" alt="${safe(product.name)}">
							<input id="product-image-file" name="image" type="file" accept="image/*" style="flex:1;">
						</div>
						<input type="hidden" name="image_path" value="${safe(product.image_path || '')}">
					</div>
					<label class="form-field">Tagline<input name="tagline" value="${safe(product.tagline || '')}"></label>
					<label class="form-field">Sort Order<input name="sort_order" type="number" min="0" value="${safe(product.sort_order ?? 0)}"></label>
					<label class="form-check"><input type="checkbox" name="is_active" ${product.is_active ? 'checked' : ''}><span>Active and visible in catalog</span></label>
					<p class="form-note" data-form-error></p>
					<button class="primary-button" type="submit">Save Changes</button>
				</form>
			`, 'product-manage');
		}
		else if (action === 'delete-product') {
			const productId = button.dataset.productId;
			const product = state.admin.products.find((item) => String(item.id) === productId);
			if (!window.confirm(`Delete "${product?.name || 'this equipment'}"? If clients already hold purchases for this equipment, it will be safely deactivated instead.`)) return;
			try {
				const res = await api(`admin/products/${productId}`, { method: 'DELETE' });
				toast(res.message || 'Product removed.');
				await loadPage('admin');
			} catch (error) {
				toast(error.message);
			}
		}
		else if (action === 'toggle-stake-pause') {
			const currentlyPaused = button.dataset.paused === '1';
			const newPaused = !currentlyPaused;
			if (!window.confirm(`${newPaused ? 'Pause' : 'Resume'} The Mine engine?`)) return;
			try {
				await api('admin/stake/pause', { method: 'POST', body: JSON.stringify({ paused: newPaused }) });
				toast(newPaused ? 'Mining engine paused.' : 'Mining engine resumed.');
				await loadPage('admin');
			} catch (error) {
				toast(error.message);
			}
		}
		else if (action === 'toggle-mega-weekend') {
			const currentlyEnabled = button.dataset.enabled === '1';
			const newEnabled = !currentlyEnabled;
			if (!window.confirm(`${newEnabled ? 'Activate' : 'Deactivate'} Mega Weekend mode? When active, miners will play with boosted payout caps (96%) and see the Mega Weekend banner.`)) return;
			try {
				const res = await api('admin/stake/mega-weekend', { method: 'POST', body: JSON.stringify({ enabled: newEnabled }) });
				toast(res.message || 'Mega Weekend mode updated.');
				await loadPage('admin');
			} catch (error) {
				toast(error.message);
			}
		}
		else if (action === 'switch-admin-tab') {
			state.adminTab = button.dataset.adminTab;
			renderAdmin();
		}
		else if (action === 'filter-clients') {
			state.adminClientFilter = button.dataset.filter;
			state.adminClientPage = 1;
			await loadPage('admin');
		}
		else if (action === 'search-clients-btn') {
			const input = $('#admin-client-search-input');
			state.adminClientSearch = input ? input.value.trim() : '';
			state.adminClientPage = 1;
			await loadPage('admin');
		}
		else if (action === 'clear-client-search') {
			state.adminClientSearch = '';
			state.adminClientPage = 1;
			await loadPage('admin');
		}
		else if (action === 'admin-client-page') {
			state.adminClientPage = parseInt(button.dataset.page, 10);
			await loadPage('admin');
		}
		else if (action === 'admin-deposit-page') {
			state.adminDepositPage = parseInt(button.dataset.page, 10);
			await loadPage('admin');
		}
		else if (action === 'admin-withdrawal-page') {
			state.adminWithdrawalPage = parseInt(button.dataset.page, 10);
			await loadPage('admin');
		}
		else if (action === 'admin-purchase-page') {
			state.adminPurchasePage = parseInt(button.dataset.page, 10);
			await loadPage('admin');
		}
		else if (action === 'filter-admin-tx-status') {
			state.adminTxStatus = button.dataset.status;
			state.adminDepositPage = 1;
			state.adminWithdrawalPage = 1;
			state.adminPurchasePage = 1;
			await loadPage('admin');
		}
		else if (action === 'team-members-page') {
			state.teamMembersPage = parseInt(button.dataset.page, 10);
			await loadPage('team');
		}
		else if (action === 'mining-history-page') {
			state.miningHistoryPage = parseInt(button.dataset.page, 10);
			await loadPage('mining');
		}
		else if (action === 'mining-rounds-more') {
			if (!state.miningRounds || state.miningRoundsLoadingMore || state.miningRounds.current_page >= state.miningRounds.last_page) return;

			const nextPage = Number(state.miningRounds.current_page) + 1;
			state.miningRoundsLoadingMore = true;
			button.disabled = true;
			button.textContent = 'Loading older rounds...';

			try {
				const olderRounds = await api(`mining/rounds?status=settled&page=${nextPage}`);
				if (state.page !== 'mining' || state.miningTab !== 'rounds') return;
				state.miningRounds = {
					...olderRounds,
					data: [...(state.miningRounds?.data || []), ...olderRounds.data],
				};
			} finally {
				state.miningRoundsLoadingMore = false;
				if (state.page === 'mining' && state.miningTab === 'rounds') {
					renderMining();
				}
			}
		}
		else if (action === 'modal-statements-page') {
			await loadStatementsModal(parseInt(button.dataset.page, 10));
		}
		else if (action === 'modal-commissions-page') {
			await loadCommissionsModal(parseInt(button.dataset.page, 10));
		}
		else if (action === 'modal-notifications-page') {
			await loadNotificationsModal(parseInt(button.dataset.page, 10));
		}
		else if (action === 'modal-deposits-page') {
			await loadDepositsHistoryModal(parseInt(button.dataset.page, 10));
		}
		else if (action === 'modal-withdrawals-page') {
			await loadWithdrawalsHistoryModal(parseInt(button.dataset.page, 10));
		}
		else if (action === 'deposit-history') {
			await loadDepositsHistoryModal(1);
		}
		else if (action === 'withdrawal-history') {
			await loadWithdrawalsHistoryModal(1);
		}
		else if (action === 'open-client-chat') {
			clearChatDraft();
			state.chatType = 'private';
			state.chatTargetUser = button.dataset.clientId;
			state.page = 'chat';
			await loadPage('chat');
		}
		else if (action === 'open-private-thread') {
			clearChatDraft();
			state.chatType = 'private';
			state.chatTargetUser = button.dataset.userId;
			await loadPage('chat');
		}
		else if (action === 'confirm-deposit') {
			await api(`admin/deposits/${button.dataset.depositId}/confirm`, { method: 'POST' });
			toast('Deposit confirmed.');
			await loadPage('admin');
		}
		else if (action === 'reject-deposit') {
			const note = window.prompt('Reason for rejecting deposit:');
			if (note) {
				await api(`admin/deposits/${button.dataset.depositId}/reject`, { method: 'POST', body: JSON.stringify({ note }) });
				toast('Deposit rejected.');
				await loadPage('admin');
			}
		}
		else if (action === 'approve-withdrawal') {
			await api(`admin/withdrawals/${button.dataset.withdrawalId}/approve`, { method: 'POST' });
			toast('Withdrawal approved.');
			await loadPage('admin');
		}
		else if (action === 'complete-withdrawal') {
			const txid = window.prompt('Enter transaction reference / payment TXID (optional):', '');
			await api(`admin/withdrawals/${button.dataset.withdrawalId}/complete`, { method: 'POST', body: JSON.stringify({ txid }) });
			toast('Withdrawal marked as completed.');
			await loadPage('admin');
		}
		else if (action === 'reject-withdrawal') {
			const note = window.prompt('Reason for rejecting withdrawal:');
			if (note) {
				await api(`admin/withdrawals/${button.dataset.withdrawalId}/reject`, { method: 'POST', body: JSON.stringify({ note }) });
				toast('Withdrawal rejected and refunded.');
				await loadPage('admin');
			}
		}
		else if (action === 'edit-payment-methods') {
			const mtn = state.admin?.paymentMethods?.mtn || {};
			const airtel = state.admin?.paymentMethods?.airtel || {};
			const binance = state.admin?.paymentMethods?.trc20 || {};
			showModal(`
				<p class="eyebrow">Payment Receiving Configuration</p>
				<h2 id="modal-title">Edit Deposit Payment Details</h2>
				<p class="modal-intro">Update the official Mobile Money numbers and Binance ID where customers send funds.</p>
				<form class="form-stack" id="payment-methods-form">
					<label class="form-field">MTN Mobile Money Number<input type="text" name="mtn_number" value="${safe(mtn.number || '')}" required placeholder="e.g. 0770000000"></label>
					<label class="form-field">MTN Account Name<input type="text" name="mtn_name" value="${safe(mtn.account_name || '')}" required placeholder="e.g. DigiPowerX"></label>
					<label class="form-field">Airtel Money Number<input type="text" name="airtel_number" value="${safe(airtel.number || '')}" required placeholder="e.g. 0750000000"></label>
					<label class="form-field">Airtel Account Name<input type="text" name="airtel_name" value="${safe(airtel.account_name || '')}" required placeholder="e.g. DigiPowerX"></label>
					<label class="form-field">Binance ID<input type="text" name="binance_id" value="${safe(binance.number || '')}" placeholder="Enter the receiving Binance ID"></label>
					<label class="form-field">Name on Binance account<input type="text" name="binance_name" value="${safe(binance.account_name || 'DigiPowerX')}" required placeholder="Enter the name registered to this Binance ID"></label>
					<p class="form-note" data-form-error></p>
					<button class="primary-button" type="submit">Save Receiving Numbers</button>
				</form>
			`, 'edit-payment-methods');
		}
		else if (action === 'toggle-admin-user') {
			await api(`super-admin/admins/${button.dataset.adminId}/toggle`, { method: 'POST' });
			toast('Staff account status updated.');
			await loadPage('admin');
		}
		else if (action === 'edit-admin-role') {
			const adminId = button.dataset.adminId;
			const currentRole = button.dataset.adminRole;
			const adminName = button.dataset.adminName;
			const newRole = window.prompt(`Change role for ${adminName}:\nEnter "admin" for Operations Admin, or "manager" for Customer Manager:`, currentRole);
			if (newRole && (newRole === 'admin' || newRole === 'manager')) {
				await api(`super-admin/admins/${adminId}`, {
					method: 'PUT',
					body: JSON.stringify({ name: adminName, role: newRole })
				});
				toast(`Role updated to ${newRole === 'admin' ? 'Operations Admin' : 'Customer Manager'}.`);
				await loadPage('admin');
			} else if (newRole) {
				toast('Invalid role. Please enter "admin" or "manager".');
			}
		}
		else if (action === 'activate-purchase') { await api(`admin/purchases/${button.dataset.purchaseId}/activate`, { method: 'POST' }); toast('Product purchase activated.'); await loadPage('admin'); }
		else if (action === 'reject-purchase') { const note = window.prompt('Reason for rejection:'); if (note) { await api(`admin/purchases/${button.dataset.purchaseId}/reject`, { method: 'POST', body: JSON.stringify({ note }) }); toast('Product purchase rejected.'); await loadPage('admin'); } }
		else if (action === 'refresh') { state.home = null; await loadPage(state.page); }
		else if (action === 'copy-invite') { await copyToClipboard(getShareInviteUrl()); toast('Invite link copied.'); }
		else if (action === 'logout') { if (state.token) await api('auth/logout', { method: 'POST' }); clearSession(); state.team = null; state.vip = null; state.mining = null; closeModal(); await loadPage('home'); toast('Signed out.'); }
		else if (action === 'set-stake-amount') {
			state.stakeInputAmount = button.dataset.val;
			const inp = $('#stake-amount-input');
			if (inp) {
				inp.value = button.dataset.val;
				inp.focus();
			}
		}
		else if (action === 'stake-enter') {
			const inp = $('#stake-amount-input');
			const amountVal = inp?.value || moneyInput(10);
			const side = button.dataset.side;
			const feedback = $('#stake-feedback');
			const sideButtons = $$('[data-action="stake-enter"]');
			state.stakeFeedback = null;
			if (feedback) {
				feedback.hidden = true;
				feedback.className = 'stake-alert';
				feedback.textContent = '';
			}
			sideButtons.forEach((btn) => {
				btn.disabled = true;
				if (btn === button) {
					btn.classList.add('is-pending');
					btn.textContent = `Staking on ${side.toUpperCase()}...`;
				} else {
					btn.classList.add('is-dimmed');
				}
			});
			try {
				await api('mining/enter', { method: 'POST', body: JSON.stringify({ side, currency: activeCurrency(), amount: amountVal }) });
				state.stakeFeedback = null;
				toast(`Stake placed: ${amountVal} ${activeCurrency()} on ${side.toUpperCase()}`);
				const [miningData, meData] = await Promise.all([api('mining/current'), api('me').catch(() => state.profile)]);
				state.mining = miningData;
				if (meData) state.profile = meData;
				renderMining();
			} catch (error) {
				state.stakeFeedback = { message: error.message, type: 'error' };
				if (feedback) {
					feedback.textContent = error.message;
					feedback.className = 'stake-alert is-error';
					feedback.hidden = false;
					feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
				}
				toast(error.message);
				sideButtons.forEach((btn) => {
					btn.disabled = false;
					btn.classList.remove('is-pending', 'is-dimmed');
					btn.textContent = `Mine Now (${btn.dataset.side.toUpperCase()} Side)`;
				});
			}
		}
		else if (action === 'stake-cashout') {
			await api('mining/cashout', { method: 'POST' });
			toast('Cash-out requested. Processing at tick close.');
			await loadPage('mining');
		}
		else if (action === 'stake-confirm-adult-modal') {
			const nowYear = new Date().getFullYear();
			const dayOpts = Array.from({ length: 31 }, (_, i) => {
				const d = String(i + 1).padStart(2, '0');
				return `<option value="${d}">${i + 1}</option>`;
			}).join('');
			const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
			const monthOpts = monthNames.map((m, i) => `<option value="${String(i + 1).padStart(2, '0')}">${m}</option>`).join('');
			const yearOpts = Array.from({ length: nowYear - 1929 }, (_, i) => {
				const y = nowYear - i;
				return `<option value="${y}">${y}</option>`;
			}).join('');
			showModal(`<p class="eyebrow">Age verification</p><h2 id="modal-title">Confirm 18+ to Play</h2><p class="modal-intro">The Mine is a game of chance. You must be at least 18 years old to take part.</p><form class="form-stack" id="stake-confirm-adult-form"><div class="form-field"><span>Date of Birth</span><div style="display:grid;grid-template-columns:1fr 1.25fr 1.25fr;gap:8px;"><select name="dob_day" aria-label="Day" required><option value="">Day</option>${dayOpts}</select><select name="dob_month" aria-label="Month" required><option value="">Month</option>${monthOpts}</select><select name="dob_year" aria-label="Year" required><option value="">Year</option>${yearOpts}</select></div></div><label class="form-check"><input type="checkbox" name="accept" required><span>I confirm I am 18+ and accept the rules and risks.</span></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Confirm 18+</button></form>`, 'adult-confirm');
		}
		else if (action === 'stake-limit-modal') {
			showModal(`<p class="eyebrow">Responsible gaming</p><h2 id="modal-title">Set Daily Stake Limit</h2><p class="modal-intro">Lowering limits applies immediately; raising limits applies after a 24-hour cooling-off period.</p><form class="form-stack" id="stake-limit-form"><label class="form-field">Daily limit (${safe(activeCurrency())})<input type="number" min="0.01" step="any" name="daily_limit" value="${safe(moneyInput(state.mining?.limits?.daily_limit || 100))}" required></label><p class="form-note" data-form-error></p><button class="primary-button" type="submit">Save Limit</button></form>`, 'stake-limit');
		}
		else if (action === 'stake-exclude-modal') {
			showModal(`<p class="eyebrow">Responsible gaming</p><h2 id="modal-title">Self-Exclusion</h2><p class="modal-intro">Excluding locks you out of The Mine for the selected period. This cannot be shortened or cancelled.</p><form class="form-stack" id="stake-exclude-form"><label class="form-field">Exclusion Duration<select name="days"><option value="1">24 Hours</option><option value="7">7 Days</option><option value="30">30 Days</option><option value="90">90 Days</option><option value="180">180 Days</option><option value="365">365 Days</option></select></label>${state.profile?.has_pin ? '<label class="form-field">Security PIN<input name="pin" type="password" inputmode="numeric" maxlength="6" required></label>' : ''}<p class="form-note" data-form-error></p><button class="primary-button" style="background:#e55353;" type="submit">Confirm Self-Exclusion</button></form>`, 'stake-exclude');
		}
		else if (action === 'claim') { const result = await api('mining/claim', { method: 'POST', body: JSON.stringify({}) }).catch(() => ({ claimed: 0 })); toast(`Claimed ${money(result.claimed)}.`); await loadPage('mining'); }
		else if (action === 'forex-convert-modal') {
			if (!state.forexRates) {
				state.forexRates = await api('forex/rates').catch(() => null);
			}
			forexConvertModal();
		}
		else if (action === 'convert-all-to-ugx') {
			const usd = Number(state.profile?.usd_balance || 0);
			const eur = Number(state.profile?.eur_balance || 0);
			if (usd <= 0 && eur <= 0) {
				toast('No USD or EUR balance to convert.');
				return;
			}
			button.disabled = true;
			try {
				if (usd > 0) {
					await api('forex/convert', { method: 'POST', body: JSON.stringify({ from: 'USD', to: 'UGX', amount: usd }) });
				}
				if (eur > 0) {
					await api('forex/convert', { method: 'POST', body: JSON.stringify({ from: 'EUR', to: 'UGX', amount: eur }) });
				}
				state.profile = await api('me');
				toast('All forex balances converted to UGX successfully!');
				await loadPage('mining');
			} catch (err) {
				toast(err.message);
			} finally {
				button.disabled = false;
			}
		}
		else if (action === 'open-private-chat') {
			clearChatDraft();
			state.chatType = 'private';
			state.chatTargetUser = null;
			await loadPage('chat');
		}
		else if (action === 'private-chat-inbox') {
			clearChatDraft();
			state.chatType = 'private';
			state.chatTargetUser = null;
			await loadPage('chat');
		}
		else if (action === 'switch-chat-tab') {
			clearChatDraft();
			state.chatType = button.dataset.tab;
			state.chatTargetUser = null;
			await loadPage('chat');
		}
		else if (action === 'chat-pick-file') {
			$('#chat-file-input')?.click();
		}
		else if (action === 'chat-toggle-tags') {
			state.chatShowTags = !state.chatShowTags;
			renderChat();
		}
		else if (action === 'quick-tag' || action === 'tag-chat-user') {
			const u = button.dataset.user;
			const inp = $('#chat-input-text');
			if (inp) {
				inp.value = (inp.value ? inp.value.trim() + ' ' : '') + `@${u} `;
				inp.focus();
			}
		}
		else if (action === 'reply-chat-message') {
			const msgId = Number(button.dataset.msgId);
			const target = (state.chatMessages || []).find((m) => m.id === msgId);
			if (target) {
				state.chatReplyingTo = target;
				renderChatInputPreview();
				$('#chat-input-text')?.focus();
			}
		}
		else if (action === 'cancel-chat-reply') {
			state.chatReplyingTo = null;
			renderChatInputPreview();
		}
		else if (action === 'cancel-chat-attachment') {
			state.chatAttachmentFile = null;
			state.chatAttachmentPreview = null;
			renderChatInputPreview();
		}
		else if (action === 'delete-announcement') {
			if (window.confirm('Delete this announcement?')) {
				await api(`admin/announcements/${button.dataset.announcementId}`, { method: 'DELETE' });
				toast('Announcement deleted.');
				if (button.dataset.fromEvents) await startAction('events');
				else await loadPage('admin');
			}
		}
		else if (action === 'delete-chat-message') {
			if (window.confirm('Delete this message?')) {
				await api(`chat/messages/${button.dataset.msgId}`, { method: 'DELETE' });
				state.chatMessages = state.chatMessages.filter((m) => String(m.id) !== button.dataset.msgId);
				$(`#chat-msg-${button.dataset.msgId}`)?.remove();
				toast('Message deleted.');
			}
		}
		else if (action === 'clear-group-chat') {
			if (window.confirm('Clear all messages in the group chat? This cannot be undone.')) {
				await api('chat/group', { method: 'DELETE' });
				state.chatMessages = [];
				renderChat();
				toast('Group chat cleared.');
			}
		}
		else if (action === 'view-image') {
			const imgUrl = button.dataset.imgUrl;
			const existing = $('#chat-lightbox-view');
			if (existing) existing.remove();
			const lb = document.createElement('div');
			lb.className = 'chat-lightbox';
			lb.id = 'chat-lightbox-view';
			lb.innerHTML = `<button type="button" class="chat-lightbox-close" data-action="close-lightbox">×</button><img src="${safe(imgUrl)}" alt="Full photo">`;
			document.body.appendChild(lb);
		}
		else if (action === 'close-lightbox') {
			$('#chat-lightbox-view')?.remove();
		}
		else if (action === 'focus-chat-message') {
			const el = $(`#chat-msg-${button.dataset.msgId}`);
			if (el) {
				el.scrollIntoView({ behavior: 'smooth', block: 'center' });
				const bubble = el.querySelector('.chat-bubble');
				if (bubble) {
					bubble.style.filter = 'brightness(1.5)';
					setTimeout(() => { bubble.style.filter = 'none'; }, 1000);
				}
			}
		}
		else if (action === 'pick-avatar') {
			$('#avatar-input')?.click();
		}
		else if (action === 'remove-avatar') {
			if (window.confirm('Are you sure you want to remove your profile picture?')) {
				const res = await api('account/avatar', { method: 'DELETE' });
				if (state.profile) state.profile.avatar_url = null;
				updateIdentity();
				renderMe();
				toast(res.message || 'Profile picture removed.');
			}
		}
		else await startAction(action);
	} catch (error) {
		if (action === 'product-purchase' && !state.token) authForm();
		else toast(error.message);
	}
});

document.addEventListener('submit', async (event) => {
	const form = event.target;
	if (form.dataset.action === 'assign-product-form') {
		event.preventDefault();
		const clientId = form.dataset.clientId;
		const productId = form.product_id?.value;
		if (!productId) { toast('Please choose an equipment product to assign.'); return; }
		try {
			await api(`admin/users/${clientId}/assign-product`, {
				method: 'POST',
				body: JSON.stringify({ product_id: productId })
			});
			toast('Equipment successfully assigned to client.');
			await loadPage('admin');
		} catch (error) { toast(error.message); }
	}
	else if (form.id === 'auth-form') { event.preventDefault(); await submitAuth(form); }
	else if (form.id === 'product-manage-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		if (button) button.disabled = true;
		const productId = form.dataset.productId;
		const raw = new FormData(form);
		const fd = new FormData();
		fd.append('name', raw.get('name') || '');
		fd.append('code', String(raw.get('code') || '').trim().toUpperCase());
		fd.append('cost_price', raw.get('cost_price') || '');
		fd.append('daily_income', raw.get('daily_income') || '');
		if (raw.get('duration_days')) fd.append('duration_days', raw.get('duration_days'));
		if (raw.get('image_path')) fd.append('image_path', raw.get('image_path'));
		const fileInput = $('#product-image-file', form);
		if (fileInput?.files?.[0]) fd.append('image', fileInput.files[0]);
		if (raw.get('tagline')) fd.append('tagline', raw.get('tagline'));
		fd.append('sort_order', String(Number(raw.get('sort_order') || 0)));
		fd.append('is_active', form.elements.is_active?.checked ? '1' : '0');
		try {
			if (productId) {
				fd.append('_method', 'PUT');
				await api(`admin/products/${productId}`, { method: 'POST', body: fd });
				toast('Equipment updated successfully.');
			} else {
				await api('admin/products', { method: 'POST', body: fd });
				toast('New equipment added successfully.');
			}
			closeModal();
			await loadPage('admin');
		} catch (error) {
			if (errorElement) errorElement.textContent = error.message;
			else toast(error.message);
		} finally {
			if (button) button.disabled = false;
		}
	}
	else if (form.id === 'create-admin-form') {
		event.preventDefault();
		const errorElement = $('[data-form-error]', form);
		try {
			await api('super-admin/admins', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) });
			form.reset(); toast('Administrator account created.'); await loadPage('admin');
		} catch (error) { errorElement.textContent = error.message; }
	}
	else if (form.id === 'action-form') { event.preventDefault(); await submitAction(form); }
	else if (form.id === 'txid-form') {
		event.preventDefault(); const button = $('button[type="submit"]', form); const errorElement = $('[data-form-error]', form); button.disabled = true;
		try { await api(`deposits/${form.dataset.depositId}/txid`, { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) }); closeModal(); toast('Transaction ID submitted for review.'); await loadPage(state.page); }
		catch (error) { errorElement.textContent = error.message; }
		finally { button.disabled = false; }
	} else if (form.id === 'totp-form') {
		event.preventDefault(); const button = $('button[type="submit"]', form); const errorElement = $('[data-form-error]', form); button.disabled = true;
		try { const data = Object.fromEntries(new FormData(form).entries()); await api('account/totp/enable', { method: 'POST', body: JSON.stringify(data) }); if (state.profile) state.profile.totp_enabled = true; closeModal(); renderMe(); toast('Authenticator enabled.'); }
		catch (error) { errorElement.textContent = error.message; }
		finally { button.disabled = false; }
	} else if (form.id === 'totp-disable-form') {
		event.preventDefault(); const button = $('button[type="submit"]', form); const errorElement = $('[data-form-error]', form); button.disabled = true;
		try { await api('account/totp/disable', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) }); if (state.profile) state.profile.totp_enabled = false; closeModal(); renderMe(); toast('Authenticator disabled.'); }
		catch (error) { errorElement.textContent = error.message; }
		finally { button.disabled = false; }
	} else if (form.id === 'admin-announcement-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		if (button) button.disabled = true;
		const fd = new FormData();
		fd.append('title', form.elements.title.value || '');
		fd.append('body', form.elements.body.value || '');
		fd.append('kind', form.elements.kind.value || 'event');
		fd.append('is_active', form.elements.is_active?.checked ? '1' : '0');
		const imgFile = $('#announcement-image-file', form)?.files?.[0];
		if (imgFile) fd.append('image', imgFile);
		try {
			await api('admin/announcements', { method: 'POST', body: fd });
			form.reset(); toast('Announcement published.'); await loadPage('admin');
		} catch (error) { toast(error.message); }
		finally { if (button) button.disabled = false; }
	}
	else if (form.id === 'admin-stake-settings-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		if (button) button.disabled = true;
		const formData = new FormData(form);
		const payload = {
			payout_cap_pct: Number(formData.get('payout_cap_pct')),
			open_seconds: Number(formData.get('open_seconds')),
			min_stake: Number(formData.get('min_stake')),
			max_stake: Number(formData.get('max_stake')),
			default_daily_limit: Number(formData.get('default_daily_limit')),
			volatility_bp: Number(formData.get('volatility_bp')),
		};
		try {
			const res = await api('admin/stake/settings', { method: 'POST', body: JSON.stringify(payload) });
			toast(res.message || 'Mining strategy controls updated.');
			await loadPage('admin');
		} catch (error) {
			toast(error.message);
		} finally {
			if (button) button.disabled = false;
		}
	}
	else if (form.id === 'stake-confirm-adult-form') {
		event.preventDefault(); const button = $('button[type="submit"]', form); const errorElement = $('[data-form-error]', form); button.disabled = true; errorElement.textContent = '';
		try {
			const data = Object.fromEntries(new FormData(form).entries());
			const y = Number(data.dob_year); const m = Number(data.dob_month); const d = Number(data.dob_day);
			const check = new Date(y, m - 1, d);
			if (!y || !m || !d || check.getFullYear() !== y || check.getMonth() !== m - 1 || check.getDate() !== d) {
				throw new Error('Please choose a valid date of birth.');
			}
			const dob = `${data.dob_year}-${data.dob_month}-${data.dob_day}`;
			await api('mining/profile/confirm-adult', { method: 'POST', body: JSON.stringify({ date_of_birth: dob, accept: data.accept === 'on' ? 1 : 0 }) });
			closeModal(); toast('Age confirmed.'); await loadPage('mining');
		}
		catch (error) { errorElement.textContent = error.message; }
		finally { button.disabled = false; }
	}
	else if (form.id === 'stake-limit-form') {
		event.preventDefault(); const button = $('button[type="submit"]', form); const errorElement = $('[data-form-error]', form); button.disabled = true;
		try { const data = Object.fromEntries(new FormData(form).entries()); await api('mining/profile/limit', { method: 'POST', body: JSON.stringify({ daily_limit: data.daily_limit, currency: activeCurrency() }) }); closeModal(); toast('Daily limit updated.'); await loadPage('mining'); }
		catch (error) { errorElement.textContent = error.message; }
		finally { button.disabled = false; }
	}
	else if (form.id === 'stake-exclude-form') {
		event.preventDefault(); const button = $('button[type="submit"]', form); const errorElement = $('[data-form-error]', form); button.disabled = true;
		try { const data = Object.fromEntries(new FormData(form).entries()); await api('mining/profile/exclude', { method: 'POST', body: JSON.stringify(data) }); closeModal(); toast('Self-exclusion active.'); await loadPage('mining'); }
		catch (error) { errorElement.textContent = error.message; }
		finally { button.disabled = false; }
	}
	else if (form.id === 'product-purchase-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		try {
			await api(`products/${form.dataset.productId}/purchases`, { method: 'POST', body: JSON.stringify({ payment_source: form.elements.payment_source.value, transaction_id: form.elements.transaction_id.value || null }) });
			closeModal(); toast('Purchase submitted for admin review.'); await loadPage('products');
		} catch (error) {
			if (!state.token) authForm();
			else errorElement.textContent = error.message;
		} finally { button.disabled = false; }
	}
	else if (form.id === 'product-cashout-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		try {
			const payoutDetails = {
				payout_method: form.elements.payout_method.value,
				phone: form.elements.phone.value,
				account_name: form.elements.account_name.value,
			};
			await api(`purchases/${form.dataset.purchaseId}/cash-out`, { method: 'POST', body: JSON.stringify({ amount: form.elements.amount.value, currency: activeCurrency(), ...payoutDetails }) });
			let message = 'Withdrawal request submitted for admin approval.';
			if (form.elements.remember_payout_details.checked) {
				try {
					localStorage.setItem(productPayoutStorageKey(), JSON.stringify(payoutDetails));
				} catch (error) {
					console.error('Unable to save product payout details on this device.', error);
					message = 'Withdrawal request submitted, but payout details could not be saved on this device.';
				}
			}
			closeModal(); toast(message); await loadPage('me');
		} catch (error) { errorElement.textContent = error.message; } finally { button.disabled = false; }
	}
	else if (form.id === 'forex-convert-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		errorElement.textContent = '';
		try {
			const data = Object.fromEntries(new FormData(form).entries());
			const res = await api('forex/convert', { method: 'POST', body: JSON.stringify(data) });
			if (res.user && state.profile) {
				state.profile.invest_balance = res.user.invest_balance;
				state.profile.usd_balance = res.user.usd_balance;
				state.profile.eur_balance = res.user.eur_balance;
			} else {
				state.profile = await api('me');
			}
			closeModal();
			toast(res.message || 'Conversion completed.');
			await loadPage('mining');
		} catch (error) {
			errorElement.textContent = error.message;
		} finally {
			button.disabled = false;
		}
	}
	else if (form.id === 'currency-rates-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		errorElement.textContent = '';
		try {
			const payload = Object.fromEntries(new FormData(form).entries());
			const res = await api('admin/currency-rates', { method: 'PUT', body: JSON.stringify(payload) });
			syncCurrencyRates(res);
			if (state.admin) state.admin.currencyRates = res.rates;
			closeModal();
			toast('Currency conversion rates updated.');
			await loadPage('admin');
		} catch (error) {
			errorElement.textContent = error.message;
		} finally {
			button.disabled = false;
		}
	}
	else if (form.id === 'about-pdf-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		errorElement.textContent = '';
		try {
			const fd = new FormData(form);
			await api('admin/about/pdf', { method: 'POST', body: fd });
			toast('About PDF uploaded.');
			await startAction('about');
		} catch (error) {
			errorElement.textContent = error.message;
		} finally {
			button.disabled = false;
		}
	}
	else if (form.id === 'whatsapp-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		errorElement.textContent = '';
		try {
			const res = await api('admin/whatsapp', { method: 'PUT', body: JSON.stringify({ numbers: form.elements.numbers.value }) });
			if (state.admin) state.admin.whatsappNumbers = res.numbers || [];
			if (state.home) state.home.whatsapp_numbers = res.numbers || [];
			closeModal();
			toast('WhatsApp numbers updated.');
			await loadPage(state.page);
		} catch (error) {
			errorElement.textContent = error.message;
		} finally {
			button.disabled = false;
		}
	}
	else if (form.id === 'withdrawal-min-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		errorElement.textContent = '';
		try {
			const payload = Object.fromEntries(new FormData(form).entries());
			const res = await api('admin/withdrawal-settings', { method: 'PUT', body: JSON.stringify(payload) });
			if (state.admin) state.admin.withdrawalSettings = { ...(state.admin.withdrawalSettings || {}), min: res.min, deposit_min: res.deposit_min, fee_pct: res.fee_pct };
			closeModal();
			toast('Deposit & withdrawal settings updated.');
			await loadPage('admin');
		} catch (error) {
			errorElement.textContent = error.message;
		} finally {
			button.disabled = false;
		}
	}
	else if (form.id === 'payment-methods-form') {
		event.preventDefault();
		const button = $('button[type="submit"]', form);
		const errorElement = $('[data-form-error]', form);
		button.disabled = true;
		errorElement.textContent = '';
		try {
			const payload = Object.fromEntries(new FormData(form).entries());
			const res = await api('admin/payment-methods', { method: 'PUT', body: JSON.stringify(payload) });
			if (state.admin) state.admin.paymentMethods = res.methods;
			closeModal();
			toast('Deposit numbers updated successfully!');
			await loadPage('admin');
		} catch (error) {
			errorElement.textContent = error.message;
		} finally {
			button.disabled = false;
		}
	}
	else if (form.id === 'chat-send-form') {
		event.preventDefault();
		await sendChatMessage();
	}
});

document.addEventListener('change', (event) => {
	if (event.target.id === 'product-image-file') {
		const file = event.target.files?.[0];
		const preview = $('#product-image-preview');
		if (file && preview) {
			preview.src = URL.createObjectURL(file);
		}
	}
	if (event.target.id === 'product-payment-source') {
		const option = event.target.selectedOptions?.[0];
		const transactionId = $('#product-transaction-id');
		const transactionField = $('#product-transaction-field');
		const paymentNumber = $('#product-payment-number');
		const paymentNumberField = $('#product-payment-number-field');
		const paymentAccount = $('#product-payment-account');
		const paymentAccountField = $('#product-payment-account-field');
		const isBinance = ['trc20', 'binance'].includes(event.target.value);
		const requiresManualPayment = ['mtn', 'airtel', 'trc20', 'binance'].includes(event.target.value);
		const paymentNumberLabel = $('#product-payment-number-label');
		const paymentAccountLabel = $('#product-payment-account-label');
		if (transactionId) transactionId.required = requiresManualPayment;
		if (transactionField) transactionField.hidden = !requiresManualPayment;
		if (paymentNumberField) paymentNumberField.hidden = !requiresManualPayment;
		if (paymentNumber) paymentNumber.value = requiresManualPayment ? option.dataset.number : '';
		if (paymentAccountField) paymentAccountField.hidden = !requiresManualPayment;
		if (paymentAccount) paymentAccount.value = requiresManualPayment ? (option.dataset.account || 'DigiPowerX') : '';
		if (paymentNumberLabel) paymentNumberLabel.textContent = isBinance ? 'Binance ID' : 'Payment number';
		if (paymentAccountLabel) paymentAccountLabel.textContent = isBinance ? 'Name on Binance account' : 'Registered name on line';
	}
	if (event.target.id === 'product-saved-payout-details' && event.target.value === 'saved') {
		const savedPayoutDetails = readProductPayoutDetails();
		const form = $('#product-cashout-form');
		if (!savedPayoutDetails || !form) return;
		form.elements.payout_method.value = savedPayoutDetails.payout_method;
		form.elements.phone.value = savedPayoutDetails.phone;
		form.elements.account_name.value = savedPayoutDetails.account_name;
	}
	if (event.target.id === 'forex-from-select' || event.target.id === 'forex-to-select') {
		updateForexPreview();
	}
	if (event.target.id === 'avatar-input' && event.target.files?.[0]) {
		const file = event.target.files[0];
		if (!file.type.startsWith('image/')) {
			toast('Please select a valid image file (JPEG, PNG, WebP, GIF).');
			event.target.value = '';
			return;
		}
		if (file.size > 5 * 1024 * 1024) {
			toast('Avatar image must not exceed 5MB.');
			event.target.value = '';
			return;
		}
		const fd = new FormData();
		fd.append('avatar', file);
		toast('Uploading profile picture...');
		api('account/avatar', { method: 'POST', body: fd })
			.then((res) => {
				if (state.profile) {
					state.profile.avatar_url = res.avatar_url;
				}
				updateIdentity();
				renderMe();
				toast(res.message || 'Profile picture updated successfully!');
			})
			.catch((err) => {
				toast(err.message || 'Failed to upload profile picture.');
			})
			.finally(() => {
				event.target.value = '';
			});
	}
	if (event.target.id === 'chat-file-input' && event.target.files?.[0]) {
		const file = event.target.files[0];
		const reader = new FileReader();
		reader.onload = (e) => {
			state.chatAttachmentFile = file;
			state.chatAttachmentPreview = e.target.result;
			renderChatInputPreview();
		};
		reader.readAsDataURL(file);
	}
});

document.addEventListener('click', (event) => {
	if (event.target.id === 'deposit-copy-number' || event.target.closest('#deposit-copy-number')) {
		const num = $('#deposit-number-label')?.textContent;
		if (num) {
			navigator.clipboard.writeText(num).then(() => toast('Copied to clipboard: ' + num)).catch(() => { });
		}
	}
});

$('#refresh-button').addEventListener('click', async () => { if (state.token) state.profile = await api('me').catch(() => state.profile); await loadPage(state.page); });
$('#modal-backdrop').addEventListener('click', (event) => { if (event.target.id === 'modal-backdrop') closeModal(); });
document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && state.modal) closeModal();
	if (event.key === 'Escape' && $('#chat-lightbox-view')) $('#chat-lightbox-view').remove();
	if (event.target.id === 'chat-input-text' && event.key === 'Enter' && !event.shiftKey) {
		event.preventDefault();
		sendChatMessage();
	}
});
document.addEventListener('input', (event) => {
	if (event.target.id === 'stake-amount-input') {
		state.stakeInputAmount = event.target.value;
		state.stakeFeedback = null;
		const feedback = $('#stake-feedback');
		if (feedback) feedback.hidden = true;
	}
	if (event.target.id === 'forex-amount-input') {
		updateForexPreview();
	}
});
function isIosDevice() {
	return /iphone|ipad|ipod/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function isStandaloneMode() {
	return Boolean(window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone === true);
}
function registerPwa() {
	window.addEventListener('beforeinstallprompt', (event) => {
		event.preventDefault();
		state.pwaPrompt = event;
	});
	window.addEventListener('appinstalled', () => {
		state.pwaPrompt = null;
		state.pwaInstalled = true;
	});
	if ('serviceWorker' in navigator) {
		navigator.serviceWorker.register('/sw.js').catch(() => { });
	}
}
window.addEventListener('hashchange', openInviteRegistrationIfPresent);
async function boot() { registerPwa(); renderIcons(); updateThemeToggle(); updateCurrencyBadge(); await Promise.all([loadProfile(), loadCurrencyRates()]); updateCurrencyBadge(); await loadPage('home'); startHomeRefresh(); openInviteRegistrationIfPresent(); if (!hasChosenCurrency()) showCurrencyModal('first'); }
boot();
