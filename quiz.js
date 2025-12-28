// ====== أسئلة الاختبار ======
const questions = [
  {
    q: "وصلك إيميل يقول: (اربح آيفون) ويطلب منك تدخل كلمة المرور… هذا غالبًا؟",
    a: ["تحديث رسمي", "Phishing (تصيّد)", "Backup", "جدار حماية"],
    correct: 1
  },
  {
    q: "أفضل طريقة لتقوية كلمة المرور هي:",
    a: ["12345678", "نفس كلمة السر لكل الحسابات", "طويلة + رموز + أرقام + حروف", "اسمك وتاريخ ميلادك"],
    correct: 2
  },
  {
    q: "التفعيل الذي يضيف طبقة حماية حتى لو انسرقت كلمة السر هو:",
    a: ["VPN", "2FA التحقق الثنائي", "Wi-Fi مفتوح", "إيقاف التحديثات"],
    correct: 1
  },
  {
    q: "Social Engineering يعني:",
    a: ["فيروسات", "خداع نفسي لإقناعك تعطي معلومات", "تحديثات النظام", "تشفير الملفات"],
    correct: 1
  },
  {
    q: "أكثر خطوة بسيطة تحمي جهازك من ثغرات كثيرة:",
    a: ["تأجيل التحديثات دائمًا", "تثبيت أي برنامج", "تحديث النظام والبرامج", "فتح الروابط بسرعة"],
    correct: 2
  }
];

// ====== عناصر الصفحة ======
const qCounter = document.getElementById("qCounter");
const scoreLive = document.getElementById("scoreLive");
const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answersBox");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const resultCard = document.getElementById("resultCard");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const restartBtn = document.getElementById("restartBtn");

// ====== متغيرات ======
let index = 0;
let score = 0;
let chosen = new Array(questions.length).fill(null);

// ====== عرض سؤال ======
function renderQuestion() {
  const item = questions[index];

  qCounter.textContent = `سؤال ${index + 1} من ${questions.length}`;
  scoreLive.textContent = `النتيجة: ${score}`;
  questionText.textContent = item.q;

  answersBox.innerHTML = "";

  item.a.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer-btn";
    btn.textContent = ans;

    // لو كان المستخدم اختار سابقًا نفس الخيار، نظهره محدد
    if (chosen[index] === i) btn.classList.add("selected");

    btn.addEventListener("click", () => selectAnswer(i));
    answersBox.appendChild(btn);
  });

  prevBtn.disabled = index === 0;
  nextBtn.textContent = (index === questions.length - 1) ? "إنهاء" : "التالي";
}

// ====== اختيار إجابة ======
function selectAnswer(i) {
  const item = questions[index];

  // إذا كان فيه اختيار سابق، نخصم/نضيف حسب الحالة
  if (chosen[index] !== null) {
    const wasCorrect = chosen[index] === item.correct;
    if (wasCorrect) score -= 1;
  }

  chosen[index] = i;

  const isCorrect = i === item.correct;
  if (isCorrect) score += 1;

  // تحديث الستايل للأزرار
  [...answersBox.children].forEach((b, idx) => {
    b.classList.toggle("selected", idx === i);
    b.classList.remove("correct", "wrong");
  });

  // نوضح للمستخدم صح/خطأ فورًا
  const clickedBtn = answersBox.children[i];
  clickedBtn.classList.add(isCorrect ? "correct" : "wrong");

  scoreLive.textContent = `النتيجة: ${score}`;
}

// ====== التالي/السابق ======
prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  // لو ما اختار إجابة
  if (chosen[index] === null) {
    alert("اختر إجابة أولًا 🙂");
    return;
  }

  // آخر سؤال => عرض النتيجة
  if (index === questions.length - 1) {
    showResult();
  } else {
    index++;
    renderQuestion();
  }
});

// ====== النتيجة ======
function showResult() {
  document.querySelector(".quiz-card").style.display = "none";
  resultCard.style.display = "block";

  resultTitle.textContent = `نتيجتك: ${score} / ${questions.length}`;

  if (score === 5) {
    resultText.textContent = "ممتاز جدًا 🔥 واضح أنك واعي سيبرانيًا. استمر!";
  } else if (score >= 3) {
    resultText.textContent = "جيد 👌 عندك أساس قوي… راجع النصائح وبتصير أقوى.";
  } else {
    resultText.textContent = "لا تقلق 😄 هذا سبب وجود الموقع! راجع قسم النصائح وجرّب مرة ثانية.";
  }
}

// ====== إعادة الاختبار ======
restartBtn.addEventListener("click", () => {
  index = 0;
  score = 0;
  chosen = new Array(questions.length).fill(null);

  resultCard.style.display = "none";
  document.querySelector(".quiz-card").style.display = "block";
  renderQuestion();
});

// تشغيل أول سؤال
renderQuestion();