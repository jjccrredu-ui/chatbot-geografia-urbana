const state = {
  sessionId: `geo-${Math.random().toString(36).slice(2, 10)}`,
  selectedUnitId: null,
  expandedUnitId: "tema-1",
  glossary: [],
  units: [],
  quizCorrect: 0,
  quizTotal: 0,
  forceOffline: false,
  isBusy: false,
  health: null,
};

const elements = {
  sidebar: document.getElementById("sidebar"),
  sidebarBackdrop: document.getElementById("sidebar-backdrop"),
  openSidebarBtn: document.getElementById("open-sidebar-btn"),
  closeSidebarBtn: document.getElementById("close-sidebar-btn"),
  unitsList: document.getElementById("units-list"),
  messagesViewport: document.getElementById("messages-viewport"),
  messagesList: document.getElementById("messages-list"),
  welcomeCard: document.getElementById("welcome-card"),
  composerForm: document.getElementById("composer-form"),
  chatInput: document.getElementById("chat-input"),
  sendBtn: document.getElementById("send-btn"),
  newChatBtn: document.getElementById("new-chat-btn"),
  quizBtn: document.getElementById("quiz-btn"),
  glossaryBtn: document.getElementById("glossary-btn"),
  openSettingsBtn: document.getElementById("open-settings-btn"),
  modePill: document.getElementById("mode-pill"),
  modeLabel: document.getElementById("mode-label"),
  quizScore: document.getElementById("quiz-score"),
  quizModal: document.getElementById("quiz-modal"),
  quizTopicSelect: document.getElementById("quiz-topic-select"),
  quizCountGroup: document.getElementById("quiz-count-group"),
  quizFormatGroup: document.getElementById("quiz-format-group"),
  quizHintsCheckbox: document.getElementById("quiz-hints-checkbox"),
  startQuizSessionBtn: document.getElementById("start-quiz-session-btn"),
  quizReconfigBtn: document.getElementById("quiz-reconfig-btn"),
  quizStudioSource: document.getElementById("quiz-studio-source"),
  quizSetupView: document.getElementById("quiz-setup-view"),
  quizActiveView: document.getElementById("quiz-active-view"),
  quizResultsView: document.getElementById("quiz-results-view"),
  quizProgressText: document.getElementById("quiz-progress-text"),
  quizStreakChip: document.getElementById("quiz-streak-chip"),
  quizCorrectChip: document.getElementById("quiz-correct-chip"),
  quizTimerChip: document.getElementById("quiz-timer-chip"),
  quizProgressFill: document.getElementById("quiz-progress-fill"),
  quizStage: document.getElementById("quiz-stage"),
  glossaryModal: document.getElementById("glossary-modal"),
  glossarySearch: document.getElementById("glossary-search"),
  glossaryList: document.getElementById("glossary-list"),
  settingsModal: document.getElementById("settings-modal"),
  serverStatusInfo: document.getElementById("server-status-info"),
  apiKeyInput: document.getElementById("api-key-input"),
  forceOfflineCheckbox: document.getElementById("force-offline-checkbox"),
  saveSettingsBtn: document.getElementById("save-settings-btn"),
  clearKeyBtn: document.getElementById("clear-key-btn"),
};

function getSessionApiKey() {
  return sessionStorage.getItem("geourbana_api_key") || "";
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatInlineMarkdown(escapedText) {
  return escapedText
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

/**
 * Convierte un subconjunto seguro de Markdown académico en HTML estructurado.
 */
function renderSafeMarkdown(markdown) {
  const lines = escapeHtml(markdown || "").split(/\r?\n/);
  const html = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      html.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      html.push("</ol>");
      inOl = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeLists();
      continue;
    }

    if (line === "---") {
      closeLists();
      html.push("<hr />");
      continue;
    }

    if (line.startsWith("### ")) {
      closeLists();
      html.push(`<h3>${formatInlineMarkdown(line.slice(4))}</h3>`);
      continue;
    }

    if (line.startsWith("#### ")) {
      closeLists();
      html.push(`<h4>${formatInlineMarkdown(line.slice(5))}</h4>`);
      continue;
    }

    if (line.startsWith("&gt; ")) {
      closeLists();
      html.push(`<blockquote>${formatInlineMarkdown(line.slice(5))}</blockquote>`);
      continue;
    }

    const ulMatch = line.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      if (inOl) {
        html.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        html.push("<ul>");
        inUl = true;
      }
      html.push(`<li>${formatInlineMarkdown(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (inUl) {
        html.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        html.push("<ol>");
        inOl = true;
      }
      html.push(`<li>${formatInlineMarkdown(olMatch[1])}</li>`);
      continue;
    }

    closeLists();
    html.push(`<p>${formatInlineMarkdown(line)}</p>`);
  }

  closeLists();
  return html.join("\n");
}

function scrollToBottom() {
  elements.messagesViewport.scrollTop = elements.messagesViewport.scrollHeight;
}

function toggleSidebar(open) {
  elements.sidebar.classList.toggle("is-open", open);
  elements.sidebarBackdrop.hidden = !open;
}

function updateModeIndicator(lastUsedMode = null) {
  const hasKey = Boolean(getSessionApiKey() || state.health?.env_api_key_configured);
  const usingGemini = !state.forceOffline && hasKey && lastUsedMode !== "offline";

  elements.modePill.classList.toggle("is-gemini", usingGemini);
  elements.modePill.classList.toggle("is-offline", !usingGemini);
  elements.modeLabel.textContent = usingGemini
    ? "Gemini 4 Hydrogen"
    : "Modo Académico Offline";
}

function appendUserMessage(text) {
  elements.welcomeCard.hidden = true;
  const row = document.createElement("div");
  row.className = "msg-row is-user";
  row.innerHTML = `<div class="msg-bubble">${escapeHtml(text).replace(/\n/g, "<br>")}</div>`;
  elements.messagesList.appendChild(row);
  scrollToBottom();
}

function appendTypingIndicator() {
  const row = document.createElement("div");
  row.className = "msg-row is-assistant";
  row.id = "typing-row";
  row.innerHTML = `
    <div class="msg-bubble">
      <div class="typing-dots" aria-label="Escribiendo respuesta">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  elements.messagesList.appendChild(row);
  scrollToBottom();
}

function removeTypingIndicator() {
  const row = document.getElementById("typing-row");
  if (row) row.remove();
}

function appendAssistantMessage(data) {
  const row = document.createElement("div");
  row.className = "msg-row is-assistant";

  const isOffline = data.mode !== "gemini";
  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";
  bubble.innerHTML = renderSafeMarkdown(data.reply || "");

  const meta = document.createElement("div");
  meta.className = "msg-meta";
  const tag = document.createElement("span");
  tag.className = `source-tag ${isOffline ? "is-offline" : ""}`;
  tag.textContent = data.model || (isOffline ? "Motor Académico Offline" : "Gemini 4 Hydrogen");
  meta.appendChild(tag);

  if (data.fallback_reason) {
    const note = document.createElement("span");
    note.textContent = data.fallback_reason;
    meta.appendChild(note);
  }

  row.appendChild(bubble);
  row.appendChild(meta);

  if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
    const followups = document.createElement("div");
    followups.className = "followup-row";
    for (const suggestion of data.suggestions) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "followup-btn";
      btn.textContent = suggestion;
      btn.addEventListener("click", () => {
        if (/cuestionario|tipo test|pregunta de examen/i.test(suggestion)) {
          requestQuiz(state.selectedUnitId);
        } else {
          sendMessage(suggestion);
        }
      });
      followups.appendChild(btn);
    }
    row.appendChild(followups);
  }

  elements.messagesList.appendChild(row);
  updateModeIndicator(data.mode);
  scrollToBottom();
}

const quizStudio = {
  count: 5,
  onlyMultipleChoice: false,
  hintsEnabled: true,
  questions: [],
  currentIndex: 0,
  results: [],
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  startTimeMs: 0,
  timerHandle: null,
  awaitingNext: false,
};

function formatDuration(ms) {
  const secs = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function stopQuizTimer() {
  if (quizStudio.timerHandle) {
    clearInterval(quizStudio.timerHandle);
    quizStudio.timerHandle = null;
  }
}

function startQuizTimer() {
  stopQuizTimer();
  quizStudio.startTimeMs = Date.now();
  elements.quizTimerChip.textContent = "⏱ 00:00";
  quizStudio.timerHandle = setInterval(() => {
    elements.quizTimerChip.textContent = `⏱ ${formatDuration(Date.now() - quizStudio.startTimeMs)}`;
  }, 1000);
}

function populateQuizTopicSelect() {
  if (!elements.quizTopicSelect) return;
  const current = elements.quizTopicSelect.value;
  elements.quizTopicSelect.innerHTML = `<option value="">Todo el programa (Temas 1 al 8)</option>`;
  for (const u of state.units) {
    const opt = document.createElement("option");
    opt.value = u.id;
    opt.textContent = u.title;
    elements.quizTopicSelect.appendChild(opt);
  }
  if (current) elements.quizTopicSelect.value = current;
}

function showQuizSetup(preselectedTopicId = null) {
  stopQuizTimer();
  populateQuizTopicSelect();
  if (preselectedTopicId !== null) {
    elements.quizTopicSelect.value = preselectedTopicId || "";
  }
  elements.quizSetupView.hidden = false;
  elements.quizActiveView.hidden = true;
  elements.quizResultsView.hidden = true;
  elements.quizReconfigBtn.hidden = true;
  elements.quizStudioSource.hidden = true;
  openModal("quiz-modal");
}

function renderInteractiveQuestionBody(quiz, container, onAnswered, options = {}) {
  const qType = quiz.type || "multiple_choice";
  const allowHints = options.allowHints !== false;

  const topicEl = document.createElement("div");
  topicEl.className = "quiz-topic";
  const typeNames = {
    multiple_choice: "Opción múltiple",
    true_false: "Verdadero / Falso",
    matching: "Emparejar conceptos",
  };
  topicEl.innerHTML = `${escapeHtml(quiz.topic || "Geografía Urbana")} <span class="quiz-type-pill">${typeNames[qType] || "Pregunta"}</span>`;

  const questionEl = document.createElement("p");
  questionEl.className = "quiz-question";
  questionEl.textContent = quiz.question;

  const interactiveArea = document.createElement("div");
  const hintBox = document.createElement("div");
  hintBox.className = "hint-box";
  hintBox.hidden = true;
  hintBox.textContent = `💡 Pista: ${quiz.hint || "Relaciona la pregunta con los autores y conceptos clave del tema."}`;

  const feedbackEl = document.createElement("div");
  feedbackEl.className = "quiz-feedback";
  feedbackEl.hidden = true;

  let answered = false;

  const finalizeAnswer = (isCorrect, userSummary = "") => {
    if (answered) return;
    answered = true;
    if (hintToggleBtn) hintToggleBtn.disabled = true;

    state.quizTotal += 1;
    if (isCorrect) state.quizCorrect += 1;
    elements.quizScore.textContent = `${state.quizCorrect}/${state.quizTotal}`;

    feedbackEl.innerHTML = `
      <strong>${isCorrect ? "✓ ¡Correcto!" : "✗ Respuesta incorrecta."}</strong>
      ${escapeHtml(quiz.explanation || "")}
      <div class="quiz-footer">
        <span class="quiz-author">Referencia: ${escapeHtml(quiz.author_ref || "Temario del curso")}</span>
        <div class="quiz-header-actions">
          <button type="button" class="text-link-btn ask-tutor-quiz-btn">💬 Preguntar al tutor</button>
        </div>
      </div>
    `;
    feedbackEl.hidden = false;

    const askBtn = feedbackEl.querySelector(".ask-tutor-quiz-btn");
    if (askBtn) {
      askBtn.addEventListener("click", () => {
        closeModal("quiz-modal");
        stopQuizTimer();
        const prompt = `Estaba resolviendo esta pregunta del ${quiz.topic}: "${quiz.question}". ${
          isCorrect ? "La acerté, pero quiero profundizar más en por qué es así." : "Fallé y necesito que me expliques el concepto paso a paso."
        }`;
        sendMessage(prompt, quiz.topic_id || null);
      });
    }

    onAnswered(isCorrect, feedbackEl, userSummary);
  };

  if (qType === "true_false") {
    const tfGrid = document.createElement("div");
    tfGrid.className = "tf-grid";
    const choices = [
      { label: "✓ Verdadero", value: true },
      { label: "✗ Falso", value: false },
    ];
    const tfBtns = [];
    choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option tf-option";
      btn.textContent = choice.label;
      btn.addEventListener("click", () => {
        tfBtns.forEach((b) => { b.disabled = true; });
        const isCorrect = choice.value === Boolean(quiz.correct_bool);
        btn.classList.add(isCorrect ? "is-correct" : "is-wrong");
        if (!isCorrect) {
          const rightBtn = tfBtns[quiz.correct_bool ? 0 : 1];
          if (rightBtn) rightBtn.classList.add("is-correct");
        }
        finalizeAnswer(isCorrect, choice.label);
      });
      tfBtns.push(btn);
      tfGrid.appendChild(btn);
    });
    interactiveArea.appendChild(tfGrid);
  } else if (qType === "matching") {
    const pairs = quiz.pairs || [];
    const rightOptions = quiz.right_options || pairs.map((p) => p.right);
    let selectedLeftIdx = null;
    const assigned = new Map(); // leftIdx -> rightIdx

    const grid = document.createElement("div");
    grid.className = "matching-grid";
    const leftCol = document.createElement("div");
    leftCol.className = "matching-col";
    const rightCol = document.createElement("div");
    rightCol.className = "matching-col";

    const leftBtns = [];
    const rightBtns = [];

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "primary-action-btn";
    checkBtn.textContent = "Comprobar emparejamiento";
    checkBtn.disabled = true;

    const resetPairBtn = document.createElement("button");
    resetPairBtn.type = "button";
    resetPairBtn.className = "text-link-btn";
    resetPairBtn.textContent = "Reiniciar pares";

    const refreshMatchingUI = () => {
      leftBtns.forEach((b, lIdx) => {
        b.classList.toggle("is-active", selectedLeftIdx === lIdx);
        b.classList.toggle("is-paired", assigned.has(lIdx));
        const badge = b.querySelector(".match-badge");
        badge.textContent = assigned.has(lIdx) ? String(lIdx + 1) : "•";
      });

      rightBtns.forEach((b, rIdx) => {
        let pairedLeft = null;
        for (const [l, r] of assigned.entries()) {
          if (r === rIdx) pairedLeft = l;
        }
        b.classList.toggle("is-paired", pairedLeft !== null);
        const badge = b.querySelector(".match-badge");
        badge.textContent = pairedLeft !== null ? String(pairedLeft + 1) : "→";
      });

      checkBtn.disabled = assigned.size < pairs.length;
    };

    pairs.forEach((pair, lIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-item";
      btn.innerHTML = `<span>${escapeHtml(pair.left)}</span><span class="match-badge">•</span>`;
      btn.addEventListener("click", () => {
        if (answered) return;
        selectedLeftIdx = selectedLeftIdx === lIdx ? null : lIdx;
        refreshMatchingUI();
      });
      leftBtns.push(btn);
      leftCol.appendChild(btn);
    });

    rightOptions.forEach((rightText, rIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-item";
      btn.innerHTML = `<span>${escapeHtml(rightText)}</span><span class="match-badge">→</span>`;
      btn.addEventListener("click", () => {
        if (answered) return;
        if (selectedLeftIdx === null) {
          // Selecciona automáticamente el primer elemento izquierdo sin emparejar
          const firstUnpaired = pairs.findIndex((_, idx) => !assigned.has(idx));
          if (firstUnpaired === -1) return;
          selectedLeftIdx = firstUnpaired;
        }
        for (const [l, r] of Array.from(assigned.entries())) {
          if (r === rIdx) assigned.delete(l);
        }
        assigned.set(selectedLeftIdx, rIdx);
        const nextUnpaired = pairs.findIndex((_, idx) => !assigned.has(idx));
        selectedLeftIdx = nextUnpaired !== -1 ? nextUnpaired : null;
        refreshMatchingUI();
      });
      rightBtns.push(btn);
      rightCol.appendChild(btn);
    });

    resetPairBtn.addEventListener("click", () => {
      if (answered) return;
      assigned.clear();
      selectedLeftIdx = 0;
      refreshMatchingUI();
    });

    checkBtn.addEventListener("click", () => {
      if (answered || assigned.size < pairs.length) return;
      let allCorrect = true;
      leftBtns.forEach((b) => { b.disabled = true; });
      rightBtns.forEach((b) => { b.disabled = true; });
      checkBtn.disabled = true;
      resetPairBtn.disabled = true;

      pairs.forEach((pair, lIdx) => {
        const chosenRightIdx = assigned.get(lIdx);
        const chosenText = rightOptions[chosenRightIdx];
        const ok = chosenText === pair.right;
        if (!ok) allCorrect = false;
        leftBtns[lIdx].classList.add(ok ? "is-correct" : "is-wrong");
        rightBtns[chosenRightIdx].classList.add(ok ? "is-correct" : "is-wrong");
      });

      const summary = pairs.map((p) => `${p.left} → ${p.right}`).join(" | ");
      finalizeAnswer(allCorrect, summary);
    });

    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    interactiveArea.appendChild(grid);

    const actionRow = document.createElement("div");
    actionRow.className = "quiz-actions-bar";
    actionRow.appendChild(resetPairBtn);
    actionRow.appendChild(checkBtn);
    interactiveArea.appendChild(actionRow);
    selectedLeftIdx = 0;
    refreshMatchingUI();
  } else {
    const optionsEl = document.createElement("div");
    optionsEl.className = "quiz-options";
    const optionButtons = [];
    const letters = ["A", "B", "C", "D"];

    (quiz.options || []).forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.dataset.optIndex = String(idx);
      btn.textContent = `${letters[idx] || idx + 1}. ${optText}`;
      btn.addEventListener("click", () => {
        optionButtons.forEach((b) => { b.disabled = true; });
        const isCorrect = idx === quiz.correct_index;
        btn.classList.add(isCorrect ? "is-correct" : "is-wrong");
        if (!isCorrect && optionButtons[quiz.correct_index]) {
          optionButtons[quiz.correct_index].classList.add("is-correct");
        }
        finalizeAnswer(isCorrect, optText);
      });
      optionButtons.push(btn);
      optionsEl.appendChild(btn);
    });
    interactiveArea.appendChild(optionsEl);
  }

  let hintToggleBtn = null;
  const hintRow = document.createElement("div");
  hintRow.className = "quiz-hint-row";
  if (allowHints && quiz.hint) {
    hintToggleBtn = document.createElement("button");
    hintToggleBtn.type = "button";
    hintToggleBtn.className = "text-link-btn";
    hintToggleBtn.textContent = "💡 Pedir pista";
    hintToggleBtn.addEventListener("click", () => {
      hintBox.hidden = !hintBox.hidden;
    });
    hintRow.appendChild(hintToggleBtn);
  }

  container.appendChild(topicEl);
  container.appendChild(questionEl);
  container.appendChild(interactiveArea);
  if (hintRow.children.length > 0) container.appendChild(hintRow);
  container.appendChild(hintBox);
  container.appendChild(feedbackEl);
}

function renderQuizStudioQuestion() {
  const total = quizStudio.questions.length;
  const idx = quizStudio.currentIndex;
  const quiz = quizStudio.questions[idx];
  quizStudio.awaitingNext = false;

  elements.quizProgressText.textContent = `Pregunta ${idx + 1} de ${total}`;
  elements.quizProgressFill.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
  elements.quizStreakChip.textContent = `🔥 Racha: ${quizStudio.streak}`;
  elements.quizCorrectChip.textContent = `✓ ${quizStudio.correctCount}`;

  elements.quizStage.innerHTML = "";
  renderInteractiveQuestionBody(
    quiz,
    elements.quizStage,
    (isCorrect, feedbackEl) => {
      quizStudio.awaitingNext = true;
      if (isCorrect) {
        quizStudio.correctCount += 1;
        quizStudio.streak += 1;
        quizStudio.bestStreak = Math.max(quizStudio.bestStreak, quizStudio.streak);
      } else {
        quizStudio.streak = 0;
      }
      quizStudio.results.push({ quiz, isCorrect });

      elements.quizStreakChip.textContent = `🔥 Racha: ${quizStudio.streak}`;
      elements.quizCorrectChip.textContent = `✓ ${quizStudio.correctCount}`;

      const footerActions = feedbackEl.querySelector(".quiz-header-actions");
      if (footerActions) {
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "primary-action-btn next-studio-btn";
        nextBtn.textContent = idx + 1 < total ? "Siguiente →" : "Ver diagnóstico →";
        nextBtn.addEventListener("click", () => {
          if (idx + 1 < total) {
            quizStudio.currentIndex += 1;
            renderQuizStudioQuestion();
          } else {
            renderQuizStudioResults();
          }
        });
        footerActions.appendChild(nextBtn);
      }
    },
    { allowHints: quizStudio.hintsEnabled }
  );
}

function renderQuizStudioResults() {
  stopQuizTimer();
  const total = quizStudio.results.length;
  const correct = quizStudio.correctCount;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const elapsed = formatDuration(Date.now() - quizStudio.startTimeMs);

  let verdict = "Buen comienzo, sigue practicando";
  if (pct >= 85) verdict = "¡Dominio sobresaliente del temario!";
  else if (pct >= 65) verdict = "¡Buen desempeño universitario!";

  const byTopic = new Map();
  quizStudio.results.forEach(({ quiz, isCorrect }) => {
    const key = quiz.topic || "General";
    const entry = byTopic.get(key) || { topic: key, topicId: quiz.topic_id || null, ok: 0, total: 0 };
    entry.total += 1;
    if (isCorrect) entry.ok += 1;
    byTopic.set(key, entry);
  });

  let weakestTopic = null;
  let weakestPct = 101;
  const breakdownHtml = Array.from(byTopic.values())
    .map((stat) => {
      const tPct = Math.round((stat.ok / stat.total) * 100);
      if (tPct < weakestPct) {
        weakestPct = tPct;
        weakestTopic = stat;
      }
      return `
        <div class="topic-stat-row">
          <span>${escapeHtml(stat.topic)}</span>
          <strong>${stat.ok}/${stat.total} (${tPct}%)</strong>
          <div class="topic-stat-bar"><div class="topic-stat-fill" style="width:${tPct}%"></div></div>
        </div>
      `;
    })
    .join("");

  const reviewHtml = quizStudio.results
    .map(
      ({ quiz, isCorrect }, i) => `
      <div class="review-item ${isCorrect ? "" : "is-wrong"}">
        <div class="review-item-head">
          <span>${isCorrect ? "✓" : "✗"} Pregunta ${i + 1} · ${escapeHtml(quiz.topic || "")}</span>
          <button type="button" class="text-link-btn review-ask-btn" data-idx="${i}">💬 Repasar</button>
        </div>
        <div>${escapeHtml(quiz.question)}</div>
      </div>
    `
    )
    .join("");

  const failedQuestions = quizStudio.results.filter((r) => !r.isCorrect).map((r) => r.quiz);

  elements.quizActiveView.hidden = true;
  elements.quizResultsView.hidden = false;
  elements.quizResultsView.innerHTML = `
    <div class="quiz-results-hero">
      <div class="score-circle">${pct}%</div>
      <div>
        <h4>${verdict}</h4>
        <p>${correct} de ${total} aciertos · Mejor racha: 🔥 ${quizStudio.bestStreak} · Tiempo: ⏱ ${elapsed}</p>
      </div>
    </div>

    <h4 class="section-label" style="color: var(--text-muted); margin-left:0;">Desglose por tema</h4>
    <div class="topic-breakdown">${breakdownHtml}</div>

    <h4 class="section-label" style="color: var(--text-muted); margin-left:0;">Revisión de preguntas</h4>
    <div class="review-list">${reviewHtml}</div>

    <div class="modal-actions" style="flex-wrap:wrap;">
      ${failedQuestions.length > 0 ? `<button type="button" class="secondary-action-btn" id="retry-failed-btn">🔁 Reintentar falladas (${failedQuestions.length})</button>` : ""}
      ${weakestTopic && weakestPct < 100 ? `<button type="button" class="secondary-action-btn" id="tutor-weakest-btn">💬 Reforzar ${escapeHtml(weakestTopic.topic.split(":")[0])}</button>` : ""}
      <button type="button" class="primary-action-btn" id="new-studio-quiz-btn">✨ Nuevo Mini-Test</button>
    </div>
  `;

  elements.quizResultsView.querySelectorAll(".review-ask-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = quizStudio.results[Number(btn.dataset.idx)];
      if (!item) return;
      closeModal("quiz-modal");
      sendMessage(
        `Explícame en detalle esta pregunta de examen (${item.quiz.topic}): "${item.quiz.question}"`,
        item.quiz.topic_id || null
      );
    });
  });

  const retryBtn = document.getElementById("retry-failed-btn");
  if (retryBtn) {
    retryBtn.addEventListener("click", () => {
      beginQuizWithQuestions(failedQuestions, "Repaso de errores");
    });
  }

  const weakBtn = document.getElementById("tutor-weakest-btn");
  if (weakBtn && weakestTopic) {
    weakBtn.addEventListener("click", () => {
      closeModal("quiz-modal");
      sendMessage(
        `Tuve dudas en el mini-test sobre "${weakestTopic.topic}". Hazme un resumen claro con ejemplos clave para reforzar este tema.`,
        weakestTopic.topicId || null
      );
    });
  }

  const newBtn = document.getElementById("new-studio-quiz-btn");
  if (newBtn) {
    newBtn.addEventListener("click", () => showQuizSetup());
  }
}

function beginQuizWithQuestions(questions, sourceLabel = "Banco universitario") {
  quizStudio.questions = questions;
  quizStudio.currentIndex = 0;
  quizStudio.results = [];
  quizStudio.streak = 0;
  quizStudio.bestStreak = 0;
  quizStudio.correctCount = 0;

  elements.quizSetupView.hidden = true;
  elements.quizResultsView.hidden = true;
  elements.quizActiveView.hidden = false;
  elements.quizReconfigBtn.hidden = false;
  elements.quizStudioSource.textContent = sourceLabel;
  elements.quizStudioSource.hidden = false;

  openModal("quiz-modal");
  startQuizTimer();
  renderQuizStudioQuestion();
}

async function launchInteractiveQuizSession({ topicId = null, count = 5, onlyMultipleChoice = false } = {}) {
  elements.startQuizSessionBtn.disabled = true;
  elements.startQuizSessionBtn.textContent = "Preparando preguntas...";
  try {
    const res = await fetch("/api/quiz/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic_id: topicId || null,
        count,
        only_multiple_choice: onlyMultipleChoice,
        session_id: state.sessionId,
        api_key: getSessionApiKey() || undefined,
        force_offline: state.forceOffline,
      }),
    });
    const data = await res.json();
    if (res.ok && Array.isArray(data.questions) && data.questions.length > 0) {
      const label = data.source === "gemini+bank" ? "Gemini 4 Hydrogen + Banco" : "Banco Universitario";
      beginQuizWithQuestions(data.questions, label);
    }
  } finally {
    elements.startQuizSessionBtn.disabled = false;
    elements.startQuizSessionBtn.textContent = "🚀 Comenzar Mini-Test";
  }
}

function appendQuizCard(quiz) {
  elements.welcomeCard.hidden = true;
  const row = document.createElement("div");
  row.className = "msg-row is-assistant";

  const card = document.createElement("div");
  card.className = "quiz-card";
  renderInteractiveQuestionBody(quiz, card, (_, feedbackEl) => {
    const footerActions = feedbackEl.querySelector(".quiz-header-actions");
    if (footerActions) {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "followup-btn";
      nextBtn.textContent = "Siguiente pregunta →";
      nextBtn.addEventListener("click", () => requestQuiz(state.selectedUnitId));

      const fullBtn = document.createElement("button");
      fullBtn.type = "button";
      fullBtn.className = "text-link-btn";
      fullBtn.textContent = "🚀 Abrir modo examen (5)";
      fullBtn.addEventListener("click", () => {
        launchInteractiveQuizSession({ topicId: state.selectedUnitId, count: 5 });
      });

      footerActions.appendChild(fullBtn);
      footerActions.appendChild(nextBtn);
    }
    scrollToBottom();
  });

  row.appendChild(card);
  elements.messagesList.appendChild(row);
  scrollToBottom();
}

async function sendMessage(text, unitHint = null) {
  const clean = text.trim();
  if (!clean || state.isBusy) return;

  if (unitHint) {
    state.selectedUnitId = unitHint;
    state.expandedUnitId = unitHint;
    renderUnits();
  }

  state.isBusy = true;
  elements.sendBtn.disabled = true;
  elements.chatInput.value = "";
  elements.chatInput.style.height = "auto";
  appendUserMessage(clean);
  appendTypingIndicator();

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: clean,
        session_id: state.sessionId,
        unit_id: unitHint || state.selectedUnitId || undefined,
        api_key: getSessionApiKey() || undefined,
        force_offline: state.forceOffline,
      }),
    });
    const data = await res.json();
    removeTypingIndicator();
    if (!res.ok) {
      appendAssistantMessage({
        reply: data.error || "Ocurrió un error al procesar tu consulta.",
        mode: "offline",
        model: "Sistema",
      });
    } else {
      if (data.unit_id) {
        state.selectedUnitId = data.unit_id;
        state.expandedUnitId = data.unit_id;
        renderUnits();
      }
      appendAssistantMessage(data);
    }
  } catch (err) {
    removeTypingIndicator();
    appendAssistantMessage({
      reply: "No se pudo contactar al servidor local. Verifica que `python server.py` esté en ejecución.",
      mode: "offline",
      model: "Error de red",
    });
  } finally {
    state.isBusy = false;
    elements.sendBtn.disabled = false;
    elements.chatInput.focus();
  }
}

async function requestQuiz(topicId = null) {
  if (state.isBusy) return;
  state.isBusy = true;
  appendTypingIndicator();

  try {
    const res = await fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic_id: topicId,
        session_id: state.sessionId,
        api_key: getSessionApiKey() || undefined,
        force_offline: state.forceOffline,
      }),
    });
    const data = await res.json();
    removeTypingIndicator();
    if (res.ok && data.question) {
      appendQuizCard(data);
    }
  } catch (err) {
    removeTypingIndicator();
  } finally {
    state.isBusy = false;
  }
}

function renderUnits() {
  elements.unitsList.innerHTML = "";
  for (const unit of state.units) {
    const isExpanded = state.expandedUnitId === unit.id;
    const group = document.createElement("div");
    group.className = `unit-group${isExpanded ? " is-expanded" : ""}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "unit-card";
    if (state.selectedUnitId === unit.id) {
      btn.classList.add("is-selected");
    }
    btn.innerHTML = `
      <div class="unit-header-row">
        <span class="unit-title">${escapeHtml(unit.title)}</span>
        <span class="unit-chevron" aria-hidden="true">▸</span>
      </div>
      <span class="unit-desc">${escapeHtml(unit.description)}</span>
    `;
    btn.addEventListener("click", () => {
      state.expandedUnitId = isExpanded ? null : unit.id;
      state.selectedUnitId = unit.id;
      renderUnits();
    });

    const drawer = document.createElement("div");
    drawer.className = "subtopics-drawer";
    drawer.hidden = !isExpanded;

    if (Array.isArray(unit.subtopics)) {
      for (const sub of unit.subtopics) {
        const subBtn = document.createElement("button");
        subBtn.type = "button";
        subBtn.className = "subtopic-btn";
        subBtn.textContent = sub.title;
        subBtn.addEventListener("click", () => {
          toggleSidebar(false);
          sendMessage(sub.prompt, unit.id);
        });
        drawer.appendChild(subBtn);
      }
    }

    const quickActions = document.createElement("div");
    quickActions.className = "unit-quick-actions";

    const fullBtn = document.createElement("button");
    fullBtn.type = "button";
    fullBtn.className = "unit-mini-btn";
    fullBtn.textContent = "Tema completo";
    fullBtn.addEventListener("click", () => {
      toggleSidebar(false);
      sendMessage(unit.starter_prompt, unit.id);
    });

    const testBtn = document.createElement("button");
    testBtn.type = "button";
    testBtn.className = "unit-mini-btn";
    testBtn.textContent = "Mini-test";
    testBtn.addEventListener("click", () => {
      state.selectedUnitId = unit.id;
      renderUnits();
      toggleSidebar(false);
      populateQuizTopicSelect();
      elements.quizTopicSelect.value = unit.id;
      launchInteractiveQuizSession({
        topicId: unit.id,
        count: quizStudio.count,
        onlyMultipleChoice: quizStudio.onlyMultipleChoice,
      });
    });

    quickActions.appendChild(fullBtn);
    quickActions.appendChild(testBtn);
    drawer.appendChild(quickActions);

    group.appendChild(btn);
    group.appendChild(drawer);
    elements.unitsList.appendChild(group);
  }
}

function renderGlossary(filter = "") {
  const q = filter.trim().toLowerCase();
  const items = state.glossary.filter(
    (item) =>
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q)
  );
  elements.glossaryList.innerHTML = "";
  if (items.length === 0) {
    elements.glossaryList.innerHTML = `<p class="field-help">No se encontraron términos para "${escapeHtml(filter)}".</p>`;
    return;
  }
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "glossary-item";
    card.innerHTML = `
      <h4>${escapeHtml(item.term)}</h4>
      <div class="glossary-author">${escapeHtml(item.author)}</div>
      <p>${escapeHtml(item.definition)}</p>
    `;
    elements.glossaryList.appendChild(card);
  }
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = false;
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = true;
  if (id === "quiz-modal") stopQuizTimer();
}

async function resetConversation() {
  elements.messagesList.innerHTML = "";
  elements.welcomeCard.hidden = false;
  state.selectedUnitId = null;
  renderUnits();
  try {
    await fetch("/api/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: state.sessionId }),
    });
  } catch (_) {
    // Silencioso si el servidor no responde
  }
}

async function init() {
  try {
    const [healthRes, topicsRes] = await Promise.all([
      fetch("/api/health"),
      fetch("/api/topics"),
    ]);
    state.health = await healthRes.json();
    const topicsData = await topicsRes.json();
    state.units = topicsData.units || [];
    state.glossary = topicsData.glossary || [];

    renderUnits();
    populateQuizTopicSelect();
    renderGlossary();
    updateModeIndicator();

    const envText = state.health.env_api_key_configured
      ? "Clave GEMINI_API_KEY detectada en el servidor."
      : "No hay GEMINI_API_KEY en el servidor (activo Modo Académico Offline salvo que ingreses una clave abajo).";
    const sdkText = state.health.sdk_installed
      ? "SDK google-genai instalado."
      : "Usando cliente HTTP integrado (sin dependencias externas).";
    elements.serverStatusInfo.textContent = `${envText} ${sdkText}`;
  } catch (err) {
    elements.modeLabel.textContent = "Sin conexión al servidor";
  }
}

// Listeners
elements.composerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage(elements.chatInput.value);
});

elements.chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage(elements.chatInput.value);
  }
});

elements.chatInput.addEventListener("input", () => {
  elements.chatInput.style.height = "auto";
  elements.chatInput.style.height = `${Math.min(elements.chatInput.scrollHeight, 140)}px`;
});

document.querySelectorAll(".starter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    if (chip.dataset.quiz === "true") {
      requestQuiz(state.selectedUnitId);
    } else if (chip.dataset.prompt) {
      sendMessage(chip.dataset.prompt, chip.dataset.unitId || null);
    }
  });
});

const welcomeQuizBtn = document.getElementById("welcome-quiz-btn");
if (welcomeQuizBtn) {
  welcomeQuizBtn.addEventListener("click", () => showQuizSetup(state.selectedUnitId));
}

elements.newChatBtn.addEventListener("click", () => {
  resetConversation();
  toggleSidebar(false);
});

elements.quizBtn.addEventListener("click", () => {
  toggleSidebar(false);
  showQuizSetup(state.selectedUnitId);
});

const scorePillEl = document.getElementById("score-pill");
if (scorePillEl) {
  scorePillEl.style.cursor = "pointer";
  scorePillEl.addEventListener("click", () => showQuizSetup(state.selectedUnitId));
}

if (elements.quizCountGroup) {
  elements.quizCountGroup.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      elements.quizCountGroup.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      quizStudio.count = Number(btn.dataset.count) || 5;
    });
  });
}

if (elements.quizFormatGroup) {
  elements.quizFormatGroup.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      elements.quizFormatGroup.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      quizStudio.onlyMultipleChoice = btn.dataset.onlyMc === "true";
    });
  });
}

if (elements.startQuizSessionBtn) {
  elements.startQuizSessionBtn.addEventListener("click", () => {
    quizStudio.hintsEnabled = Boolean(elements.quizHintsCheckbox?.checked);
    launchInteractiveQuizSession({
      topicId: elements.quizTopicSelect.value || null,
      count: quizStudio.count,
      onlyMultipleChoice: quizStudio.onlyMultipleChoice,
    });
  });
}

if (elements.quizReconfigBtn) {
  elements.quizReconfigBtn.addEventListener("click", () => showQuizSetup());
}

document.addEventListener("keydown", (e) => {
  if (elements.quizModal.hidden || elements.quizActiveView.hidden) return;
  if (e.key === "Enter" && quizStudio.awaitingNext) {
    e.preventDefault();
    const nextBtn = elements.quizStage.querySelector(".next-studio-btn");
    if (nextBtn) nextBtn.click();
    return;
  }
  const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
  const idx = keyMap[e.key.toLowerCase()];
  if (idx !== undefined) {
    const opt = elements.quizStage.querySelector(`.quiz-option[data-opt-index="${idx}"]`);
    if (opt && !opt.disabled) opt.click();
  }
});

elements.glossaryBtn.addEventListener("click", () => {
  toggleSidebar(false);
  renderGlossary(elements.glossarySearch.value);
  openModal("glossary-modal");
});

elements.glossarySearch.addEventListener("input", (e) => {
  renderGlossary(e.target.value);
});

elements.openSettingsBtn.addEventListener("click", () => {
  toggleSidebar(false);
  elements.apiKeyInput.value = getSessionApiKey();
  elements.forceOfflineCheckbox.checked = state.forceOffline;
  openModal("settings-modal");
});

elements.modePill.addEventListener("click", () => {
  elements.apiKeyInput.value = getSessionApiKey();
  elements.forceOfflineCheckbox.checked = state.forceOffline;
  openModal("settings-modal");
});

elements.saveSettingsBtn.addEventListener("click", () => {
  const key = elements.apiKeyInput.value.trim();
  if (key) {
    sessionStorage.setItem("geourbana_api_key", key);
  } else {
    sessionStorage.removeItem("geourbana_api_key");
  }
  state.forceOffline = elements.forceOfflineCheckbox.checked;
  updateModeIndicator();
  closeModal("settings-modal");
});

elements.clearKeyBtn.addEventListener("click", () => {
  elements.apiKeyInput.value = "";
  sessionStorage.removeItem("geourbana_api_key");
  updateModeIndicator();
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.hidden = true;
      if (overlay.id === "quiz-modal") stopQuizTimer();
    }
  });
});

elements.openSidebarBtn.addEventListener("click", () => toggleSidebar(true));
elements.closeSidebarBtn.addEventListener("click", () => toggleSidebar(false));
elements.sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));

init();
