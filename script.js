 // بانک ۳۰ سوال ریاضی هفتم و هوش


  const CORRECT_WORDS = [
    "🔥 دقیق و هوشمندانه! مثل تیزهوشانی‌ها.",
    "🎯 ایول! ماشین‌حساب مغزت روشن شد.",
    "⚡ بی‌نقص بود! سرعت و دقت عالی.",
    "🧠 ترکوندی! سوال بعدی رو آماده کن."
  ];

  const WRONG_WORDS = [
    "👀 حیف شد، نزدیک بود! راه‌حل رو ببین.",
    "🛡️ فدای سرت! تیزهوشان یعنی همین چالش‌ها.",
    "🧩 این سوال تله داشت! نکته‌اش رو یاد بگیر.",
    "💡 اشکال نداره، سوال بعدی جبران می‌کنی."
  ];

  let selectedAvatar = "🥷";
  let stageQuestions = [];
  let currentIndex = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let streak = 0;
  let maxStreak = 0;
  let score = 0;
  let playerName = "قهرمان";

  // مدیریت انتخاب آواتار با رویداد مستقیم
  document.getElementById("avatar-container").addEventListener("click", function(e) {
    if (e.target.classList.contains("avatar-btn")) {
      document.querySelectorAll(".avatar-btn").forEach(btn => btn.classList.remove("selected"));
      e.target.classList.add("selected");
      selectedAvatar = e.target.getAttribute("data-avatar");
    }
  });

  // کلیک روی دکمه شروع
  document.getElementById("start-btn").addEventListener("click", function() {
    const nameInput = document.getElementById("player-name").value.trim();
    if (nameInput) playerName = nameInput;

    // انتخاب ۱۵ سوال: ۵ تا اول متوسط، ۶ تا دوم سخت، ۴ تا سوم تیزهوشان
    const med = shuffle(QUESTION_BANK.filter(q => q.diff === "medium")).slice(0, 5);
    const hrd = shuffle(QUESTION_BANK.filter(q => q.diff === "hard")).slice(0, 6);
    const exp = shuffle(QUESTION_BANK.filter(q => q.diff === "expert")).slice(0, 4);

    stageQuestions = [...med, ...hrd, ...exp];
    currentIndex = 0;
    correctCount = 0;
    wrongCount = 0;
    streak = 0;
    maxStreak = 0;
    score = 0;

    showScreen("screen-quiz");
    loadQuestion();
  });

  function shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
  }

  function loadQuestion() {
    const q = stageQuestions[currentIndex];

    // به روز رسانی اطلاعات بالا
    document.getElementById("hud-progress").innerText = `${currentIndex + 1} / ۱۵`;
    document.getElementById("hud-correct").innerText = correctCount;
    document.getElementById("hud-wrong").innerText = wrongCount;
    document.getElementById("hud-streak").innerText = streak;
    document.getElementById("hud-score").innerText = score;

    const badge = document.getElementById("q-badge");
    if (q.diff === "medium") {
      badge.className = "badge badge-medium";
      badge.innerText = "سطح: متوسط • ۱۰ امتیاز";
    } else if (q.diff === "hard") {
      badge.className = "badge badge-hard";
      badge.innerText = "سطح: سخت • ۲۰ امتیاز";
    } else {
      badge.className = "badge badge-expert";
      badge.innerText = "سطح: 🔥 تیزهوشان • ۳۰ امتیاز";
    }

    document.getElementById("q-text").innerText = q.text;

    document.getElementById("reaction-box").style.display = "none";
    document.getElementById("reaction-box").className = "reaction-box";
    document.getElementById("solution-box").style.display = "none";

    const nextBtn = document.getElementById("next-btn");
    nextBtn.disabled = true;
    nextBtn.innerText = "سوال بعدی 🔒";

    const optContainer = document.getElementById("options-container");
    optContainer.innerHTML = "";

    const labels = ["الف", "ب", "ج", "د"];
    q.opts.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "opt-btn";
      btn.innerText = `${labels[idx]})  ${opt}`;
      btn.addEventListener("click", () => checkAnswer(idx));
      optContainer.appendChild(btn);
    });
  }

  function checkAnswer(chosenIdx) {
    const q = stageQuestions[currentIndex];
    const allBtns = document.querySelectorAll(".opt-btn");
    allBtns.forEach(b => b.disabled = true);

    const isCorrect = (chosenIdx === q.ans);
    const rBox = document.getElementById("reaction-box");

    if (isCorrect) {
      allBtns[chosenIdx].classList.add("correct");
      correctCount++;
      streak++;
      if (streak > maxStreak) maxStreak = streak;

      const bonus = streak > 1 ? (streak * 2) : 0;
      score += (q.score + bonus);

      rBox.innerText = CORRECT_WORDS[Math.floor(Math.random() * CORRECT_WORDS.length)] + (bonus > 0 ? ` (+${bonus} امتیاز زنجیره 🔥)` : "");
      rBox.className = "reaction-box reaction-correct";
    } else {
      allBtns[chosenIdx].classList.add("wrong");
      allBtns[q.ans].classList.add("correct");
      wrongCount++;
      streak = 0;

      rBox.innerText = WRONG_WORDS[Math.floor(Math.random() * WRONG_WORDS.length)];
      rBox.className = "reaction-box reaction-wrong";
    }

    rBox.style.display = "block";
    document.getElementById("solution-text").innerText = q.sol;
    document.getElementById("solution-box").style.display = "block";

    const nextBtn = document.getElementById("next-btn");
    nextBtn.disabled = false;
    nextBtn.innerText = (currentIndex === stageQuestions.length - 1) ? "مشاهده کارنامه نهایی 🏆" : "سوال بعدی ➔";

    document.getElementById("hud-correct").innerText = correctCount;
    document.getElementById("hud-wrong").innerText = wrongCount;
    document.getElementById("hud-streak").innerText = streak;
    document.getElementById("hud-score").innerText = score;
  }

  document.getElementById("next-btn").addEventListener("click", function() {
    currentIndex++;
    if (currentIndex < stageQuestions.length) {
      loadQuestion();
    } else {
      // پایان و نمایش کارنامه
      showScreen("screen-result");
      document.getElementById("res-greeting").innerText = `${selectedAvatar} آفرین ${playerName}! بازی تموم شد`;
      document.getElementById("res-score").innerText = `${score} امتیاز`;
      document.getElementById("res-correct").innerText = correctCount;
      document.getElementById("res-wrong").innerText = wrongCount;
      document.getElementById("res-max-streak").innerText = maxStreak;

      const acc = Math.round((correctCount / stageQuestions.length) * 100);
      document.getElementById("res-accuracy").innerText = `${acc}٪`;

      const rank = document.getElementById("res-rank");
      const trophy = document.getElementById("res-trophy");
      if (correctCount >= 13) {
        rank.innerText = "رتبه: استاد تیزهوشان 🌟🌟🌟";
        trophy.innerText = "👑";
      } else if (correctCount >= 9) {
        rank.innerText = "رتبه: متفکر ریاضی ⭐⭐";
        trophy.innerText = "🥈";
      } else if (correctCount >= 6) {
        rank.innerText = "رتبه: محاسبه‌گر پویا ⭐";
        trophy.innerText = "🥉";
      } else {
        rank.innerText = "رتبه: درحال تلاش و یادگیری 🌱";
        trophy.innerText = "🎖️";
      }
    }
  });

  document.getElementById("restart-btn").addEventListener("click", function() {
    showScreen("screen-login");
  });