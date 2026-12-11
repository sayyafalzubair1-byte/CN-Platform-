// تفعيل الوضع الليلي أو النهاري المحفوظ وتشغيل وظائف الصفحة تلقائياً
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('cn-theme') || 'dark';
    applyTheme(savedTheme);

    if (document.getElementById('lectures-list')) {
        loadLectures();
    }

    if (document.getElementById('auto-quiz-container')) {
        renderAutoQuiz();
    }
});

function applyTheme(theme) {
    const body = document.body;
    const darkBtn = document.getElementById('btn-dark');
    const lightBtn = document.getElementById('btn-light');

    if (theme === 'light') {
        body.classList.add('light-mode');
        if (lightBtn) lightBtn.classList.add('active');
        if (darkBtn) darkBtn.classList.remove('active');
    } else {
        body.classList.remove('light-mode');
        if (darkBtn) darkBtn.classList.add('active');
        if (lightBtn) lightBtn.classList.remove('active');
    }
    localStorage.setItem('cn-theme', theme);
}

// بيانات المحاضرات (1 إلى 7 فردية، و 8 + 9 مدمجة في بطاقة واحدة)
const lecturesData = {
    en: [
        { num: "1", title: "Lecture 1: Introduction to Computer Networks", file: "pdfs/en/Lecture1.pdf" },
        { num: "2", title: "Lecture 2: OSI & TCP/IP Reference Models", file: "pdfs/en/Lecture2.pdf" },
        { num: "3", title: "Lecture 3: Physical Layer & Transmission Media", file: "pdfs/en/Lecture3.pdf" },
        { num: "4", title: "Lecture 4: Data Link Layer & Switching", file: "pdfs/en/Lecture4.pdf" },
        { num: "5", title: "Lecture 5: Network Layer & IP Addressing", file: "pdfs/en/Lecture5.pdf" },
        { num: "6", title: "Lecture 6: Routing Algorithms & Protocols", file: "pdfs/en/Lecture6.pdf" },
        { num: "7", title: "Lecture 7: Transport Layer (TCP & UDP)", file: "pdfs/en/Lecture7.pdf" },
        { num: "8 - 9", title: "Lectures 8 & 9: Application Layer & Network Security (Combined)", file: "pdfs/en/Lecture8-9.pdf" }
    ],
    ar: [
        { num: "1", title: "المحاضرة الأولى: مقدمة في شبكات الحاسوب", file: "pdfs/ar/Lecture1.pdf" },
        { num: "2", title: "المحاضرة الثانية: نماذج OSI و TCP/IP", file: "pdfs/ar/Lecture2.pdf" },
        { num: "3", title: "المحاضرة الثالثة: الطبقة الفيزيائية ووسائط النقل", file: "pdfs/ar/Lecture3.pdf" },
        { num: "4", title: "المحاضرة الرابعة: طبقة ربط البيانات والتبديل", file: "pdfs/ar/Lecture4.pdf" },
        { num: "5", title: "المحاضرة الخامسة: طبقة الشبكة وعنونة IP", file: "pdfs/ar/Lecture5.pdf" },
        { num: "6", title: "المحاضرة السادسة: خوارزميات وبروتوكولات التوجيه", file: "pdfs/ar/Lecture6.pdf" },
        { num: "7", title: "المحاضرة السابعة: طبقة النقل (TCP و UDP)", file: "pdfs/ar/Lecture7.pdf" },
        { num: "8 - 9", title: "المحاضرة الثامنة والتاسعة: طبقة التطبيقات وأمن الشبكات (مجموعة)", file: "pdfs/ar/Lecture8-9.pdf" }
    ]
};

function loadLectures() {
    const params = new URLSearchParams(window.location.search);
    const lang = params.get('lang') || 'en';
    const container = document.getElementById('lectures-list');
    const titleEl = document.getElementById('page-heading');

    titleEl.textContent = lang === 'ar' ? 'المحاضرات العربية (PDF)' : 'Original Lectures (English PDF)';

    const list = lecturesData[lang] || lecturesData.en;
    container.innerHTML = list.map((lec) => `
        <a href="${lec.file}" target="_blank" class="action-item">
            <div class="item-left">
                <div class="item-icon-box"><i class="fa-solid fa-file-pdf" style="color:#ef4444;"></i></div>
                <div class="item-text">
                    <span class="item-title-ar">${lec.title}</span>
                    <span class="item-title-en">Lecture #${lec.num} – Click to open PDF</span>
                </div>
            </div>
            <i class="fa-solid fa-download item-arrow"></i>
        </a>
    `).join('');
}

// ==========================================
// بنك الأسئلة المتجدد (20 خيارات + 10 مباشر -> يختار 10 + 5 عشوائياً)
// ==========================================
const mcqBank = [
    { q: "كم عدد الطبقات في نموذج OSI المرجعي؟", options: ["4 طبقات", "7 طبقات", "5 طبقات", "6 طبقات"], answer: 1 },
    { q: "أي بروتوكول يُستخدم لتحويل أسماء النطاقات (Domain Names) إلى عناوين IP؟", options: ["DHCP", "HTTP", "DNS", "FTP"], answer: 2 },
    { q: "في أي طبقة يعمل جهاز الموجه (Router)؟", options: ["طبقة الشبكة (Network)", "الطبقة الفيزيائية (Physical)", "طبقة التطبيقات (Application)", "طبقة الجلسة (Session)"], answer: 0 },
    { q: "أي بروتوكول في طبقة النقل يضمن وصول البيانات بالترتيب وبدون فقدان؟", options: ["UDP", "IP", "TCP", "ICMP"], answer: 2 },
    { q: "كم يبلغ طول عنوان IPv4 بالبت (Bits)؟", options: ["128 بت", "64 بت", "32 بت", "48 بت"], answer: 2 },
    { q: "في أي طبقة يعمل جهاز المبدل (Switch) بالاعتماد على عناوين MAC؟", options: ["طبقة ربط البيانات (Data Link)", "طبقة النقل (Transport)", "طبقة العرض (Presentation)", "طبقة الشبكة (Network)"], answer: 0 },
    { q: "أي بروتوكول يُستخدم لتوزيع عناوين IP تلقائياً على الأجهزة في الشبكة؟", options: ["ARP", "DHCP", "SMTP", "SNMP"], answer: 1 },
    { q: "ما هو المنفذ (Port) الافتراضي لبروتوكول HTTP؟", options: ["21", "25", "443", "80"], answer: 3 },
    { q: "أي من الطوبولوجيات (Topologies) التالية تربط كل جهاز بجهاز مركزي (Switch/Hub)؟", options: ["Bus Topology", "Ring Topology", "Star Topology", "Mesh Topology"], answer: 2 },
    { q: "أي بروتوكول يُستخدم لفحص الاتصال بين جهازين عبر إرسال رسائل Echo Request؟", options: ["ICMP (Ping)", "SSH", "Telnet", "POP3"], answer: 0 },
    { q: "ما هو المنفذ (Port) الافتراضي لبروتوكول HTTPS؟", options: ["80", "443", "22", "53"], answer: 1 },
    { q: "أي بروتوكول يُستخدم لإرسال رسائل البريد الإلكتروني؟", options: ["POP3", "IMAP", "SMTP", "FTP"], answer: 2 },
    { q: "أي طبقة في نموذج OSI مسؤولة عن التشفير والضغط؟", options: ["طبقة العرض (Presentation)", "طبقة النقل (Transport)", "طبقة الشبكة (Network)", "الطبقة الفيزيائية (Physical)"], answer: 0 },
    { q: "ما نوع الإرسال الذي يوجّه الرسالة إلى جميع الأجهزة في الشبكة المحلية؟", options: ["Unicast", "Multicast", "Broadcast", "Anycast"], answer: 2 },
    { q: "أي بروتوكول يُستخدم لنقل الملفات بين الأجهزة؟", options: ["DNS", "FTP", "DHCP", "ARP"], answer: 1 },
    { q: "ما هو قناع الشبكة الافتراضي (Subnet Mask) لعنوان من الفئة Class C؟", options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.252"], answer: 2 },
    { q: "أي من الخيارات التالية يُعد بروتوكولاً عديم الاتصال (Connectionless)؟", options: ["TCP", "UDP", "SSH", "SFTP"], answer: 1 },
    { q: "في أي طبقة تعمل كابلات الشبكة والإشارات الكهربائية/الضوئية؟", options: ["الطبقة الفيزيائية (Physical)", "طبقة ربط البيانات (Data Link)", "طبقة الشبكة (Network)", "طبقة الجلسة (Session)"], answer: 0 },
    { q: "أي بروتوكول يُستخدم للاتصال الآمن عن بُعد بسطر الأوامر؟", options: ["Telnet", "SSH", "TFTP", "RIP"], answer: 1 },
    { q: "ما اسم العنوان المنطقي الذي يحدد الجهاز والشبكة في طبقة الشبكة؟", options: ["MAC Address", "IP Address", "Port Number", "WWN"], answer: 1 }
];

const directBank = [
    { q: "اكتب اختصار البروتوكول المسؤول عن تصفح مواقع الويب بشكل آمن ومشفر:", accepted: ["https"], display: "HTTPS" },
    { q: "كم يبلغ طول عنوان IPv6 بالبت (اكتب الرقم فقط):", accepted: ["128", "128 بت", "128 bit"], display: "128" },
    { q: "ما اسم الوحدة البيانية (PDU) في طبقة الشبكة (Network Layer)؟", accepted: ["packet", "packets", "حزمة", "الحزمة"], display: "Packet (حزمة)" },
    { q: "ما اسم البروتوكول الذي يربط عنوان IP بعنوان MAC داخل الشبكة المحلية؟", accepted: ["arp"], display: "ARP" },
    { q: "ما هو الاختصار الذي يرمز إلى عنوان الجهاز الفيزيائي المحروق على بطاقة الشبكة؟", accepted: ["mac", "mac address"], display: "MAC" },
    { q: "ما هو المنفذ (Port) الافتراضي لبروتوكول SSH؟", accepted: ["22"], display: "22" },
    { q: "ما اسم الوحدة البيانية (PDU) في طبقة ربط البيانات (Data Link Layer)؟", accepted: ["frame", "frames", "إطار", "الإطار"], display: "Frame (إطار)" },
    { q: "ما هو المنفذ (Port) الافتراضي لبروتوكول DNS؟", accepted: ["53"], display: "53" },
    { q: "اكتب اختصار بروتوكول التوجيه الداخلي (Open Shortest Path First):", accepted: ["ospf"], display: "OSPF" },
    { q: "ما هو عنوان Loopback المحلي الأشهر في IPv4؟", accepted: ["127.0.0.1"], display: "127.0.0.1" }
];

let currentMcqSet = [];
let currentDirectSet = [];

function pickRandomItems(arr, count) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
}

function renderAutoQuiz() {
    const container = document.getElementById('auto-quiz-container');
    const resultBox = document.getElementById('quiz-result');
    if (resultBox) resultBox.style.display = 'none';

    currentMcqSet = pickRandomItems(mcqBank, 10);
    currentDirectSet = pickRandomItems(directBank, 5);

    let html = `<h3 class="quiz-section-title"><i class="fa-solid fa-circle-dot"></i> القسم الأول: أسئلة الاختيار من متعدد (10 أسئلة)</h3>`;

    currentMcqSet.forEach((item, idx) => {
        html += `
        <div class="action-item quiz-box" id="mcq-box-${idx}">
            <strong>${idx + 1}. ${item.q}</strong>
            ${item.options.map((opt, optIdx) => `
                <label><input type="radio" name="mcq_${idx}" value="${optIdx}"> ${opt}</label>
            `).join('')}
            <div class="feedback-text" id="mcq-fb-${idx}"></div>
        </div>`;
    });

    html += `<h3 class="quiz-section-title" style="margin-top: 25px;"><i class="fa-solid fa-pen-to-square"></i> القسم الثاني: الأسئلة المباشرة (5 أسئلة)</h3>`;

    currentDirectSet.forEach((item, idx) => {
        html += `
        <div class="action-item quiz-box" id="dir-box-${idx}">
            <strong>${idx + 11}. ${item.q}</strong>
            <input type="text" class="direct-input" id="dir-input-${idx}" placeholder="اكتب إجابتك هنا...">
            <div class="feedback-text" id="dir-fb-${idx}"></div>
        </div>`;
    });

    container.innerHTML = html;
}

function gradeFullQuiz() {
    let score = 0;
    const total = currentMcqSet.length + currentDirectSet.length;

    currentMcqSet.forEach((item, idx) => {
        const selected = document.querySelector(`input[name="mcq_${idx}"]:checked`);
        const fb = document.getElementById(`mcq-fb-${idx}`);
        fb.style.display = 'block';

        if (selected && parseInt(selected.value) === item.answer) {
            score++;
            fb.className = 'feedback-text correct-ans';
            fb.textContent = '✔ إجابة صحيحة';
        } else {
            fb.className = 'feedback-text wrong-ans';
            fb.textContent = `✖ إجابة خاطئة — الإجابة الصحيحة: ${item.options[item.answer]}`;
        }
    });

    currentDirectSet.forEach((item, idx) => {
        const userVal = document.getElementById(`dir-input-${idx}`).value.trim().toLowerCase();
        const fb = document.getElementById(`dir-fb-${idx}`);
        fb.style.display = 'block';

        if (item.accepted.includes(userVal)) {
            score++;
            fb.className = 'feedback-text correct-ans';
            fb.textContent = '✔ إجابة صحيحة';
        } else {
            fb.className = 'feedback-text wrong-ans';
            fb.textContent = `✖ إجابة خاطئة — الإجابة الصحيحة: ${item.display}`;
        }
    });

    const resultBox = document.getElementById('quiz-result');
    resultBox.style.display = 'block';
    resultBox.innerHTML = `نتيجتك النهائية هي: <strong>${score} من ${total}</strong>`;
    resultBox.scrollIntoView({ behavior: 'smooth' });
}
