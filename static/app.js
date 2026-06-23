// ============================================================
// i18n
// ============================================================
const T = {
  en: {
    title:'Budget Management', subtitle:'Income · Expenses · Assets · Mortgage Tracker',
    nav_dashboard:'Overview', nav_income:'Income', nav_assets:'Assets', nav_debts:'Debts',
    nav_mortgage:'Mortgage', nav_expenses:'Expenses', nav_projection:'Projection', nav_veldhoven:'Veldhoven',
    btn_backup:'Backup (JSON)',
    card_net_worth:'Net Worth (Assets − Debts)', card_monthly_income:'Total Monthly Income',
    card_double_net:'Double Mortgage Period Net', card_proj_end:'Projection End Net Worth',
    card_proj_min:'Minimum Balance in Projection',
    income_title:'Monthly Income', income_hint:'Add your regular income sources',
    lbl_person:'Person', lbl_inc_desc:'Description', lbl_inc_amount:'Monthly Amount (€)',
    opt_me:'Me', opt_spouse:'Spouse', opt_other:'Other',
    btn_add:'Add', btn_delete:'Delete',
    empty_income:'No income added yet.',
    th_person:'Person', th_desc:'Description', th_amount:'Amount',
    asset_settings_title:'Auto Price Settings',
    asset_settings_hint:'TRY/EUR rate is fetched automatically via the API. You can also update it manually.',
    lbl_try_eur:'TRY → EUR Rate',
    btn_update_rate:'Update Rate (Live)',
    btn_update_all:'⟳ Update All Asset Prices',
    assets_title:'Assets', assets_hint:'Add cash, fund, stock, gold, or silver. Enter purchase price to track P&L.',
    lbl_type:'Type', lbl_name:'Name', lbl_symbol:'Symbol (optional)',
    lbl_qty:'Qty / Grams', lbl_unit_price:'Unit Price', lbl_purchase_price:'Purchase Price', lbl_currency:'Currency',
    opt_cash:'Cash', opt_fund:'Fund', opt_stock:'Stock', opt_gold:'Gold', opt_silver:'Silver',
    th_type:'Type', th_symbol:'Symbol', th_qty:'Qty', th_unit_price:'Unit Price',
    th_purchase_price:'Purchase Price', th_total_value:'Total Value',
    th_eur_value:'EUR Value', th_pl:'P&L', th_pl_eur:'P&L (EUR)', th_updated:'Last Updated',
    btn_fetch:'Fetch Price', empty_assets:'No assets added yet.',
    debts_title:'Debts', debts_hint:'Credit card, loans, etc. — counted as negative in net worth',
    lbl_debt_desc:'Description', lbl_debt_amount:'Amount (€)', empty_debts:'No debts added yet.',
    mortgage_current_title:'Current Home Mortgage', mortgage_current_hint:'The mortgage you are currently paying',
    mortgage_bridge_title:'Construction (Bridge) Mortgage',
    mortgage_bridge_hint:'Additional bridge mortgage during double-payment period',
    mortgage_phases_title:'Veldhoven Construction Phases',
    mortgage_phases_hint:'Monthly payment increases as construction milestones are reached',
    th_ph_from:'From', th_ph_phase:'Milestone', th_ph_struct:'Structureel', th_ph_bridge:'+ Bridge', th_ph_total:'Total',
    lbl_monthly_payment:'Monthly Payment (€)', lbl_start_month:'Start Month', lbl_duration:'Duration (months)',
    btn_save_mortgage:'Save',
    expenses_title:'Monthly Expenses', expenses_hint:'Regular monthly expenses excluding mortgage',
    lbl_category:'Category', lbl_exp_desc:'Description', lbl_exp_amount:'Monthly Amount (€)',
    opt_grocery:'Grocery', opt_utility:'Utility', opt_insurance:'Insurance',
    opt_transport:'Transport', opt_construction:'Construction Extra', opt_exp_other:'Other',
    empty_expenses:'No expenses added yet.', th_category:'Category',
    proj_title:'Monthly Projection',
    proj_hint:'Auto-calculated from today to 6 months after double mortgage ends. Start: Net Worth (Assets − Debts)',
    th_month:'Month', th_period:'Period', th_total_income:'Total Income', th_mortgage:'Mortgage',
    th_other_exp:'Other Exp.', th_total_exp:'Total Exp.', th_net:'Net',
    period_double:'Double Mortgage', period_single:'Single Mortgage',
    chart_cum_title:'Cumulative Net Worth Estimate',
    chart_cum_hint:'Projection from current net worth based on monthly net',
    chart_net_title:'Monthly Net Status', chart_net_hint:'Orange bars = double mortgage months',
    chart_cum_label:'Cumulative Net Worth (€)', chart_net_label:'Monthly Net (€)',
    sub_all_income:'all income sources', sub_positive:'positive', sub_negative:'negative — watch out!',
    sub_bridge_missing:'bridge info missing',
    rate_info:'1 € = {0} ₺  ·  1 ₺ ≈ {1} €  ·  last updated: {2}',
    bridge_range:'Double mortgage period: {0} – {1} ({2} months)',
    asset_price_label_cash:'Amount (€)', asset_price_label_other:'Unit Price',
    updating:'Updating…',
    alert_name_amount:'Please enter a description and a valid amount.',
    alert_no_symbol:'No symbol set for this asset. Please update manually.',
    alert_fetch_failed:'Could not fetch price: ',
    alert_rate_failed:'Could not fetch rate. Please enter manually.',
  },
  tr: {
    title:'Bütçe Yönetimi', subtitle:'Gelir · Gider · Varlık · Mortgage Takibi',
    nav_dashboard:'Genel Bakış', nav_income:'Gelir', nav_assets:'Varlıklar', nav_debts:'Borçlar',
    nav_mortgage:'Mortgage', nav_expenses:'Giderler', nav_projection:'Projeksiyon', nav_veldhoven:'Veldhoven',
    btn_backup:'Yedekle (JSON)',
    card_net_worth:'Net Varlık (Varlık − Borç)', card_monthly_income:'Aylık Toplam Gelir',
    card_double_net:'Çift Mortgage Dönemi Net', card_proj_end:'Projeksiyon Sonu Net Varlık',
    card_proj_min:'Projeksiyonda En Düşük Bakiye',
    income_title:'Aylık Gelir', income_hint:'Düzenli gelir kaynaklarını ekle',
    lbl_person:'Kişi', lbl_inc_desc:'Açıklama', lbl_inc_amount:'Aylık Tutar (€)',
    opt_me:'Ben', opt_spouse:'Eşim', opt_other:'Diğer',
    btn_add:'Ekle', btn_delete:'Sil',
    empty_income:'Henüz gelir eklenmedi.',
    th_person:'Kişi', th_desc:'Açıklama', th_amount:'Tutar',
    asset_settings_title:'Otomatik Fiyat Ayarları',
    asset_settings_hint:'TRY/EUR kuru API üzerinden otomatik çekilir. Manuel de girebilirsiniz.',
    lbl_try_eur:'TRY → EUR Kuru',
    btn_update_rate:'Kuru Güncelle (Canlı)',
    btn_update_all:'⟳ Tüm Varlık Fiyatlarını Güncelle',
    assets_title:'Varlıklar', assets_hint:'Nakit, fon, hisse, altın veya gümüş ekle. Kar/zarar için alış fiyatı gir.',
    lbl_type:'Tür', lbl_name:'Açıklama', lbl_symbol:'Sembol (opsiyonel)',
    lbl_qty:'Adet / Gram', lbl_unit_price:'Birim Fiyat', lbl_purchase_price:'Alış Fiyatı', lbl_currency:'Para Birimi',
    opt_cash:'Nakit', opt_fund:'Fon', opt_stock:'Hisse', opt_gold:'Altın', opt_silver:'Gümüş',
    th_type:'Tür', th_symbol:'Sembol', th_qty:'Adet', th_unit_price:'Birim Fiyat',
    th_purchase_price:'Alış Fiyatı', th_total_value:'Toplam Değer',
    th_eur_value:'EUR Karşılığı', th_pl:'Kar/Zarar', th_pl_eur:'Kar/Zarar (EUR)', th_updated:'Son Güncelleme',
    btn_fetch:'Fiyatı Getir', empty_assets:'Henüz varlık eklenmedi.',
    debts_title:'Borçlar', debts_hint:'Kredi kartı, kredi vb. — net varlıkta negatif sayılır',
    lbl_debt_desc:'Açıklama', lbl_debt_amount:'Tutar (€)', empty_debts:'Henüz borç eklenmedi.',
    mortgage_current_title:'Mevcut Ev Mortgage\'ı', mortgage_current_hint:'Şu an ödediğin mortgage',
    mortgage_bridge_title:'İnşaat (Bridge) Mortgage\'ı',
    mortgage_bridge_hint:'İkili ödeme döneminde devreye giren ek mortgage',
    mortgage_phases_title:'Veldhoven İnşaat Aşamaları',
    mortgage_phases_hint:'İnşaat ilerledikçe aylık ödeme artar',
    th_ph_from:'Başlangıç', th_ph_phase:'Aşama', th_ph_struct:'Structureel', th_ph_bridge:'+ Köprü', th_ph_total:'Toplam',
    lbl_monthly_payment:'Aylık Ödeme (€)', lbl_start_month:'Başlangıç Ayı', lbl_duration:'Süre (ay)',
    btn_save_mortgage:'Kaydet',
    expenses_title:'Aylık Giderler', expenses_hint:'Mortgage dışı düzenli aylık giderler',
    lbl_category:'Kategori', lbl_exp_desc:'Açıklama', lbl_exp_amount:'Aylık Tutar (€)',
    opt_grocery:'Market', opt_utility:'Fatura', opt_insurance:'Sigorta',
    opt_transport:'Ulaşım', opt_construction:'İnşaat Ekstra', opt_exp_other:'Diğer',
    empty_expenses:'Henüz gider eklenmedi.', th_category:'Kategori',
    proj_title:'Aylık Projeksiyon',
    proj_hint:'Bugünden çift mortgage döneminin bitişine +6 ay otomatik hesaplanır.',
    th_month:'Ay', th_period:'Dönem', th_total_income:'Toplam Gelir', th_mortgage:'Mortgage',
    th_other_exp:'Diğer Gider', th_total_exp:'Toplam Gider', th_net:'Net',
    period_double:'Çift Mortgage', period_single:'Tek Mortgage',
    chart_cum_title:'Kümülatif Net Varlık Tahmini',
    chart_cum_hint:'Bugünkü net varlığından başlayarak aylık net duruma göre projeksiyon',
    chart_net_title:'Aylık Net Durum', chart_net_hint:'Turuncu çubuklar çift mortgage ayları',
    chart_cum_label:'Kümülatif Net Varlık (€)', chart_net_label:'Aylık Net (€)',
    sub_all_income:'tüm gelir kalemleri', sub_positive:'pozitif', sub_negative:'negatif — dikkat!',
    sub_bridge_missing:'bridge bilgisi eksik',
    rate_info:'1 € = {0} ₺  ·  1 ₺ ≈ {1} €  ·  son güncelleme: {2}',
    bridge_range:'Çift mortgage dönemi: {0} – {1} ({2} ay)',
    asset_price_label_cash:'Tutar (€)', asset_price_label_other:'Birim Fiyat',
    updating:'Güncelleniyor…',
    alert_name_amount:'Açıklama ve geçerli bir tutar gir.',
    alert_no_symbol:'Bu varlık için sembol girilmemiş, manuel güncelleyin.',
    alert_fetch_failed:'Fiyat çekilemedi: ',
    alert_rate_failed:'Kur çekilemedi. Manuel giriniz.',
  }
};

let lang = localStorage.getItem('budgetLang') || 'en';
function t(k){ return T[lang][k] || k; }
function tf(k,...args){ return t(k).replace(/\{(\d+)\}/g,(_,i)=>args[i]??''); }

// id → translation key map
const I18N = {
  'hdr-title':'title','hdr-subtitle':'subtitle',
  'nav-dashboard':'nav_dashboard','nav-income':'nav_income','nav-assets':'nav_assets',
  'nav-debts':'nav_debts','nav-mortgage':'nav_mortgage','nav-expenses':'nav_expenses',
  'nav-projection':'nav_projection','nav-veldhoven':'nav_veldhoven',
  'btn-backup':'btn_backup',
  'income-title':'income_title','income-hint':'income_hint',
  'lbl-person':'lbl_person','lbl-inc-desc':'lbl_inc_desc','lbl-inc-amount':'lbl_inc_amount',
  'opt-me':'opt_me','opt-spouse':'opt_spouse','opt-other':'opt_other',
  'btn-add-income':'btn_add',
  'th-inc-person':'th_person','th-inc-desc':'th_desc','th-inc-amount':'th_amount',
  'incomeEmpty':'empty_income',
  'asset-settings-title':'asset_settings_title','asset-settings-hint':'asset_settings_hint',
  'lbl-try-eur':'lbl_try_eur',
  'btn-update-rate':'btn_update_rate','btn-update-all':'btn_update_all',
  'assets-title':'assets_title','assets-hint':'assets_hint',
  'lbl-asset-type':'lbl_type','lbl-asset-name':'lbl_name','lbl-asset-symbol':'lbl_symbol',
  'lbl-asset-qty':'lbl_qty','lbl-purchase-price':'lbl_purchase_price','lbl-asset-currency':'lbl_currency',
  'opt-cash':'opt_cash','opt-fund':'opt_fund','opt-stock':'opt_stock','opt-gold':'opt_gold','opt-silver':'opt_silver',
  'th-a-type':'th_type','th-a-name':'lbl_name','th-a-symbol':'th_symbol','th-a-qty':'th_qty',
  'th-a-unit-price':'th_unit_price','th-a-purchase':'th_purchase_price','th-a-currency':'lbl_currency',
  'th-a-total':'th_total_value','th-a-eur':'th_eur_value',
  'th-a-pl':'th_pl','th-a-pl-eur':'th_pl_eur','th-a-updated':'th_updated',
  'btn-add-asset':'btn_add','assetsEmpty':'empty_assets',
  'debts-title':'debts_title','debts-hint':'debts_hint',
  'lbl-debt-desc':'lbl_debt_desc','lbl-debt-amount':'lbl_debt_amount',
  'btn-add-debt':'btn_add',
  'th-d-desc':'th_desc','th-d-amount':'th_amount','debtsEmpty':'empty_debts',
  'mortgage-current-title':'mortgage_current_title','mortgage-current-hint':'mortgage_current_hint',
  'mortgage-bridge-title':'mortgage_bridge_title','mortgage-bridge-hint':'mortgage_bridge_hint',
  'mortgage-phases-title':'mortgage_phases_title','mortgage-phases-hint':'mortgage_phases_hint',
  'lbl-current-mortgage':'lbl_monthly_payment','lbl-bridge-amount':'lbl_monthly_payment',
  'lbl-bridge-start':'lbl_start_month','lbl-bridge-duration':'lbl_duration',
  'btn-save-mortgage':'btn_save_mortgage',
  'th-ph-from':'th_ph_from','th-ph-phase':'th_ph_phase','th-ph-struct':'th_ph_struct',
  'th-ph-bridge':'th_ph_bridge','th-ph-total':'th_ph_total',
  'expenses-title':'expenses_title','expenses-hint':'expenses_hint',
  'lbl-exp-category':'lbl_category','lbl-exp-desc':'lbl_exp_desc','lbl-exp-amount':'lbl_exp_amount',
  'opt-grocery':'opt_grocery','opt-utility':'opt_utility','opt-insurance':'opt_insurance',
  'opt-transport':'opt_transport','opt-construction':'opt_construction','opt-exp-other':'opt_exp_other',
  'btn-add-expense':'btn_add','expenseEmpty':'empty_expenses',
  'th-e-category':'th_category','th-e-desc':'th_desc','th-e-amount':'th_amount',
  'proj-title':'proj_title','proj-hint':'proj_hint',
  'th-p-month':'th_month','th-p-period':'th_period','th-p-income':'th_total_income',
  'th-p-mortgage':'th_mortgage','th-p-other':'th_other_exp','th-p-total':'th_total_exp',
  'th-p-net':'th_net',
  'chart-cum-title':'chart_cum_title','chart-cum-hint':'chart_cum_hint',
  'chart-net-title':'chart_net_title','chart-net-hint':'chart_net_hint',
};

function applyTranslations(){
  Object.entries(I18N).forEach(([id,key])=>{
    const el=document.getElementById(id);
    if(el) el.textContent=t(key);
  });
  document.getElementById('btn-lang-en').classList.toggle('active',lang==='en');
  document.getElementById('btn-lang-tr').classList.toggle('active',lang==='tr');
  document.title=t('title');
  toggleAssetFields();
}

function setLanguage(l){
  lang=l; localStorage.setItem('budgetLang',l);
  document.documentElement.lang=l;
  applyTranslations(); renderAll();
}

// ============================================================
// State — loaded from API
// ============================================================
window.state = {
  assets: [], income: [], expenses: [], debts: [],
  mortgage: { current:{amount:0}, bridge:{amount:0,startMonth:'',duration:0}, phases:[] },
  veldhoven: null,
  settings: {
    tryToEur: parseFloat(localStorage.getItem('tryToEur') || '0') || 1/53,
    fxLastUpdated: localStorage.getItem('fxLastUpdated') || '',
  },
  transactions: JSON.parse(localStorage.getItem('budgetTransactions')||'[]'),
};

async function loadData(){
  const res = await fetch('/api/data');
  const data = await res.json();
  window.state.assets   = data.assets;
  window.state.income   = data.income;
  window.state.expenses = data.expenses;
  window.state.debts    = data.debts;
  window.state.mortgage = data.mortgage;
  window.state.veldhoven= data.veldhoven;
  // Restore UI preferences from localStorage (not stored in DB)
  const savedRate = parseFloat(localStorage.getItem('tryToEur'));
  if(savedRate > 0) {
    window.state.settings.tryToEur = savedRate;
    window.state.settings.fxLastUpdated = localStorage.getItem('fxLastUpdated') || '';
  }
  document.getElementById('lastSaved').textContent = new Date().toLocaleString(lang==='tr'?'tr-TR':'en-GB');
  renderAll();
}

async function api(method, path, body){
  const opts = { method, headers:{'Content-Type':'application/json'} };
  if(body) opts.body = JSON.stringify(body);
  const res = await fetch(path, opts);
  if(!res.ok){ const e=await res.json().catch(()=>({error:res.statusText})); throw new Error(e.error||res.statusText); }
  return res.json();
}

// ============================================================
// Tabs
// ============================================================
document.querySelectorAll('.tabbtn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.tabbtn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-'+btn.dataset.tab).classList.add('active');
  });
});

// ============================================================
// Formatters
// ============================================================
const fmtEUR      = new Intl.NumberFormat('tr-TR',{style:'currency',currency:'EUR',maximumFractionDigits:0});
const fmtTRY      = new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:2});
const fmtTRYExact = new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',minimumFractionDigits:2,maximumFractionDigits:6});
function fmtCur(v,cur)      { return cur==='TRY'?fmtTRY.format(v):fmtEUR.format(v); }
function fmtCurExact(v,cur) { return cur==='TRY'?fmtTRYExact.format(v):fmtEUR.format(v); }
function fmtPL(v,cur){
  const cls=v>=0?'pl-pos':'pl-neg';
  const sign=v>=0?'+':'';
  return `<span class="${cls}">${sign}${fmtCur(v,cur)}</span>`;
}

// ============================================================
// FX / Currency
// ============================================================
async function fetchFxRate(){
  try{
    const data = await api('GET','/api/exchange');
    if(data?.rates?.EUR){
      window.state.settings.tryToEur = data.rates.EUR;
      window.state.settings.fxLastUpdated = new Date().toLocaleString(lang==='tr'?'tr-TR':'en-GB')+' (live)';
      // Persist to localStorage so it survives page reloads
      localStorage.setItem('tryToEur', String(data.rates.EUR));
      localStorage.setItem('fxLastUpdated', window.state.settings.fxLastUpdated);
      updateCurrencyBadge();
      renderAll();
    } else alert(t('alert_rate_failed'));
  }catch(e){ alert(t('alert_rate_failed')); }
}

function updateCurrencyBadge(){
  const r=window.state.settings.tryToEur; if(!r) return;
  document.getElementById('eurTryBadge').textContent=`1 € = ${(1/r).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})} ₺`;
}

// ============================================================
// Asset helpers
// ============================================================
function toggleAssetFields(){
  const isCash=document.getElementById('asset-type').value==='Cash';
  document.getElementById('asset-qty-wrap').style.display      =isCash?'none':'flex';
  document.getElementById('asset-symbol-wrap').style.display   =isCash?'none':'flex';
  document.getElementById('asset-purchase-wrap').style.display =isCash?'none':'flex';
  document.getElementById('asset-price-label').textContent     =isCash?t('asset_price_label_cash'):t('asset_price_label_other');
}

function assetValue(a)    { return (a.quantity||0)*(a.unitPrice||0); }
function assetValueEUR(a) { const v=assetValue(a); return a.currency==='TRY'?v*(window.state.settings.tryToEur||0):v; }
function assetPL(a){
  if(!a.purchasePrice||a.purchasePrice<=0) return null;
  return (a.unitPrice-a.purchasePrice)*(a.quantity||1);
}
function assetPLEUR(a){
  const pl=assetPL(a); if(pl===null) return null;
  return a.currency==='TRY'?pl*(window.state.settings.tryToEur||0):pl;
}

// ============================================================
// Net worth helpers
// ============================================================
function totalAssetsEUR(){ return window.state.assets.reduce((s,a)=>s+assetValueEUR(a),0); }
function debtToEUR(d){ return d.currency==='TRY'?d.amount*(window.state.settings.tryToEur||0):d.amount; }
function totalDebtsEUR(){  return window.state.debts.reduce((s,d)=>s+debtToEUR(d),0); }
function netWorth(){       return totalAssetsEUR()-totalDebtsEUR(); }

// ============================================================
// Income CRUD
// ============================================================
async function addIncome(){
  const person=document.getElementById('inc-person').value;
  const name  =document.getElementById('inc-name').value.trim();
  const amount=parseFloat(document.getElementById('inc-amount').value);
  if(!name||!amount||amount<=0){alert(t('alert_name_amount'));return;}
  await api('POST','/api/income',{person,name,amount});
  document.getElementById('inc-name').value='';
  document.getElementById('inc-amount').value='';
  await loadData();
}

async function removeIncome(id){
  await api('DELETE',`/api/income/${id}`);
  await loadData();
}

// ============================================================
// Assets CRUD
// ============================================================
async function addAsset(){
  const type    =document.getElementById('asset-type').value;
  const name    =document.getElementById('asset-name').value.trim();
  const symbol  =document.getElementById('asset-symbol').value.trim();
  const currency=document.getElementById('asset-currency').value;
  const isCash  =type==='Cash';
  const qty     =isCash?1:(parseFloat(document.getElementById('asset-qty').value)||0);
  const price   =parseFloat(document.getElementById('asset-price').value);
  const purchase=isCash?price:(parseFloat(document.getElementById('asset-purchase').value)||price);
  if(!name||!price||price<=0||(!isCash&&qty<=0)){alert(t('alert_name_amount'));return;}
  await api('POST','/api/assets',{type,name,symbol,quantity:qty,unitPrice:price,purchasePrice:purchase,currency,lastUpdated:new Date().toISOString().slice(0,10)});
  ['asset-name','asset-symbol','asset-qty','asset-price','asset-purchase'].forEach(id=>document.getElementById(id).value='');
  await loadData();
}

async function removeAsset(id){
  await api('DELETE',`/api/assets/${id}`);
  await loadData();
}

async function updateAssetPrice(id, price, lastUpdated){
  await api('PUT',`/api/assets/${id}`,{unitPrice:price, lastUpdated});
  await loadData();
}

function editUnitPrice(id, spanEl){
  const asset=window.state.assets.find(a=>a.id===id); if(!asset) return;
  const input=document.createElement('input');
  input.className='price-input';
  input.type='number'; input.step='0.000001'; input.min='0';
  input.value=asset.unitPrice;
  spanEl.replaceWith(input);
  input.focus(); input.select();
  async function commit(){
    const val=parseFloat(input.value);
    if(!isNaN(val)&&val>0){
      await updateAssetPrice(id, val, new Date().toLocaleString(lang==='tr'?'tr-TR':'en-GB')+' (manual)');
    } else {
      renderAssetsTable();
    }
  }
  input.addEventListener('blur', commit);
  input.addEventListener('keydown', e=>{ if(e.key==='Enter') input.blur(); if(e.key==='Escape') renderAssetsTable(); });
}

// ============================================================
// Live price fetching — FX via Flask /api/exchange;
// metals / TEFAS proxied via proxy.py on :8421
// ============================================================
const PROXY = 'http://localhost:8421/';
function proxied(url){ return PROXY + url; }

async function fetchCanlidovizPrice(asset){
  const IDS = {'gram-altin':32,'gram-gumus':20};
  const itemId = IDS[asset]; if(!itemId) throw new Error('Unknown asset: '+asset);
  const now=new Date(); const start=new Date(now); start.setDate(start.getDate()-7);
  const fmt=d=>d.toISOString().slice(0,19);
  const url=`https://a.canlidoviz.com/items/history?period=DAILY&itemDataId=${itemId}&startDate=${fmt(start)}&endDate=${fmt(now)}`;
  const res=await fetch(proxied(url)); const data=await res.json();
  const entries=Object.entries(data);
  if(!entries.length) throw new Error('canlidoviz: no data for '+asset);
  entries.sort((a,b)=>+a[0]-+b[0]);
  const lastClose=+entries[entries.length-1][1].split('|')[3];
  if(isNaN(lastClose)||lastClose<=0) throw new Error('canlidoviz: bad price');
  return lastClose;
}
async function fetchGoldGramTRY()  { return fetchCanlidovizPrice('gram-altin'); }
async function fetchSilverGramTRY(){ return fetchCanlidovizPrice('gram-gumus'); }

async function fetchTEFASPrice(code){
  const res=await fetch(proxied('https://www.tefas.gov.tr/api/funds/fonBilgiGetir'),{
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({fonKodu:code.toUpperCase()})
  });
  const data=await res.json();
  const item=data?.resultList?.[0];
  const price=item?parseFloat(item.sonFiyat):NaN;
  if(!isNaN(price)&&price>0) return price;
  throw new Error('TEFAS: no price for '+code);
}

async function fetchAssetPrice(id){
  const a=window.state.assets.find(x=>x.id===id); if(!a) return;
  try{
    let price=null;
    if(a.type==='Gold')       price=await fetchGoldGramTRY();
    else if(a.type==='Silver') price=await fetchSilverGramTRY();
    else if(a.type==='Fund'&&a.symbol) price=await fetchTEFASPrice(a.symbol);
    else{
      if(!a.symbol){alert(t('alert_no_symbol'));return;}
      const key='d117fb4588444e3b8c1d0b646dd7fbea';
      const res=await fetch(proxied(`https://api.twelvedata.com/price?symbol=${encodeURIComponent(a.symbol)}&apikey=${encodeURIComponent(key)}`));
      const data=await res.json();
      if(data?.price&&!isNaN(+data.price)) price=+data.price;
      else{alert(t('alert_fetch_failed')+(data?.message||'unknown'));return;}
    }
    if(price!==null){
      await updateAssetPrice(id, price, new Date().toLocaleString(lang==='tr'?'tr-TR':'en-GB')+' (live)');
    }
  }catch(e){ alert(t('alert_fetch_failed')+e.message); }
}

async function fetchAllPrices(btn){
  const orig=btn?.textContent||'';
  if(btn){btn.disabled=true;btn.textContent=t('updating');}
  const errors=[];
  try{await fetchFxRate();}catch(e){errors.push('Rate: '+e.message);}
  let goldTRY=null,silverTRY=null;
  try{goldTRY  =await fetchGoldGramTRY();  }catch(e){errors.push('Gold: '+e.message);}
  try{silverTRY=await fetchSilverGramTRY();}catch(e){errors.push('Silver: '+e.message);}
  for(const a of window.state.assets){
    if(a.currency!=='TRY') continue;
    let price=null;
    try{
      if(a.type==='Gold'&&goldTRY!==null)  price=goldTRY;
      else if(a.type==='Silver'&&silverTRY!==null) price=silverTRY;
      else if(a.type==='Fund'&&a.symbol)   price=await fetchTEFASPrice(a.symbol);
    }catch(e){errors.push((a.symbol||a.name)+': '+e.message);}
    if(price!==null){
      try{ await api('PUT',`/api/assets/${a.id}`,{unitPrice:price,lastUpdated:new Date().toLocaleString(lang==='tr'?'tr-TR':'en-GB')+' (live)'}); }
      catch(e){ errors.push('Save '+a.name+': '+e.message); }
    }
  }
  if(btn){btn.disabled=false;btn.textContent=orig;}
  if(errors.length) console.warn('Price update warnings:',errors);
  await loadData();
}

// ============================================================
// Expenses CRUD
// ============================================================
async function addExpense(){
  const category=document.getElementById('exp-category').value;
  const name    =document.getElementById('exp-name').value.trim();
  const amount  =parseFloat(document.getElementById('exp-amount').value);
  if(!name||!amount||amount<=0){alert(t('alert_name_amount'));return;}
  await api('POST','/api/expenses',{category,name,amount});
  document.getElementById('exp-name').value='';
  document.getElementById('exp-amount').value='';
  await loadData();
}

async function removeExpense(id){
  await api('DELETE',`/api/expenses/${id}`);
  await loadData();
}

// ============================================================
// Debts CRUD
// ============================================================
async function addDebt(){
  const name    =document.getElementById('debt-name').value.trim();
  const amount  =parseFloat(document.getElementById('debt-amount').value);
  const currency=document.getElementById('debt-currency').value||'EUR';
  if(!name||!amount||amount<=0){alert(t('alert_name_amount'));return;}
  await api('POST','/api/debts',{name,amount,currency});
  document.getElementById('debt-name').value='';
  document.getElementById('debt-amount').value='';
  await loadData();
}

async function removeDebt(id){
  await api('DELETE',`/api/debts/${id}`);
  await loadData();
}

// ============================================================
// Mortgage
// ============================================================
async function saveMortgage(){
  const payload = {
    current: { amount: parseFloat(document.getElementById('mort-current-amount').value)||0 },
    bridge: {
      amount:     parseFloat(document.getElementById('mort-bridge-amount').value)||0,
      startMonth: document.getElementById('mort-bridge-start').value||'',
      duration:   parseInt(document.getElementById('mort-bridge-duration').value)||0,
    }
  };
  await api('PUT','/api/mortgage', payload);
  await loadData();
}

// ============================================================
// Veldhoven
// ============================================================
async function saveVeldhovenInputs(){
  const payload = {
    eindhovenSalePrice:       parseFloat(document.getElementById('vld-sale-price').value)||0,
    eindhovenMortgageBalance: parseFloat(document.getElementById('vld-ein-balance').value)||0,
  };
  await api('PUT','/api/veldhoven', payload);
  await loadData();
}

// ============================================================
// Journal (localStorage — not in DB)
// ============================================================
function saveTransactions(){
  localStorage.setItem('budgetTransactions', JSON.stringify(window.state.transactions));
}

function addTransaction(){
  const date    = document.getElementById('jrn-date').value;
  const type    = document.getElementById('jrn-type').value;
  const category= document.getElementById('jrn-category').value;
  const desc    = document.getElementById('jrn-desc').value.trim();
  const amount  = parseFloat(document.getElementById('jrn-amount').value);
  const currency= document.getElementById('jrn-currency').value;
  if(!date||!desc||!amount||amount<=0){ alert('Tarih, açıklama ve tutar zorunlu.'); return; }
  window.state.transactions.push({id:Date.now(), date, type, category, desc, amount, currency});
  window.state.transactions.sort((a,b)=>b.date.localeCompare(a.date));
  document.getElementById('jrn-desc').value='';
  document.getElementById('jrn-amount').value='';
  saveTransactions();
  renderJournal();
}

function removeTransaction(id){
  window.state.transactions=window.state.transactions.filter(t=>t.id!==id);
  saveTransactions(); renderJournal();
}

function renderJournal(){
  const filterMonth = document.getElementById('jrn-filter-month')?.value||'';
  const filterType  = document.getElementById('jrn-filter-type')?.value||'';
  let rows = [...window.state.transactions].sort((a,b)=>b.date.localeCompare(a.date));
  if(filterMonth) rows=rows.filter(r=>r.date.startsWith(filterMonth));
  if(filterType)  rows=rows.filter(r=>r.type===filterType);
  const typeLabel = {expense:'Gider',income:'Gelir',investment:'Yatırım'};
  const typeColor = {expense:'#ef4444',income:'#22c55e',investment:'#60a5fa'};
  const toEur = r => r.currency==='TRY'?r.amount*(window.state.settings?.tryToEur||1/53):r.amount;
  const sumIncome     = rows.filter(r=>r.type==='income').reduce((s,r)=>s+toEur(r),0);
  const sumExpense    = rows.filter(r=>r.type==='expense').reduce((s,r)=>s+toEur(r),0);
  const sumInvestment = rows.filter(r=>r.type==='investment').reduce((s,r)=>s+toEur(r),0);
  const net = sumIncome - sumExpense;
  document.getElementById('jrn-summary').innerHTML = [
    {label:'Toplam Gelir',   val:sumIncome,     color:'#22c55e'},
    {label:'Toplam Gider',   val:-sumExpense,   color:'#ef4444'},
    {label:'Toplam Yatırım', val:sumInvestment, color:'#60a5fa'},
    {label:'Net',            val:net,           color:net>=0?'#22c55e':'#ef4444'},
  ].map(c=>`<div class="card"><div class="label">${c.label}</div>
    <div class="value" style="color:${c.color}">${c.val>=0?'+':''}${fmtEUR.format(c.val)}</div></div>`).join('');
  document.getElementById('jrn-empty').style.display=rows.length?'none':'block';
  document.getElementById('jrn-body').innerHTML=rows.map(r=>`
    <tr>
      <td style="white-space:nowrap">${r.date}</td>
      <td><span style="color:${typeColor[r.type]||'inherit'};font-weight:600">${typeLabel[r.type]||r.type}</span></td>
      <td>${r.category||''}</td>
      <td>${r.desc}</td>
      <td style="white-space:nowrap;text-align:right;color:${r.type==='expense'?'#ef4444':r.type==='income'?'#22c55e':'#60a5fa'}">
        ${r.type==='income'?'+':'−'}${r.currency==='TRY'?fmtTRY.format(r.amount):fmtEUR.format(r.amount)}
        ${r.currency==='TRY'?`<span style="color:var(--muted);font-size:.8em">(≈${fmtEUR.format(toEur(r))})</span>`:''}
      </td>
      <td><button class="danger small" onclick="removeTransaction(${r.id})">Sil</button></td>
    </tr>`).join('');
}

// ============================================================
// Calculations
// ============================================================
function addMonths(ym,n){
  const[y,m]=ym.split('-').map(Number);
  const d=new Date(y,m-1+n,1);
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
}
function ymToIdx(ym){const[y,m]=ym.split('-').map(Number);return y*12+(m-1);}
function monthLabel(ym){
  const[y,m]=ym.split('-').map(Number);
  return new Date(y,m-1,1).toLocaleDateString(lang==='tr'?'tr-TR':'en-GB',{month:'short',year:'numeric'});
}

function activeMortgagePhase(ym){
  const phases=window.state.mortgage.phases||[];
  let active=null;
  for(const ph of phases){ if(ph.from<=ym) active=ph; }
  return active;
}

function buildProjection(){
  const totalIncome        =window.state.income.reduce((s,i)=>s+i.amount,0);
  const totalOtherExpenses =window.state.expenses.reduce((s,e)=>s+e.amount,0);
  const bridgeStart=window.state.mortgage.bridge.startMonth;
  const bridgeEnd  =addMonths(bridgeStart,Math.max(window.state.mortgage.bridge.duration-1,0));
  const startYM    =new Date().toISOString().slice(0,7);
  const endYM      =addMonths(bridgeEnd,6);
  const startIdx   =ymToIdx(startYM), endIdx=ymToIdx(endYM);
  const bStart     =ymToIdx(bridgeStart), bEnd=ymToIdx(bridgeEnd);
  let cumulative=netWorth();
  const rows=[];
  for(let idx=startIdx;idx<=endIdx;idx++){
    const y=Math.floor(idx/12),m=(idx%12)+1;
    const ym=y+'-'+String(m).padStart(2,'0');
    const isDouble  =idx>=bStart&&idx<=bEnd;
    const phase     =activeMortgagePhase(ym);
    const base      =phase?phase.structureel:window.state.mortgage.current.amount;
    const mortgage  =base+(isDouble?window.state.mortgage.bridge.amount:0);
    const totalExp  =mortgage+totalOtherExpenses;
    const net       =totalIncome-totalExp;
    cumulative+=net;
    rows.push({ym,isDouble,phase,totalIncome,mortgage,totalOtherExpenses,totalExp,net,cumulative});
  }
  return {rows,bridgeStart,bridgeEnd,totalIncome,totalOtherExpenses};
}

// ============================================================
// Rendering
// ============================================================
function renderDashboard(proj){
  const fd=proj.rows.find(r=>r.isDouble);
  const nw=netWorth();
  const cards=[
    {label:t('card_net_worth'),
     value:fmtEUR.format(nw),
     sub:`${fmtEUR.format(totalAssetsEUR())} assets · ${fmtEUR.format(totalDebtsEUR())} debts`,
     cls:nw>=0?'positive':'negative'},
    {label:t('card_monthly_income'),value:fmtEUR.format(proj.totalIncome),sub:t('sub_all_income'),cls:'positive'},
    {label:t('card_double_net'),
     value:fd?fmtEUR.format(fd.net):'—',
     sub:fd?(fd.net>=0?t('sub_positive'):t('sub_negative')):t('sub_bridge_missing'),
     cls:fd?(fd.net>=0?'positive':'negative'):'warn'},
  ];
  document.getElementById('dashboardCards').innerHTML=cards.map(c=>`
    <div class="card ${c.cls}">
      <div class="label">${c.label}</div>
      <div class="value">${c.value}</div>
      <div class="sub">${c.sub}</div>
    </div>`).join('');
}

let savingsChart,netChart;
function renderCharts(proj){
  const labels   =proj.rows.map(r=>monthLabel(r.ym));
  const cumData  =proj.rows.map(r=>r.cumulative);
  const netData  =proj.rows.map(r=>r.net);
  const barColors=proj.rows.map(r=>r.isDouble?'#f59e0b':'#4f7cff');
  if(savingsChart) savingsChart.destroy();
  if(netChart)     netChart.destroy();
  savingsChart=new Chart(document.getElementById('savingsChart'),{
    type:'line',
    data:{labels,datasets:[{label:t('chart_cum_label'),data:cumData,borderColor:'#22c55e',backgroundColor:'rgba(34,197,94,.12)',fill:true,tension:.25,pointRadius:2}]},
    options:{plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#93a3c2'},grid:{color:'#2c3a5c'}},y:{ticks:{color:'#93a3c2'},grid:{color:'#2c3a5c'}}}}
  });
  netChart=new Chart(document.getElementById('netChart'),{
    type:'bar',
    data:{labels,datasets:[{label:t('chart_net_label'),data:netData,backgroundColor:barColors}]},
    options:{plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#93a3c2'},grid:{color:'#2c3a5c'}},y:{ticks:{color:'#93a3c2'},grid:{color:'#2c3a5c'}}}}
  });
}

function renderIncomeTable(){
  const body=document.getElementById('incomeTableBody');
  document.getElementById('incomeEmpty').style.display=window.state.income.length?'none':'block';
  body.innerHTML=window.state.income.map(i=>`
    <tr><td>${i.person}</td><td>${i.name}</td><td>${fmtEUR.format(i.amount)}</td>
    <td><button class="danger small" onclick="removeIncome(${i.id})">${t('btn_delete')}</button></td></tr>`).join('');
}

function renderAssetsTable(){
  const body=document.getElementById('assetsTableBody');
  document.getElementById('assetsEmpty').style.display=window.state.assets.length?'none':'block';
  body.innerHTML=window.state.assets.map(a=>{
    const pl   =assetPL(a);
    const plEUR=assetPLEUR(a);
    return `<tr>
      <td><span class="tag type-${a.type}">${t('opt_'+a.type.toLowerCase())}</span></td>
      <td>${a.name}</td>
      <td>${a.symbol||'—'}</td>
      <td>${a.type==='Cash'?'—':a.quantity}</td>
      <td><span class="editable-price" title="Click to edit" onclick="editUnitPrice(${a.id},this)">${fmtCurExact(a.unitPrice,a.currency)}</span></td>
      <td>${a.purchasePrice?fmtCurExact(a.purchasePrice,a.currency):'—'}</td>
      <td><span class="tag cur">${a.currency}</span></td>
      <td>${fmtCur(assetValue(a),a.currency)}</td>
      <td>${fmtEUR.format(assetValueEUR(a))}</td>
      <td>${pl===null?'—':fmtPL(pl,a.currency)}</td>
      <td>${plEUR===null?'—':fmtPL(plEUR,'EUR')}</td>
      <td style="font-size:11px;color:var(--muted)">${a.lastUpdated||'—'}</td>
      <td class="actions-cell">
        ${a.type!=='Cash'?`<button class="secondary small" onclick="fetchAssetPrice(${a.id})">${t('btn_fetch')}</button>`:''}
        <button class="danger small" onclick="removeAsset(${a.id})">${t('btn_delete')}</button>
      </td>
    </tr>`;
  }).join('');
}

function renderDebtsTable(){
  const body=document.getElementById('debtsTableBody');
  document.getElementById('debtsEmpty').style.display=window.state.debts.length?'none':'block';
  body.innerHTML=window.state.debts.map(d=>`
    <tr><td>${d.name}</td>
    <td>${d.currency==='TRY'?fmtTRY.format(d.amount)+' (≈'+fmtEUR.format(debtToEUR(d))+')':fmtEUR.format(d.amount)}</td>
    <td><button class="danger small" onclick="removeDebt(${d.id})">${t('btn_delete')}</button></td></tr>`).join('');
}

function renderExpenseTable(){
  const body=document.getElementById('expenseTableBody');
  document.getElementById('expenseEmpty').style.display=window.state.expenses.length?'none':'block';
  const total=window.state.expenses.reduce((s,e)=>s+e.amount,0);
  body.innerHTML=window.state.expenses.map(e=>`
    <tr>
      <td>${t('opt_'+e.category.toLowerCase())||e.category}</td>
      <td>${e.name}</td><td>${fmtEUR.format(e.amount)}</td>
      <td><button class="danger small" onclick="removeExpense(${e.id})">${t('btn_delete')}</button></td>
    </tr>`).join('')+`
    <tr style="font-weight:700;border-top:2px solid var(--border)">
      <td colspan="2">${lang==='tr'?'Toplam Giderler':'Total Expenses'}</td>
      <td>${fmtEUR.format(total)}</td><td></td>
    </tr>`;
}

function renderProjectionTable(proj){
  const body=document.getElementById('projectionTableBody');
  body.innerHTML=proj.rows.map(r=>`
    <tr class="${r.isDouble?'double':''} ${r.net<0?'row-negative':''}">
      <td>${monthLabel(r.ym)}</td>
      <td>${r.isDouble?`<span class="tag double">${t('period_double')}</span>`:`<span class="tag single">${t('period_single')}</span>`}</td>
      <td>${fmtEUR.format(r.totalIncome)}</td>
      <td>${fmtEUR.format(r.mortgage)}</td>
      <td>${fmtEUR.format(r.totalOtherExpenses)}</td>
      <td>${fmtEUR.format(r.totalExp)}</td>
      <td style="color:${r.net<0?'#ef4444':'#22c55e'}">${fmtEUR.format(r.net)}</td>
    </tr>`).join('');
}

function renderPhasesTable(){
  const tbody=document.getElementById('phases-tbody');
  if(!tbody) return;
  const phases=window.state.mortgage.phases||[];
  const bridge=window.state.mortgage.bridge.amount||0;
  const nowYM=new Date().toISOString().slice(0,7);
  let activeIdx=-1;
  phases.forEach((ph,i)=>{ if(ph.from<=nowYM) activeIdx=i; });
  tbody.innerHTML=phases.map((ph,i)=>{
    const label=lang==='tr'?(ph.labelTR||ph.labelEN||''):(ph.labelEN||ph.labelTR||'');
    const isActive=i===activeIdx;
    return `<tr style="${isActive?'font-weight:600;background:var(--panel2)':''}">
      <td>${monthLabel(ph.from)}</td>
      <td>${label}${isActive?' ◀':''}</td>
      <td>${fmtEUR.format(ph.structureel)}</td>
      <td>${fmtEUR.format(bridge)}</td>
      <td>${fmtEUR.format(ph.structureel+bridge)}</td>
    </tr>`;
  }).join('');
}

function renderVeldhoven(){
  const v=window.state.veldhoven;
  if(!v){ document.getElementById('tab-veldhoven').innerHTML='<div class="panel"><p>Veldhoven verisi bulunamadı.</p></div>'; return; }
  const optTotal=(v.options||[]).reduce((s,o)=>s+o.price,0);
  const totalProp=v.grondkosten+v.aanneemsom+v.meerwerkBase+optTotal;
  const totalMort=v.mortgageMain+v.mortgageBridge;
  const covered  =v.grondkosten+v.aanneemsom+v.meerwerkBase+v.financingCosts+v.otherCosts;
  const buffer   =totalMort-covered;
  const mortCoversOpts=Math.min(optTotal,v.meerwerkBase+buffer);
  const ownNeeded=Math.max(0,optTotal-v.meerwerkBase-buffer);

  document.getElementById('vld-cards').innerHTML=[
    {label:'Toplam Mülk Maliyeti',value:fmtEUR.format(totalProp),sub:'arsa + inşaat + meerwerk + opsiyonlar',cls:''},
    {label:'Toplam Mortgage',      value:fmtEUR.format(totalMort),sub:`Ana: ${fmtEUR.format(v.mortgageMain)} · Köprü: ${fmtEUR.format(v.mortgageBridge)}`,cls:'positive'},
    {label:'Mortgage Buffer',      value:fmtEUR.format(buffer),   sub:'opsiyonlar için kullanılabilir',cls:buffer>=optTotal?'positive':'warn'},
    {label:'Kendi Katkın',         value:fmtEUR.format(ownNeeded),sub:ownNeeded>0?'kendi fonundan gerekli':'mortgage yeterli',cls:ownNeeded>0?'negative':'positive'},
  ].map(c=>`<div class="card ${c.cls}"><div class="label">${c.label}</div><div class="value">${c.value}</div><div class="sub">${c.sub}</div></div>`).join('');

  document.getElementById('vld-costs-body').innerHTML=[
    {item:'Grondkosten (arsa)',   amt:v.grondkosten,  note:'Mortgage tarafından karşılanır'},
    {item:'Aanneemsom (inşaat)', amt:v.aanneemsom,   note:'Mortgage tarafından karşılanır'},
    {item:'Meerwerk (orijinal)', amt:v.meerwerkBase, note:'Mortgage tarafından karşılanır'},
    {item:'Finansman masrafları',amt:v.financingCosts,note:'Hypotheekakte + bemiddeling'},
    {item:'Diğer masraflar',    amt:v.otherCosts,   note:'Taxatie + aflossen lening + notaris + yeminli tercüman (€400)'},
    {item:'Opsiyonlar (seçilen)',amt:optTotal,        note:`${fmtEUR.format(mortCoversOpts)} mortgage · ${fmtEUR.format(ownNeeded)} kendi fonun`},
    {item:'— TOPLAM —',         amt:totalProp+v.financingCosts+v.otherCosts,note:'',bold:true},
    {item:'Toplam Mortgage',    amt:totalMort,       note:'Bouwdepot\'a aktarılır',bold:true},
  ].map(r=>`<tr style="${r.bold?'font-weight:600;border-top:1px solid var(--border)':''}">
    <td>${r.item}</td><td>${fmtEUR.format(r.amt)}</td><td style="color:var(--muted);font-size:.85em">${r.note}</td></tr>`).join('');

  document.getElementById('vld-options-body').innerHTML=(v.options||[]).map(o=>`
    <tr><td style="font-family:monospace;font-size:.85em">${o.code}</td>
    <td>${lang==='tr'?(o.descTR||o.descEN):o.descEN}</td>
    <td>${fmtEUR.format(o.price)}</td></tr>`).join('');
  document.getElementById('vld-options-total').textContent=fmtEUR.format(optTotal);

  // Notaris cash flow
  const bemiddeling=3950, notarisKosten=850, aflopendKrediet=9882;
  const bouwdepotTotal=v.mortgageMain+v.mortgageBridge;
  const bouwdepotBuffer=bouwdepotTotal-(v.grondkosten||0)-bemiddeling-notarisKosten-(v.otherCosts||0)-(v.aanneemsom||0)-(v.meerwerkBase||0);
  document.getElementById('vld-notaris-body').innerHTML=[
    {label:'① TOPLAM LENING — bouwdepota girer', val:bouwdepotTotal,  note:'ABN AMRO\'dan (ana + köprü)',section:true},
    {label:'② NOTER GÜNÜ — anında ödenir',        val:null,            note:'',section:true},
    {label:'   Grondkosten (arsa devri)',          val:-v.grondkosten, note:'→ Whoon — arsa sana geçer'},
    {label:'   Bemiddeling + advies',              val:-bemiddeling,   note:'→ HypoMaxx B.V.'},
    {label:'   Notariskosten',                     val:-notarisKosten, note:'→ PPH Notarissen, Oss'},
    {label:'   Aflopend krediet (mevcut kredi)',   val:-aflopendKrediet,note:'→ ABN AMRO — kapatılır'},
    {label:'   Taxatie + Tercüman + Diğer',       val:-(v.otherCosts||0),note:'→ Depot\'tan karşılanır'},
    {label:'③ İNŞAAT BOYUNCA — aşamalarda çekilir',val:null,           note:'',section:true},
    {label:'   Aanneemsom (7 inşaat aşaması)',     val:-v.aanneemsom,  note:'→ Whoon — her aşamada fatura'},
    {label:'   Meerwerk base (mutfak + uitbouw)',  val:-v.meerwerkBase,note:'→ Whoon / Huysinc'},
    {label:'④ KALAN BUFFER',                       val:bouwdepotBuffer,note:bouwdepotBuffer>0?'Opsiyon aşımı buradan karşılanır':'⚠ Yetmez, kendi fonun gerekir',bold:true},
    {label:'⑤ SENİN HESABINA NAKIT',              val:0,              note:'❌ Noter günü nakit gelmez',bold:true},
    {label:'⑥ NOTER SONRASI — nakit akışı',        val:null,           note:'',section:true},
    {label:'   Bouwdepot buffer (elime geçen)',    val:bouwdepotBuffer,note:'Noter günü bouwdepot fazlası'},
    {label:'   Sanitair %25 opdracht (Huysinc)',   val:-(v.sanitairTotal*0.25),note:`Toplam €${v.sanitairTotal.toLocaleString('nl')} → kalan %75 oplevering'de`},
    {label:'   Keuken %25 opdracht (Huysinc)',     val:-(v.keukenTotal*0.25),  note:`Toplam €${v.keukenTotal.toLocaleString('nl')} → kalan %75 teslimattan 5 gün önce`},
    {label:'   NET POZİSYON',                      val:bouwdepotBuffer-(v.sanitairTotal*0.25+v.keukenTotal*0.25),
     note:bouwdepotBuffer-(v.sanitairTotal*0.25+v.keukenTotal*0.25)>0?'✅ Opdracht ödemeleri karşılandı':'⚠ Ek fon gerekir',bold:true},
  ].map(r=>r.section
    ?`<tr style="background:var(--panel2);font-weight:600"><td colspan="3" style="padding-top:10px;color:var(--accent)">${r.label}</td></tr>`
    :`<tr style="${r.bold?'font-weight:700;border-top:2px solid var(--border)':''}">
    <td>${r.label}</td>
    <td style="text-align:right;color:${r.val===0?'var(--muted)':r.val<0?'#ef4444':'#22c55e'};white-space:nowrap">${r.val!==null?(r.val>0?'+':'')+fmtEUR.format(r.val):''}</td>
    <td style="color:var(--muted);font-size:.85em">${r.note}</td>
  </tr>`).join('');

  // Eindhoven sale
  document.getElementById('vld-sale-price').value  =v.eindhovenSalePrice||'';
  document.getElementById('vld-ein-balance').value =v.eindhovenMortgageBalance||'';
  const salePrice  =v.eindhovenSalePrice||0;
  const einBalance =v.eindhovenMortgageBalance||0;
  const netProceeds=salePrice-v.mortgageBridge-einBalance;
  document.getElementById('vld-sale-body').innerHTML=[
    {label:'Eindhoven satış fiyatı',          val:salePrice,       plus:true},
    {label:'Köprü kredisi iadesi (ABN AMRO)', val:-v.mortgageBridge,plus:false},
    {label:'Eindhoven mortgage bakiyesi',      val:-einBalance,     plus:false,note:einBalance===0?'⚠ girilmedi':''},
    {label:'NET HESABINA GEÇECEK',             val:netProceeds,     bold:true},
  ].map(r=>`<tr style="${r.bold?'font-weight:700;font-size:1.1em;border-top:2px solid var(--border)':''}">
    <td>${r.label}${r.note?` <span style="color:var(--warn)">${r.note}</span>`:''}</td>
    <td style="text-align:right;color:${r.val<0?'#ef4444':r.val>0?'#22c55e':'inherit'}">${r.val>=0?(r.bold?'':'+'):''} ${fmtEUR.format(Math.abs(r.val))}</td>
  </tr>`).join('');
}

function fillFormState(){
  const s=window.state;
  document.getElementById('settings-fxrate').value        =s.settings.tryToEur||'';
  document.getElementById('mort-current-amount').value    =s.mortgage.current.amount||'';
  document.getElementById('mort-bridge-amount').value     =s.mortgage.bridge.amount||'';
  document.getElementById('mort-bridge-start').value      =s.mortgage.bridge.startMonth||'';
  document.getElementById('mort-bridge-duration').value   =s.mortgage.bridge.duration||'';
  const r=s.settings.tryToEur;
  const eurToTry=r?(1/r).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
  document.getElementById('fxRateInfo').textContent=tf('rate_info',eurToTry,r||'—',s.settings.fxLastUpdated||'—');
  updateCurrencyBadge();
}

function renderAll(){
  if(!window.state.mortgage.bridge.startMonth) return; // data not yet loaded
  const proj=buildProjection();
  document.getElementById('bridgeRangeText').textContent=
    tf('bridge_range',monthLabel(proj.bridgeStart),monthLabel(proj.bridgeEnd),window.state.mortgage.bridge.duration);
  renderDashboard(proj);
  try{
    if(typeof Chart==='undefined') throw new Error('Chart.js not loaded');
    renderCharts(proj);
  }catch(e){ console.warn('Charts unavailable:',e.message); }
  renderIncomeTable();
  renderAssetsTable();
  renderDebtsTable();
  renderExpenseTable();
  renderProjectionTable(proj);
  renderPhasesTable();
  renderVeldhoven();
  renderPlanning();
  renderJournal();
  fillFormState();
}

// ============================================================
// Planning Tab
// ============================================================
function renderPlanning(){
  const fv=id=>parseFloat(document.getElementById(id)?.value)||0;
  const sv=id=>document.getElementById(id)?.value||'';
  const bonus       =fv('pl-bonus');
  const holiday     =fv('pl-holiday');
  const einSalePrice=fv('pl-ein-sale');
  const einMonth    =sv('pl-ein-month');
  const doubleStart =sv('pl-double-start');
  const kitchen     =fv('pl-kitchen');
  const reno        =fv('pl-reno');
  const optOverage  =fv('pl-options-overage');
  const notaryMonth =sv('pl-notary-month');
  const v=window.state.veldhoven||{};
  const einBalance  =v.eindhovenMortgageBalance||362305;
  const bridgeAmt   =(window.state.mortgage?.bridge?.amount||560);
  const currentMortgage=window.state.mortgage?.current?.amount||1896;
  const einNet=einSalePrice-einBalance-(v.mortgageBridge||136000);
  const bouwdepotTotal=(v.mortgageMain||543000)+(v.mortgageBridge||136000);
  const bouwdepotBuffer=bouwdepotTotal-(v.grondkosten||0)-3950-850-(v.otherCosts||0)-(v.aanneemsom||0)-(v.meerwerkBase||0);
  const startCash=window.state.assets.filter(a=>a.type==='Cash'&&a.currency==='EUR').reduce((s,a)=>s+a.quantity*a.unitPrice,0);
  const monthlyIncome=window.state.income.reduce((s,i)=>s+i.amount,0);
  const monthlyExp   =window.state.expenses.reduce((s,e)=>s+e.amount,0);
  const now=new Date();
  const startYM=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const endDate=new Date((einMonth||'2027-12')+'-01');
  endDate.setMonth(endDate.getMonth()+6);
  const endYM=`${endDate.getFullYear()}-${String(endDate.getMonth()+1).padStart(2,'0')}`;
  const months=[]; let cur=startYM;
  while(cur<=endYM){
    months.push(cur);
    const [y,m]=cur.split('-').map(Number);
    cur=m===12?`${y+1}-01`:`${y}-${String(m+1).padStart(2,'0')}`;
  }
  // TRY debt months
  const tryDebtMonths={};
  [{id:4001,ym:'2026-07'},{id:4002,ym:'2026-08'},{id:4003,ym:'2026-09'}].forEach(({id,ym})=>{
    const d=window.state.debts.find(x=>x.id===id);
    if(d) tryDebtMonths[ym]=debtToEUR(d);
  });
  const fmt=n=>fmtEUR.format(n);
  let cash=startCash, rows=[];
  for(const ym of months){
    const events=[]; let cashIn=0, cashOut=0;
    cashIn+=monthlyIncome;
    const isDouble=einMonth?ym>=doubleStart&&ym<=einMonth:false;
    const phase=activeMortgagePhase(ym);
    const mortgageOut=isDouble?(phase?.structureel||currentMortgage)+bridgeAmt:currentMortgage;
    cashOut+=monthlyExp+mortgageOut;
    if(ym===notaryMonth){
      cashIn+=bouwdepotBuffer;
      cashOut+=400+(v.sanitairTotal||0)*0.25+(v.keukenTotal||0)*0.25;
      events.push(`🏛 Bouwdepot buffer +${fmt(bouwdepotBuffer)}`);
      events.push(`📋 Sanitair %25 −${fmt((v.sanitairTotal||0)*0.25)}`);
      events.push(`🍳 Keuken %25 −${fmt((v.keukenTotal||0)*0.25)}`);
      events.push(`🔏 Tercüman −€400`);
    }
    if(ym==='2027-02'){ cashIn+=bonus; events.push(`🎉 Bonus +${fmt(bonus)}`); }
    if(ym==='2027-05'){ cashIn+=holiday; events.push(`✈️ Holiday budget +${fmt(holiday)}`); }
    if(tryDebtMonths[ym]){ cashOut+=tryDebtMonths[ym]; events.push(`💳 TRY debt −${fmt(tryDebtMonths[ym])}`); }
    if(ym===einMonth){
      cashIn+=einNet; cashOut+=kitchen+reno+optOverage;
      events.push(`🏠 Eindhoven sale +${fmt(einNet)}`);
      events.push(`🔨 Kitchen+Reno+Options −${fmt(kitchen+reno+optOverage)}`);
    }
    const net=cashIn-cashOut; cash+=net;
    rows.push({ym,events,cashIn,cashOut,net,cash,isDouble});
  }
  const minCash=Math.min(...rows.map(r=>r.cash));
  const finalCash=rows[rows.length-1]?.cash||0;
  const doubleRows=rows.filter(r=>r.isDouble);
  const avgDoubleDef=doubleRows.length?doubleRows.reduce((s,r)=>s+r.net,0)/doubleRows.length:0;
  document.getElementById('planning-summary').innerHTML=`
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:8px">
      <div class="card" style="min-width:160px"><div class="label">Starting Cash</div><div class="value" style="color:var(--accent)">${fmt(startCash)}</div></div>
      <div class="card" style="min-width:160px"><div class="label">Eindhoven Net Cash</div><div class="value" style="color:${einNet>0?'var(--accent2)':'var(--danger)'}">${fmt(einNet)}</div></div>
      <div class="card" style="min-width:160px"><div class="label">Lowest Cash Point</div><div class="value" style="color:${minCash<0?'var(--danger)':'var(--accent2)'}">${fmt(minCash)}</div></div>
      <div class="card" style="min-width:160px"><div class="label">Avg. Monthly (Double Period)</div><div class="value" style="color:${avgDoubleDef<0?'var(--danger)':'var(--accent2)'}">${fmt(avgDoubleDef)}</div></div>
      <div class="card" style="min-width:160px"><div class="label">Final Cash (after delivery)</div><div class="value" style="color:${finalCash<0?'var(--danger)':'var(--accent2)'}">${fmt(finalCash)}</div></div>
    </div>`;
  document.getElementById('planning-tbody').innerHTML=rows.map(r=>`
    <tr class="${r.isDouble?'double':''} ${r.cash<0?'row-negative':''}">
      <td>${monthLabel(r.ym)}</td>
      <td style="font-size:0.8em;color:var(--muted)">${r.events.join('<br>')||''}</td>
      <td style="color:var(--accent2)">${fmt(r.cashIn)}</td>
      <td style="color:var(--danger)">${fmt(r.cashOut)}</td>
      <td style="color:${r.net<0?'var(--danger)':'var(--accent2)'};font-weight:700">${fmt(r.net)}</td>
    </tr>`).join('');
}

// ============================================================
// Export
// ============================================================
function exportData(){
  const blob=new Blob([JSON.stringify({state:window.state},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download=`budget-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click(); URL.revokeObjectURL(url);
}

// ============================================================
// Init
// ============================================================
async function init(){
  applyTranslations();
  toggleAssetFields();
  document.getElementById('jrn-date').value=new Date().toISOString().slice(0,10);
  await loadData();
  fetchFxRate().catch(()=>{});
  // Auto-fetch live prices if TRY assets exist
  if(window.state.assets.some(a=>a.currency==='TRY')){
    fetchAllPrices(null).catch(()=>{});
  }
}

document.addEventListener('DOMContentLoaded', ()=>init());
