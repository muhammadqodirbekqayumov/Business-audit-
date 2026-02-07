// --- CONFIGURATION & DATA ---

// 3 Separate Question Sets (10 Questions each)
// --- CONFIGURATION & DATA ---

// 3 Separate Question Sets (10 Questions each)
const questionSets = {
    owner: [ // Biznes Egasi
        { id: 'q1', title: "Biznes yoshi?", type: 'select', opts: ['< 1 yil', '1-3 yil', '3-5 yil', '5+ yil'] },
        { id: 'q2', title: "Oylik aylanma (Revenue)?", type: 'number', placeholder: 'Masalan: 50000' },
        { id: 'q3', title: "Sof foyda marjasi (%)?", type: 'number', placeholder: 'Masalan: 20' },
        { id: 'q4', title: "CRM tizimi bormi?", type: 'select', opts: ['Ha, to\'liq avtomatlashgan', 'Bor, lekin to\'liq ishlamaydi', 'Yo\'q, Excel/Daftar'] },
        { id: 'q5', title: "Sotuv jarayoni qanday tashkil etilgan?", type: 'select', opts: ['Skriptlar va KPI bor', 'Faqat "sarafanniy radio"', 'Tartibsiz, har xil'] },
        { id: 'q6', title: "Marketing byudjeti (oylik)?", type: 'number', placeholder: '$' },
        { id: 'q7', title: "Doimiy mijozlar ulushi (Retention)?", type: 'select', opts: ['< 20%', '20-50%', '> 50%', 'Bilmayman'] },
        { id: 'q8', title: "Asosiy muammo nimada?", type: 'select', opts: ['Lidlar kam', 'Sotuv past', 'Kadrlar muammosi', 'Foyda kam'] },
        { id: 'q9', title: "Raqobatchilardan ustunlik?", type: 'select', opts: ['Narx', 'Sifat/Servis', 'Brend', 'Yo\'q'] },
        { id: 'q10', title: "Maqsadingiz (1 yilda)?", type: 'select', opts: ['x2 o\'sish', 'x5 o\'sish', 'Stabilizatsiya', 'Sotish'] }
    ],
    marketer: [ // Marketolog
        { id: 'm1', title: "Qaysi soha (Nisha)?", type: 'text', placeholder: 'Edu, E-com, Real Estate...' },
        { id: 'm2', title: "Oylik reklama byudjeti?", type: 'number', placeholder: '$' },
        { id: 'm3', title: "O'rtacha lid narxi (CPL)?", type: 'number', placeholder: '$' },
        { id: 'm4', title: "Targeting platformasi?", type: 'select', opts: ['Meta (FB/Insta)', 'Google Ads', 'Telegram Ads', 'SEO/Organic'] },
        { id: 'm5', title: "Lid konversiyasi (CR)?", type: 'number', placeholder: '%' },
        { id: 'm6', title: "Retargeting ishlatasizmi?", type: 'select', opts: ['Ha, doimiy', 'Ba\'zida', 'Yo\'q'] },
        { id: 'm7', title: "Kreativlar yangilanishi?", type: 'select', opts: ['Har hafta', 'Har oy', 'Juda kam'] },
        { id: 'm8', title: "Analytics ishlatasizmi?", type: 'select', opts: ['GA4 / Yandex Metrica', 'Facebook Pixel only', 'Hech qanday'] },
        { id: 'm9', title: "ROAS (Return on Ad Spend)?", type: 'number', placeholder: 'Masalan: 3.5' },
        { id: 'm10', title: "Eng katta 'Bol'?", type: 'select', opts: ['Lidlar sifatsiz', 'Byudjet yetmaydi', 'Kreativ "burning"', 'Texnik muammo'] }
    ],
    startup: [ // Startap
        { id: 's1', title: "Loyiha bosqichi?", type: 'select', opts: ['Idea', 'MVP (Protptype)', 'Early Revenue', 'Scaling'] },
        { id: 's2', title: "Jamoaning eng kuchli tomoni?", type: 'select', opts: ['Texnik (Dev)', 'Sales/Marketing', 'Product Vision', 'Hozircha yo\'q'] },
        { id: 's3', title: "Investitsiya jalb qilinganmi?", type: 'select', opts: ['Yo\'q (Bootstrapped)', 'Angel/Pre-seed', 'Seed A+', 'Rejamizda bor'] },
        { id: 's4', title: "Burn rate (Oylik xarajat)?", type: 'number', placeholder: '$' },
        { id: 's5', title: "Runway (Pulingiz qancha vaqtga yetadi)?", type: 'select', opts: ['< 3 oy', '3-6 oy', '6-12 oy', '12+ oy'] },
        { id: 's6', title: "CAC (Mijoz narxi) hisoblanganmi?", type: 'select', opts: ['Ha', 'Taxminiy', 'Yo\'q'] },
        { id: 's7', title: "Oylik o'sish (MoM Growth)?", type: 'number', placeholder: '%' },
        { id: 's8', title: "Asosiy kanal?", type: 'select', opts: ['Direct Sales', 'Viral/Referral', 'Paid Ads', 'Partnership'] },
        { id: 's9', title: "Product-Market Fit bormi?", type: 'select', opts: ['Ha, aniq', 'Izlayapmiz', 'Ishonchim komil emas'] },
        { id: 's10', title: "Exit strategy?", type: 'select', opts: ['IPO', 'Acquisition', 'Dividend cow', 'Bilmayman'] }
    ]
};

// State
let userType = null;
let currentQuestions = [];
let currentStep = 0;
let answers = {};
let myChart = null; // Chart instance

// --- APP FLOW ---

function startAudit(type) {
    userType = type;
    currentQuestions = questionSets[type];
    currentStep = 0;
    answers = {};

    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('quiz-screen').classList.add('active');
    renderQuestion();
}

function renderQuestion() {
    const data = currentQuestions[currentStep];
    const total = currentQuestions.length;

    // UI Updates
    document.getElementById('current-step').innerText = currentStep + 1;
    document.getElementById('progress-bar').style.width = `${((currentStep + 1) / total) * 100}%`;

    const container = document.getElementById('question-container');
    let inputHtml = '';

    if (data.type === 'select') {
        inputHtml = `<div class="selection-grid">
            ${data.opts.map((opt, index) => `
                <div class="select-card" onclick="selectOption(${index})">
                    <span>${opt}</span>
                    <div class="check-circle"></div>
                </div>
            `).join('')}
        </div>`;
    } else if (data.type === 'number') {
        inputHtml = `<input type="number" class="big-input" id="num-input" placeholder="${data.placeholder}" oninput="checkInput(this.value)" autofocus>`;
    } else {
        // Text input for 'nisha' etc
        inputHtml = `<input type="text" class="big-input" id="num-input" placeholder="${data.placeholder}" oninput="checkInput(this.value)" autofocus>`;
    }

    container.innerHTML = `
        <h2 class="question-title-big">${data.title}</h2>
        ${inputHtml}
    `;

    document.getElementById('next-btn').disabled = true;

    // Animation entry
    container.style.opacity = 0;
    container.style.transform = 'translateY(10px)';
    setTimeout(() => {
        container.style.transition = 'all 0.4s ease';
        container.style.opacity = 1;
        container.style.transform = 'translateY(0)';
    }, 50);

    if (data.type !== 'select') {
        setTimeout(() => document.getElementById('num-input')?.focus(), 100);
    }
}

// Interactions
function selectOption(index) {
    const val = currentQuestions[currentStep].opts[index];

    // Visual feedback
    const cards = document.querySelectorAll('.select-card');
    cards.forEach((c, i) => {
        c.classList.remove('active');
        if (i === index) c.classList.add('active');
    });

    answers[currentQuestions[currentStep].id] = val;
    document.getElementById('next-btn').disabled = false;

    // Auto advance for better UX
    setTimeout(nextStep, 400);
}

function checkInput(val) {
    if (val.length > 0) {
        answers[currentQuestions[currentStep].id] = val;
        document.getElementById('next-btn').disabled = false;
    } else {
        document.getElementById('next-btn').disabled = true;
    }
}

function nextStep() {
    if (currentStep < currentQuestions.length - 1) {
        currentStep++;
        renderQuestion();
    } else {
        showLoading();
    }
}

function restartApp() {
    location.reload(); // Simple reload for clean state
}

// --- LOGIC & RESULTS ---

function showLoading() {
    document.getElementById('quiz-screen').classList.remove('active');
    document.getElementById('loading-screen').classList.add('active');

    setTimeout(() => {
        document.getElementById('loading-screen').classList.remove('active');
        document.getElementById('result-screen').classList.add('active');
        generateResults();
    }, 3000);
}

function generateResults() {
    if (userType === 'owner') generateOwnerResults();
    else if (userType === 'marketer') generateMarketerResults();
    else generateStartupResults();
}

// 1. OWNER LOGIC
function generateOwnerResults() {
    const revenue = parseFloat(answers['q2']) || 0;
    const margin = parseFloat(answers['q3']) || 0;
    const crm = answers['q4']; // CRM
    const salesProcess = answers['q5'];
    const retention = answers['q7'];
    const goal = answers['q10'];

    const profit = revenue * (margin / 100);
    const missedRevenue = (crm.includes('Yo\'q')) ? revenue * 0.3 : 0; // 30% missed without CRM

    // Metrics
    setMetric('Oylik Daromad', formatMoney(revenue));
    setMetric('Sof Foyda', formatMoney(profit), margin > 15 ? 'good' : 'bad');
    setMetric('Potensial Yo\'qotish', formatMoney(missedRevenue), 'bad');
    setMetric('Sales Health', crm.includes('Ha') ? 'A+' : 'C-', crm.includes('Ha') ? 'good' : 'bad');

    // Chart: Revenue vs Potential
    renderChart('bar', ['Hozirgi', 'Potensial (+Tizim)'], [revenue, revenue + missedRevenue + (revenue * 0.2)], 'Daromad Potensiali');

    // Deep Analysis
    let analysis = `
        <p><strong>Hurmatli Biznes Egasi:</strong> Sizning maqsadingiz: <u>${goal}</u>. Hozirgi holatda buni amalga oshirish formula orqali ko'rib chiqildi.</p>
        <p>📊 <strong>Kompaniya Holati:</strong> Sizning marjangiz <strong>${margin}%</strong>. ${margin < 15 ? "Bu xavfli zona. Operatsion xarajatlarni zudlik bilan optimizatsiya qilish kerak." : "Bu sog'lom ko'rsatkich."}</p>
        <p>⚠️ <strong>Asosiy Muammo:</strong> ${crm.includes('Yo\'q') ? "CRM tizimi yo'qligi sababli siz har oy kamida 30% mijozlarni yo'qotyapsiz. Bu shunchaki 'daftar' emas, bu yillik <strong>" + formatMoney(missedRevenue * 12) + "</strong> sof zarar degani." : "CRM borligi yaxshi, lekin uni jamoa to'liq ishlatayotganini tekshirish kerak."}</p>
        <p>🔄 <strong>Mijozlarni Saqlash:</strong> Retention (${retention}) ko'rsatkichi shuni anglatadiki, siz doimiy yangi mijoz izlashga majbursiz. LTV (Lifetime Value) ustida ishlash marketing xarajatini 40% ga qisqartiradi.</p>
        <p>🚀 <strong>Strategik Tavsiya:</strong> Agar siz ${goal} ga erishmoqchi bo'lsangiz, birinchi navbatda <em>sotuv bo'limini</em> raqamlashtiring. Xodimlarga emas, tizimga tayanadigan kompaniya quring.</p>
    `;

    setInsight(analysis);

    // Recommendations
    if (crm.includes('Yo\'q')) addRec('CRM (AmoCRM/Bitrix24) o\'rnatish - 1-raqamli vazifa', true);
    if (salesProcess.includes('Tartibsiz')) addRec('Sotuv skriptlari va reglamentlarni yozib chiqing', true);
    addRec('Mijozlar bazasi bilan ishlash (LTV oshirish) tizimini yarating');
    addRec('Moliya: P&L va Cashflow hisobotlarini haftalik nazoratga oling');
    addRec('Bozorni emas, raqobatchilarning "slabiy" tomonlarini o\'rganing');
}

// 2. MARKETER LOGIC
function generateMarketerResults() {
    const budget = parseFloat(answers['m2']) || 0;
    const cpl = parseFloat(answers['m3']) || 0;
    const roas = parseFloat(answers['m9']) || 0;
    const niche = answers['m1'];
    const retargeting = answers['m6'];
    const problem = answers['m10'];

    const leads = cpl > 0 ? Math.floor(budget / cpl) : 0;
    const estimatedSales = Math.floor(leads * 0.1); // 10% conversion assumption

    // Metrics
    setMetric('Byudjet', formatMoney(budget));
    setMetric('Lidlar soni', leads);
    setMetric('ROAS', roas + 'x', roas > 4 ? 'good' : 'bad');
    setMetric('CPR (Cost Per Result)', formatMoney(cpl));

    // Chart: ROAS Efficiency
    renderChart('doughnut', ['Ad Spend', 'Profit (ROAS)'], [budget, budget * roas], 'ROI Analysis');

    // Deep Analysis
    let analysis = `
        <p><strong>Marketolog Tahlili (${niche}):</strong></p>
        <p>🎯 <strong>Effektivlik:</strong> Sizning ROAS ko'rsatkichingiz <strong>${roas}x</strong>. ${roas < 3 ? "Bu past. Demak, har $1 xarajat $3 dan kam foyda olib kelyapti. Muammo offer yoki voronkada." : "Yaxshi natija. Endi masshtab (scaling) qilishda kreatiflarning 'yonib ketmasligini' (ad fatigue) nazorat qiling."}</p>
        <p>⚡ <strong>Og'riqli Nuqta:</strong> "${problem}". ${problem.includes('Lidlar sifatsiz') ? "Lid sifati pastligi targeting noto'g'ri ekanligidan emas, balki 'Offer' mijozning og'rig'iga urmayotganidan bo'ladi. Kvizingiz yoki 'Lead magnet'ingizni o'zgartiring." : "Byudjet yetmayotgan bo'lsa, unit-iqtisodni to'g'irlab, investor/rahbarga ROAS ni ko'rsating."}</p>
        <p>🔄 <strong>Qayta Aloqa:</strong> ${retargeting.includes('Yo\'q') ? "Eng katta xato — Retargeting yo'qligi. Siz saytga kirib sotib olmagan 95% odamni shunchaki 'sovg'a' qilyapsiz. Ularga 'bepul foydali narsa' yoki 'chegirma' bilan qayta reklama ko'rsating." : "Retargeting borligi ajoyib. Endi LAL (Look-alike) auditoriyalarni sinab ko'ring."}</p>
        <p>💡 <strong>AI Tavsiyasi:</strong> Faqat "Traffic Manager" bo'lib qolmang. Voronkaning har bir bosqichini (CTR -> CR -> Sales -> LTV) tahlil qiling.</p>
    `;

    setInsight(analysis);

    addRec('Retargeting kampaniyalarini zudlik bilan yoqing (warm audience)', true);
    if (roas < 3) addRec('Offerni va Kreativlarni butunlay o\'zgartiring (A/B Test)', true);
    addRec('Lidlarni "Malakali" (SQL) va "Oddiy" (MQL) ga ajrating');
    addRec('UGC (User Generated Content) formatidagi videolardan foydalaning');
    addRec('UTM teglar orqali qaysi reklama guruhi eng ko\'p pul keltirayotganini aniqlang');
}

// 3. STARTUP LOGIC
function generateStartupResults() {
    const burn = parseFloat(answers['s4']) || 0;
    const runway = answers['s5'];
    const stage = answers['s1'];
    const strongSide = answers['s2'];
    const growth = parseFloat(answers['s7']) || 0;

    // Metrics
    setMetric('Burn Rate', formatMoney(burn), 'bad');
    setMetric('Runway', runway, runway.includes('<') ? 'bad' : 'good');
    setMetric('Stage', stage);
    setMetric('Growth (MoM)', growth + '%', growth > 10 ? 'good' : 'bad');

    // Chart: Runway Projection
    const months = runway.includes('12') ? 12 : (runway.includes('6') ? 6 : 3);
    const dataPoints = Array.from({ length: months }, (_, i) => burn * (months - i));

    // Using a line chart for cash flow
    const ctx = document.getElementById('mainChart').getContext('2d');
    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({ length: months }, (_, i) => `Oy ${i + 1}`),
            datasets: [{
                label: 'Cash Flow Projection',
                data: dataPoints,
                borderColor: '#EF4444',
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' } }, x: { grid: { display: false } } }
        }
    });

    // Deep Analysis
    let analysis = `
        <p><strong>Startap Tahlili (Bosqich: ${stage}):</strong></p>
        <p>⏳ <strong>Yashash Qobiliyati (Runway):</strong> Sizda <strong>${runway}</strong> vaqt qoldi. ${runway.includes('<') ? "CRITICAL: Siz 'O'lim vodiysi' (Valley of Death) yoqasidasiz. Hozir o'sish haqida emas, yashab qolish haqida o'ylash kerak. Barcha keraksiz xarajatlarni kesing." : "Vaqtingiz bor, lekin xotirjam bo'lmang."}</p>
        <p>📈 <strong>O'sish Sur'ati:</strong> Sizning oylik o'sishingiz <strong>${growth}%</strong>. Investorlar uchun minimal qiziqish darajasi odatda 15-20% MoM hisoblanadi. Agar bundan kam bo'lsa, 'Product-Market Fit' hali topilmagan bo'lishi mumkin.</p>
        <p>💪 <strong>Kuchli tomon:</strong> ${strongSide}. Ajoyib, lekin startap muvaffaqiyati uchun bitta qanot yetmaydi. Agar ${strongSide} kuchli bo'lsa, demak, zaif tomoningizni yopish uchun 'Co-founder' yoki kuchli maslahatchi topishingiz shart.</p>
        <p>🚀 <strong>Yo'l Xaritasi:</strong> Asosiy fokus hozir 'Unit Economics' (LTV > CAC) ni ijobiy qilishga qaratilishi kerak. Shundagina investitsiya jalb qila olasiz.</p>
    `;

    setInsight(analysis);

    addRec('Unit Economics (LTV/CAC) ni hisoblab chiqing va ijobiy qiling', true);
    if (runway.includes('<')) addRec('Xarajatlarni optimizatsiya qiling yoki zudlik bilan bridge-round ko\'taring', true);
    addRec('MVP dan tezroq sales bosqichiga o\'ting - "Fake it till you make it"');
    addRec('Keyingi raund uchun pitch deck va moliyaviy modelni yangilang');
    addRec('Faqat "Network" effektiga tayanmang, tizimli sales kanallarini quring');
}

// --- HELPERS ---

function formatMoney(amount) {
    return '$' + amount.toLocaleString();
}

function setMetric(label, value, status = '') {
    const grid = document.getElementById('metrics-grid');
    grid.innerHTML += `
        <div class="metric-card">
            <div class="metric-label">${label}</div>
            <div class="metric-value ${status}">${value}</div>
        </div>
    `;
}

function setInsight(text) {
    document.getElementById('ai-insight-text').innerHTML = text;
}

function addRec(text, isHigh = false) {
    const list = document.getElementById('rec-list');
    list.innerHTML += `
        <div class="rec-item ${isHigh ? 'priority-high' : ''}">
            <i class="ri-${isHigh ? 'alarm-warning-fill' : 'lightbulb-line'}" style="margin-top:2px"></i>
            <div>${text}</div>
        </div>
    `;
}

function renderChart(type, labels, data, label) {
    const ctx = document.getElementById('mainChart').getContext('2d');
    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: type,
        data: {
            labels: labels,
            datasets: [{
                label: label,
                data: data,
                backgroundColor: ['#4F46E5', '#06B6D4'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { color: 'white' } }
            }
        }
    });
}
