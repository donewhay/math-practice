/**
 * ============================================================================
 * 國中數學測驗系統（七～九年級）— 主程式介面、本機狀態管理與互動閉環
 * ============================================================================
 */
(function (global) {
  'use strict';

  const NS = (global.MathPractice = global.MathPractice || {});

  const ACCOUNTS_KEY = 'math8_student_accounts_v4';
  const LEGACY_ACCOUNTS_KEY = 'math8_student_accounts_v3';
  const ACTIVE_STUDENT_KEY = 'math8_active_student_id_v4';
  const LEGACY_ACTIVE_KEY = 'math8_active_student_id_v3';

  const DEFAULT_PROFILE = {
    semester: '八上',
    schoolType: '公立國中',
    version: '康軒'
  };

  const ERROR_REASONS = ['計算粗心', '觀念不清', '公式遺忘', '題意誤解'];

  const state = {
    accounts: [],
    activeStudentId: null,
    profile: { ...DEFAULT_PROFILE },
    examScope: '第一次段考',
    mastery: {},
    savedExams: [],
    mistakes: [],
    currentExam: null,
    userAnswers: {},
    activeInputId: null,
    timerInterval: null,
    elapsedSeconds: 0,
    printLayout: 'double', // 'double'（A4雙欄段考版）| 'single'（單欄留白版）
    photoGraderExamId: null,
    photoGradingMarks: {},
    photoErrorReasons: {},
    photoZoom: 1,
    photoRotation: 0,
    retryContext: null,
    mistakeFilter: 'pending',
    confirmCallback: null
  };

  /**
   * ============================================================================
   * 1. 工具與安全 HTML 轉義
   * ============================================================================
   */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * 將題幹與詳解中的 **重點文字** 轉成 <strong> 粗體標籤（保留 KaTeX 語法）
   */
  function formatRichText(text) {
    return String(text ?? '').replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
  }

  function formatRocYear(adYear) {
    return `西元 ${adYear} 年（民國 ${Number(adYear) - 1911} 年）`;
  }

  function getActiveStudent() {
    return state.accounts.find(a => a.studentId === state.activeStudentId) || null;
  }

  function renderMathInElementSafe(rootEl) {
    if (typeof global.renderMathInElement === 'function') {
      global.renderMathInElement(rootEl || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function refreshIcons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
      info: 'bg-slate-900 text-white',
      success: 'bg-emerald-700 text-white',
      warning: 'bg-amber-700 text-white',
      error: 'bg-rose-700 text-white'
    };
    const toast = document.createElement('div');
    toast.className = `${colors[type] || colors.info} px-4 py-3 rounded-xl shadow-lg text-xs font-semibold transition-all duration-300 pointer-events-auto`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  /**
   * 自訂二次確認彈窗（取代 alert/confirm，防誤觸重置／交卷／刪除）
   */
  function openConfirmDialog({ title, message, confirmText = '確認', confirmStyle = 'indigo', onConfirm }) {
    document.getElementById('confirm-modal-title').textContent = title;
    document.getElementById('confirm-modal-message').textContent = message;
    const okBtn = document.getElementById('confirm-modal-ok');
    okBtn.textContent = confirmText;
    okBtn.className =
      confirmStyle === 'rose'
        ? 'px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors'
        : 'px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors';
    state.confirmCallback = onConfirm;
    document.getElementById('confirm-modal').classList.remove('hidden');
    refreshIcons();
  }

  function closeConfirmDialog() {
    document.getElementById('confirm-modal').classList.add('hidden');
    state.confirmCallback = null;
  }

  function executeConfirmDialog() {
    const cb = state.confirmCallback;
    closeConfirmDialog();
    if (typeof cb === 'function') cb();
  }

  /**
   * ============================================================================
   * 2. 多學生個人登入、登出、切換與 JSON 備份匯出入
   * ============================================================================
   */
  function loadStateFromStorage() {
    try {
      let raw = localStorage.getItem(ACCOUNTS_KEY);
      if (!raw) {
        // 相容自動遷移舊版 v3 學生記憶檔
        raw = localStorage.getItem(LEGACY_ACCOUNTS_KEY);
      }
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) state.accounts = parsed;
      }

      const savedActive = localStorage.getItem(ACTIVE_STUDENT_KEY) || localStorage.getItem(LEGACY_ACTIVE_KEY);
      if (savedActive && state.accounts.some(a => a.studentId === savedActive)) {
        switchActiveStudent(savedActive, false);
      } else if (state.accounts.length > 0 && savedActive !== '__LOGGED_OUT__') {
        switchActiveStudent(state.accounts[0].studentId, false);
      }
    } catch (e) {
      console.error('讀取本機資料失敗:', e);
    }
  }

  function saveStateToStorage() {
    try {
      const active = getActiveStudent();
      if (active) {
        active.profile = { ...state.profile };
        active.mastery = { ...state.mastery };
        active.savedExams = [...state.savedExams];
        active.mistakes = [...state.mistakes];
      }
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(state.accounts));
      localStorage.setItem(ACTIVE_STUDENT_KEY, state.activeStudentId || '__LOGGED_OUT__');
    } catch (e) {
      console.error('儲存本機資料失敗:', e);
    }
  }

  function switchActiveStudent(studentId, notify = true) {
    const target = state.accounts.find(a => a.studentId === studentId);
    if (!target) return;
    if (state.activeStudentId && state.activeStudentId !== studentId) {
      saveStateToStorage();
    }
    state.activeStudentId = studentId;
    state.profile = { ...DEFAULT_PROFILE, ...(target.profile || {}) };
    state.mastery = { ...(target.mastery || {}) };
    state.savedExams = [...(target.savedExams || [])];
    state.mistakes = [...(target.mistakes || [])];
    state.currentExam = null;
    state.photoGraderExamId = null;

    localStorage.setItem(ACTIVE_STUDENT_KEY, studentId);
    updateHeaderStudentDisplay();
    renderDashboard();
    if (notify) {
      showToast(`已切換考生：${target.name}`, 'success');
    }
  }

  function logoutCurrentStudent() {
    if (!getActiveStudent()) return;
    saveStateToStorage();
    const prevName = getActiveStudent().name;
    state.activeStudentId = null;
    state.profile = { ...DEFAULT_PROFILE };
    state.mastery = {};
    state.savedExams = [];
    state.mistakes = [];
    state.currentExam = null;
    state.photoGraderExamId = null;
    localStorage.setItem(ACTIVE_STUDENT_KEY, '__LOGGED_OUT__');

    updateHeaderStudentDisplay();
    switchView('dashboard');
    openStudentAuthModal(false);
    showToast(`已登出「${prevName}」，紀錄已安全保存於本機`, 'info');
  }

  function deleteStudentAccount(studentId, event) {
    if (event) event.stopPropagation();
    const target = state.accounts.find(a => a.studentId === studentId);
    if (!target) return;

    openConfirmDialog({
      title: '刪除考生帳號',
      message: `確定要永久刪除「${target.name}」的個人設定、歷史試卷與錯題紀錄嗎？此動作無法復原。`,
      confirmText: '確認刪除',
      confirmStyle: 'rose',
      onConfirm: () => {
        state.accounts = state.accounts.filter(a => a.studentId !== studentId);
        if (state.activeStudentId === studentId) {
          state.activeStudentId = null;
          state.mastery = {};
          state.savedExams = [];
          state.mistakes = [];
          state.currentExam = null;
          if (state.accounts.length > 0) {
            switchActiveStudent(state.accounts[0].studentId, false);
          }
        }
        saveStateToStorage();
        updateHeaderStudentDisplay();
        renderDashboard();
        openStudentAuthModal(false);
        showToast(`已刪除考生帳號：${target.name}`, 'info');
      }
    });
  }

  function updateHeaderStudentDisplay() {
    const s = getActiveStudent();
    const labelEl = document.getElementById('header-student-label');
    const dotEl = document.getElementById('header-student-dot');
    if (s) {
      labelEl.textContent = `${s.name} · 民國${s.birthYear - 1911}年${s.birthMonth}月`;
      if (dotEl) dotEl.className = 'w-2 h-2 rounded-full bg-emerald-500';
    } else {
      labelEl.textContent = '未登入';
      if (dotEl) dotEl.className = 'w-2 h-2 rounded-full bg-slate-300';
    }
  }

  function openStudentAuthModal(editCurrent = false) {
    const modal = document.getElementById('student-auth-modal');
    const closeBtn = document.getElementById('btn-close-auth-modal');
    const logoutBtn = document.getElementById('btn-logout-student');
    const savedSection = document.getElementById('saved-students-section');
    const savedList = document.getElementById('saved-students-list');

    const current = getActiveStudent();
    closeBtn.classList.remove('hidden');
    logoutBtn.classList.toggle('hidden', !current);

    if (state.accounts.length > 0) {
      savedSection.classList.remove('hidden');
      savedList.innerHTML = state.accounts
        .map(acc => {
          const isCurrent = acc.studentId === state.activeStudentId;
          return `
            <div onclick="selectSavedStudentFromModal('${acc.studentId}')" class="p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-2 transition-all ${
              isCurrent ? 'border-indigo-600 bg-indigo-50/70' : 'border-slate-200 hover:bg-slate-50'
            }">
              <div class="min-w-0">
                <div class="font-bold text-sm text-slate-900 truncate">${escapeHtml(acc.name)}</div>
                <div class="text-xs text-slate-500 mt-0.5">${formatRocYear(acc.birthYear)} ${acc.birthMonth} 月生 · ${escapeHtml(acc.profile?.semester || '八上')} ${escapeHtml(acc.profile?.version || '康軒')}版（${escapeHtml(acc.profile?.schoolType || '公立國中')}）</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-xs font-semibold ${isCurrent ? 'text-indigo-600' : 'text-slate-400'}">${isCurrent ? '使用中' : '切換'}</span>
                <button type="button" onclick="deleteStudentAccount('${acc.studentId}', event)" title="刪除此帳號" class="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
          `;
        })
        .join('');
    } else {
      savedSection.classList.add('hidden');
    }

    if (editCurrent && current) {
      document.getElementById('edit-student-id').value = current.studentId;
      document.getElementById('student-name-input').value = current.name;
      document.getElementById('student-birth-year').value = String(current.birthYear);
      document.getElementById('student-birth-month').value = String(current.birthMonth);
    } else {
      document.getElementById('edit-student-id').value = '';
      document.getElementById('student-name-input').value = '';
      document.getElementById('student-birth-year').value = '2012';
      document.getElementById('student-birth-month').value = '1';
    }

    modal.classList.remove('hidden');
    refreshIcons();
    setTimeout(() => {
      const nameInput = document.getElementById('student-name-input');
      if (nameInput) nameInput.focus();
    }, 50);
  }

  function closeStudentAuthModal() {
    document.getElementById('student-auth-modal').classList.add('hidden');
  }

  function selectSavedStudentFromModal(studentId) {
    switchActiveStudent(studentId, true);
    closeStudentAuthModal();
  }

  function handleStudentLoginSubmit(event) {
    event.preventDefault();
    const editId = document.getElementById('edit-student-id').value.trim();
    const name = document.getElementById('student-name-input').value.trim();
    const birthYear = Number(document.getElementById('student-birth-year').value);
    const birthMonth = Number(document.getElementById('student-birth-month').value);

    if (!name) return;

    if (editId) {
      const target = state.accounts.find(a => a.studentId === editId);
      if (target) {
        target.name = name;
        target.birthYear = birthYear;
        target.birthMonth = birthMonth;
        saveStateToStorage();
        updateHeaderStudentDisplay();
        renderDashboard();
        closeStudentAuthModal();
        showToast(`已更新考生資料：${name}`, 'success');
        return;
      }
    }

    const duplicate = state.accounts.find(
      a => a.name === name && a.birthYear === birthYear && a.birthMonth === birthMonth
    );
    if (duplicate) {
      switchActiveStudent(duplicate.studentId, true);
      closeStudentAuthModal();
      return;
    }

    const newAccount = {
      studentId: `STU-${Date.now()}`,
      name,
      birthYear,
      birthMonth,
      profile: { ...DEFAULT_PROFILE },
      mastery: {},
      savedExams: [],
      mistakes: []
    };

    state.accounts.unshift(newAccount);
    switchActiveStudent(newAccount.studentId, false);
    saveStateToStorage();
    closeStudentAuthModal();
    showToast(`歡迎 ${name}，已建立個人學習記憶檔`, 'success');
  }

  /**
   * 匯出本機學習備份檔（JSON）
   */
  function exportBackupJson() {
    saveStateToStorage();
    if (state.accounts.length === 0) {
      showToast('目前尚無任何考生資料可供匯出', 'warning');
      return;
    }
    const payload = {
      format: 'math8-practice-backup',
      version: 4,
      exportedAt: new Date().toISOString(),
      activeStudentId: state.activeStudentId,
      accounts: state.accounts
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `junior_math_backup_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('已匯出 JSON 學習備份檔，可在其他裝置匯入還原', 'success');
  }

  /**
   * 匯入 JSON 學習備份檔（合併或更新帳號）
   */
  function handleImportBackupJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const parsed = JSON.parse(e.target.result);
        const importedAccounts = Array.isArray(parsed) ? parsed : parsed.accounts;
        if (!Array.isArray(importedAccounts) || importedAccounts.length === 0) {
          showToast('匯入失敗：檔案格式不符或無考生資料', 'error');
          return;
        }
        let added = 0;
        let updated = 0;
        importedAccounts.forEach(acc => {
          if (!acc.studentId || !acc.name) return;
          const idx = state.accounts.findIndex(existing => existing.studentId === acc.studentId);
          if (idx >= 0) {
            state.accounts[idx] = acc;
            updated++;
          } else {
            state.accounts.push(acc);
            added++;
          }
        });
        const nextId =
          (parsed.activeStudentId && state.accounts.some(a => a.studentId === parsed.activeStudentId))
            ? parsed.activeStudentId
            : state.accounts[0]?.studentId;
        if (nextId) switchActiveStudent(nextId, false);
        saveStateToStorage();
        renderHistoryView();
        showToast(`匯入完成：新增 ${added} 位、更新 ${updated} 位考生紀錄`, 'success');
      } catch (err) {
        console.error(err);
        showToast('匯入失敗：無法解析 JSON 檔案', 'error');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  /**
   * ============================================================================
   * 3. 畫面導覽與首頁兩層極簡設定
   * ============================================================================
   */
  function switchView(viewName) {
    if (state.timerInterval && viewName !== 'exam') {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }

    ['dashboard', 'exam', 'result', 'photo-grade', 'mistakes', 'history'].forEach(v => {
      document.getElementById(`view-${v}`).classList.add('hidden');
    });
    document.getElementById(`view-${viewName}`).classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.className = 'nav-btn px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all text-slate-600 hover:text-slate-900 flex items-center gap-1.5 shrink-0';
    });
    const activeTabId = (viewName === 'exam' || viewName === 'result') ? 'nav-dashboard' : `nav-${viewName}`;
    const activeBtn = document.getElementById(activeTabId);
    if (activeBtn) {
      activeBtn.className = 'nav-btn px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white text-slate-900 shadow-sm flex items-center gap-1.5 shrink-0';
    }

    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'photo-grade') renderPhotoGraderView();
    if (viewName === 'mistakes') renderMistakesView(state.mistakeFilter);
    if (viewName === 'history') renderHistoryView();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshIcons();
  }

  function updateProfileField(field, value) {
    state.profile[field] = value;
    saveStateToStorage();
    renderDashboard();
  }

  function selectExamScope(scope) {
    state.examScope = scope;
    renderDashboard();
  }

  function renderDashboard() {
    const { semester, schoolType, version } = state.profile;
    const scope = state.examScope;

    document.querySelectorAll('.profile-opt-btn').forEach(btn => {
      const isMatch =
        btn.dataset.profileSemester === semester ||
        btn.dataset.profileSchooltype === schoolType ||
        btn.dataset.profileVersion === version;
      btn.className = `profile-opt-btn py-2.5 rounded-xl border text-sm font-semibold transition-all ${
        isMatch
          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
      }`;
    });

    document.querySelectorAll('.exam-scope-btn').forEach(btn => {
      const isMatch = btn.dataset.examScope === scope;
      btn.className = `exam-scope-btn py-3 px-3 rounded-xl border text-sm font-semibold transition-all text-center ${
        isMatch
          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
      }`;
    });

    const info = NS.CURRICULUM_MAP[semester][version][scope];
    document.getElementById('curriculum-one-line').textContent = `範圍單元：${info.units}`;

    const weakConcepts = info.concepts.filter(c => typeof state.mastery[c] === 'number' && state.mastery[c] < 60);
    const statusEl = document.getElementById('rolling-status-line');
    const modePrefix =
      schoolType === '私立國中'
        ? '私中 A/B 卷＋深水區模式（已排除 C 卷基礎題）'
        : '公立適性配題模式';

    if (weakConcepts.length > 0) {
      statusEl.innerHTML = `<i data-lucide="sparkles" class="w-3.5 h-3.5 shrink-0"></i><span>${modePrefix} · 已自動拉高弱項「${escapeHtml(weakConcepts.join('、'))}」出題比重</span>`;
    } else {
      statusEl.innerHTML = `<i data-lucide="sparkles" class="w-3.5 h-3.5 shrink-0"></i><span>${modePrefix} · 依累次熟練度自動平衡多切角題型與難度</span>`;
    }

    const pendingMistakes = state.mistakes.filter(m => !m.corrected).length;
    const badgeEl = document.getElementById('nav-mistake-badge');
    badgeEl.textContent = pendingMistakes;
    badgeEl.classList.toggle('hidden', pendingMistakes === 0);

    refreshIcons();
  }

  /**
   * ============================================================================
   * 4. 產生 30 題模擬段考卷 & 渲染（線上作答 / A4 雙欄或單欄列印）
   * ============================================================================
   */
  function generateNewExam(targetMode = 'online') {
    if (!getActiveStudent()) {
      openStudentAuthModal(false);
      showToast('請先登入或建立考生資料', 'warning');
      return;
    }

    const { semester, schoolType, version } = state.profile;
    const scope = state.examScope;

    const { questions, meta } = NS.generateExamQuestions({
      semester,
      schoolType,
      version,
      scope,
      mastery: state.mastery
    });

    const student = getActiveStudent();
    const prefix = NS.SEMESTER_META?.[semester]?.codePrefix || 'M8-U';
    const examCode = `${prefix}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const examObj = {
      examId: examCode,
      createdAt: new Date().toLocaleDateString('zh-TW'),
      studentName: student.name,
      studentBirthYear: student.birthYear,
      studentBirthMonth: student.birthMonth,
      semester,
      schoolType,
      version,
      scope,
      timeLimitMinutes: NS.FIXED_TIME_MINUTES,
      questions,
      paperMeta: meta,
      graded: false,
      gradedVia: null,
      score: null,
      userAnswers: {},
      gradedResults: null
    };

    state.savedExams.unshift(examObj);
    saveStateToStorage();
    openExamPaper(examObj, targetMode === 'print');
  }

  function setPrintLayoutMode(mode) {
    state.printLayout = mode === 'single' ? 'single' : 'double';
    document.body.classList.toggle('print-layout-double', state.printLayout === 'double');
    const sel = document.getElementById('print-layout-selector');
    if (sel) sel.value = state.printLayout;
  }

  function openExamPaper(examObj, autoPrint = false) {
    state.currentExam = examObj;
    state.userAnswers = { ...(examObj.userAnswers || {}) };
    state.activeInputId = null;

    const isReadonly = !!examObj.graded;
    const student = getActiveStudent();
    const sName = examObj.studentName || (student ? student.name : '____________');
    const sBirthYear = examObj.studentBirthYear || (student ? student.birthYear : null);
    const sBirthMonth = examObj.studentBirthMonth || (student ? student.birthMonth : null);

    const choiceCount = examObj.questions.filter(q => q.type === 'choice').length;
    const fillCount = examObj.questions.length - choiceCount;
    const tierNote = examObj.schoolType === '私立國中' ? '私中 A/B 卷＋深水區' : '公立段考適性卷';

    document.getElementById('exam-paper-id-badge').textContent = examObj.examId;
    document.getElementById('exam-paper-meta').textContent = `${examObj.semester}｜${examObj.version}版｜${examObj.scope}（${examObj.schoolType}）`;
    document.getElementById('print-sheet-title').textContent = `國中${examObj.semester}數學科模擬段考評量卷`;
    document.getElementById('print-sheet-subtitle').textContent = `版本：${examObj.version}版（${tierNote}）｜範圍：${examObj.scope}｜共 ${examObj.questions.length} 題（選擇 ${choiceCount} 題、填充計算 ${fillCount} 題 · 限時 45 分鐘）`;
    document.getElementById('print-sheet-code').textContent = `試卷編號：${examObj.examId}`;
    document.getElementById('print-sheet-date').textContent = `出卷日期：${examObj.createdAt}`;
    document.getElementById('print-appendix-code').textContent = `試卷編號：${examObj.examId}`;

    document.getElementById('print-student-name-field').textContent = `考生姓名：${sName}`;
    document.getElementById('print-student-birth-field').textContent = sBirthYear
      ? `出生年月：西元 ${sBirthYear} 年（民國 ${sBirthYear - 1911} 年）${sBirthMonth} 月`
      : '出生年月：____ 年 __ 月';

    // 已批改試卷唯讀保護：隱藏交卷與計時器，改顯示「檢視批改報告」
    const submitBtn = document.getElementById('btn-submit-online');
    const viewReportBtn = document.getElementById('btn-view-graded-report');
    const timerBox = document.getElementById('exam-timer-box');
    const readonlyBanner = document.getElementById('exam-readonly-banner');
    const symbolBar = document.getElementById('math-symbol-toolbar');

    submitBtn.classList.toggle('hidden', isReadonly);
    viewReportBtn.classList.toggle('hidden', !isReadonly);
    timerBox.classList.toggle('hidden', isReadonly);
    readonlyBanner.classList.toggle('hidden', !isReadonly);
    symbolBar.classList.add('hidden');

    if (isReadonly) {
      document.getElementById('exam-readonly-score').textContent = `${examObj.score} 分`;
    }

    // 渲染題目（依台灣段考結構分「壹、選擇題」與「貳、填充與計算題」）
    const container = document.getElementById('exam-questions-container');
    let html = '';
    let renderedChoiceHeader = false;
    let renderedFillHeader = false;

    examObj.questions.forEach((q, idx) => {
      const num = idx + 1;
      if (q.type === 'choice' && !renderedChoiceHeader) {
        renderedChoiceHeader = true;
        html += `
          <div class="print-section-header col-span-full pt-1 pb-2 border-b border-slate-300 flex items-center justify-between">
            <h3 class="text-sm sm:text-base font-bold text-slate-900">壹、選擇題（共 ${choiceCount} 題）</h3>
            <span class="text-xs text-slate-500">請選出最適當的答案</span>
          </div>
        `;
      } else if (q.type !== 'choice' && !renderedFillHeader) {
        renderedFillHeader = true;
        html += `
          <div class="print-section-header col-span-full pt-3 pb-2 border-b border-slate-300 flex items-center justify-between">
            <h3 class="text-sm sm:text-base font-bold text-slate-900">貳、填充與計算題（共 ${fillCount} 題）</h3>
            <span class="text-xs text-slate-500">請化為最簡分數、最簡根式或完整因式</span>
          </div>
        `;
      }

      const savedVal = state.userAnswers[q.id] || '';
      const svgBlock = q.svg ? `<div class="my-2.5">${q.svg}</div>` : '';
      const tierInfo = NS.TIER_META[q.tier] || NS.TIER_META.B;
      const disabledAttr = isReadonly ? 'disabled' : '';

      let inputBlock = '';
      if (q.type === 'choice') {
        const labels = ['A', 'B', 'C', 'D'];
        inputBlock = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2.5">
            ${q.options
              .map((opt, oIdx) => {
                const checked = savedVal === opt ? 'checked' : '';
                return `
                  <label class="flex items-center gap-2 p-2 rounded-xl border border-slate-200 ${isReadonly ? 'opacity-85 cursor-default' : 'hover:bg-slate-50 cursor-pointer'} transition-colors">
                    <input type="radio" name="q_${escapeHtml(q.id)}" value="${escapeHtml(opt)}" ${checked} ${disabledAttr}
                      onchange="recordAnswer('${escapeHtml(q.id)}', this.value)"
                      class="no-print text-indigo-600 focus:ring-indigo-500" />
                    <span class="font-bold text-xs text-slate-500">(${labels[oIdx]})</span>
                    <span class="text-sm text-slate-800">${opt}</span>
                  </label>
                `;
              })
              .join('')}
          </div>
        `;
      } else {
        const previewHtml = savedVal ? `<span class="text-[11px] text-slate-400 mr-1.5">預覽：</span><span>$${NS.inputToPreviewTex(savedVal)}$</span>` : '';
        inputBlock = `
          <div class="mt-2.5 no-print space-y-1.5">
            <input type="text" id="input_${escapeHtml(q.id)}" value="${escapeHtml(savedVal)}" ${disabledAttr}
              onfocus="setActiveFillInput('${escapeHtml(q.id)}')"
              oninput="recordAnswer('${escapeHtml(q.id)}', this.value)"
              placeholder="請輸入答案（如 3√2、-5/4、2, -3）..."
              class="w-full sm:w-80 px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100 disabled:text-slate-500" />
            <div id="preview_${escapeHtml(q.id)}" class="text-xs text-indigo-700 min-h-[18px] ${savedVal ? '' : 'hidden'}">${previewHtml}</div>
          </div>
          <div class="print-work-space hidden mt-2.5 text-xs text-slate-500">答：______________________</div>
        `;
      }

      html += `
        <div class="print-question-card p-4 sm:p-5 rounded-2xl border border-slate-200/80 bg-white">
          <div class="flex items-start gap-2.5">
            <span class="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">${num}</span>
            <div class="flex-1 min-w-0">
              <div class="no-print flex items-center gap-1.5 mb-1.5">
                <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${tierInfo.badgeClass}">${tierInfo.shortLabel}</span>
                <span class="text-[11px] text-slate-400">${escapeHtml(q.conceptTag)}</span>
              </div>
              <div class="text-sm sm:text-base text-slate-900 leading-relaxed">${formatRichText(q.question)}</div>
              ${svgBlock}
              ${inputBlock}
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    // 準備列印附頁解答
    document.getElementById('print-appendix-list').innerHTML = examObj.questions
      .map(
        (q, idx) => `
        <div class="border-b border-slate-200 pb-1.5 break-inside-avoid">
          <div class="font-bold text-xs">第 ${idx + 1} 題（${escapeHtml(q.conceptTag)}）｜標準答案：${q.answer}</div>
          <div class="text-[11px] text-slate-700 mt-0.5 leading-snug">詳解：${formatRichText(q.explanation)}</div>
        </div>
      `
      )
      .join('');

    setPrintLayoutMode(state.printLayout);
    switchView('exam');
    updateExamProgressText();
    renderMathInElementSafe(document.getElementById('view-exam'));

    if (!isReadonly) {
      startExamCountdown();
    } else if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }

    if (autoPrint) {
      setTimeout(() => triggerPrintExam(), 380);
    }
  }

  function updateMathInputPreview(qId, rawVal) {
    const previewEl = document.getElementById(`preview_${qId}`);
    if (!previewEl) return;
    if (!rawVal || !String(rawVal).trim()) {
      previewEl.classList.add('hidden');
      previewEl.innerHTML = '';
      return;
    }
    const tex = NS.inputToPreviewTex(rawVal);
    previewEl.classList.remove('hidden');
    previewEl.innerHTML = `<span class="text-[11px] text-slate-400 mr-1.5">公式預覽：</span><span>$${escapeHtml(tex)}$</span>`;
    renderMathInElementSafe(previewEl);
  }

  function recordAnswer(qId, val) {
    if (state.currentExam?.graded) return;
    state.userAnswers[qId] = val;
    if (state.currentExam) {
      state.currentExam.userAnswers = { ...state.userAnswers };
      saveStateToStorage();
    }
    updateMathInputPreview(qId, val);
    updateExamProgressText();
  }

  function updateExamProgressText() {
    if (!state.currentExam) return;
    const total = state.currentExam.questions.length;
    const answered = state.currentExam.questions.filter(
      q => state.userAnswers[q.id] && String(state.userAnswers[q.id]).trim() !== ''
    ).length;
    const suffix = state.currentExam.graded ? ` · 已完成批改（${state.currentExam.score} 分）` : '';
    document.getElementById('exam-progress-text').textContent = `已作答 ${answered} / ${total} 題${suffix}`;
  }

  function setActiveFillInput(qId) {
    if (state.currentExam?.graded) return;
    state.activeInputId = `input_${qId}`;
    document.getElementById('math-symbol-toolbar').classList.remove('hidden');
  }

  function insertMathSymbol(symbol) {
    if (!state.activeInputId || state.currentExam?.graded) return;
    const el = document.getElementById(state.activeInputId);
    if (!el) return;
    const start = el.selectionStart || el.value.length;
    const end = el.selectionEnd || el.value.length;
    el.value = el.value.slice(0, start) + symbol + el.value.slice(end);
    el.focus();
    el.setSelectionRange(start + symbol.length, start + symbol.length);
    recordAnswer(state.activeInputId.replace('input_', ''), el.value);
  }

  function startExamCountdown() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    const totalLimitSec = NS.FIXED_TIME_MINUTES * 60;
    state.elapsedSeconds = 0;

    const timerEl = document.getElementById('exam-timer');
    const timerBox = document.getElementById('exam-timer-box');
    timerBox.className =
      'px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5';

    const tick = () => {
      const remain = Math.max(0, totalLimitSec - state.elapsedSeconds);
      const m = String(Math.floor(remain / 60)).padStart(2, '0');
      const s = String(remain % 60).padStart(2, '0');
      timerEl.textContent = `${m}:${s}`;

      if (remain <= 60 && remain > 0) {
        timerBox.className =
          'px-3 py-1.5 rounded-xl bg-rose-100 border border-rose-300 text-rose-800 font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5 animate-pulse';
      }
      if (remain === 0) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        showToast('模擬段考 45 分鐘時間到，系統已自動交卷批改', 'warning');
        executeOnlineExamSubmission();
      }
    };

    tick();
    state.timerInterval = setInterval(() => {
      state.elapsedSeconds += 1;
      tick();
    }, 1000);
  }

  function triggerPrintExam() {
    const includeAns = document.getElementById('print-with-answers').checked;
    document.body.classList.toggle('hide-print-answers', !includeAns);
    document.body.classList.toggle('print-layout-double', state.printLayout === 'double');
    window.print();
  }

  /**
   * ============================================================================
   * 5. 交卷防誤觸、自動批改、考點熟練度更新與錯題同步
   * ============================================================================
   */
  function submitOnlineExam() {
    if (!state.currentExam || state.currentExam.graded) return;
    const total = state.currentExam.questions.length;
    const unanswered = state.currentExam.questions.filter(
      q => !state.userAnswers[q.id] || String(state.userAnswers[q.id]).trim() === ''
    ).length;

    if (unanswered > 0) {
      openConfirmDialog({
        title: '確認交卷批改',
        message: `你目前尚有 ${unanswered} / ${total} 題尚未作答，確定要直接交卷批改嗎？`,
        confirmText: '確定交卷',
        confirmStyle: 'indigo',
        onConfirm: () => executeOnlineExamSubmission()
      });
      return;
    }

    executeOnlineExamSubmission();
  }

  function executeOnlineExamSubmission() {
    if (!state.currentExam || state.currentExam.graded) return;
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }

    const exam = state.currentExam;
    const results = exam.questions.map(q => {
      const userAns = state.userAnswers[q.id] || '';
      const isCorrect = NS.checkQuestionCorrect(q, userAns);
      return { question: q, userAns, isCorrect, errorReason: '' };
    });

    finalizeExamGrading(exam, results, 'online');
  }

  function finalizeExamGrading(exam, results, gradedVia = 'online', allowRegrade = false) {
    const total = results.length;
    const correctCount = results.filter(r => r.isCorrect).length;
    const score = Math.round((correctCount / total) * 100);
    const alreadyGraded = !!exam.graded;

    exam.graded = true;
    exam.gradedVia = gradedVia;
    exam.score = score;
    exam.gradedResults = results.map(r => ({
      questionId: r.question.id,
      userAns: r.userAns,
      isCorrect: r.isCorrect,
      errorReason: r.errorReason || ''
    }));

    const conceptStats = {};
    results.forEach(({ question, isCorrect }) => {
      const tag = question.conceptTag;
      if (!conceptStats[tag]) conceptStats[tag] = { right: 0, total: 0 };
      conceptStats[tag].total += 1;
      if (isCorrect) conceptStats[tag].right += 1;
    });

    // 防止同一份試卷重複批改灌水／拉偏熟練度（僅首次批改更新，或覆蓋重改時輕量校正）
    if (!alreadyGraded || allowRegrade) {
      const blendNew = alreadyGraded ? 0.25 : 0.45;
      Object.entries(conceptStats).forEach(([tag, stat]) => {
        const prev = typeof state.mastery[tag] === 'number' ? state.mastery[tag] : 65;
        const sessionPct = (stat.right / stat.total) * 100;
        const updated = Math.round(prev * (1 - blendNew) + sessionPct * blendNew);
        state.mastery[tag] = Math.max(15, Math.min(100, updated));
      });
    }

    // 錯題寫入錯題訂正本（依題幹去重）
    results.forEach(({ question, userAns, isCorrect, errorReason }) => {
      if (!isCorrect) {
        const exists = state.mistakes.find(
          m => m.question.question === question.question && !m.corrected
        );
        if (!exists) {
          state.mistakes.unshift({
            mistakeId: `MST-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            examId: exam.examId,
            createdAt: new Date().toLocaleDateString('zh-TW'),
            userAns: userAns || '（未作答）',
            errorReason: errorReason || '',
            corrected: false,
            correctedMode: null,
            question
          });
        } else if (errorReason && !exists.errorReason) {
          exists.errorReason = errorReason;
        }
      }
    });

    saveStateToStorage();
    renderGradingResult(exam, results, score, correctCount, conceptStats);
  }

  function viewCurrentGradedReport() {
    if (!state.currentExam || !state.currentExam.graded) return;
    openGradedReportByExam(state.currentExam);
  }

  function openGradedReportByExam(exam) {
    const resultMap = {};
    (exam.gradedResults || []).forEach(r => {
      resultMap[r.questionId] = r;
    });
    const results = exam.questions.map(q => {
      const rec = resultMap[q.id];
      return {
        question: q,
        userAns: rec ? rec.userAns : '',
        isCorrect: rec ? rec.isCorrect : false,
        errorReason: rec ? rec.errorReason : ''
      };
    });
    const correctCount = results.filter(r => r.isCorrect).length;
    const conceptStats = {};
    results.forEach(({ question, isCorrect }) => {
      const tag = question.conceptTag;
      if (!conceptStats[tag]) conceptStats[tag] = { right: 0, total: 0 };
      conceptStats[tag].total += 1;
      if (isCorrect) conceptStats[tag].right += 1;
    });
    state.elapsedSeconds = 0;
    renderGradingResult(exam, results, exam.score ?? Math.round((correctCount / results.length) * 100), correctCount, conceptStats);
  }

  function renderGradingResult(exam, results, score, correctCount, conceptStats) {
    document.getElementById('result-total-score').textContent = score;
    document.getElementById('result-exam-id').textContent = exam.examId;
    document.getElementById('result-exam-meta').textContent = `${exam.semester}｜${exam.version}版｜${exam.scope}（${exam.schoolType}）`;

    const mins = Math.floor(state.elapsedSeconds / 60);
    const secs = state.elapsedSeconds % 60;
    const timeNote = state.elapsedSeconds > 0 ? ` · 用時 ${mins} 分 ${secs} 秒` : (exam.gradedVia === 'photo' ? ' · 拍照批改' : '');
    document.getElementById('result-summary-text').textContent = `答對 ${correctCount} / ${results.length} 題${timeNote}`;

    document.getElementById('result-concept-tags').innerHTML = Object.entries(conceptStats)
      .map(([tag, s]) => {
        const pct = Math.round((s.right / s.total) * 100);
        const color = pct >= 80
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : pct >= 60
            ? 'bg-slate-100 text-slate-700 border-slate-200'
            : 'bg-rose-50 text-rose-700 border-rose-200';
        return `<span class="px-2.5 py-1 rounded-lg border text-xs font-medium ${color}">${escapeHtml(tag)} ${s.right}/${s.total}</span>`;
      })
      .join('');

    document.getElementById('result-details-list').innerHTML = results
      .map((r, idx) => {
        const q = r.question;
        const tierInfo = NS.TIER_META[q.tier] || NS.TIER_META.B;
        const reasonTag = r.errorReason
          ? `<span class="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-[11px] font-semibold">歸因：${escapeHtml(r.errorReason)}</span>`
          : '';
        return `
          <div class="p-4 rounded-2xl border ${r.isCorrect ? 'border-slate-200 bg-white' : 'border-rose-200 bg-rose-50/40'} space-y-2.5">
            <div class="flex items-start justify-between gap-3">
              <div class="text-sm text-slate-900 leading-relaxed">
                <span class="font-bold mr-1.5">第 ${idx + 1} 題.</span>
                <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold mr-1 ${tierInfo.badgeClass}">${tierInfo.shortLabel}</span>
                ${formatRichText(q.question)}
              </div>
              <span class="px-2.5 py-0.5 rounded-lg text-xs font-bold shrink-0 ${
                r.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }">${r.isCorrect ? '答對' : '答錯'}</span>
            </div>

            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">你的作答：<strong>${escapeHtml(r.userAns || '未作答')}</strong></span>
              <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 font-semibold">正確答案：${q.answer}</span>
              ${reasonTag}
            </div>

            <div class="text-xs text-slate-600 bg-slate-50 px-3.5 py-2.5 rounded-xl leading-relaxed">
              <strong>詳解：</strong>${formatRichText(q.explanation)}
            </div>
          </div>
        `;
      })
      .join('');

    switchView('result');
    renderMathInElementSafe(document.getElementById('view-result'));
  }

  /**
   * ============================================================================
   * 6. 拍照上傳批改台（防重複批改＋錯誤歸因快標＋標準答案詳解）
   * ============================================================================
   */
  function renderPhotoGraderView() {
    const selector = document.getElementById('photo-exam-selector');
    const alreadyBanner = document.getElementById('photo-already-graded-banner');

    if (state.savedExams.length === 0) {
      selector.innerHTML = `<option value="">尚未產生試卷（請先至出題測驗產生考卷）</option>`;
      alreadyBanner.classList.add('hidden');
      document.getElementById('photo-grading-questions-list').innerHTML = `
        <div class="text-center py-12 text-sm text-slate-400">請先產生並下載／列印一份試卷後，即可在此上傳手寫照片批改</div>
      `;
      document.getElementById('photo-grade-live-score').textContent = '尚無試卷';
      return;
    }

    selector.innerHTML = state.savedExams
      .map(ex => {
        const tag = ex.graded ? ` [已批改 ${ex.score}分]` : ' [待批改]';
        return `<option value="${ex.examId}">${ex.examId}｜${ex.semester} ${ex.version}版 ${ex.scope}${tag}</option>`;
      })
      .join('');

    if (!state.photoGraderExamId || !state.savedExams.some(e => e.examId === state.photoGraderExamId)) {
      const firstUngraded = state.savedExams.find(e => !e.graded);
      state.photoGraderExamId = (firstUngraded || state.savedExams[0]).examId;
    }
    selector.value = state.photoGraderExamId;
    onSelectPhotoGraderExam(state.photoGraderExamId);
  }

  function onSelectPhotoGraderExam(examId) {
    state.photoGraderExamId = examId;
    const exam = state.savedExams.find(e => e.examId === examId);
    if (!exam) return;

    const alreadyBanner = document.getElementById('photo-already-graded-banner');
    alreadyBanner.classList.toggle('hidden', !exam.graded);
    if (exam.graded) {
      document.getElementById('photo-already-graded-text').textContent =
        `此試卷已完成批改（原得分：${exam.score} 分）。若需更正對錯可重新核對並確認，或直接檢視原批改結果。`;
    }

    state.photoGradingMarks = {};
    state.photoErrorReasons = {};

    const prevMap = {};
    (exam.gradedResults || []).forEach(r => {
      prevMap[r.questionId] = r;
    });

    exam.questions.forEach(q => {
      if (exam.graded && prevMap[q.id]) {
        state.photoGradingMarks[q.id] = !!prevMap[q.id].isCorrect;
        state.photoErrorReasons[q.id] = prevMap[q.id].errorReason || '';
      } else {
        state.photoGradingMarks[q.id] = true;
        state.photoErrorReasons[q.id] = '';
      }
    });

    renderPhotoGradingChecklist(exam);
    updatePhotoGraderScorePreview(exam);
    renderMathInElementSafe(document.getElementById('view-photo-grade'));
    refreshIcons();
  }

  function renderPhotoGradingChecklist(exam) {
    document.getElementById('photo-grading-questions-list').innerHTML = exam.questions
      .map((q, idx) => {
        const isCorrect = !!state.photoGradingMarks[q.id];
        const reason = state.photoErrorReasons[q.id] || '';
        const reasonPicker = !isCorrect
          ? `
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              <span class="text-[11px] text-rose-700 font-semibold">錯因（選填）：</span>
              ${ERROR_REASONS.map(r => {
                const active = reason === r;
                return `<button type="button" onclick="setPhotoErrorReason('${escapeHtml(q.id)}', '${r}')" class="px-2 py-0.5 rounded-lg text-[11px] font-medium border transition-colors ${
                  active ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-600 border-slate-200 hover:border-amber-400'
                }">${r}</button>`;
              }).join('')}
            </div>
          `
          : '';

        return `
          <div class="p-3.5 rounded-2xl border ${isCorrect ? 'border-slate-200 bg-white' : 'border-rose-300 bg-rose-50/40'} space-y-2">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="space-y-1 flex-1 min-w-0">
                <div class="text-xs font-bold text-slate-800">第 ${idx + 1} 題 <span class="font-normal text-slate-400">· ${escapeHtml(q.conceptTag)}</span></div>
                <div class="text-xs text-slate-700 leading-relaxed">${formatRichText(q.question)}</div>
                <div class="inline-block px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 text-xs font-bold">
                  正確答案：${q.answer}
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="togglePhotoQuestionMark('${escapeHtml(q.id)}', true)" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  isCorrect ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-300'
                }">答對</button>
                <button type="button" onclick="togglePhotoQuestionMark('${escapeHtml(q.id)}', false)" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  !isCorrect ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-600 border-slate-300'
                }">答錯</button>
              </div>
            </div>
            ${reasonPicker}
            <details class="text-xs text-slate-600">
              <summary class="cursor-pointer text-slate-500 hover:text-slate-800">檢視詳解</summary>
              <div class="mt-1 pt-1 border-t border-slate-100 leading-relaxed">${formatRichText(q.explanation)}</div>
            </details>
          </div>
        `;
      })
      .join('');
  }

  function togglePhotoQuestionMark(qId, isCorrect) {
    state.photoGradingMarks[qId] = isCorrect;
    if (isCorrect) state.photoErrorReasons[qId] = '';
    const exam = state.savedExams.find(e => e.examId === state.photoGraderExamId);
    if (exam) {
      renderPhotoGradingChecklist(exam);
      updatePhotoGraderScorePreview(exam);
      renderMathInElementSafe(document.getElementById('photo-grading-questions-list'));
    }
  }

  function setPhotoErrorReason(qId, reason) {
    state.photoErrorReasons[qId] = state.photoErrorReasons[qId] === reason ? '' : reason;
    const exam = state.savedExams.find(e => e.examId === state.photoGraderExamId);
    if (exam) {
      renderPhotoGradingChecklist(exam);
      renderMathInElementSafe(document.getElementById('photo-grading-questions-list'));
    }
  }

  function updatePhotoGraderScorePreview(exam) {
    const total = exam.questions.length;
    const right = exam.questions.filter(q => state.photoGradingMarks[q.id]).length;
    const score = Math.round((right / total) * 100);
    document.getElementById('photo-grade-live-score').textContent = `預估：${score} 分（對 ${right}/${total} 題）`;
  }

  function handleExamPhotoUpload(event) {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    const container = document.getElementById('uploaded-photos-container');
    const list = document.getElementById('photo-preview-list');
    list.innerHTML = '';
    state.photoZoom = 1;
    state.photoRotation = 0;
    list.style.transform = 'scale(1) rotate(0deg)';

    files.forEach((file, idx) => {
      const reader = new FileReader();
      reader.onload = e => {
        const div = document.createElement('div');
        div.className = 'bg-white p-2 rounded-xl border border-slate-200';
        div.innerHTML = `
          <div class="text-[11px] font-semibold text-slate-500 mb-1">第 ${idx + 1} 頁：${escapeHtml(file.name)}</div>
          <img src="${e.target.result}" alt="考卷照片" class="w-full h-auto rounded-lg" />
        `;
        list.appendChild(div);
      };
      reader.readAsDataURL(file);
    });

    container.classList.remove('hidden');
    showToast(`已載入 ${files.length} 張考卷照片`, 'success');
  }

  function adjustPhotoZoom(delta) {
    state.photoZoom = Math.max(0.6, Math.min(2.2, state.photoZoom + delta));
    document.getElementById('photo-preview-list').style.transform = `scale(${state.photoZoom}) rotate(${state.photoRotation}deg)`;
  }

  function rotatePhotoPreview() {
    state.photoRotation = (state.photoRotation + 90) % 360;
    document.getElementById('photo-preview-list').style.transform = `scale(${state.photoZoom}) rotate(${state.photoRotation}deg)`;
  }

  function finalizePhotoGrading() {
    const exam = state.savedExams.find(e => e.examId === state.photoGraderExamId);
    if (!exam) return;

    const runSave = allowRegrade => {
      state.elapsedSeconds = 0;
      const results = exam.questions.map(q => {
        const isCorrect = !!state.photoGradingMarks[q.id];
        return {
          question: q,
          userAns: isCorrect ? '紙本作答正確' : '紙本作答錯誤',
          isCorrect,
          errorReason: isCorrect ? '' : (state.photoErrorReasons[q.id] || '')
        };
      });
      finalizeExamGrading(exam, results, 'photo', allowRegrade);
    };

    if (exam.graded) {
      openConfirmDialog({
        title: '覆蓋原批改紀錄',
        message: `試卷 ${exam.examId} 已經批改過（原 ${exam.score} 分），確定要以本次核對結果覆蓋成績嗎？`,
        confirmText: '確認覆蓋',
        confirmStyle: 'indigo',
        onConfirm: () => runSave(true)
      });
      return;
    }

    runSave(false);
  }

  function viewPhotoGraderReport() {
    const exam = state.savedExams.find(e => e.examId === state.photoGraderExamId);
    if (exam && exam.graded) openGradedReportByExam(exam);
  }

  /**
   * ============================================================================
   * 7. 錯題訂正閉環（支援「重作原題」與「同考點變形練習」）
   * ============================================================================
   */
  function renderMistakesView(filterMode = 'pending') {
    state.mistakeFilter = filterMode;
    document.getElementById('filter-mistake-pending').className =
      filterMode === 'pending'
        ? 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-sm'
        : 'px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-600';
    document.getElementById('filter-mistake-all').className =
      filterMode === 'all'
        ? 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-sm'
        : 'px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-600';

    const list = filterMode === 'pending' ? state.mistakes.filter(m => !m.corrected) : state.mistakes;
    const container = document.getElementById('mistakes-list-container');

    if (list.length === 0) {
      container.innerHTML = `<div class="text-center py-12 text-sm text-slate-400">目前沒有${filterMode === 'pending' ? '待訂正的' : ''}錯題紀錄</div>`;
      return;
    }

    container.innerHTML = list
      .map(m => {
        const q = m.question;
        const tierInfo = NS.TIER_META[q.tier] || NS.TIER_META.B;
        const reasonBadge = m.errorReason
          ? `<span class="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-[11px] font-semibold">錯因：${escapeHtml(m.errorReason)}</span>`
          : '';
        const svgBlock = q.svg ? `<div class="my-2">${q.svg}</div>` : '';
        return `
          <div class="p-5 rounded-2xl border ${m.corrected ? 'border-slate-200 bg-slate-50/50' : 'border-rose-200 bg-white'} space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${tierInfo.badgeClass}">${tierInfo.shortLabel}</span>
                <span class="text-xs font-semibold text-slate-600">${escapeHtml(q.semester)} · ${escapeHtml(q.conceptTag)}（來自 ${escapeHtml(m.examId)}）</span>
                ${reasonBadge}
              </div>
              <span class="px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                m.corrected ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }">${m.corrected ? (m.correctedMode === 'variant' ? '已訂正（變形題通過）' : '已訂正') : '待訂正'}</span>
            </div>

            <div class="text-sm text-slate-900 leading-relaxed">${formatRichText(q.question)}</div>
            ${svgBlock}

            <div class="flex flex-wrap gap-2 text-xs">
              <span class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700">原錯誤作答：${escapeHtml(m.userAns)}</span>
              <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 font-bold">正確答案：${q.answer}</span>
            </div>

            <details class="text-xs text-slate-600 bg-slate-50 px-3.5 py-2.5 rounded-xl">
              <summary class="cursor-pointer font-semibold text-slate-700">檢視分步詳解</summary>
              <div class="mt-1.5 leading-relaxed">${formatRichText(q.explanation)}</div>
            </details>

            <div class="flex flex-wrap justify-end gap-2">
              <button onclick="openRetryModal('${m.mistakeId}', 'original')" class="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">
                重作原題
              </button>
              <button onclick="openRetryModal('${m.mistakeId}', 'variant')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors">
                同考點變形練習
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    renderMathInElementSafe(container);
  }

  function openRetryModal(mistakeId, mode = 'original') {
    const m = state.mistakes.find(item => item.mistakeId === mistakeId);
    if (!m) return;

    const practiceQ = mode === 'variant'
      ? NS.generateVariantQuestion(m.question, state.profile.schoolType)
      : { ...m.question, options: m.question.options ? m.question.options.slice().sort(() => Math.random() - 0.5) : undefined };

    state.retryContext = { mistake: m, mode, practiceQuestion: practiceQ };

    document.getElementById('retry-modal-title').textContent =
      mode === 'variant'
        ? `同考點變形練習 · ${m.question.conceptTag}`
        : `錯題原題訂正 · ${m.question.conceptTag}`;

    const svgBlock = practiceQ.svg ? `<div class="my-2.5">${practiceQ.svg}</div>` : '';
    document.getElementById('retry-question-body').innerHTML = `${formatRichText(practiceQ.question)}${svgBlock}`;
    document.getElementById('retry-feedback-box').classList.add('hidden');

    const inputArea = document.getElementById('retry-input-area');
    if (practiceQ.type === 'choice') {
      const labels = ['A', 'B', 'C', 'D'];
      inputArea.innerHTML = practiceQ.options
        .map(
          (opt, idx) => `
          <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer mb-2">
            <input type="radio" name="retry_opt" value="${escapeHtml(opt)}" class="text-indigo-600" />
            <span class="font-bold text-xs text-slate-500">(${labels[idx]})</span>
            <span class="text-sm">${opt}</span>
          </label>
        `
        )
        .join('');
    } else {
      inputArea.innerHTML = `
        <div class="space-y-1.5">
          <input type="text" id="retry-fill-input" oninput="updateRetryPreview(this.value)" placeholder="請重新計算並輸入答案..."
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <div id="retry-math-preview" class="hidden text-xs text-indigo-700"></div>
        </div>
      `;
    }

    document.getElementById('retry-modal').classList.remove('hidden');
    renderMathInElementSafe(document.getElementById('retry-modal'));
  }

  function updateRetryPreview(rawVal) {
    const el = document.getElementById('retry-math-preview');
    if (!el) return;
    if (!rawVal || !rawVal.trim()) {
      el.classList.add('hidden');
      el.innerHTML = '';
      return;
    }
    el.classList.remove('hidden');
    el.innerHTML = `<span class="text-[11px] text-slate-400 mr-1">公式預覽：</span><span>$${escapeHtml(NS.inputToPreviewTex(rawVal))}$</span>`;
    renderMathInElementSafe(el);
  }

  function closeRetryModal() {
    document.getElementById('retry-modal').classList.add('hidden');
    state.retryContext = null;
  }

  function checkRetrySubmission() {
    if (!state.retryContext) return;
    const { mistake, mode, practiceQuestion } = state.retryContext;
    let ans = '';
    if (practiceQuestion.type === 'choice') {
      const checked = document.querySelector('input[name="retry_opt"]:checked');
      ans = checked ? checked.value : '';
    } else {
      ans = document.getElementById('retry-fill-input')?.value || '';
    }

    const ok = NS.checkQuestionCorrect(practiceQuestion, ans);
    const fb = document.getElementById('retry-feedback-box');
    fb.classList.remove('hidden');

    if (ok) {
      mistake.corrected = true;
      mistake.correctedMode = mode;
      const tag = mistake.question.conceptTag;
      const bonus = mode === 'variant' ? 12 : 8;
      state.mastery[tag] = Math.min(100, (state.mastery[tag] ?? 55) + bonus);
      saveStateToStorage();
      renderDashboard();
      renderMistakesView(state.mistakeFilter);
      fb.className = 'p-3.5 rounded-xl text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold leading-relaxed';
      fb.textContent = mode === 'variant'
        ? `變形題挑戰成功！已標記為「已訂正」並回補「${tag}」熟練度 +${bonus} 分。`
        : `訂正成功！已標記為「已訂正」並回補「${tag}」熟練度 +${bonus} 分。`;
    } else {
      fb.className = 'p-3.5 rounded-xl text-xs bg-rose-50 text-rose-800 border border-rose-200 leading-relaxed';
      fb.innerHTML = `尚未答對，標準答案為 <strong>${practiceQuestion.answer}</strong>。<br>詳解：${practiceQuestion.explanation}`;
      renderMathInElementSafe(fb);
    }
  }

  /**
   * ============================================================================
   * 8. 學習紀錄與熟練度曲線
   * ============================================================================
   */
  function renderHistoryView() {
    const { semester } = state.profile;
    const concepts = NS.getSemesterAllConcepts(semester);
    document.getElementById('history-semester-label').textContent = semester;

    document.getElementById('history-mastery-grid').innerHTML = concepts
      .map(tag => {
        const tested = typeof state.mastery[tag] === 'number';
        const score = tested ? state.mastery[tag] : 65;
        const barColor = !tested ? 'bg-slate-300' : score < 60 ? 'bg-rose-500' : score >= 85 ? 'bg-emerald-500' : 'bg-indigo-600';
        const statusText = !tested ? '未施測' : score < 60 ? `${score} 分 · 弱項加強` : score >= 85 ? `${score} 分 · 精熟` : `${score} 分`;
        return `
          <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
            <div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-800">
              <span class="truncate">${escapeHtml(tag)}</span>
              <span class="shrink-0 ${score < 60 && tested ? 'text-rose-600' : 'text-slate-600'}">${statusText}</span>
            </div>
            <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div class="${barColor} h-full rounded-full transition-all" style="width: ${score}%"></div>
            </div>
          </div>
        `;
      })
      .join('');

    const listEl = document.getElementById('history-list-container');
    if (state.savedExams.length === 0) {
      listEl.innerHTML = `<div class="text-center py-10 text-sm text-slate-400">尚無測驗紀錄</div>`;
      return;
    }

    listEl.innerHTML = state.savedExams
      .map(ex => {
        const reportBtn = ex.graded
          ? `<button onclick="openGradedReportById('${ex.examId}')" class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100">批改報告</button>`
          : '';
        return `
          <div class="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-xs font-bold">${escapeHtml(ex.examId)}</span>
                <span class="text-sm font-bold text-slate-800">${escapeHtml(ex.semester)}｜${escapeHtml(ex.version)}版｜${escapeHtml(ex.scope)}</span>
                <span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-medium">${escapeHtml(ex.schoolType)}</span>
                <span class="text-xs font-bold ${ex.graded ? 'text-indigo-600' : 'text-amber-600'}">
                  ${ex.graded ? `${ex.score} 分` : '待批改'}
                </span>
              </div>
              <div class="text-xs text-slate-500 mt-1">出卷日期：${escapeHtml(ex.createdAt)} · ${ex.questions.length} 題模擬段考</div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="openExamById('${ex.examId}')" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50">${ex.graded ? '檢視／列印卷' : '繼續作答'}</button>
              ${reportBtn}
              <button onclick="openPhotoGradeById('${ex.examId}')" class="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold hover:bg-indigo-100">拍照批改</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function openExamById(examId) {
    const ex = state.savedExams.find(e => e.examId === examId);
    if (ex) openExamPaper(ex, false);
  }

  function openGradedReportById(examId) {
    const ex = state.savedExams.find(e => e.examId === examId);
    if (ex && ex.graded) openGradedReportByExam(ex);
  }

  function openPhotoGradeById(examId) {
    state.photoGraderExamId = examId;
    switchView('photo-grade');
  }

  function resetCurrentStudentProgress() {
    const current = getActiveStudent();
    if (!current) return;
    openConfirmDialog({
      title: '重置本生學習紀錄',
      message: `確定要清空「${current.name}」所有的考點熟練度、歷史試卷與錯題本嗎？建議先點選「匯出備份」以防遺失。`,
      confirmText: '確認重置',
      confirmStyle: 'rose',
      onConfirm: () => {
        state.mastery = {};
        state.savedExams = [];
        state.mistakes = [];
        state.currentExam = null;
        state.photoGraderExamId = null;
        saveStateToStorage();
        renderDashboard();
        renderHistoryView();
        showToast(`已重置「${current.name}」的學習與測驗紀錄`, 'info');
      }
    });
  }

  /**
   * ============================================================================
   * 9. 掛載全域互動函式並初始化
   * ============================================================================
   */
  Object.assign(global, {
    switchView,
    updateProfileField,
    selectExamScope,
    generateNewExam,
    openStudentAuthModal,
    closeStudentAuthModal,
    selectSavedStudentFromModal,
    handleStudentLoginSubmit,
    logoutCurrentStudent,
    deleteStudentAccount,
    exportBackupJson,
    handleImportBackupJson,
    recordAnswer,
    setActiveFillInput,
    insertMathSymbol,
    setPrintLayoutMode,
    triggerPrintExam,
    submitOnlineExam,
    viewCurrentGradedReport,
    onSelectPhotoGraderExam,
    togglePhotoQuestionMark,
    setPhotoErrorReason,
    handleExamPhotoUpload,
    adjustPhotoZoom,
    rotatePhotoPreview,
    finalizePhotoGrading,
    viewPhotoGraderReport,
    renderMistakesView,
    openRetryModal,
    updateRetryPreview,
    closeRetryModal,
    checkRetrySubmission,
    openExamById,
    openGradedReportById,
    openPhotoGradeById,
    resetCurrentStudentProgress,
    closeConfirmDialog,
    executeConfirmDialog
  });

  window.addEventListener('DOMContentLoaded', () => {
    loadStateFromStorage();
    updateHeaderStudentDisplay();
    renderDashboard();
    refreshIcons();
    renderMathInElementSafe();

    if (!getActiveStudent()) {
      openStudentAuthModal(false);
    }
  });
})(window);
