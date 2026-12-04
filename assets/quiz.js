/* HKU MSc(CS) Written Test Course — Shared Interactive Quiz & Active Recall Engine */
(function () {
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  // 1. Active Recall Toggle Cards
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-recall-toggle]');
    if (!btn) return;
    const card = btn.closest('.recall-card');
    if (!card) return;
    const revealed = card.classList.toggle('revealed');
    btn.textContent = revealed ? '隐藏答案 (Hide)' : '先在脑中回想，再核对 (Reveal)';
  });

  // 2. Reusable HKU 5-Option MCQ Quiz Engine
  window.initHKUQuiz = function (containerId, config) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const questions = config.questions || [];
    const secondsPerQ = config.secondsPerQuestion || 108; // 45 min / 25 Q = 108s
    const totalSeconds = config.totalSeconds || questions.length * secondsPerQ;

    let answered = {};
    let timerId = null;
    let remaining = totalSeconds;
    let timerRunning = false;

    root.innerHTML = '';

    // Header with score + HKU pace timer
    const header = document.createElement('div');
    header.className = 'quiz-header';
    header.innerHTML =
      '<div><strong>HKU 实战节拍：</strong><span data-score>0 / ' + questions.length + '</span> 正确 · 共 ' + questions.length + ' 题</div>' +
      '<div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">' +
        '<span class="quiz-timer" data-timer>' + formatTime(remaining) + '</span>' +
        '<button type="button" class="btn secondary" data-timer-btn>开始限时 (' + Math.round(totalSeconds / 60) + ' min)</button>' +
        '<button type="button" class="btn secondary" data-reset-btn>重做本组</button>' +
      '</div>';
    root.appendChild(header);

    const listEl = document.createElement('div');
    root.appendChild(listEl);

    const summaryEl = document.createElement('div');
    summaryEl.className = 'quiz-summary';
    root.appendChild(summaryEl);

    const scoreEl = header.querySelector('[data-score]');
    const timerEl = header.querySelector('[data-timer]');
    const timerBtn = header.querySelector('[data-timer-btn]');
    const resetBtn = header.querySelector('[data-reset-btn]');

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      timerRunning = false;
    }

    function toggleTimer() {
      if (timerRunning) {
        stopTimer();
        timerBtn.textContent = '继续计时';
        return;
      }
      if (remaining <= 0) remaining = totalSeconds;
      timerRunning = true;
      timerBtn.textContent = '暂停计时';
      timerId = setInterval(function () {
        remaining -= 1;
        timerEl.textContent = formatTime(Math.max(0, remaining));
        if (remaining <= 0) {
          stopTimer();
          timerBtn.textContent = '时间到！';
          timerEl.textContent = '00:00';
        }
      }, 1000);
    }

    timerBtn.addEventListener('click', toggleTimer);

    function updateSummary() {
      const total = questions.length;
      const done = Object.keys(answered).length;
      const correct = Object.values(answered).filter(Boolean).length;
      scoreEl.textContent = correct + ' / ' + total;

      if (done === total) {
        stopTimer();
        const pct = Math.round((correct / total) * 100);
        const spent = totalSeconds - remaining;
        const paceMsg = spent > 0 ? '（用时 ' + formatTime(spent) + '）' : '';
        let verdict = '';
        if (pct >= 85) {
          verdict = '已达港大笔试目标线（≥85%）！可以把结果告诉我，我帮你记入 learning-record 并解锁下一课。';
        } else if (pct >= 60) {
          verdict = '基础框架已通，但仍有易错点。点击下方“只重做错题”巩固，或直接把错题号发给我拆解。';
        } else {
          verdict = '建议先回看上方“三步树状图法”，再重做一次；有任何一步卡壳直接问我。';
        }
        summaryEl.innerHTML =
          '<div><strong>本组得分：' + correct + ' / ' + total + '（' + pct + '%）' + paceMsg + '</strong></div>' +
          '<p style="margin:0.45rem 0 0.7rem;">' + verdict + '</p>' +
          (correct < total ? '<button type="button" class="btn" data-retry-missed>只重做错题</button>' : '');
        summaryEl.classList.add('show');

        const retryBtn = summaryEl.querySelector('[data-retry-missed]');
        if (retryBtn) {
          retryBtn.addEventListener('click', function () {
            const missedIndices = questions
              .map(function (_, idx) { return idx; })
              .filter(function (idx) { return answered[idx] === false; });
            renderQuestions(missedIndices);
          });
        }
      }
    }

    function renderQuestions(indices) {
      listEl.innerHTML = '';
      summaryEl.classList.remove('show');
      const activeIndices = indices || questions.map(function (_, i) { return i; });
      if (!indices) {
        answered = {};
        remaining = totalSeconds;
        stopTimer();
        timerEl.textContent = formatTime(remaining);
        timerBtn.textContent = '开始限时 (' + Math.round(totalSeconds / 60) + ' min)';
        scoreEl.textContent = '0 / ' + questions.length;
      } else {
        activeIndices.forEach(function (i) { delete answered[i]; });
      }

      const letters = ['A', 'B', 'C', 'D', 'E'];

      activeIndices.forEach(function (qIdx) {
        const q = questions[qIdx];
        const card = document.createElement('div');
        card.className = 'quiz-card';

        const qnum = document.createElement('div');
        qnum.className = 'quiz-qnum';
        qnum.textContent = 'Question ' + (qIdx + 1) + (q.tag ? ' · ' + q.tag : '');
        card.appendChild(qnum);

        const stem = document.createElement('div');
        stem.className = 'quiz-stem';
        stem.innerHTML = q.stem;
        card.appendChild(stem);

        const optsWrap = document.createElement('div');
        optsWrap.className = 'quiz-options';

        const fb = document.createElement('div');
        fb.className = 'quiz-feedback';

        q.options.forEach(function (optText, optIdx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'quiz-opt';
          btn.innerHTML = '<span class="quiz-letter">' + letters[optIdx] + '.</span><span>' + optText + '</span>';
          btn.addEventListener('click', function () {
            if (answered[qIdx] !== undefined) return;
            const isRight = optIdx === q.answer;
            answered[qIdx] = isRight;

            const allBtns = optsWrap.querySelectorAll('.quiz-opt');
            allBtns.forEach(function (b, idx) {
              b.disabled = true;
              if (idx === q.answer) b.classList.add('correct');
              else if (idx === optIdx && !isRight) b.classList.add('wrong');
            });

            fb.className = 'quiz-feedback show ' + (isRight ? 'ok' : 'err');
            fb.innerHTML =
              '<strong>' + (isRight ? '✓ 正确' : '✗ 选错了（正确答案：' + letters[q.answer] + '）') + '</strong><br>' +
              q.explanation +
              (q.citation ? ' <a href="' + q.citation.url + '" target="_blank" rel="noopener">[' + q.citation.label + ']</a>' : '');
            updateSummary();
          });
          optsWrap.appendChild(btn);
        });

        card.appendChild(optsWrap);
        card.appendChild(fb);
        listEl.appendChild(card);
      });
    }

    resetBtn.addEventListener('click', function () { renderQuestions(null); });
    renderQuestions(null);
  };
})();
