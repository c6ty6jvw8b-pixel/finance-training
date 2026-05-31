import { useState, useRef, useEffect } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream:  #FAF6EF;
    --cream2: #F2EDE3;
    --cream3: #E8DFD2;
    --cream4: #D8CCC0;
    --orange: #C8420A;
    --orange2:#E05A1A;
    --dark:   #1A1208;
    --mid:    #5C4A36;
    --light:  #9C8470;
    --white:  #FFFCF7;
    --m1: #C8420A;
    --m2: #7A5C2A;
    --m3: #2A5C5C;
    --m4: #5C2A4A;
    --f-serif: 'Cormorant Garamond', Georgia, serif;
    --f-sans:  'DM Sans', 'Helvetica Neue', sans-serif;
  }

  body { background: var(--cream); color: var(--dark); font-family: var(--f-sans); }

  /* ── LAYOUT ── */
  .page { min-height: 100vh; background: var(--cream); }
  .inner { max-width: 680px; margin: 0 auto; padding: 0 24px; }

  /* ── TOPBAR ── */
  .topbar {
    position: sticky; top: 0; z-index: 100;
    background: var(--white);
    border-bottom: 1px solid var(--cream3);
    padding: 0 28px;
  }
  .topbar-inner {
    display: flex; align-items: center; gap: 20px; height: 56px;
  }
  .back-btn {
    background: none; border: none; cursor: pointer;
    font-family: var(--f-sans); font-size: 11px; font-weight: 500;
    color: var(--light); letter-spacing: 0.12em; text-transform: uppercase;
    display: flex; align-items: center; gap: 6px; padding: 0; flex-shrink: 0;
    transition: color 0.15s;
  }
  .back-btn:hover { color: var(--orange); }
  .breadcrumb {
    font-size: 11px; color: var(--light); letter-spacing: 0.1em;
    text-transform: uppercase; flex-shrink: 0;
  }

  /* ── SEARCH ── */
  .search-wrap { position: relative; }
  .search-bar {
    display: flex; align-items: center; gap: 8px;
    background: var(--cream2); border: 1px solid var(--cream3);
    padding: 7px 14px; width: 220px;
    transition: border-color 0.15s;
  }
  .search-bar:focus-within { border-color: var(--orange); }
  .search-bar input {
    flex: 1; border: none; background: none; outline: none;
    font-family: var(--f-sans); font-size: 12px; color: var(--dark);
    letter-spacing: 0.02em; min-width: 0;
  }
  .search-bar input::placeholder { color: var(--light); }
  .search-go {
    background: none; border: none; cursor: pointer;
    font-family: var(--f-sans); font-size: 10px; font-weight: 600;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--orange); padding: 0; flex-shrink: 0;
    transition: opacity 0.15s;
  }
  .search-go:hover { opacity: 0.7; }
  .search-result {
    position: absolute; right: 0; top: calc(100% + 4px);
    width: 340px; background: var(--white);
    border: 1px solid var(--cream3);
    border-top: 2px solid var(--orange);
    box-shadow: 0 12px 40px rgba(26,18,8,0.12);
    z-index: 200;
  }
  .sr-header {
    padding: 16px 20px 12px;
    border-bottom: 1px solid var(--cream3);
  }
  .sr-term {
    font-family: var(--f-serif); font-size: 22px; font-weight: 500;
    color: var(--dark); letter-spacing: -0.02em; margin-bottom: 8px;
    font-style: italic;
  }
  .sr-badges { display: flex; gap: 6px; }
  .badge {
    font-size: 9px; font-weight: 600; letter-spacing: 0.14em;
    text-transform: uppercase; padding: 3px 8px; border: 1px solid currentColor;
  }
  .sr-body { padding: 14px 20px; }
  .sr-def { font-size: 13px; line-height: 1.85; color: var(--dark); margin-bottom: 12px; }
  .sr-example {
    background: var(--cream2); padding: 12px 14px;
    border-left: 2px solid var(--orange);
  }
  .sr-ex-label {
    font-size: 9px; font-weight: 700; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--orange); margin-bottom: 6px;
    display: block;
  }
  .sr-ex-text { font-size: 12px; line-height: 1.8; color: var(--mid); }

  /* ── HOME ── */
  .home-hero {
    background: var(--white);
    border-bottom: 1px solid var(--cream3);
    padding: 52px 28px 36px;
  }
  .home-kicker {
    font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase;
    color: var(--light); margin-bottom: 16px; font-weight: 400;
  }
  .home-title {
    font-family: var(--f-serif); font-size: 44px; font-weight: 300;
    color: var(--dark); letter-spacing: -0.03em; line-height: 1.1;
    margin-bottom: 14px;
  }
  .home-title em { font-style: italic; color: var(--orange); }
  .home-sub {
    font-size: 14px; color: var(--mid); line-height: 1.7;
    max-width: 460px; margin-bottom: 32px; font-weight: 300;
  }
  .progress-row {
    display: flex; align-items: center; gap: 16px; margin-bottom: 28px;
  }
  .progress-track {
    flex: 1; height: 1px; background: var(--cream3); position: relative;
  }
  .progress-fill {
    position: absolute; left: 0; top: 0; height: 100%;
    background: var(--orange); transition: width 0.6s ease;
  }
  .progress-label {
    font-size: 11px; color: var(--light); letter-spacing: 0.06em;
    white-space: nowrap; flex-shrink: 0;
  }
  .resume-btn {
    display: flex; align-items: center; gap: 14px;
    background: var(--dark); color: var(--white); border: none;
    padding: 14px 20px; cursor: pointer; font-family: var(--f-sans);
    width: 100%; text-align: left; transition: background 0.15s;
  }
  .resume-btn:hover { background: var(--orange); }
  .resume-btn-label {
    font-size: 9px; font-weight: 600; letter-spacing: 0.18em;
    text-transform: uppercase; color: rgba(255,252,247,0.5); margin-bottom: 3px;
  }
  .resume-btn-title { font-size: 14px; font-weight: 400; letter-spacing: 0.01em; }

  /* ── MODULE LIST ── */
  .section-label {
    font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase;
    color: var(--light); padding: 28px 28px 14px; font-weight: 400;
  }
  .modules-list { padding: 0 28px 60px; display: flex; flex-direction: column; gap: 2px; }
  .module-card {
    background: var(--white); border: 1px solid var(--cream3);
    display: flex; cursor: pointer; transition: border-color 0.15s, box-shadow 0.15s;
    text-align: left; font-family: var(--f-sans);
  }
  .module-card:hover { border-color: var(--cream4); box-shadow: 0 2px 16px rgba(26,18,8,0.06); }
  .module-accent { width: 3px; flex-shrink: 0; }
  .module-body { padding: 20px 20px 20px 22px; flex: 1; display: flex; align-items: center; gap: 20px; }
  .module-num {
    font-family: var(--f-serif); font-size: 36px; font-weight: 300;
    font-style: italic; line-height: 1; flex-shrink: 0; opacity: 0.18;
  }
  .module-info { flex: 1; }
  .module-meta {
    font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--light); margin-bottom: 5px; font-weight: 400;
  }
  .module-title {
    font-family: var(--f-serif); font-size: 20px; font-weight: 400;
    color: var(--dark); margin-bottom: 3px; letter-spacing: -0.01em;
  }
  .module-sub {
    font-size: 12px; color: var(--light); font-style: italic; margin-bottom: 12px;
  }
  .module-progress-row { display: flex; align-items: center; gap: 10px; }
  .mini-track { flex: 1; height: 1px; background: var(--cream3); max-width: 80px; position: relative; }
  .mini-fill { position: absolute; left:0; top:0; height:100%; transition: width 0.4s; }
  .mini-label { font-size: 11px; color: var(--light); }
  .quiz-score { font-size: 11px; font-weight: 500; }

  /* ── MODULE VIEW ── */
  .module-header {
    background: var(--white); border-bottom: 1px solid var(--cream3);
    padding: 40px 28px 32px;
  }
  .mod-kicker {
    font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--light); margin-bottom: 12px;
  }
  .mod-title {
    font-family: var(--f-serif); font-size: 34px; font-weight: 300;
    letter-spacing: -0.02em; color: var(--dark); margin-bottom: 6px;
    font-style: italic;
  }
  .mod-sub { font-size: 14px; color: var(--light); font-weight: 300; }
  .lessons-list { padding: 24px 28px; display: flex; flex-direction: column; gap: 2px; }
  .lesson-item {
    display: flex; align-items: center; gap: 16px;
    background: var(--white); border: 1px solid var(--cream3);
    padding: 16px 20px; cursor: pointer; font-family: var(--f-sans);
    transition: border-color 0.15s;
    text-align: left;
  }
  .lesson-item:hover { border-color: var(--cream4); }
  .lesson-item.done { border-color: transparent; border-left: 2px solid var(--orange); }
  .lesson-icon {
    width: 32px; height: 32px; display: flex; align-items: center;
    justify-content: center; flex-shrink: 0; font-size: 15px;
  }
  .lesson-meta { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--light); margin-bottom: 3px; }
  .lesson-title { font-size: 14px; color: var(--dark); font-weight: 400; }
  .lesson-title.done { color: var(--orange); }
  .diff-badge {
    font-size: 9px; font-weight: 600; letter-spacing: 0.14em;
    text-transform: uppercase; padding: 2px 7px; border: 1px solid currentColor;
    flex-shrink: 0;
  }
  .quiz-cta {
    margin: 8px 28px 40px;
    background: var(--white); border: 1px solid var(--cream3);
    padding: 24px 28px; text-align: center;
  }
  .quiz-cta.active { border-color: var(--orange); }
  .quiz-cta-label {
    font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--orange); margin-bottom: 12px; display: block; font-weight: 600;
  }
  .cta-btn {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: var(--f-sans); font-size: 11px; font-weight: 600;
    letter-spacing: 0.12em; text-transform: uppercase; padding: 12px 28px;
    cursor: pointer; border: none; transition: opacity 0.15s;
  }
  .cta-btn:hover { opacity: 0.85; }
  .cta-btn-ghost {
    background: transparent; border: 1px solid var(--orange);
    color: var(--orange); font-family: var(--f-sans); font-size: 11px;
    font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    padding: 10px 24px; cursor: pointer; display: inline-block;
    transition: all 0.15s;
  }
  .cta-btn-ghost:hover { background: var(--orange); color: var(--white); }
  .locked-notice {
    font-size: 11px; letter-spacing: 0.08em; color: var(--light); text-transform: uppercase;
  }

  /* ── LESSON VIEW ── */
  .lesson-hero {
    background: var(--white); border-bottom: 1px solid var(--cream3);
    padding: 44px 28px 36px;
  }
  .lesson-kicker {
    font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase;
    margin-bottom: 12px; display: flex; align-items: center; gap: 10px;
  }
  .lesson-h1 {
    font-family: var(--f-serif); font-size: 38px; font-weight: 300;
    letter-spacing: -0.025em; line-height: 1.1; color: var(--dark);
    margin-bottom: 20px; font-style: italic;
  }
  .lesson-intro {
    font-family: var(--f-serif); font-size: 17px; font-weight: 300;
    color: var(--mid); line-height: 1.85; padding-left: 18px;
    border-left: 1px solid var(--cream4); margin-bottom: 0; font-style: italic;
  }
  .lesson-body { padding: 36px 28px 20px; }
  .section-block { margin-bottom: 36px; }
  .section-heading {
    font-size: 10px; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; margin-bottom: 14px; padding-bottom: 8px;
    border-bottom: 1px solid var(--cream3);
  }
  .section-text {
    font-size: 15px; line-height: 1.85; color: var(--dark);
    margin-bottom: 14px; font-weight: 300;
  }
  .section-list { display: flex; flex-direction: column; gap: 1px; margin-bottom: 14px; }
  .section-list-item {
    font-size: 14px; line-height: 1.75; color: var(--mid);
    padding: 10px 14px; background: var(--white); border: 1px solid var(--cream3);
    font-weight: 300;
  }
  .example-block {
    background: var(--white); border: 1px solid var(--cream3);
    border-left: 2px solid var(--orange); padding: 16px 20px; margin-top: 12px;
  }
  .example-label {
    font-size: 9px; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--orange); margin-bottom: 10px; display: block;
  }
  .example-text { font-size: 13px; line-height: 1.85; color: var(--mid); font-weight: 300; }

  /* ── LESSON NAV ── */
  .lesson-nav { padding: 0 28px 20px; display: flex; gap: 8px; }
  .btn-next {
    flex: 1; font-family: var(--f-sans); font-size: 11px; font-weight: 600;
    letter-spacing: 0.14em; text-transform: uppercase; padding: 14px 20px;
    border: none; cursor: pointer; transition: opacity 0.15s; color: var(--white);
  }
  .btn-next:hover { opacity: 0.88; }
  .btn-prev {
    font-family: var(--f-sans); font-size: 11px; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase; padding: 14px 18px;
    border: 1px solid var(--cream3); background: transparent; color: var(--light);
    cursor: pointer; transition: border-color 0.15s;
  }
  .btn-prev:hover { border-color: var(--cream4); }
  .next-lesson-hint {
    margin: 0 28px 16px; padding: 12px 16px;
    background: var(--white); border: 1px solid var(--cream3);
    display: flex; align-items: center; gap: 10px;
  }
  .next-hint-label { font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--light); }
  .next-hint-title { font-size: 13px; color: var(--dark); font-weight: 300; }

  /* ── CLARITY BOT ── */
  .clarity-wrap { margin: 8px 28px 40px; }
  .clarity-header {
    padding: 16px 20px; display: flex; align-items: center; gap: 12px;
  }
  .clarity-title { font-size: 13px; font-weight: 500; color: var(--dark); margin-bottom: 2px; }
  .clarity-sub { font-size: 11px; color: var(--light); letter-spacing: 0.02em; }
  .clarity-exchanges { padding: 16px 20px; display: flex; flex-direction: column; gap: 16px; background: var(--white); }
  .bubble-q {
    align-self: flex-end; max-width: 78%; padding: 10px 16px;
    font-size: 14px; line-height: 1.65; color: var(--white); font-weight: 300;
  }
  .bubble-a {
    padding: 14px 18px; font-size: 13px; line-height: 1.85;
    color: var(--dark); white-space: pre-wrap; font-weight: 300;
    border-left: 2px solid var(--orange); background: var(--cream2);
  }
  .clarity-input-row {
    display: flex; border-top: 1px solid var(--cream3); background: var(--cream2);
  }
  .clarity-input {
    flex: 1; border: none; background: transparent; outline: none;
    font-family: var(--f-sans); font-size: 13px; color: var(--dark);
    padding: 12px 16px; font-weight: 300;
  }
  .clarity-input::placeholder { color: var(--light); }
  .clarity-send {
    background: none; border: none; border-left: 1px solid var(--cream3);
    font-family: var(--f-sans); font-size: 10px; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase; padding: 12px 18px;
    cursor: pointer; transition: all 0.15s; flex-shrink: 0;
  }
  .clarity-done {
    padding: 16px 20px; display: flex; align-items: center; gap: 12px;
    background: var(--cream2); font-size: 13px; color: var(--mid);
  }

  /* ── QUIZ ── */
  .quiz-header { padding: 40px 28px 28px; background: var(--white); border-bottom: 1px solid var(--cream3); }
  .quiz-h1 { font-family: var(--f-serif); font-size: 30px; font-weight: 300; font-style: italic; letter-spacing: -0.02em; margin-bottom: 8px; }
  .quiz-sub { font-size: 12px; color: var(--light); letter-spacing: 0.06em; }
  .quiz-body { padding: 24px 28px 60px; display: flex; flex-direction: column; gap: 16px; }
  .q-card { background: var(--white); border: 1px solid var(--cream3); padding: 22px 24px; }
  .q-num { font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--light); margin-bottom: 10px; font-weight: 600; }
  .q-text { font-family: var(--f-serif); font-size: 18px; font-weight: 400; line-height: 1.5; color: var(--dark); margin-bottom: 16px; }
  .q-options { display: flex; flex-direction: column; gap: 2px; }
  .q-opt {
    text-align: left; padding: 12px 16px; border: 1px solid var(--cream3);
    background: var(--cream2); cursor: pointer; font-family: var(--f-sans);
    font-size: 13px; color: var(--dark); font-weight: 300; transition: all 0.12s;
    display: flex; gap: 10px; align-items: flex-start;
  }
  .q-opt:hover { border-color: var(--cream4); background: var(--white); }
  .q-opt.selected { border-color: var(--orange); background: #FDF4EE; color: var(--dark); }
  .q-opt.correct { border-color: #2A7A5C; background: #EAF4F0; color: #1A4A38; }
  .q-opt.wrong { border-color: #C43A2A; background: #FDF0EE; color: #8A2A1E; }
  .q-opt-letter { font-size: 11px; color: var(--light); flex-shrink: 0; padding-top: 1px; font-weight: 500; }
  .q-explanation {
    margin-top: 12px; padding: 12px 16px;
    background: var(--cream2); border-left: 2px solid var(--orange);
    font-size: 12px; line-height: 1.8; color: var(--mid); font-weight: 300;
  }
  .quiz-result {
    background: var(--white); border: 1px solid var(--cream3);
    padding: 36px 28px; text-align: center;
  }
  .quiz-score-big { font-family: var(--f-serif); font-size: 56px; font-weight: 300; font-style: italic; line-height: 1; margin-bottom: 12px; }
  .quiz-verdict { font-size: 13px; color: var(--mid); margin-bottom: 24px; font-weight: 300; line-height: 1.7; }
  .quiz-actions { display: flex; flex-direction: column; gap: 8px; align-items: center; }

  /* ── DASHBOARD ── */
  .dash-header { padding: 40px 28px 28px; background: var(--white); border-bottom: 1px solid var(--cream3); }
  .dash-h1 { font-family: var(--f-serif); font-size: 32px; font-weight: 300; font-style: italic; letter-spacing: -0.02em; margin-bottom: 24px; }
  .dash-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; margin-bottom: 2px; }
  .stat-card { background: var(--cream2); padding: 18px 20px; }
  .stat-label { font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--light); margin-bottom: 8px; font-weight: 600; }
  .stat-value { font-family: var(--f-serif); font-size: 28px; font-weight: 300; font-style: italic; color: var(--dark); }
  .dash-body { padding: 24px 28px 60px; display: flex; flex-direction: column; gap: 2px; }
  .dash-mod-card { background: var(--white); border: 1px solid var(--cream3); padding: 20px 24px; }
  .dash-mod-top { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 12px; }
  .dash-mod-dot { width: 10px; height: 10px; flex-shrink: 0; margin-top: 5px; }
  .dash-mod-name { font-size: 15px; font-weight: 400; color: var(--dark); flex: 1; }
  .dash-mod-pct { font-family: var(--f-serif); font-size: 20px; font-weight: 300; font-style: italic; flex-shrink: 0; }
  .dash-status { font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 700; display: block; margin-top: 2px; }
  .wrong-card { margin-top: 10px; padding: 12px 16px; background: #FDF0EE; border-left: 2px solid #C43A2A; }
  .wrong-q { font-size: 12px; font-weight: 500; color: #8A2A1E; margin-bottom: 4px; }
  .wrong-ans { font-size: 11px; color: var(--mid); margin-bottom: 3px; }
  .wrong-exp { font-size: 11px; color: var(--light); font-style: italic; line-height: 1.7; }
  .scores-btn {
    display: flex; align-items: center; gap: 6px;
    background: none; border: 1px solid var(--cream3); color: var(--light);
    font-family: var(--f-sans); font-size: 10px; font-weight: 600;
    letter-spacing: 0.14em; text-transform: uppercase; padding: 8px 14px;
    cursor: pointer; transition: all 0.15s;
  }
  .scores-btn:hover { border-color: var(--orange); color: var(--orange); }

  /* ── LOADING SPINNER ANIMATION ── */
  @keyframes spin { to { transform: rotate(360deg); } }
  .spin { animation: spin 0.8s linear infinite; display: inline-block; }
`;


function SearchBar() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const catColors = { Action:'#2A5C5C',Obligation:'#5C2A4A',Fonds:'#7A5C2A',Crypto:'#C8420A',Marché:'#2A5C5C',Banque:'#7A5C2A',Macro:'#5C2A4A',Produit:'#2A5C5C',Fiscalité:'#7A5C2A',Autre:'#9C8470' };

  const search = async (term) => {
    if (!term.trim()) return;
    setLoading(true); setResult(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1000,
          system:`Tu es un assistant pédagogique pour une formation finance destinée à une débutante complète. Quand on te soumet un terme financier, réponds UNIQUEMENT avec un JSON (rien d'autre, pas de markdown, pas de backticks) :
{"term":"le terme exact","definition":"définition claire en 2-3 phrases simples sans jargon","example":"exemple concret du quotidien en 1-2 phrases","category":"une parmi : Action | Obligation | Fonds | Crypto | Marché | Banque | Macro | Produit | Fiscalité | Autre","difficulty":"une parmi : Essentiel | Intermédiaire | Avancé"}`,
          messages:[{ role:"user", content:term }]
        })
      });
      const data = await res.json();
      const text = data.content?.find(b=>b.type==="text")?.text||"";
      setResult(JSON.parse(text.replace(/```json|```/g,"").trim()));
    } catch { setResult({ term, definition:"Définition non disponible.", example:"", category:"Autre", difficulty:"Essentiel" }); }
    setLoading(false);
  };

  return (
    <div className="search-wrap">
      <div className="search-bar">
        <i className="ti ti-search" style={{color:"#9C8470",fontSize:13}} aria-hidden="true"/>
        <input value={query} onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>{if(e.key==="Enter")search(query);if(e.key==="Escape"){setQuery("");setResult(null);}}}
          placeholder="Définir un terme..." />
        {(query||result) && <button onClick={()=>{setQuery("");setResult(null);}} style={{background:"none",border:"none",cursor:"pointer",color:"#9C8470",padding:0,lineHeight:1}}><i className="ti ti-x" style={{fontSize:12}}/></button>}
        <button onClick={()=>search(query)} disabled={!query.trim()||loading} className="search-go"
          style={{color: query.trim()?"#C8420A":"#9C8470"}}>
          {loading ? <i className="ti ti-loader-2 spin" style={{fontSize:12}}/> : "Go →"}
        </button>
      </div>
      {(loading||result) && (
        <div className="search-result">
          {loading ? (
            <div style={{padding:"14px 20px",fontSize:12,color:"#9C8470",letterSpacing:"0.06em"}}>Recherche...</div>
          ) : result && (
            <div>
              <div className="sr-header">
                <div className="sr-term">{result.term}</div>
                <div className="sr-badges">
                  <span className="badge" style={{color:catColors[result.category]||"#9C8470",borderColor:(catColors[result.category]||"#9C8470")+"40"}}>{result.category}</span>
                  <span className="badge" style={{color:"#9C8470",borderColor:"#E8DFD2"}}>{result.difficulty}</span>
                </div>
              </div>
              <div className="sr-body">
                <p className="sr-def">{result.definition}</p>
                {result.example && <div className="sr-example">
                  <span className="sr-ex-label">Exemple</span>
                  <span className="sr-ex-text">{result.example}</span>
                </div>}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const DIFF_COLORS = { Essentiel:"#2A5C5C", Intermédiaire:"#7A5C2A", Avancé:"#C8420A" };


const quizzes = {
  1: { title:"Quiz — Les Fondations", questions:[
    { id:"q1-1", question:"Quel est le rôle principal d'une banque centrale comme la BCE ?", options:["Accorder des crédits immobiliers aux particuliers","Fixer les taux directeurs et contrôler la masse monétaire","Gérer les portefeuilles d'actions des grandes entreprises","Collecter l'impôt sur le revenu"], answer:1, explanation:"La BCE fixe les taux directeurs pour contrôler l'inflation et la masse monétaire en zone euro. Elle ne gère pas de crédits individuels ni de portefeuilles." },
    { id:"q1-2", question:"Si l'inflation est à 4% et que ton livret rapporte 2%, que se passe-t-il réellement ?", options:["Tu gagnes 2% de pouvoir d'achat","Tu perds 2% de pouvoir d'achat","Ton capital est stable en valeur réelle","Ça dépend du taux d'imposition"], answer:1, explanation:"Rendement réel = rendement nominal - inflation = 2% - 4% = -2%. Tu t'appauvris de 2%/an même si ton solde augmente nominalement." },
    { id:"q1-3", question:"Que signifie le couple rendement/risque en finance ?", options:["Plus un investissement est rentable, moins il est risqué","Le risque et le rendement sont indépendants","Plus le rendement potentiel est élevé, plus le risque est grand","Un rendement élevé est accessible avec de la patience"], answer:2, explanation:"C'est la règle d'or : aucun rendement élevé n'existe sans risque élevé. Quiconque prétend le contraire ment." },
    { id:"q1-4", question:"Que fait l'AMF en France ?", options:["Elle fixe les taux des crédits bancaires","Elle surveille les marchés financiers et protège les investisseurs","Elle gère les réserves d'or de la France","Elle finance les entreprises du CAC 40"], answer:1, explanation:"L'AMF est le gendarme des marchés français : elle surveille, régule et sanctionne les abus de marché." }
  ]},
  2: { title:"Quiz — Les Produits Financiers", questions:[
    { id:"q2-1", question:"Tu achètes une action à 60€. Un an plus tard elle vaut 72€ et a versé 1,50€ de dividende. Quel est ton gain total ?", options:["12€","13,50€","10€","1,50€"], answer:1, explanation:"Plus-value = 72 - 60 = 12€. Dividende = 1,50€. Gain total = 13,50€ soit +22,5% sur la mise initiale." },
    { id:"q2-2", question:"Quand les taux d'intérêt montent, que se passe-t-il sur les obligations déjà émises ?", options:["Elles prennent de la valeur","Elles perdent de la valeur","Elles ne bougent pas","Ça dépend de la durée"], answer:1, explanation:"Une obligation à 1% devient peu attractive face à de nouvelles à 3%. Son cours baisse pour redevenir compétitive. C'est la relation inverse taux/prix des obligations." },
    { id:"q2-3", question:"Quelle est la principale différence entre un ETF et un fonds actif ?", options:["L'ETF est réservé aux professionnels","L'ETF réplique un indice mécaniquement avec des frais bas, le fonds actif cherche à le battre avec des frais élevés","L'ETF investit uniquement en actions","L'ETF garantit le capital"], answer:1, explanation:"L'ETF réplique passivement un indice à 0,1-0,5%/an. Le fonds actif a un gérant à 1,5-2,5%/an. +92% des fonds actifs sous-performent leur indice sur 15 ans selon SPIVA." },
    { id:"q2-4", question:"Quelle est la caractéristique principale du Bitcoin ?", options:["Émis et contrôlé par les banques centrales","Offre limitée à 21M d'unités, fonctionnement sans autorité centrale","Valeur stable car indexée sur le dollar","Adossé à des réserves d'or"], answer:1, explanation:"Le Bitcoin est décentralisé (aucune banque centrale) et son offre est plafonnée à 21 millions d'unités — c'est ce qui le différencie fondamentalement des monnaies traditionnelles." },
    { id:"q2-5", question:"Pourquoi l'or est-il considéré comme une valeur refuge ?", options:["Parce qu'il génère des dividendes réguliers","Parce qu'il monte souvent quand les actions baissent et protège contre l'inflation","Parce que son rendement est garanti par l'État","Parce qu'il est facile à revendre rapidement"], answer:1, explanation:"L'or a une corrélation négative avec les actions en période de crise. En 2008 : actions -40%, or +5%. En 2022 : S&P 500 -18%, or stable. C'est un actif de protection, pas d'enrichissement." },
    { id:"q2-6", question:"Qu'est-ce qu'un fonds monétaire ?", options:["Un fonds qui investit en actions de banques","Un placement très sécurisé qui investit dans des dettes à très court terme au rendement proche des taux directeurs","Un fonds qui réplique l'indice CAC 40","Un compte d'épargne réglementé comme le Livret A"], answer:1, explanation:"Le fonds monétaire prête à très court terme à des États ou grandes entreprises solides. Quasi sans risque, rendement lié aux taux directeurs, liquidité en 1-2 jours. C'est un 'parking à liquidités'." },
    { id:"q2-7", question:"Quelle est la principale contrainte du Private Equity par rapport aux actions cotées ?", options:["Le PE est plus risqué car les entreprises sont cotées en Bourse","Le capital est bloqué 5 à 10 ans et la liquidité est quasi nulle","Le PE ne peut investir que dans des startups","Le PE est accessible à partir de 100€"], answer:1, explanation:"Contrairement à une action en Bourse revendable en quelques secondes, le PE implique un capital bloqué 5-10 ans. C'est l'illiquidité qui justifie la prime de rendement (~15%/an vs ~10% pour les actions cotées)." },
    { id:"q2-8", question:"La flat tax (PFU) en France, c'est :", options:["Un impôt de 12,8% sur les plus-values financières","Un prélèvement global de 30% (12,8% IR + 17,2% prélèvements sociaux) sur la plupart des revenus du capital","Un impôt uniquement sur les dividendes","Un dispositif réservé aux non-résidents fiscaux"], answer:1, explanation:"La flat tax = 30% global = 12,8% d'impôt sur le revenu + 17,2% de prélèvements sociaux. Elle s'applique par défaut aux plus-values, dividendes et intérêts. Le barème progressif reste possible si plus avantageux." },
    { id:"q2-9", question:"Quel est l'avantage fiscal du PEA par rapport au Compte-Titres Ordinaire ?", options:["Les plus-values du PEA sont totalement exonérées d'impôt","Après 5 ans, les plus-values du PEA ne sont soumises qu'aux prélèvements sociaux (17,2%) et non à l'impôt sur le revenu","Le PEA permet d'investir dans toutes les classes d'actifs mondiales","Le PEA garantit le capital investi"], answer:1, explanation:"Après 5 ans de détention, le PEA est exonéré d'impôt sur le revenu sur les gains. Seuls les 17,2% de prélèvements sociaux s'appliquent, contre 30% (flat tax) sur un CTO. C'est un avantage fiscal majeur." }
  ]},
  3: { title:"Quiz — Les Marchés", questions:[
    { id:"q3-1", question:"Qu'est-ce que le CAC 40 ?", options:["Un fonds géré par l'État français","Un indice regroupant les 40 plus grandes capitalisations françaises sur Euronext Paris","Un taux fixé par la BCE","Une obligation souveraine française à 40 ans"], answer:1, explanation:"Le CAC 40 mesure la performance des 40 plus grandes entreprises françaises cotées sur Euronext Paris. Il sert de baromètre de la Bourse française." },
    { id:"q3-2", question:"Quel est le volume quotidien échangé sur le Forex ?", options:["500 milliards $","7 500 milliards $","200 milliards $","50 milliards $"], answer:1, explanation:"Le Forex est le plus grand marché financier du monde avec ~7 500 milliards $ échangés par jour, 24h/24, 5j/7 — sans place centrale." },
    { id:"q3-3", question:"Quelle est la principale caractéristique des marchés privés ?", options:["Accessibles à tous dès 100€","Entreprises non cotées, capital bloqué, liquidité faible","Plus transparents que les marchés publics","Réglementés par l'AMF en temps réel"], answer:1, explanation:"Les marchés privés concernent des entreprises non cotées. Moins transparents, moins liquides, ticket d'entrée élevé. La contrepartie : des rendements historiquement supérieurs aux marchés publics." },
    { id:"q3-4", question:"Qu'est-ce qu'une matière première (commodity) ?", options:["Une action d'entreprise industrielle","Une obligation émise par un pays producteur","Un actif physique comme l'or, le pétrole ou le blé, échangé sur des marchés dédiés","Un ETF thématique sur les ressources naturelles"], answer:2, explanation:"Les commodities sont des actifs physiques standardisés — métaux précieux, énergie, agricoles — échangés sur des marchés à terme. Elles servent souvent de couverture contre l'inflation." }
  ]},
  4: { title:"Quiz — Macro & Actualité", questions:[
    { id:"q4-1", question:"Qu'est-ce que la stagflation ?", options:["Forte croissance + faible inflation","Stagnation économique + forte inflation simultanée","Marché boursier stable pendant 10 ans","Ralentissement des échanges obligataires"], answer:1, explanation:"Stagflation = stagnation + inflation. Situation impossible à gérer : baisser les taux stimule la croissance mais alimente l'inflation ; les monter combat l'inflation mais aggrave la stagnation." },
    { id:"q4-2", question:"Un discours 'hawkish' d'un banquier central signifie :", options:["Favorable à baisser les taux","Favorable à monter les taux pour contrôler l'inflation","Neutre sur les taux","Annonce d'une récession"], answer:1, explanation:"Hawkish (faucon) = tendance à monter les taux. Dovish (colombe) = tendance à les baisser. Ces termes structurent toute la communication des banques centrales." },
    { id:"q4-3", question:"L'inflation ressort à 3,2% alors que les marchés attendaient 4%. C'est interprété comme :", options:["Négatif : 3,2% reste trop élevé","Neutre","Positif : c'est une bonne surprise par rapport aux attentes","Impossible à interpréter"], answer:2, explanation:"En finance, ce qui compte c'est la surprise vs les attentes. 3,2% < 4% attendu = bonne surprise. Les marchés avaient déjà 'pricé' 4%, donc la réalité est meilleure que prévu." },
    { id:"q4-4", question:"Quel biais pousse un investisseur à vendre en panique lors d'une chute boursière ?", options:["Le biais de confirmation","L'aversion à la perte — la douleur de perdre est plus forte que le plaisir de gagner","Le biais d'ancrage","L'effet de disposition"], answer:1, explanation:"L'aversion à la perte (Kahneman & Tversky) : perdre 100€ fait deux fois plus 'mal' que gagner 100€ fait plaisir. Ce biais pousse les investisseurs à vendre au pire moment — exactement quand ils devraient maintenir leur cap." }
  ]}
};

const modules = [
  {
    id:1, number:"01", title:"Les Fondations", subtitle:"Comprendre le système avant les produits", duration:"Semaines 1–2", color:"#D4521A",
    lessons:[
      { id:"1-1", difficulty:"Essentiel", title:"C'est quoi les marchés financiers ?", icon:"ti-building-bank", content:{ intro:"Un marché financier, c'est un endroit où des acheteurs et vendeurs échangent des actifs financiers. Comprendre ce qu'est un marché, c'est la première brique de toute la formation.", sections:[
        { heading:"La définition simple", text:"Pense à un marché de producteurs locaux : certains ont des légumes à vendre, d'autres veulent en acheter. Un marché financier, c'est exactement pareil — sauf qu'à la place de légumes, on échange des actions, des obligations, des devises, des matières premières. L'objectif reste identique : mettre en relation ceux qui ont de l'argent à placer et ceux qui en ont besoin.", example:{ label:"Exemple concret", text:"Airbus a besoin de 2 milliards € pour construire une nouvelle usine. Plutôt que de supplier une seule banque, elle émet des obligations sur le marché : des milliers d'investisseurs dans le monde entier lui prêtent chacun une petite part. Le marché financier rend possible ce financement en agrégeant des capitaux dispersés." } },
        { heading:"Pourquoi les marchés existent-ils ?", text:"Deux fonctions essentielles : financer les entreprises (qui émettent des actions ou obligations pour lever des fonds) et financer les États (qui empruntent via des obligations souveraines pour financer leurs dépenses). Sans marchés financiers, une entreprise comme Airbus ou un État comme la France ne pourraient pas financer leurs projets à grande échelle." },
        { heading:"Les acteurs principaux", list:["Les banques — intermédiaires entre épargnants et emprunteurs","Les entreprises — elles lèvent des capitaux sur les marchés","Les États — ils empruntent via les obligations souveraines","Les investisseurs particuliers — toi, moi, les épargnants","Les investisseurs institutionnels — fonds de pension, assureurs, fonds souverains","Les fonds d'investissement — ils gèrent l'argent de nombreux clients"] }
      ]}},
      { id:"1-2", difficulty:"Essentiel", title:"Les grandes institutions à connaître", icon:"ti-home-2", content:{ intro:"Derrière chaque mouvement de marché, il y a des institutions qui fixent les règles du jeu. Connaître les acteurs clés, c'est comprendre qui tire les ficelles.", sections:[
        { heading:"Les Banques Centrales — les plus puissantes", text:"La BCE (Banque Centrale Européenne) pour la zone euro, la Fed (Federal Reserve) pour les États-Unis. Leur pouvoir : fixer les taux directeurs et contrôler la masse monétaire. Quand elles parlent, les marchés du monde entier réagissent en quelques secondes.", example:{ label:"La BCE en action — 2022", text:"L'inflation dépasse 10% en zone euro. La BCE monte ses taux de 0% à 4% en 18 mois — la hausse la plus rapide de son histoire. Conséquence directe : les crédits immobiliers passent de 1% à plus de 4%, le marché immobilier ralentit, et l'inflation redescend progressivement vers 2%." } },
        { heading:"Banque commerciale vs Banque d'investissement", text:"Ce sont deux métiers très différents sous le même mot 'banque'. La banque commerciale (BNP, Société Générale, Crédit Agricole) s'occupe des comptes courants, crédits et épargne des particuliers et entreprises. La banque d'investissement (Goldman Sachs, JP Morgan, BNP CIB) opère sur les marchés : elle organise les introductions en Bourse, les fusions-acquisitions, les émissions d'obligations.", example:{ label:"Pour ne plus confondre", text:"Tu vas chez ta banque commerciale pour un crédit voiture ou placer ton épargne. Quand Renault veut lever 500M€ sur les marchés ou racheter une autre marque, il fait appel à une banque d'investissement. Deux métiers, deux mondes." } },
        { heading:"Les régulateurs — les gardiens du jeu", list:["AMF (Autorité des Marchés Financiers) — le gendarme des marchés français : surveille, régule, sanctionne","ESMA — régulateur européen des marchés financiers","SEC — l'équivalent américain (Securities and Exchange Commission)","Leur rôle commun : garantir la transparence, protéger les épargnants, éviter les manipulations de marché"] }
      ]}},
      { id:"1-3", difficulty:"Essentiel", title:"Les 3 notions clés incontournables", icon:"ti-key", content:{ intro:"Avant de toucher à n'importe quel produit financier, ces trois concepts doivent être parfaitement compris. Ils s'appliquent à tout, tout le temps.", sections:[
        { heading:"1. Le couple Rendement / Risque", text:"C'est la règle d'or absolue de la finance, sans exception : plus un investissement offre un rendement potentiel élevé, plus le risque de perte est grand. Il n'existe pas de rendement élevé sans risque élevé. Quiconque prétend le contraire te ment.", example:{ label:"Le spectre du risque/rendement", text:"Livret A : 3%/an garanti → risque zéro. OAT France 10 ans : ~3,5% → risque très faible. ETF actions mondiales : ~8-10%/an historique → risque modéré, volatilité à court terme. Actions d'une startup : potentiellement +500% → tu peux tout perdre. Crypto : potentiellement x10 → tu peux perdre 80% en un an." } },
        { heading:"2. L'inflation — l'ennemi silencieux de l'épargne", text:"L'inflation, c'est la hausse générale des prix. Si l'inflation est à 3% et que ton épargne rapporte 1%, tu perds en réalité 2% de pouvoir d'achat par an. Concrètement : ton argent augmente en nombre mais diminue en valeur réelle. Laisser son argent dormir sur un compte courant en période d'inflation, c'est s'appauvrir activement.", example:{ label:"Exemple chiffré concret", text:"100 000€ laissés sur un compte courant à 0% pendant 10 ans avec 3% d'inflation/an = pouvoir d'achat réel de ~74 000€ à la fin. Tu as toujours 100 000€ sur ton compte, mais tu peux acheter 26% moins de choses. C'est pour ça qu'investir n'est pas une option, c'est une nécessité." } },
        { heading:"3. Les taux d'intérêt — la colonne vertébrale de l'économie", text:"Fixés par les banques centrales, les taux d'intérêt influencent TOUT : le coût des crédits immobiliers, les rendements des obligations, les valorisations des actions, la force d'une devise. Comprendre les taux, c'est comprendre pourquoi les marchés bougent.", example:{ label:"L'impact direct sur ta vie", text:"En 2021, un crédit immobilier de 200 000€ sur 20 ans coûtait ~800€/mois à 1% d'intérêt. En 2024, le même crédit coûte ~1 200€/mois à 4%. Soit 96 000€ de plus sur la durée totale. Les taux directeurs de la BCE, décidés à Francfort, ont un impact direct sur le budget de millions de ménages français." } }
      ]}}
    ]
  },
  {
    id:2, number:"02", title:"Les Produits Financiers", subtitle:"Savoir ce qu'on peut acheter et pourquoi", duration:"Semaines 3–5", color:"#8B6B3D",
    lessons:[
      { id:"2-0", difficulty:"Essentiel", title:"L'épargne réglementée — le point de départ", icon:"ti-piggy-bank", content:{ intro:"Avant d'investir, il faut connaître les produits d'épargne que 80% des Français utilisent déjà. C'est votre base de sécurité avant tout placement.", sections:[
        { heading:"Les livrets réglementés", list:["Livret A — 3%/an (taux janvier 2025), plafond 22 950€, totalement liquide, exonéré d'impôt. Le point de départ universel.","LDDS (Livret Développement Durable et Solidaire) — même taux que le Livret A, plafond 12 000€, complémentaire au Livret A","LEP (Livret d'Épargne Populaire) — 4%/an (taux 2025), plafond 10 000€, réservé aux revenus modestes. Le meilleur taux garanti du marché si tu y es éligible.","PEL (Plan Épargne Logement) — taux fixé à l'ouverture, plafond 61 200€, blocage 4 ans minimum, orienté projet immobilier"], example:{ label:"Stratégie d'urgence", text:"La règle de base : garde l'équivalent de 3 à 6 mois de dépenses sur ton Livret A ou LDDS comme épargne de précaution, immédiatement accessible. Cet argent ne doit jamais être investi en Bourse. C'est ton filet de sécurité." } },
        { heading:"Pourquoi ces livrets ne suffisent pas", text:"Les livrets réglementés sont parfaits pour l'épargne de précaution. Mais ils ont deux limites majeures : les plafonds (Livret A limité à 22 950€) et le rendement plafonné par l'État, souvent inférieur à l'inflation sur le long terme. Pour faire fructifier son patrimoine, il faut aller au-delà.", example:{ label:"Les chiffres sur 20 ans", text:"10 000€ sur Livret A à 3%/an pendant 20 ans = ~18 000€. 10 000€ sur un ETF monde à 8%/an moyen pendant 20 ans = ~46 000€. La différence est massive. Le risque aussi. C'est pour ça que les deux sont complémentaires, pas interchangeables." } }
      ]}},
      { id:"2-1", difficulty:"Essentiel", title:"Les Actions", icon:"ti-chart-line", content:{ intro:"Acheter une action, c'est acheter une part de propriété d'une entreprise. Tu deviens actionnaire — copropriétaire. C'est l'actif de base de tout investissement en Bourse.", sections:[
        { heading:"Le principe fondamental", text:"Quand Apple vaut 3 000 milliards $ avec 15 milliards d'actions en circulation, chaque action vaut ~200$. Si Apple prospère et double de valeur, ton action vaut 400$. Si Apple fait faillite, elle vaut 0$. Tu partages le destin de l'entreprise.", example:{ label:"LVMH sur 10 ans — un exemple réel", text:"LVMH en 2012 : ~100€/action. En 2023 : ~850€. Un investisseur qui avait placé 1 000€ en 2012 se retrouve avec ~8 500€, soit +750%. Mais attention : entre-temps, l'action a chuté de -40% lors du Covid avant de rebondir. C'est ça la Bourse : des hauts, des bas, et une tendance long terme si l'entreprise est solide." } },
        { heading:"Les deux sources de gain", list:["La plus-value : tu achètes à 100€, tu revends à 150€ = +50€ de gain en capital","Les dividendes : l'entreprise distribue une partie de ses bénéfices aux actionnaires (ex: TotalEnergies verse ~8% de dividende annuel)","Rien n'est garanti : l'action peut aussi baisser durablement"] },
        { heading:"Risque et horizon de temps", text:"Les actions sont les actifs les plus volatils à court terme — une action peut perdre 50% en quelques mois. Mais sur le long terme, elles sont historiquement les actifs les plus performants.", example:{ label:"Données historiques S&P 500", text:"+10%/an en moyenne sur 50 ans. Mais : -38% en 2008, -34% en mars 2020 (puis tout récupéré en 6 mois), -19% en 2022. La règle empirique : avec un horizon de 10 ans+, les actions ont toujours été gagnantes sur les marchés développés. En dessous de 5 ans : trop risqué." } }
      ]}},
      { id:"2-2", difficulty:"Essentiel", title:"Les Obligations", icon:"ti-file-description", content:{ intro:"Une obligation, c'est un prêt. Tu prêtes de l'argent à un État ou une entreprise, qui te verse des intérêts réguliers et te rembourse à l'échéance. Moins risqué que les actions, moins performant sur le long terme.", sections:[
        { heading:"Le mécanisme pas à pas", text:"L'État français émet une OAT (Obligation Assimilable du Trésor) à 10 ans à 3% : tu prêtes 1 000€, tu reçois 30€/an pendant 10 ans (les 'coupons'), et tu récupères tes 1 000€ à la fin. Simple, prévisible — en théorie.", example:{ label:"Exemple réel 2023", text:"L'OAT France 10 ans offrait ~3,5%/an en 2023. Un investisseur qui place 10 000€ reçoit 350€/an pendant 10 ans, puis récupère ses 10 000€. Rendement prévisible, risque faible. La France pourrait-elle faire défaut ? Techniquement possible, mais considéré comme très improbable." } },
        { heading:"État vs Corporate vs High Yield", list:["Obligations souveraines (OAT France, US Treasuries, Bunds allemands) — les plus sûres, moins bien rémunérées","Obligations corporate Investment Grade (Total, LVMH, Airbus) — entreprises solides, légèrement mieux rémunérées","High Yield 'junk bonds' (entreprises fragiles) — taux très élevés (8-15%), risque de défaut significatif"], example:{ label:"Pourquoi le taux est un signal de risque", text:"OAT France : 3,5%. Obligation Total (investment grade) : 4,2%. Obligation d'une PME fragile (high yield) : 10-12%. L'écart de taux reflète exactement le risque estimé. Si quelqu'un te propose 15% sur une obligation, demande-toi : pourquoi personne d'autre ne leur prête à moins cher ?" } },
        { heading:"La relation inverse taux/prix des obligations", text:"Point contre-intuitif mais fondamental : quand les taux d'intérêt montent, la valeur des obligations existantes baisse. Et inversement.", example:{ label:"Visualisation simple", text:"Tu possèdes une obligation qui verse 10€/an pour 1 000€ investis (1%). La BCE monte les taux, les nouvelles obligations versent désormais 30€/an (3%). Pour que quelqu'un rachète la tienne, tu dois la brader à ~333€ pour que 10€/an représente aussi ~3%. C'est pour ça que les fonds obligataires ont perdu -10 à -15% en 2022 quand les taux ont monté brutalement." } }
      ]}},
      { id:"2-3", difficulty:"Essentiel", title:"Les Fonds & ETF", icon:"ti-stack-2", content:{ intro:"Plutôt que d'acheter une seule action et concentrer le risque, les fonds permettent d'acheter un panier de centaines d'actifs en une seule transaction. C'est la diversification instantanée.", sections:[
        { heading:"Les OPCVM — fonds gérés activement", text:"Un gérant professionnel sélectionne les titres et tente de battre le marché. En échange de cette expertise : des frais de gestion élevés, souvent 1,5 à 2,5%/an. Le problème : ces frais sont prélevés que le fonds performe ou non.", example:{ label:"Le chiffre qui change tout", text:"Selon l'étude SPIVA (référence mondiale), sur 15 ans, plus de 92% des fonds actions actifs européens sous-performent leur indice de référence après frais. Payer 2%/an à un gérant est statistiquement perdant dans la grande majorité des cas sur le long terme." } },
        { heading:"Les ETF (Exchange Traded Funds) — la révolution passive", text:"Un ETF réplique mécaniquement un indice boursier (CAC 40, S&P 500, MSCI World...). Aucun gérant ne choisit : l'ETF achète automatiquement tous les titres de l'indice dans les mêmes proportions. Résultat : des frais ultra-bas et une performance identique à celle de l'indice.", example:{ label:"Exemple pratique", text:"L'ETF Amundi MSCI World (LCWL) réplique ~1 500 entreprises dans 23 pays développés pour 0,12%/an de frais. Pour 100€ investis, tu possèdes une infime fraction d'Apple, Microsoft, LVMH, Toyota, Samsung... En une transaction, tu es exposé à l'économie mondiale entière." } },
        { heading:"ETF vs Fonds actif — le comparatif", list:["ETF : frais 0,1-0,5%/an, performance = celle de l'indice, aucun risque gérant","Fonds actif : frais 1,5-2,5%/an, performance souvent inférieure à l'indice, dépend du gérant","Sur 30 ans, 2% de frais de plus = ~40% de patrimoine final en moins (effet des intérêts composés)","Warren Buffett lui-même recommande les ETF monde pour la majorité des investisseurs particuliers"] }
      ]}},
      { id:"2-4", difficulty:"Intermédiaire", title:"Les Cryptomonnaies", icon:"ti-currency-bitcoin", content:{ intro:"Les cryptomonnaies sont des actifs numériques décentralisés fonctionnant sur une blockchain. Volatils, controversés, mais incontournables à comprendre en 2024.", sections:[
        { heading:"La blockchain — le fondement", text:"Une blockchain est un registre de transactions distribué et infalsifiable. Au lieu d'une banque centrale qui valide les transactions, des milliers d'ordinateurs dans le monde le font simultanément. Personne ne contrôle le réseau — pas d'État, pas de BCE, pas de banque.", example:{ label:"L'analogie du tableur partagé", text:"Imagine un fichier Excel partagé avec un million de personnes dans le monde. Chacun a une copie identique. Si quelqu'un essaie de falsifier une ligne pour s'attribuer de l'argent, les 999 999 autres copies détectent immédiatement l'incohérence et rejettent la modification. C'est le principe fondamental de la blockchain." } },
        { heading:"Les grandes catégories de cryptos", list:["Bitcoin (BTC) — la première crypto (2009), réserve de valeur numérique, offre limitée à 21M d'unités. L'or numérique.","Ethereum (ETH) — plateforme de smart contracts, permet des applications décentralisées (DeFi, NFT)","Stablecoins (USDT, USDC) — indexées sur le dollar, valeur stable, utilisées comme intermédiaire d'échange","Altcoins — des milliers d'autres cryptos de qualité très variable, risque spéculatif maximal"] },
        { heading:"La réalité de la volatilité", text:"Les cryptomonnaies sont les actifs les plus volatils de la planète. C'est à la fois leur attrait et leur principal danger pour un débutant.", example:{ label:"Bitcoin — les chiffres réels", text:"Bitcoin en novembre 2021 : ~69 000$. En novembre 2022 : ~16 000$ (-77% en un an). En mars 2024 : ~73 000$ (nouveau record). Cette amplitude est sans équivalent dans les actifs traditionnels. En 2018, le Bitcoin avait également perdu -80% de sa valeur. Ce n'est pas un actif pour du capital dont tu pourrais avoir besoin dans les 5 prochaines années." } }
      ]}},
      { id:"2-5", difficulty:"Intermédiaire", title:"Les Matières Premières", icon:"ti-circle-dotted", content:{ intro:"L'or, le pétrole, le blé, le cuivre — ces actifs physiques jouent un rôle structurel dans les portefeuilles. Ils se comportent différemment des actions et obligations, ce qui les rend précieux pour la diversification.", sections:[
        { heading:"Les 4 grandes catégories", list:["Métaux précieux : or, argent — valeur refuge historique, protection contre l'inflation et les crises","Énergie : pétrole (Brent, WTI), gaz naturel — très liés aux cycles géopolitiques","Métaux industriels : cuivre, aluminium, lithium — baromètres de la croissance mondiale (quand l'industrie tourne, leur prix monte)","Agricoles : blé, maïs, soja, café — sensibles aux conditions climatiques et aux crises géopolitiques"] },
        { heading:"L'or comme actif de diversification", text:"L'or ne verse pas de dividende, ne génère pas de revenus. Son utilité est ailleurs : il monte souvent quand les actions baissent (corrélation négative) et quand l'inflation s'emballe. C'est un assureur de portefeuille, pas un moteur de performance.", example:{ label:"L'or en période de crise", text:"Crise 2008 : actions mondiales -40%, or +5%. Année 2022 (inflation + guerre Ukraine) : S&P 500 -18%, or stable à 0%. Ce n'est pas un actif pour s'enrichir vite — c'est un actif pour ne pas trop s'appauvrir quand tout le reste chute." } },
        { heading:"Comment y investir concrètement", text:"Deux façons principales pour un particulier : les ETF sur matières premières (qui détiennent l'actif physique ou des contrats à terme) et les actions d'entreprises du secteur (Total pour le pétrole, Barrick Gold pour l'or).", example:{ label:"Produit accessible", text:"L'ETC 'Invesco Physical Gold' (SGLD) détient de l'or physique en coffre-fort. Pour 100€ investis, tu possèdes une fraction d'or réel. Frais : 0,12%/an. Accessible via n'importe quelle plateforme boursière. Tu n'as pas besoin d'acheter un lingot et de le stocker chez toi." } }
      ]}},
      { id:"2-6", difficulty:"Intermédiaire", title:"Les Fonds Monétaires", icon:"ti-coins", content:{ intro:"Les fonds monétaires sont souvent ignorés des débutants, mais ce sont des outils très utiles : le meilleur compromis entre sécurité maximale et rendement décent.", sections:[
        { heading:"Comment ça fonctionne", text:"Un fonds monétaire prête de l'argent à très court terme (quelques jours à quelques mois) à des États ou grandes entreprises très solides. La durée très courte des prêts limite quasi totalement le risque. Le rendement suit les taux directeurs de la BCE.", example:{ label:"Exemple concret 2024", text:"En 2024, un ETF monétaire euro comme XEON (Xtrackers EUR Overnight Rate Swap) rapportait ~3,6%/an pour des frais de 0,10%/an. Presque aussi bien qu'un Livret A, sans plafond, avec liquidité en 1-2 jours. C'est bien plus qu'un compte courant laissé à 0%." } },
        { heading:"Quand les utiliser ?", list:["Épargne de précaution au-delà des plafonds des livrets réglementés","Garer du cash en attendant une opportunité d'investissement (avant d'acheter des actions)","La poche 'sécurisée' d'un portefeuille diversifié","En période de taux élevés, ils deviennent particulièrement attractifs"] },
        { heading:"Les limites à comprendre", text:"Le rendement du fonds monétaire suit les taux directeurs. Quand la BCE baisse ses taux, le rendement baisse aussi. Ce n'est pas un investissement de long terme : c'est un parking à liquidités rémunéré.", example:{ label:"La comparaison avec le Livret A", text:"Livret A : 3% (taux fixé par l'État), plafonné à 22 950€, instantanément disponible. ETF monétaire XEON : ~3,6% (suit les taux marché), aucun plafond, disponible en 1-2 jours ouvrés. Au-delà du plafond du Livret A, le fonds monétaire prend tout son intérêt." } }
      ]}},
      { id:"2-7", difficulty:"Avancé", title:"Private Equity & Venture Capital", icon:"ti-rocket", content:{ intro:"Le Private Equity (PE) et le Venture Capital (VC) permettent d'investir dans des entreprises qui ne sont pas cotées en Bourse. Potentiel de rendement supérieur — mais avec des contraintes importantes qu'il faut comprendre avant tout.", sections:[
        { heading:"Actions cotées vs Private Equity — la différence fondamentale", text:"Quand tu achètes une action TotalEnergies en Bourse, tu investis dans une entreprise publique, valorisée en temps réel, que tu peux revendre en quelques secondes. Le Private Equity, c'est investir dans une entreprise qui n'est PAS cotée : pas de valorisation en temps réel, pas de liquidité à volonté, capital bloqué plusieurs années. La contrepartie : un rendement historiquement plus élevé.", example:{ label:"La même logique, deux mondes différents", text:"Acheter une action LVMH = tu possèdes une fraction d'une entreprise cotée, tu peux revendre demain matin si tu veux. Investir dans un fonds PE qui rachète une chaîne hôtelière = tu possèdes une fraction de cette chaîne, mais ton argent est bloqué 7-10 ans. En échange de cette illiquidité, le rendement visé est 15%/an vs ~10% pour la Bourse." } },
        { heading:"Les grandes catégories", list:["Venture Capital (VC) — financement de startups (Seed, Série A/B/C). Risque maximal, potentiel x10 ou x100. Ex : investir dans Uber ou Airbnb avant leur cotation en Bourse.","Growth Equity — entreprises déjà rentables qui accélèrent. Risque plus modéré que le VC pur.","Buyout / LBO (Leveraged Buyout) — rachat d'une entreprise mature avec effet de levier (dette). Cœur du PE traditionnel.","Secondaire — rachat de parts de fonds PE existants avec décote. Plus de liquidité, moins de risque."], example:{ label:"Exemples réels en France", text:"BlaBlaCar, Doctolib, Alan ont levé des fonds en Venture Capital avant d'envisager une cotation. Quand PAI Partners rachète Hunkemöller ou que KKR rachète une division industrielle, c'est du buyout PE. Ces opérations restent invisibles pour le grand public mais représentent des milliers de milliards annuellement." } },
        { heading:"La J-curve — pourquoi ça descend avant de monter", text:"Les 2-3 premières années d'un fonds PE semblent négatives : les frais de gestion sont prélevés, les investissements sont faits mais pas encore revendus. Puis ça remonte (cessions, valorisations en hausse). C'est la forme en J caractéristique.", example:{ label:"Chiffres clés à retenir", text:"Rendement historique PE : ~15%/an. Capital bloqué : 5-10 ans minimum. Ticket d'entrée classique : 100 000€+ (institutionnels : millions). Nouvelles entrées accessibles depuis 2023 via Altaroc, Eurazeo, Tikehau : dès 1 000-10 000€ via assurance-vie." } }
      ]}},
      { id:"2-8", difficulty:"Intermédiaire", title:"La fiscalité des investissements en France", icon:"ti-receipt-tax", content:{ intro:"Connaître la fiscalité est aussi important que choisir les bons produits. En France, la façon dont tu détiens tes investissements peut changer radicalement ton rendement net. Un mauvais choix d'enveloppe peut te coûter plusieurs milliers d'euros sur le long terme.", sections:[
        { heading:"La Flat Tax (PFU) — l'imposition par défaut", text:"Depuis 2018, la Flat Tax (Prélèvement Forfaitaire Unique) s'applique par défaut à la grande majorité des revenus du capital : plus-values sur actions, dividendes, intérêts obligataires. Son taux : 30% = 12,8% d'impôt sur le revenu + 17,2% de prélèvements sociaux.", example:{ label:"Exemple chiffré", text:"Tu réalises une plus-value de 10 000€ sur la vente d'actions. Avec la flat tax : 3 000€ d'impôt (30%), tu gardes 7 000€ nets. Tu peux opter pour le barème progressif de l'IR si ton taux marginal est inférieur à 12,8% — mais c'est rare pour quelqu'un qui investit." } },
        { heading:"Les enveloppes fiscales — l'arme secrète", text:"En France, la nature du compte dans lequel tu détiens tes investissements change TOUT à la fiscalité. C'est pour ça qu'on appelle ces comptes des 'enveloppes fiscales'.", list:["PEA (Plan d'Épargne en Actions) — Après 5 ans : 0% d'impôt sur les gains, uniquement 17,2% de prélèvements sociaux. Plafond 150 000€. Actions et ETF européens uniquement.","Assurance-Vie — Après 8 ans : abattement annuel de 4 600€ (seul) ou 9 200€ (couple). Fiscalité réduite sur les gains. Accessible à tous les actifs via les 'unités de compte'.","CTO (Compte-Titres Ordinaire) — Aucun avantage fiscal, flat tax 30% sur tous les gains. Mais aucune limite de versement ni restriction sur les actifs.","PER (Plan d'Épargne Retraite) — Versements déductibles du revenu imposable. Fiscalité à la sortie mais intérêt fiscal à l'entrée."], example:{ label:"L'impact concret du PEA", text:"10 000€ de plus-value sur un CTO : -3 000€ de flat tax → tu gardes 7 000€. 10 000€ de plus-value sur un PEA de plus de 5 ans : -1 720€ de prélèvements sociaux uniquement → tu gardes 8 280€. Soit 1 280€ de différence sur ce seul retrait. Sur une vie d'investissement, cet écart devient considérable." } },
        { heading:"La fiscalité des cryptos", text:"Les plus-values sur crypto sont soumises à la flat tax 30% dès le premier euro de cession. Particularité : seules les conversions crypto → euros (ou autre monnaie fiduciaire) sont imposables. Les échanges crypto → crypto ne sont pas taxés en France.", example:{ label:"Règle pratique", text:"Tu achètes 1 000€ de Bitcoin. Il monte à 3 000€. Tu le convertis en Ethereum sans passer par euros : pas d'impôt. Tu convertis les 3 000€ en euros : flat tax sur 2 000€ de plus-value = 600€ d'impôt. Tenir un suivi précis de ses mouvements crypto est indispensable pour la déclaration annuelle." } }
      ]}}
    ]
  },
  {
    id:3, number:"03", title:"Les Marchés", subtitle:"Où tout ça se passe", duration:"Semaine 6", color:"#3D6B6B",
    lessons:[
      { id:"3-1", difficulty:"Essentiel", title:"Marchés actions & obligataires", icon:"ti-world", content:{ intro:"Les marchés sont les places d'échange. Chaque type d'actif a son marché dédié. Savoir les distinguer, c'est savoir lire les informations financières.", sections:[
        { heading:"Les grandes places boursières mondiales", list:["NYSE & NASDAQ (New York) — les plus grandes au monde. Domicile d'Apple, Google, Amazon, Tesla","Euronext Paris — marché français, abrite le CAC 40 (40 plus grandes capitalisations françaises)","Deutsche Börse (Francfort) — marché allemand, indice DAX","Tokyo Stock Exchange — 3ème bourse mondiale, indice Nikkei 225","London Stock Exchange — marché britannique, indice FTSE 100"], example:{ label:"Pour situer les échelles", text:"La capitalisation boursière du NYSE (~25 000 milliards $) dépasse le PIB de tous les pays sauf les États-Unis. Euronext Paris pèse ~3 000 milliards €. Le marché américain représente à lui seul ~60% de la capitalisation boursière mondiale — c'est pourquoi ce qui se passe aux États-Unis impacte toutes les Bourses du monde." } },
        { heading:"Lire un indice boursier", text:"Un indice mesure la performance moyenne d'un panier de valeurs. Le CAC 40 = les 40 plus grandes entreprises françaises. Quand on dit 'la Bourse de Paris monte de 1,2% aujourd'hui', on parle de cet indice.", example:{ label:"Comment l'indice est calculé", text:"Le CAC 40 est pondéré par la capitalisation boursière : LVMH (très grande capitalisation) a plus de poids que Renault (plus petite). Si LVMH monte de 5% et Renault baisse de 3%, le CAC 40 montera quand même car LVMH pèse plus dans l'indice. C'est pour ça qu'on dit que quelques grandes valeurs 'tirent' l'indice." } },
        { heading:"Le marché obligataire — souvent oublié, pourtant énorme", text:"Moins spectaculaire que la Bourse mais bien plus grand en volume. C'est là que s'échangent les dettes des États et des entreprises. Le taux des OAT françaises à 10 ans est un indicateur clé de la confiance dans la solidité financière de la France.", example:{ label:"Quand la politique entre dans les marchés", text:"En juin 2024, après la dissolution de l'Assemblée nationale, le taux OAT 10 ans français bondit de 3,1% à 3,4% en quelques jours. Traduction : les investisseurs jugent la France légèrement plus risquée et exigent une prime plus élevée. L'écart (spread) avec l'Allemagne s'élargit — signe de méfiance des marchés." } }
      ]}},
      { id:"3-2", difficulty:"Intermédiaire", title:"Forex & marchés des changes", icon:"ti-currency-dollar", content:{ intro:"Le marché des changes (Forex) est le plus grand marché financier au monde avec ~7 500 milliards de dollars échangés par jour. Pourtant, il est souvent mal compris.", sections:[
        { heading:"Qu'est-ce que le Forex exactement ?", text:"C'est le marché où les devises s'échangent les unes contre les autres : EUR/USD, USD/JPY, GBP/EUR... Contrairement à la Bourse, il n'a pas de place centrale : il fonctionne 24h/24, 5j/7, via des réseaux électroniques entre banques, fonds et courtiers à travers le monde.", example:{ label:"Du Forex dans ta vie quotidienne", text:"Quand tu changes 1 000€ en yens avant un voyage au Japon, tu participes au Forex. Quand Airbus vend un avion à une compagnie américaine en dollars et reconvertit les dollars en euros pour payer ses usines françaises, c'est du Forex à grande échelle. Même les achats en ligne sur des sites étrangers impliquent des conversions de devises." } },
        { heading:"Les acteurs du Forex", list:["Banques centrales — pour gérer leurs réserves de change et influencer leur devise","Banques commerciales — elles réalisent 50% du volume mondial","Entreprises multinationales — pour couvrir leurs risques de change","Fonds d'investissement et hedge funds — pour la spéculation","Particuliers — via des courtiers retail (avec les risques que ça comporte)"] },
        { heading:"Le risque de change — souvent oublié", text:"Point important pour un investisseur français : quand tu achètes un ETF S&P 500 libellé en dollars, tu prends aussi un risque EUR/USD. Si le dollar baisse de 10% face à l'euro, ton ETF peut perdre de la valeur même si les actions américaines ont monté.", example:{ label:"Chiffre légal important", text:"Les courtiers Forex régulés en Europe sont légalement obligés d'afficher leurs statistiques. Un exemple réel : '74% des comptes de détail perdent de l'argent en tradant le Forex.' Les variations quotidiennes sont souvent <0,5%, ce qui pousse les traders à utiliser des effets de levier massifs — qui amplifient autant les pertes que les gains." } }
      ]}},
      { id:"3-3", difficulty:"Avancé", title:"Marchés privés vs marchés publics", icon:"ti-lock", content:{ intro:"Tout ne se passe pas en Bourse. Une large partie des actifs financiers s'échange sur des marchés dits 'privés', peu visibles pour le grand public mais très importants pour comprendre l'écosystème financier.", sections:[
        { heading:"Marchés publics (cotés) — ce que tout le monde peut voir", text:"Les entreprises cotées en Bourse sont accessibles à tous. Elles publient leurs comptes trimestriellement, respectent des règles strictes de transparence imposées par les régulateurs, et leur valorisation évolue en temps réel selon l'offre et la demande.", example:{ label:"Ce que la cotation change concrètement", text:"TotalEnergies est cotée : n'importe qui peut acheter une action pour ~65€ en quelques clics, consulter ses résultats financiers détaillés, et revendre immédiatement. Décathlon (longtemps resté non coté) n'avait aucune de ces obligations de transparence, et ses parts ne s'achetaient pas librement sur un marché." } },
        { heading:"Marchés privés (non cotés) — le monde invisible", list:["Private Equity — investir dans des entreprises non cotées (startups à grandes entreprises matures)","Dette privée — prêts directs à des entreprises, hors circuit bancaire classique","Infrastructure — autoroutes, aéroports, réseaux d'énergie, data centers","Immobilier institutionnel — grands complexes commerciaux, logistique, bureaux"], example:{ label:"Pourquoi c'est important à connaître", text:"Sur les ~300 milliards € que gèrent les grands fonds français (Ardian, PAI, Eurazeo...), la quasi-totalité est investie sur des marchés privés. Ces actifs représentent une partie croissante de l'économie réelle mais restent largement inaccessibles aux particuliers sans capital important." } },
        { heading:"L'ouverture progressive aux particuliers", text:"Depuis 2023, la loi industrie verte et diverses réformes facilitent l'accès au Private Equity via l'assurance-vie et le PER.", example:{ label:"Ce qui est disponible aujourd'hui", text:"Altaroc, Eurazeo et Tikehau proposent des fonds PE avec des tickets d'entrée à partir de 1 000-10 000€ via certaines assurances-vie. Mais attention : le capital reste bloqué plusieurs années et la liquidité est très limitée. À considérer uniquement en complément d'un portefeuille déjà bien structuré." } }
      ]}}
    ]
  },
  {
    id:4, number:"04", title:"Macro & Actualité", subtitle:"Comprendre pourquoi les marchés bougent", duration:"Semaine 7", color:"#6B3D5C",
    lessons:[
      { id:"4-1", difficulty:"Intermédiaire", title:"Le cycle économique", icon:"ti-refresh", content:{ intro:"L'économie ne croît pas de façon linéaire et constante. Elle passe par des phases cycliques régulières. Identifier dans quelle phase on se trouve aide à comprendre les mouvements de marché.", sections:[
        { heading:"Les 4 phases du cycle", list:["Expansion — croissance économique positive, chômage faible, bénéfices des entreprises en hausse. Les actions et l'immobilier performent bien.","Surchauffe — l'économie croît trop vite, l'inflation monte. La banque centrale commence à relever les taux pour freiner.","Récession — la croissance se contracte (2 trimestres consécutifs de PIB négatif), chômage monte, bénéfices chutent. Les marchés actions baissent généralement.","Reprise — l'économie repart, les taux rebaisssent, les marchés anticipent le retournement et remontent avant même que les chiffres s'améliorent."], example:{ label:"Le cycle 2020-2024 en accéléré", text:"2020 : récession brutale (Covid, -8% de PIB en France). 2021 : reprise explosive avec stimulus massif (+7%). 2022 : surchauffe avec inflation à 10% et hausse de taux historique. 2023-2024 : ralentissement contrôlé, désinflation progressive. En 4 ans, l'économie mondiale a traversé les 4 phases à vitesse record." } },
        { heading:"La stagflation — la configuration la plus difficile", text:"Stagnation économique + forte inflation simultanée = la pire configuration pour les banques centrales. Si elles baissent les taux pour stimuler la croissance, elles alimentent l'inflation. Si elles les montent pour combattre l'inflation, elles aggravent la stagnation.", example:{ label:"2022 en Europe — un exemple récent", text:"Choc énergétique post-invasion de l'Ukraine : le prix du gaz naturel est multiplié par 10 en quelques mois. L'inflation dépasse 10% en Allemagne. Mais la croissance ralentit aussi fortement. La BCE se retrouve dans une situation impossible : elle monte les taux malgré le risque de récession. Résultat : actions ET obligations baissent simultanément en 2022 — une configuration rare et douloureuse." } },
        { heading:"Quelle allocation selon la phase du cycle ?", list:["Expansion → actions, immobilier, actifs risqués","Surchauffe → matières premières, obligations indexées sur l'inflation (OATi)","Récession → obligations souveraines, or, fonds monétaires","Reprise → actions cycliques (auto, banques, industrie) qui rebondissent fort"] }
      ]}},
      { id:"4-2", difficulty:"Intermédiaire", title:"L'impact des banques centrales", icon:"ti-building-bank", content:{ intro:"Aucun acteur n'influence plus les marchés financiers mondiaux que les banques centrales. Une seule phrase du président de la Fed peut faire bouger toutes les Bourses de la planète en quelques secondes.", sections:[
        { heading:"Le double mandat", text:"La Fed a deux objectifs constitutifs : stabilité des prix (inflation proche de 2%) ET plein emploi. La BCE se concentre principalement sur la stabilité des prix. Ces mandats créent parfois des tensions — et c'est là que les décisions de politique monétaire deviennent complexes.", example:{ label:"La Fed en 2022-2023", text:"L'inflation américaine atteint 9,1% en juin 2022 — son plus haut niveau depuis 40 ans. La Fed enchaîne 11 hausses de taux en 16 mois, passant de 0,25% à 5,5%. C'est la politique restrictive la plus agressive depuis Paul Volcker dans les années 1980. Objectif atteint : l'inflation redescend à ~3% fin 2023." } },
        { heading:"L'effet domino des taux directeurs", list:["Taux directeur monte → taux de crédit montent → emprunter coûte plus cher → moins d'investissement → croissance ralentit → inflation baisse","Taux directeur baisse → taux de crédit baissent → emprunter coûte moins cher → plus d'investissement → croissance accélère → inflation peut remonter","Taux US monte → dollar se renforce → les pays émergents qui ont des dettes en dollars souffrent (rembourser en dollars plus chers)","Taux immobiliers suivent les taux directeurs avec un léger décalage"] },
        { heading:"Hawkish vs Dovish — deux mots clés incontournables", text:"'Hawkish' (faucon en anglais) = tendance à vouloir monter les taux, priorité à la lutte contre l'inflation. 'Dovish' (colombe) = tendance à baisser les taux, priorité à la croissance et l'emploi. Ces deux termes structurent toute la communication des banquiers centraux.", example:{ label:"Le pouvoir d'un discours de 8 minutes", text:"Le 26 août 2022, Jerome Powell prononce un discours à Jackson Hole. Il dit simplement que la Fed maintiendra des taux élevés 'aussi longtemps que nécessaire' — ton très hawkish. Le S&P 500 perd 3,4% dans l'heure suivante : ~1 200 milliards de dollars de capitalisation boursière effacés en quelques minutes par huit mots." } }
      ]}},
      { id:"4-3", difficulty:"Intermédiaire", title:"Lire l'actualité macro sans paniquer", icon:"ti-news", content:{ intro:"Les marchés sont bombardés d'informations en permanence. Savoir distinguer ce qui compte vraiment de ce qui est du bruit médiatique est une compétence essentielle.", sections:[
        { heading:"Les 5 indicateurs macro à surveiller", list:["PIB (Produit Intérieur Brut) — mesure de la production économique d'un pays. Publication trimestrielle. Deux trimestres négatifs consécutifs = récession officielle.","IPC (Indice des Prix à la Consommation) — mesure l'inflation. Publication mensuelle. C'est l'indicateur le plus scruté par les banques centrales et les marchés.","Taux de chômage — santé du marché du travail. Aux USA, le rapport NFP (Non-Farm Payrolls) chaque premier vendredi du mois est un événement majeur.","PMI (Purchasing Managers Index) — sondage auprès des directeurs d'achat. Au-dessus de 50 = expansion, en dessous = contraction. Indicateur avancé très fiable.","Ventes au détail — reflet de la consommation des ménages, moteur principal de la croissance dans les économies développées."], example:{ label:"Comment suivre ces indicateurs", text:"Des sites comme Investing.com publient un 'calendrier économique' avec toutes les publications à venir, les prévisions du consensus des économistes, et les résultats réels. Quand le résultat dépasse la prévision = bonne surprise pour les marchés. Quand il déçoit = mauvaise surprise. C'est l'écart qui compte, pas le chiffre absolu." } },
        { heading:"Le principe des expectations — le concept le plus contre-intuitif", text:"En finance, la valeur absolue d'un indicateur est moins importante que son écart avec les attentes des marchés. 'Buy the rumor, sell the news' — les marchés anticipent, puis réagissent à la surprise.", example:{ label:"Même chiffre, réactions opposées", text:"Scénario A : chômage américain à 4%, consensus attendait 3,5% → mauvaise surprise, marché baisse. Scénario B : chômage américain à 4%, consensus attendait 4,5% → bonne surprise, marché monte. Exactement le même chiffre de 4%, deux réactions opposées. C'est pour ça qu'on dit que 'les marchés vivent dans le futur'." } },
        { heading:"Les pièges médiatiques à éviter", text:"Les médias financiers ont un intérêt économique à créer de l'émotion : titres alarmistes, prédictions de krach, euphories. La règle d'or : ne jamais prendre de décision d'investissement sous l'effet d'une émotion générée par l'actualité.", example:{ label:"La preuve par les chiffres — étude Dalbar 2023", text:"L'investisseur particulier américain moyen a réalisé +3,9%/an sur 30 ans. Le S&P 500 sur la même période : +10,3%/an. L'écart de 6,4%/an s'explique principalement par les mauvaises décisions de timing : vendre en panique lors des crises, acheter tardivement lors des hausses. Les meilleurs investisseurs sont souvent ceux qui font le moins de transactions." } }
      ]}},
      { id:"4-4", difficulty:"Avancé", title:"Psychologie de l'investisseur & biais cognitifs", icon:"ti-brain", content:{ intro:"Connaître les marchés et les produits ne suffit pas. La plus grande menace pour un investisseur, c'est souvent lui-même. Les biais cognitifs — ces erreurs de raisonnement inconscientes — détruisent des rendements bien plus sûrement que les crises boursières.", sections:[
        { heading:"L'aversion à la perte — le biais le plus coûteux", text:"Kahneman et Tversky (Prix Nobel d'économie 2002) ont démontré que la douleur psychologique de perdre 100€ est environ deux fois plus intense que le plaisir de gagner 100€. Ce déséquilibre pousse les investisseurs à prendre de mauvaises décisions : vendre dès les premières pertes (au pire moment) et tenir des positions perdantes trop longtemps (pour ne pas 'réaliser' la perte).", example:{ label:"Ce que ça donne en pratique", text:"Le marché chute de -20% en 3 semaines (comme en mars 2020). La douleur psychologique est intense. La tentation de tout vendre pour 'arrêter les dégâts' est énorme. Les investisseurs qui ont cédé en mars 2020 ont vendu au plus bas — et ont manqué le rebond de +70% dans les 12 mois suivants. Ceux qui ont gardé leurs positions ont tout récupéré en 6 mois." } },
        { heading:"Le FOMO et l'euphorie — l'autre face", text:"FOMO = Fear Of Missing Out. Quand tout monte et que tout le monde parle d'un actif (crypto en 2021, actions tech en 1999...), l'investisseur débutant a peur de rater le train. Il achète au plus haut, exactement au moment où les investisseurs expérimentés commencent à vendre.", example:{ label:"L'exemple parfait : Bitcoin fin 2021", text:"Bitcoin à 69 000$ en novembre 2021 : c'est le sujet de toutes les conversations, les médias grand public en parlent, des voisins achètent. C'est exactement le signal que l'actif est suracheté. Ceux qui ont acheté par FOMO à ce niveau ont perdu -77% en un an. La règle : quand ta coiffeuse parle d'un investissement, c'est peut-être trop tard pour y aller." } },
        { heading:"Les autres biais majeurs", list:["Biais de confirmation — chercher uniquement des informations qui confirment ce qu'on pense déjà. Solution : chercher activement les arguments contre sa propre thèse.","Biais d'ancrage — se focaliser sur un prix d'achat ou un niveau de cours passé. 'Je vendrai quand ça reviendra à mon prix d'achat.' — L'action ne sait pas à quel prix tu l'as achetée.","Excès de confiance — les études montrent que 80% des investisseurs se croient 'au-dessus de la moyenne'. Par définition impossible.","Biais de récence — donner trop de poids aux événements récents. Après une longue hausse : 'ça montera toujours'. Après une forte baisse : 'ça ne remontera jamais'."], example:{ label:"La stratégie pour contrer les biais", text:"Les investisseurs les plus performants sur le long terme ont en commun : une stratégie écrite à l'avance ('je réinvestis X€ chaque mois sur mon ETF monde, quoi qu'il arrive'), une règle de non-vente pendant les crises, et une diversification qui réduit l'anxiété. L'automatisation des investissements est le meilleur rempart contre les biais émotionnels." } }
      ]}}
    ]
  }
];


export default function FinanceFormation() {
  const [view, setView] = useState("home");
  const [activeModuleId, setActiveModuleId] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [quizView, setQuizView] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState({});
  const [quizScores, setQuizScores] = useState({});
  const [dashboardView, setDashboardView] = useState(false);

  const totalLessons = modules.reduce((a,m)=>a+m.lessons.length,0);
  const progress = Math.round((completedLessons.size/totalLessons)*100);
  const currentModule = modules.find(m=>m.id===activeModuleId);
  const currentLesson = currentModule?.lessons.find(l=>l.id===activeLessonId);
  const markComplete = lid => setCompletedLessons(p=>new Set([...p,lid]));

  const goNextLesson = () => {
    if(!currentModule||!activeLessonId) return;
    markComplete(activeLessonId);
    const idx = currentModule.lessons.findIndex(l=>l.id===activeLessonId);
    if(idx<currentModule.lessons.length-1) setActiveLessonId(currentModule.lessons[idx+1].id);
    else { setActiveLessonId(null); setView("module"); }
  };

  const submitQuiz = modId => {
    const quiz=quizzes[modId]; const answers=quizAnswers[modId]||{};
    let correct=0;
    quiz.questions.forEach(q=>{if(answers[q.id]===q.answer)correct++;});
    setQuizScores(p=>({...p,[modId]:{correct,total:quiz.questions.length}}));
    setQuizSubmitted(p=>({...p,[modId]:true}));
  };

  const TopBar = ({ onBack, breadcrumb }) => (
    <div className="topbar">
      <style dangerouslySetInnerHTML={{__html: CSS}} />
      <div className="topbar-inner">
        {onBack && <button className="back-btn" onClick={onBack}><i className="ti ti-arrow-left" aria-hidden="true"/>Retour</button>}
        {onBack && breadcrumb && <span style={{color:"#E8DFD2",fontSize:14}}>—</span>}
        {breadcrumb && <span className="breadcrumb">{breadcrumb}</span>}
        <div style={{flex:1}}/>
        <SearchBar/>
      </div>
    </div>
  );

  // DASHBOARD
  if(dashboardView) {
    const ta=Object.values(quizScores).reduce((a,s)=>a+s.total,0);
    const tc=Object.values(quizScores).reduce((a,s)=>a+s.correct,0);
    return (
      <div className="page">
        <TopBar onBack={()=>setDashboardView(false)} breadcrumb="Tableau de bord"/>
        <div className="dash-header" style={{maxWidth:680,margin:"0 auto",padding:"40px 28px 28px"}}>
          <h1 className="dash-h1">Mes résultats</h1>
          <div className="dash-stats">
            {[{label:"Leçons terminées",value:`${completedLessons.size}/${totalLessons}`},{label:"Quiz complétés",value:`${Object.keys(quizScores).length}/4`},{label:"Score global",value:ta>0?`${Math.round((tc/ta)*100)}%`:"—"}].map((s,i)=>(
              <div key={i} className="stat-card">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="dash-body" style={{maxWidth:680,margin:"0 auto"}}>
          {modules.map(mod=>{
            const score=quizScores[mod.id];
            const pct=score?Math.round((score.correct/score.total)*100):null;
            const status=pct===null?"Non tenté":pct>=75?"Maîtrisé":pct>=50?"À revoir":"À retravailler";
            const sColor=pct===null?"#9C8470":pct>=75?"#2A7A5C":pct>=50?"#9B6B1A":"#C43A2A";
            return (
              <div key={mod.id} className="dash-mod-card">
                <div className="dash-mod-top">
                  <div className="dash-mod-dot" style={{background:mod.color}}/>
                  <div style={{flex:1}}>
                    <div className="dash-mod-name">{mod.title}</div>
                    <span className="dash-status" style={{color:sColor}}>{status}</span>
                  </div>
                  {pct!==null && <div className="dash-mod-pct" style={{color:mod.color}}>{pct}%</div>}
                </div>
                {score && <div style={{height:1,background:"#E8DFD2",marginBottom:12}}/>}
                {score && quizzes[mod.id].questions.map(q=>{
                  const ans=(quizAnswers[mod.id]||{})[q.id];
                  if(ans===q.answer) return null;
                  return (
                    <div key={q.id} className="wrong-card">
                      <div className="wrong-q">✗ {q.question}</div>
                      <div className="wrong-ans">Bonne réponse : {q.options[q.answer]}</div>
                      <div className="wrong-exp">{q.explanation}</div>
                    </div>
                  );
                })}
                {score && quizzes[mod.id].questions.every(q=>(quizAnswers[mod.id]||{})[q.id]===q.answer) && (
                  <div style={{fontSize:11,color:"#2A7A5C",letterSpacing:"0.08em",textTransform:"uppercase",fontWeight:600}}>✓ Toutes les réponses correctes</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // QUIZ
  if(quizView) {
    const quiz=quizzes[quizView]; const mod=modules.find(m=>m.id===quizView);
    const answers=quizAnswers[quizView]||{}; const submitted=quizSubmitted[quizView];
    const score=quizScores[quizView]; const allAnswered=quiz.questions.every(q=>answers[q.id]!==undefined);
    return (
      <div className="page">
        <TopBar onBack={()=>setQuizView(null)} breadcrumb={`Module ${mod.number}`}/>
        <div style={{maxWidth:680,margin:"0 auto"}}>
          <div className="quiz-header">
            <div style={{fontSize:10,letterSpacing:"0.18em",textTransform:"uppercase",color:mod.color,marginBottom:8,fontWeight:700}}>Quiz · Module {mod.number}</div>
            <h1 className="quiz-h1">{quiz.title}</h1>
            <div className="quiz-sub">{quiz.questions.length} questions</div>
          </div>
          <div className="quiz-body">
            {quiz.questions.map((q,qi)=>{
              const chosen=answers[q.id];
              return (
                <div key={q.id} className="q-card">
                  <div className="q-num">Question {qi+1}</div>
                  <div className="q-text">{q.question}</div>
                  <div className="q-options">
                    {q.options.map((opt,oi)=>{
                      let cls="q-opt";
                      if(chosen===oi&&!submitted)cls+=" selected";
                      if(submitted){if(oi===q.answer)cls+=" correct";else if(chosen===oi)cls+=" wrong";}
                      return (
                        <button key={oi} className={cls} onClick={()=>!submitted&&setQuizAnswers(p=>({...p,[quizView]:{...p[quizView],[q.id]:oi}}))}>
                          <span className="q-opt-letter">{String.fromCharCode(65+oi)}.</span>{opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && <div className="q-explanation">{q.explanation}</div>}
                </div>
              );
            })}
            {!submitted ? (
              <button onClick={()=>allAnswered&&submitQuiz(quizView)} className="cta-btn"
                style={{background:allAnswered?mod.color:"#E8DFD2",color:allAnswered?"#FFFCF7":"#9C8470",width:"100%",justifyContent:"center"}}>
                {allAnswered?"Valider mes réponses":`${Object.keys(answers).length}/${quiz.questions.length} réponses`}
              </button>
            ) : (
              <div className="quiz-result">
                <div className="quiz-score-big" style={{color:mod.color}}>{score.correct}<span style={{fontSize:28,opacity:0.4}}>/{score.total}</span></div>
                <div className="quiz-verdict">
                  {score.correct===score.total?"Parfait — module entièrement maîtrisé.":score.correct>=score.total*0.75?"Très bien, quelques points à consolider.":score.correct>=score.total*0.5?"Relis les leçons marquées en rouge.":"Ce module mérite une révision complète."}
                </div>
                <div className="quiz-actions">
                  {(()=>{const nm=modules.find(m=>m.id===quizView+1);return nm?(
                    <button className="cta-btn" style={{background:nm.color,color:"#FFFCF7"}} onClick={()=>{setQuizView(null);setActiveModuleId(nm.id);setView("module");}}>
                      Module suivant — {nm.title}
                    </button>
                  ):(
                    <button className="cta-btn" style={{background:"#1A1208",color:"#FFFCF7"}} onClick={()=>{setQuizView(null);setView("home");}}>
                      Retour à l'accueil
                    </button>
                  );})()}
                  <button className="cta-btn-ghost" onClick={()=>setDashboardView(true)}>Voir mes scores</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // LESSON
  if(view==="lesson"&&currentLesson&&currentModule) {
    const lessonIdx=currentModule.lessons.findIndex(l=>l.id===activeLessonId);
    const isLast=lessonIdx===currentModule.lessons.length-1;
    const dc=DIFF_COLORS[currentLesson.difficulty]||"#9C8470";

    const ClarityBot = ({lessonTitle,lessonContent,color}) => {
      const [phase,setPhase]=useState("idle");
      const [question,setQuestion]=useState("");
      const [exchanges,setExchanges]=useState([]);
      const [loadingReply,setLoadingReply]=useState(false);
      const bottomRef=useRef(null);

      const lessonSummary=lessonContent.sections.map(s=>`${s.heading}: ${s.text||""} ${s.list?s.list.join(". "):""} ${s.example?s.example.text:""}`).join("\n");

      const ask=async(q)=>{
        if(!q.trim()){setPhase("done");return;}
        const ne=[...exchanges,{q,a:null}];
        setExchanges(ne); setQuestion(""); setLoadingReply(true); setPhase("chat");
        try {
          const history=ne.slice(0,-1).flatMap(e=>[{role:"user",content:e.q},{role:"assistant",content:e.a||""}]);
          const res=await fetch("https://api.anthropic.com/v1/messages",{
            method:"POST",headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
              model:"claude-sonnet-4-20250514",max_tokens:1000,
              system:`Tu es un tuteur bienveillant pour une formation finance destinée à une débutante. Contexte de la leçon "${lessonTitle}" :\n${lessonSummary}\n\nRègles : réponses courtes (3-5 phrases max par point), analogies du quotidien, chaleureux. Termine toujours par : "Est-ce que c'est plus clair ? Autre chose de flou ? (laisse vide pour continuer)". Réponds en français.`,
              messages:[...history,{role:"user",content:q}]
            })
          });
          const data=await res.json();
          const a=data.content?.find(b=>b.type==="text")?.text||"Je n'ai pas pu générer une réponse.";
          setExchanges(p=>p.map((e,i)=>i===p.length-1?{...e,a}:e));
        } catch { setExchanges(p=>p.map((e,i)=>i===p.length-1?{...e,a:"Une erreur est survenue."}:e)); }
        setLoadingReply(false);
      };

      useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[exchanges]);

      if(phase==="done") return (
        <div className="clarity-wrap">
          <div className="clarity-done" style={{borderLeft:`2px solid ${color}`}}>
            <i className="ti ti-circle-check" style={{color,fontSize:20}} aria-hidden="true"/>
            <div>
              <div style={{fontSize:13,fontWeight:500,color:"#1A1208",marginBottom:2}}>Tout est clair !</div>
              <div style={{fontSize:11,color:"#9C8470"}}>Tu peux passer à la suite.</div>
            </div>
          </div>
        </div>
      );

      return (
        <div className="clarity-wrap">
          <div style={{border:`1px solid ${color}30`,background:"#FFFCF7"}}>
            <div className="clarity-header" style={{borderBottom:`1px solid ${color}20`,background:color+"0A"}}>
              <i className="ti ti-message-circle" style={{color,fontSize:18,flexShrink:0}} aria-hidden="true"/>
              <div>
                <div className="clarity-title">Des points qui restent flous ? 🙂</div>
                <div className="clarity-sub">Pose ta question — laisse vide pour continuer</div>
              </div>
            </div>
            {exchanges.length>0 && (
              <div className="clarity-exchanges">
                {exchanges.map((e,i)=>(
                  <div key={i}>
                    <div style={{display:"flex",justifyContent:"flex-end",marginBottom:8}}>
                      <div className="bubble-q" style={{background:color}}>{e.q}</div>
                    </div>
                    {e.a && <div className="bubble-a" style={{borderLeftColor:color}}>{e.a}</div>}
                  </div>
                ))}
                {loadingReply && <div className="bubble-a" style={{borderLeftColor:color,color:"#9C8470",fontStyle:"italic"}}>
                  <i className="ti ti-loader-2 spin" style={{marginRight:8,fontSize:13,color}}/>Je réfléchis...
                </div>}
                <div ref={bottomRef}/>
              </div>
            )}
            {!loadingReply && (
              <div className="clarity-input-row">
                <input className="clarity-input" value={question} onChange={e=>setQuestion(e.target.value)}
                  onKeyDown={e=>{if(e.key==="Enter")ask(question);}}
                  placeholder={exchanges.length===0?"Qu'est-ce qui n'est pas clair ?":"Autre chose ? (vide = continuer)"}
                  autoFocus={phase==="chat"}/>
                <button className="clarity-send" onClick={()=>ask(question)}
                  style={{color:question.trim()?color:"#9C8470",background:question.trim()?color+"10":"transparent"}}>
                  {question.trim()?"Envoyer →":"Continuer →"}
                </button>
              </div>
            )}
          </div>
        </div>
      );
    };

    return (
      <div className="page">
        <TopBar onBack={()=>{setView("module");setActiveLessonId(null);}} breadcrumb={currentLesson.title}/>
        <div className="lesson-hero" style={{maxWidth:680,margin:"0 auto",padding:"44px 28px 36px"}}>
          <div className="lesson-kicker">
            <span style={{color:currentModule.color}}>Module {currentModule.number} · Leçon {lessonIdx+1}</span>
            <span className="diff-badge" style={{color:dc,borderColor:dc+"60"}}>{currentLesson.difficulty}</span>
          </div>
          <h1 className="lesson-h1">{currentLesson.title}</h1>
          <p className="lesson-intro">{currentLesson.content.intro}</p>
        </div>
        <div className="lesson-body" style={{maxWidth:680,margin:"0 auto"}}>
          {currentLesson.content.sections.map((sec,i)=>(
            <div key={i} className="section-block">
              <h3 className="section-heading" style={{color:currentModule.color}}>{sec.heading}</h3>
              {sec.text && <p className="section-text">{sec.text}</p>}
              {sec.list && <div className="section-list">{sec.list.map((item,j)=>(
                <div key={j} className="section-list-item">{item}</div>
              ))}</div>}
              {sec.example && (
                <div className="example-block">
                  <span className="example-label" style={{color:currentModule.color}}>{sec.example.label}</span>
                  <p className="example-text">{sec.example.text}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <ClarityBot key={activeLessonId} lessonTitle={currentLesson.title} lessonContent={currentLesson.content} color={currentModule.color}/>

        <div className="lesson-nav" style={{maxWidth:680,margin:"0 auto"}}>
          <button className="btn-next" style={{background:currentModule.color}} onClick={goNextLesson}>
            {isLast?"Terminer le module":"Leçon suivante"} →
          </button>
          {lessonIdx>0 && <button className="btn-prev" onClick={()=>{markComplete(activeLessonId);setActiveLessonId(currentModule.lessons[lessonIdx-1].id);}}>← Précédente</button>}
        </div>
        {lessonIdx<currentModule.lessons.length-1 && (
          <div className="next-lesson-hint" style={{maxWidth:680,margin:"0 auto"}}>
            <div style={{width:2,height:28,background:currentModule.color,flexShrink:0}}/>
            <div>
              <div className="next-hint-label">Prochaine leçon</div>
              <div className="next-hint-title">{currentModule.lessons[lessonIdx+1].title}</div>
            </div>
            <span className="diff-badge" style={{marginLeft:"auto",color:DIFF_COLORS[currentModule.lessons[lessonIdx+1].difficulty]||"#9C8470",borderColor:(DIFF_COLORS[currentModule.lessons[lessonIdx+1].difficulty]||"#9C8470")+"50"}}>
              {currentModule.lessons[lessonIdx+1].difficulty}
            </span>
          </div>
        )}
      </div>
    );
  }

  // MODULE
  if(view==="module"&&currentModule) {
    const done=currentModule.lessons.filter(l=>completedLessons.has(l.id)).length;
    const allDone=done===currentModule.lessons.length;
    const quizDone=quizSubmitted[currentModule.id];
    return (
      <div className="page">
        <TopBar onBack={()=>setView("home")}/>
        <div style={{maxWidth:680,margin:"0 auto"}}>
          <div className="module-header">
            <div className="mod-kicker" style={{color:currentModule.color}}>Module {currentModule.number} · {currentModule.duration}</div>
            <h1 className="mod-title">{currentModule.title}</h1>
            <div className="mod-sub">{currentModule.subtitle}</div>
            <div style={{marginTop:20,display:"flex",alignItems:"center",gap:14}}>
              <div style={{flex:1,height:1,background:"#E8DFD2",position:"relative"}}>
                <div style={{position:"absolute",left:0,top:0,height:"100%",width:`${(done/currentModule.lessons.length)*100}%`,background:currentModule.color,transition:"width 0.4s"}}/>
              </div>
              <span style={{fontSize:11,color:"#9C8470",letterSpacing:"0.06em",whiteSpace:"nowrap"}}>{done} / {currentModule.lessons.length} leçons</span>
            </div>
          </div>
          <div className="lessons-list">
            {currentModule.lessons.map((lesson,i)=>{
              const isDone=completedLessons.has(lesson.id);
              const dc=DIFF_COLORS[lesson.difficulty]||"#9C8470";
              return (
                <button key={lesson.id} className={`lesson-item${isDone?" done":""}`}
                  onClick={()=>{setActiveLessonId(lesson.id);setView("lesson");}}>
                  <div className="lesson-icon" style={{color:isDone?currentModule.color:"#9C8470"}}>
                    {isDone?<i className="ti ti-check" aria-hidden="true"/>:<i className={`ti ${lesson.icon}`} aria-hidden="true"/>}
                  </div>
                  <div style={{flex:1}}>
                    <div className="lesson-meta">Leçon {i+1}</div>
                    <div className={`lesson-title${isDone?" done":""}`} style={isDone?{color:currentModule.color}:{}}>{lesson.title}</div>
                  </div>
                  <span className="diff-badge" style={{color:dc,borderColor:dc+"50"}}>{lesson.difficulty}</span>
                  <i className="ti ti-arrow-right" style={{color:"#D8CCC0",fontSize:14}} aria-hidden="true"/>
                </button>
              );
            })}
          </div>
          <div className={`quiz-cta${allDone?" active":""}`}>
            {allDone ? (
              <>
                <span className="quiz-cta-label" style={{color:currentModule.color}}>Module terminé — teste tes connaissances</span>
                <button className="cta-btn" style={{background:currentModule.color,color:"#FFFCF7"}} onClick={()=>setQuizView(currentModule.id)}>
                  {quizDone?`Revoir le quiz · ${quizScores[currentModule.id]?.correct}/${quizScores[currentModule.id]?.total}`:"Faire le quiz →"}
                </button>
              </>
            ) : (
              <span className="locked-notice"><i className="ti ti-lock" style={{marginRight:8}} aria-hidden="true"/>Quiz disponible après toutes les leçons</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // HOME
  const allLessons=modules.flatMap(m=>m.lessons);
  const nextL=allLessons.find(l=>!completedLessons.has(l.id));
  const nextM=nextL?modules.find(m=>m.lessons.some(l=>l.id===nextL.id)):null;

  return (
    <div className="page">
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <div className="home-hero">
        <div style={{maxWidth:680,margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:0}}>
            <div style={{flex:1}}>
              <div className="home-kicker">Formation · Finance</div>
              <h1 className="home-title">Comprendre<br/><em>les marchés</em></h1>
              <p className="home-sub">Une formation structurée pour passer de zéro à une vision claire des marchés, institutions et produits financiers.</p>
              <div className="progress-row">
                <div className="progress-track"><div className="progress-fill" style={{width:`${progress}%`}}/></div>
                <span className="progress-label">{completedLessons.size} / {totalLessons} leçons · {progress}%</span>
              </div>
              <SearchBar/>
            </div>
            <button className="scores-btn" style={{marginLeft:32,marginTop:4,flexShrink:0}} onClick={()=>setDashboardView(true)}>
              <i className="ti ti-chart-bar" style={{fontSize:14}} aria-hidden="true"/>Scores
            </button>
          </div>
          {nextL&&nextM&&(
            <button className="resume-btn" style={{marginTop:24}} onClick={()=>{setActiveModuleId(nextM.id);setActiveLessonId(nextL.id);setView("lesson");}}>
              <i className="ti ti-player-play" style={{fontSize:16,opacity:0.6}} aria-hidden="true"/>
              <div>
                <div className="resume-btn-label">{completedLessons.size===0?"Commencer":"Reprendre"}</div>
                <div className="resume-btn-title">{nextL.title}</div>
              </div>
              <i className="ti ti-arrow-right" style={{marginLeft:"auto",fontSize:16,opacity:0.4}} aria-hidden="true"/>
            </button>
          )}
        </div>
      </div>

      <div className="section-label">Programme</div>
      <div className="modules-list">
        {modules.map(mod=>{
          const done=mod.lessons.filter(l=>completedLessons.has(l.id)).length;
          const pct=Math.round((done/mod.lessons.length)*100);
          const score=quizScores[mod.id];
          return (
            <button key={mod.id} className="module-card" onClick={()=>{setActiveModuleId(mod.id);setView("module");}}>
              <div className="module-accent" style={{background:mod.color}}/>
              <div className="module-body">
                <div className="module-num" style={{color:mod.color}}>{mod.number}</div>
                <div className="module-info">
                  <div className="module-meta">{mod.duration} · {mod.lessons.length} leçons</div>
                  <div className="module-title">{mod.title}</div>
                  <div className="module-sub">{mod.subtitle}</div>
                  <div className="module-progress-row">
                    <div className="mini-track"><div className="mini-fill" style={{width:`${pct}%`,background:mod.color}}/></div>
                    <span className="mini-label">{done}/{mod.lessons.length}</span>
                    {score&&<span className="quiz-score" style={{color:score.correct/score.total>=0.75?"#2A7A5C":"#9B6B1A",marginLeft:8}}>Quiz {score.correct}/{score.total}</span>}
                  </div>
                </div>
                <i className="ti ti-arrow-right" style={{color:"#D8CCC0",fontSize:16,flexShrink:0}} aria-hidden="true"/>
              </div>
            </button>
          );
        })}
        <div style={{marginTop:16,padding:"14px 20px",background:"#FFFCF7",border:"1px solid #E8DFD2",fontSize:11,color:"#9C8470",lineHeight:1.7,letterSpacing:"0.02em"}}>
          <i className="ti ti-info-circle" style={{marginRight:8,verticalAlign:"middle"}} aria-hidden="true"/>
          Suis la formation à ton rythme. Utilise la barre de recherche pour définir n'importe quel terme financier.
        </div>
      </div>
    </div>
  );
}
