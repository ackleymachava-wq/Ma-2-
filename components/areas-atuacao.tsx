"use client";

import React, { useEffect } from "react";

const CSS_STYLES = `
    .nhampule-services-root {
      --navy-950: #0c1a2b;
      --navy-900: #14263b;
      --navy-800: #1c324d;
      --navy-700: #274161;
      --navy-600: #3b587a;
      --navy-100: #e8edf3;
      --navy-50: #f3f5f8;
      --gold-600: #85724f;
      --gold-500: #9e8a66;
      --gold-400: #b5a27c;
      --bg-page: #f8f7f5;
      --white: #ffffff;
      --gray-100: #f4f3f0;
      --gray-200: #ebe9e4;
      --gray-300: #d6d3cc;
      --gray-400: #9ca3af;
      --gray-500: #64748b;
      --text: #14263b;
      --muted: #5c6776;
      --shadow-card: 0 4px 16px -8px rgba(12, 26, 43, 0.06), 0 1px 3px rgba(12, 26, 43, 0.03);
      --shadow-hover: 0 18px 36px -14px rgba(12, 26, 43, 0.14), 0 6px 14px -8px rgba(12, 26, 43, 0.08);
      --ease: cubic-bezier(0.22, 1, 0.36, 1);
      --wa-green: #25d366;
      --wa-dark: #128c7e;
    }

    .nhampule-services-root * { box-sizing: border-box; margin: 0; padding: 0; }

    .nhampule-services-root {
      background-color: var(--bg-page);
      color: var(--text);
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      line-height: 1.55;
      padding: 42px 18px 80px;
      overflow-x: hidden;
    }

    body.sheet-open { overflow: hidden; }

    .nhampule-services-root .wrapper { max-width: 1180px; margin: 0 auto; }

    .nhampule-services-root /* ===== CABEÇALHO IDÊNTICO À IMAGEM ===== */
    .section-header {
      display: flex;
      flex-direction: column;
      gap: 14px;
      max-width: 100%;
      margin: 0 auto 34px;
      animation: fadeDown 0.75s var(--ease) both;
    }

    .nhampule-services-root .eyebrow {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--gold-500);
      letter-spacing: 0.02em;
    }

    .nhampule-services-root .section-title {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(1.85rem, 3.6vw, 2.55rem);
      font-weight: 800;
      color: var(--navy-900);
      line-height: 1.16;
      letter-spacing: -0.025em;
      max-width: 620px;
    }

    .nhampule-services-root .header-bottom-row {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
       margin-top: 4px;
   }

   .nhampule-services-root .section-subtitle {
     font-size: 0.96rem;
     color: var(--muted);
     max-width: 560px;
     margin: 0;
     line-height: 1.55;
   }

   .nhampule-services-root .header-all-link {
     display: inline-flex;
     align-items: center;
     gap: 7px;
     font-size: 0.84rem;
     font-weight: 700;
     color: var(--navy-900);
     text-decoration: none;
     padding-bottom: 7px;
     border-bottom: 1.5px solid var(--gold-400);
     transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s var(--ease);
     white-space: nowrap;
     cursor: pointer;
     background: transparent;
     border-top: none;
     border-left: none;
     border-right: none;
     font-family: inherit;
   }

   .nhampule-services-root .header-all-link:hover {
     color: var(--navy-700);
     border-bottom-color: var(--navy-900);
     transform: translateY(-1px);
   }

   .nhampule-services-root .header-all-link svg {
     width: 14px;
     height: 14px;
     transition: transform 0.25s var(--ease);
   }

   .nhampule-services-root .header-all-link:hover svg {
     transform: translate(2px, -2px);
   }

   .nhampule-services-root /* ===== TRANSIÇÃO ENTRE PÁGINAS ===== */
   .page-view {
     display: none;
     animation: viewIn 0.45s var(--ease) forwards;
   }

   .nhampule-services-root .page-view.active { display: block; }

   @keyframes viewIn {
     from { opacity: 0; transform: translateY(14px); }
     to { opacity: 1; transform: translateY(0); }
   }

   .nhampule-services-root /* ===== GRELHA ===== */
   .services-grid {
     display: grid;
     grid-template-columns: repeat(3, minmax(0, 1fr));
     gap: 18px;
   }

   .nhampule-services-root .landing-grid {
     grid-template-columns: repeat(2, minmax(0, 1fr));
     gap: 20px;
   }

   .nhampule-services-root /* ============================================================
      BARRA DE PESQUISA COM BORDER BEAM (AZUL, .nhampule-services-root CINZA E BRANCO)
      ============================================================ */
   .smart-search-wrap {
     max-width: 100%;
     margin: 0 auto 28px;
     position: relative;
     z-index: 5;
   }

   .nhampule-services-root .beam-border-wrap {
     position: relative;
     border-radius: 64px;
     padding: 2px;
     overflow: hidden;
     isolation: isolate;
     background: rgba(214, 211, 204, 0.65);
     box-shadow:
       0 10px 28px -14px rgba(12, 26, 43, 0.2),
       0 2px 6px rgba(12, 26, 43, 0.04);
   }

   .nhampule-services-root .beam-border-wrap::before {
     content: '';
     position: absolute;
     inset: -150%;
     z-index: 0;
     background: conic-gradient(
        from 0deg,
        transparent 0deg,
        transparent 220deg,
        #9ca3af 255deg,
        #e5e7eb 275deg,
        #ffffff 290deg,
        #274161 315deg,
        #14263b 335deg,
        #0c1a2b 345deg,
        transparent 360deg
     );
     animation: borderBeamSpin 3.2s linear infinite;
     opacity: 0.95;
   }

   .nhampule-services-root .beam-border-wrap::after {
     content: '';
     position: absolute;
     inset: -150%;
     z-index: 0;
     background: conic-gradient(
        from 180deg,
        transparent 0deg,
        transparent 250deg,
        rgba(255, 255, 255, 0.95) 285deg,
        rgba(20, 38, 59, 0.8) 315deg,
        transparent 360deg
     );
     animation: borderBeamSpin 3.2s linear infinite;
     opacity: 0.5;
     filter: blur(4px);
   }

   @keyframes borderBeamSpin {
     to { transform: rotate(360deg); }
   }

   .nhampule-services-root .search-box {
     position: relative;
     z-index: 1;
     display: flex;
     align-items: center;
     background: rgba(255, 255, 255, 0.98);
     backdrop-filter: blur(12px);
     border-radius: 62px;
     padding: 7px 8px 7px 20px;
     gap: 10px;
     box-shadow: inset 0 0 0 1px rgba(235, 233, 228, 0.9);
     transition: box-shadow 0.3s ease;
   }

   .nhampule-services-root .beam-border-wrap:focus-within {
     box-shadow:
       0 14px 34px -12px rgba(20, 38, 59, 0.28),
       0 0 0 4px rgba(20, 38, 59, 0.1);
   }

   .nhampule-services-root .search-icon {
     width: 20px;
     height: 20px;
     color: var(--gray-400);
     flex-shrink: 0;
   }

   .nhampule-services-root .search-input {
     flex: 1;
     border: none;
     outline: none;
     background: transparent;
     font-family: inherit;
     font-size: 0.94rem;
     color: var(--navy-900);
     padding: 10px 4px;
     min-width: 0;
   }

   .nhampule-services-root .search-input::placeholder { color: var(--gray-400); }

   .nhampule-services-root .btn-search-clear {
     background: transparent;
     border: none;
     color: var(--gray-500);
     cursor: pointer;
     width: 34px; height: 34px;
     border-radius: 50%;
     display: none;
     align-items: center;
     justify-content: center;
     transition: background 0.2s ease, color 0.2s ease;
   }

   .nhampule-services-root .btn-search-clear.visible { display: inline-flex; }
   .nhampule-services-root .btn-search-clear:hover { background: var(--gray-100); color: var(--navy-900); }

   .nhampule-services-root .btn-search-submit {
     background: var(--navy-900);
     color: var(--white);
     border: 1px solid rgba(255, 255, 255, 0.14);
     border-radius: 999px;
     padding: 11px 22px;
     font-family: inherit;
     font-size: 0.83rem;
     font-weight: 700;
     cursor: pointer;
     display: inline-flex;
     align-items: center;
     gap: 8px;
     transition: transform 0.25s var(--ease), background 0.25s ease;
     white-space: nowrap;
   }

   .nhampule-services-root .btn-search-submit:hover {
     background: var(--navy-800);
     transform: translateY(-1px);
   }

   .nhampule-services-root /* Chips de situação */
   .search-chips {
     display: flex;
     flex-wrap: wrap;
     gap: 8px;
     margin-top: 14px;
     align-items: center;
   }

   .nhampule-services-root .chips-label {
     font-size: 0.76rem;
     font-weight: 600;
     color: var(--gold-600);
     margin-right: 2px;
   }

   .nhampule-services-root .chip {
     background: var(--white);
     border: 1px solid var(--gray-200);
     color: var(--navy-900);
     font-family: inherit;
     font-size: 0.76rem;
     font-weight: 600;
     padding: 6px 13px;
     border-radius: 999px;
     cursor: pointer;
     transition: all 0.25s var(--ease);
   }

   .nhampule-services-root .chip:hover, .nhampule-services-root .chip.active {
     background: var(--navy-900);
     color: var(--white);
     border-color: var(--navy-900);
     transform: translateY(-1px);
   }

   .nhampule-services-root /* Painel de resultado da pesquisa inteligente */
   .ai-result-panel {
     margin-top: 16px;
     background: var(--navy-900);
     color: var(--white);
     border-radius: 10px;
     padding: 20px 24px;
     box-shadow: 0 16px 36px -16px rgba(12, 26, 43, 0.45);
     display: none;
     animation: revealPanel 0.4s var(--ease) forwards;
   }

   .nhampule-services-root .ai-result-panel.visible { display: block; }

   .nhampule-services-root .ai-header {
     display: flex;
     align-items: center;
     gap: 10px;
     font-size: 0.74rem;
     font-weight: 700;
     text-transform: uppercase;
     letter-spacing: 0.1em;
     color: var(--gold-400);
     margin-bottom: 8px;
   }

   .nhampule-services-root .ai-header svg { width: 15px; height: 15px; }
   .nhampule-services-root .ai-text { font-size: 0.92rem; color: rgba(255, 255, 255, 0.92); margin-bottom: 14px; }
   .nhampule-services-root .ai-matches { display: flex; flex-wrap: wrap; gap: 10px; }

   .nhampule-services-root .ai-match-btn {
     background: rgba(255, 255, 255, 0.1);
     border: 1px solid rgba(255, 255, 255, 0.2);
     color: var(--white);
     font-family: inherit;
     font-size: 0.8rem;
     font-weight: 600;
     padding: 8px 14px;
     border-radius: 6px;
     cursor: pointer;
     display: inline-flex;
     align-items: center;
     gap: 7px;
     transition: background 0.25s ease, transform 0.25s var(--ease);
     text-align: left;
   }

   .nhampule-services-root .ai-match-btn:hover { background: rgba(255, 255, 255, 0.2); transform: translateY(-1px); }

   .nhampule-services-root .ai-wa-btn {
     background: var(--wa-green);
     color: #062816;
     border: none;
     font-family: inherit;
     font-size: 0.81rem;
     font-weight: 700;
     padding: 9px 16px;
     border-radius: 6px;
     cursor: pointer;
     display: inline-flex;
     align-items: center;
     gap: 7px;
     text-decoration: none;
     transition: transform 0.25s var(--ease), filter 0.25s ease;
   }

   .nhampule-services-root .ai-wa-btn:hover { transform: translateY(-1px); filter: brightness(1.05); }

   .nhampule-services-root /* ===== FILTROS DE CATEGORIA ===== */
   .category-bar {
     display: flex;
     flex-wrap: wrap;
       gap: 8px;
       justify-content: flex-start;
       margin-bottom: 22px;
   }

   .nhampule-services-root .cat-pill {
     background: var(--white);
     border: 1px solid var(--gray-200);
     color: var(--muted);
     font-family: inherit;
     font-size: 0.77rem;
     font-weight: 600;
     padding: 7px 14px;
     border-radius: 6px;
     cursor: pointer;
     transition: all 0.25s var(--ease);
   }

   .nhampule-services-root .cat-pill:hover { color: var(--navy-900); border-color: var(--navy-700); }

   .nhampule-services-root .cat-pill.active {
     background: var(--navy-900);
     color: var(--white);
     border-color: var(--navy-900);
   }

   .nhampule-services-root /* ===== BARRA SUPERIOR DO CATÁLOGO ===== */
   .catalog-topbar {
     display: flex;
     align-items: center;
     justify-content: space-between;
     gap: 12px;
     margin-bottom: 20px;
     flex-wrap: wrap;
   }

   .nhampule-services-root .btn-back-home {
     background: var(--white);
     border: 1px solid var(--gray-200);
     color: var(--navy-900);
     font-family: inherit;
     font-size: 0.82rem;
     font-weight: 700;
     padding: 9px 15px;
     border-radius: 6px;
     cursor: pointer;
     display: inline-flex;
     align-items: center;
     gap: 8px;
     transition: all 0.25s var(--ease);
   }

   .nhampule-services-root .btn-back-home:hover {
     background: var(--navy-900);
     color: var(--white);
     border-color: var(--navy-900);
     transform: translateX(-2px);
   }

   .nhampule-services-root .catalog-count-badge {
     font-size: 0.78rem;
     font-weight: 700;
     color: var(--gold-600);
   }

   .nhampule-services-root /* ===== CARTÕES DE SERVIÇO (ESTILO DA IMAGEM) ===== */
   .service-card {
     position: relative;
     background: var(--white);
     border-radius: 6px;
     padding: 26px 26px 22px;
     border: 1px solid var(--gray-200);
     box-shadow: var(--shadow-card);
     display: flex;
     flex-direction: column;
     justify-content: space-between;
     overflow: hidden;
     isolation: isolate;
     opacity: 0;
     transform: translateY(18px);
     transition:
         opacity 0.5s var(--ease),
         transform 0.5s var(--ease),
         box-shadow 0.35s var(--ease),
         border-color 0.35s ease;
       cursor: pointer;
   }

   .nhampule-services-root .landing-grid .service-card {
     padding: 28px 28px 24px;
     min-height: 210px;
   }

   .nhampule-services-root .service-card.visible { opacity: 1; transform: translateY(0); }

   .nhampule-services-root .service-card:hover {
     transform: translateY(-4px);
     box-shadow: var(--shadow-hover);
     border-color: #d8d4cb;
   }

   .nhampule-services-root .card-top {
     display: flex;
     align-items: center;
     justify-content: space-between;
     gap: 8px;
     margin-bottom: 20px;
   }

   .nhampule-services-root .icon-badge {
     width: 44px; height: 44px;
     border-radius: 6px;
     background: var(--gray-100);
     border: 1px solid rgba(20, 38, 59, 0.04);
     display: inline-flex;
     align-items: center;
     justify-content: center;
     color: var(--navy-900);
     flex-shrink: 0;
     transition: background 0.3s ease, color 0.3s ease;
   }

   .nhampule-services-root .icon-badge svg { width: 21px; height: 21px; }

   .nhampule-services-root .service-card:hover .icon-badge {
     background: var(--navy-900);
     color: var(--white);
   }

   .nhampule-services-root .cat-tag {
     font-size: 0.65rem;
     font-weight: 700;
     text-transform: uppercase;
     letter-spacing: 0.06em;
     color: var(--gold-600);
     text-align: right;
     line-height: 1.2;
   }

   .nhampule-services-root .service-title {
     font-family: 'Plus Jakarta Sans', sans-serif;
     font-size: 1.04rem;
     font-weight: 700;
     color: var(--navy-900);
     line-height: 1.3;
     margin-bottom: 10px;
     letter-spacing: -0.01em;
   }

   .nhampule-services-root .landing-grid .service-title { font-size: 1.12rem; }

   .nhampule-services-root .service-short {
     font-size: 0.86rem;
     color: var(--muted);
     margin-bottom: 22px;
     line-height: 1.55;
   }

   .nhampule-services-root .card-actions {
     display: flex;
     align-items: center;
     justify-content: space-between;
       gap: 8px;
       margin-top: auto;
   }

   .nhampule-services-root .btn-details {
     background: transparent;
     border: none;
     font-family: inherit;
     font-size: 0.78rem;
     font-weight: 700;
     color: var(--navy-900);
     cursor: pointer;
     display: inline-flex;
     align-items: center;
     gap: 6px;
     padding: 4px 0;
     transition: color 0.2s ease, gap 0.25s var(--ease);
   }

   .nhampule-services-root .btn-details:hover { color: var(--gold-600); gap: 9px; }

   .nhampule-services-root .btn-wa-mini {
     background: var(--gray-100);
     color: var(--navy-900);
     border: 1px solid var(--gray-200);
     font-family: inherit;
     font-size: 0.72rem;
     font-weight: 700;
     padding: 6px 10px;
     border-radius: 6px;
     cursor: pointer;
     display: inline-flex;
     align-items: center;
     gap: 5px;
     transition: all 0.2s ease;
     white-space: nowrap;
   }

   .nhampule-services-root .btn-wa-mini:hover { background: var(--wa-green); color: #052411; border-color: transparent; }
   .nhampule-services-root .btn-wa-mini svg { width: 12px; height: 12px; }

   .nhampule-services-root /* ============================================================
      BOTÃO LIQUID GLASS AZUL (ESTILO IPHONE / LIQUIDBUTTON)
      ============================================================ */
   .landing-cta-wrap {
     text-align: center;
     margin-top: 34px;
   }

   .nhampule-services-root .liquid-btn {
     position: relative;
     display: inline-flex;
     align-items: center;
     justify-content: center;
     gap: 12px;
     height: 56px;
     padding: 0 36px;
     border-radius: 999px;
     border: none;
     cursor: pointer;
     font-family: inherit;
     font-size: 0.92rem;
     font-weight: 700;
     color: #ffffff;
     background: linear-gradient(180deg, rgba(39, 65, 97, 0.86) 0%, rgba(20, 38, 59, 0.94) 55%, rgba(12, 26, 43, 0.9
) 100%);
     text-shadow: 0 1px 2px rgba(12, 26, 43, 0.55);
     transition: transform 0.3s var(--ease), filter 0.3s ease;
     overflow: visible;
     isolation: isolate;
   }

   .nhampule-services-root .liquid-btn-glass {
     position: absolute;
     inset: 0;
     border-radius: 999px;
     z-index: 0;
     pointer-events: none;
     background: linear-gradient(
       180deg,
       rgba(255, 255, 255, 0.3) 0%,
         rgba(39, 65, 97, 0.24) 38%,
         rgba(20, 38, 59, 0.35) 100%
       );
       box-shadow:
          0 0 8px rgba(0, 0, 0, 0.08),
          0 8px 22px rgba(12, 26, 43, 0.32),
          inset 2px 2px 1px -1px rgba(255, 255, 255, 0.85),
          inset -2px -2px 1px -1px rgba(12, 26, 43, 0.9),
          inset 0 0 12px 2px rgba(214, 211, 204, 0.28),
          inset 0 0 3px 1px rgba(255, 255, 255, 0.25);
       transition: all 0.3s ease;
   }

   .nhampule-services-root .liquid-btn-refract {
     position: absolute;
     inset: 0;
     border-radius: 999px;
     z-index: 1;
     pointer-events: none;
     overflow: hidden;
     backdrop-filter: blur(8px);
     -webkit-backdrop-filter: blur(8px);
   }

   .nhampule-services-root .liquid-btn-refract::after {
     content: '';
     position: absolute;
     inset: 0;
     backdrop-filter: url("#container-glass");
     -webkit-backdrop-filter: url("#container-glass");
     opacity: 0.85;
   }

   .nhampule-services-root .liquid-btn::before {
     content: '';
     position: absolute;
     top: 2px;
     left: 14px;
     right: 14px;
     height: 42%;
     border-radius: 999px;
     background: linear-gradient(180deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0));
     z-index: 2;
     pointer-events: none;
     transition: opacity 0.3s ease;
   }

   .nhampule-services-root .liquid-btn-content {
     position: relative;
     z-index: 3;
     display: inline-flex;
     align-items: center;
     gap: 12px;
     pointer-events: none;
   }

   .nhampule-services-root .liquid-btn-content svg {
     width: 18px;
     height: 18px;
     transition: transform 0.3s var(--ease);
   }

   .nhampule-services-root .liquid-btn:hover {
     transform: scale(1.04) translateY(-2px);
     filter: brightness(1.1);
   }

   .nhampule-services-root .liquid-btn:hover .liquid-btn-content svg {
     transform: translateX(4px);
   }

   .nhampule-services-root .liquid-btn:active {
     transform: scale(0.97) translateY(1px);
     filter: brightness(0.92);
   }

   .nhampule-services-root .empty-state {
     grid-column: 1 / -1;
     text-align: center;
     padding: 48px 20px;
     background: var(--white);
       border-radius: 6px;
       color: var(--muted);
       border: 1px solid var(--gray-200);
   }

   .nhampule-services-root .empty-state button {
     margin-top: 14px;
     background: var(--navy-900);
     color: var(--white);
     border: none;
     border-radius: 6px;
     padding: 10px 18px;
     font-family: inherit;
     font-weight: 700;
     font-size: 0.82rem;
     cursor: pointer;
   }

   .nhampule-services-root /* ===== POPUP BOTTOM SHEET (50% ALTURA, .nhampule-services-root 100% LARGURA) ===== */
   .sheet-overlay {
     position: fixed;
     inset: 0;
     background: rgba(12, 26, 43, 0.58);
     backdrop-filter: blur(5px);
     z-index: 999;
     opacity: 0;
     pointer-events: none;
     transition: opacity 0.35s ease;
   }

   .nhampule-services-root .sheet-overlay.open {
     opacity: 1;
     pointer-events: auto;
   }

   .nhampule-services-root .modal-sheet {
     position: fixed;
     left: 0;
     right: 0;
     bottom: 0;
     width: 100vw;
     height: 50vh;
     height: 50dvh;
     background: var(--white);
     border-radius: 18px 18px 0 0;
     box-shadow: 0 -20px 60px -15px rgba(12, 26, 43, 0.45);
     transform: translateY(100%);
     transition: transform 0.45s var(--ease);
     display: flex;
     flex-direction: column;
     overflow: hidden;
     z-index: 1000;
   }

   .nhampule-services-root .sheet-overlay.open .modal-sheet {
     transform: translateY(0);
   }

   .nhampule-services-root .sheet-handle-bar {
     display: flex;
     justify-content: center;
     padding: 10px 0 4px;
     background: var(--navy-900);
     cursor: pointer;
     flex-shrink: 0;
   }

   .nhampule-services-root .sheet-handle {
     width: 44px;
     height: 5px;
     border-radius: 999px;
     background: rgba(255, 255, 255, 0.35);
   }

   .nhampule-services-root .modal-header {
     background: var(--navy-900);
     color: var(--white);
     padding: 8px 28px 18px;
     position: relative;
     flex-shrink: 0;
   }

   .nhampule-services-root .modal-close {
     position: absolute;
     top: 10px; right: 18px;
     background: rgba(255, 255, 255, 0.14);
     border: none;
     color: var(--white);
     width: 34px; height: 34px;
     border-radius: 50%;
     cursor: pointer;
     display: flex;
     align-items: center;
     justify-content: center;
     transition: background 0.2s ease;
   }

   .nhampule-services-root .modal-close:hover { background: rgba(255, 255, 255, 0.28); }

   .nhampule-services-root .modal-cat {
     display: inline-block;
     font-size: 0.66rem;
     font-weight: 700;
     letter-spacing: 0.1em;
     text-transform: uppercase;
     background: rgba(255, 255, 255, 0.12);
     padding: 3px 9px;
     border-radius: 4px;
     margin-bottom: 6px;
     color: var(--gold-400);
   }

   .nhampule-services-root .modal-title {
     font-family: 'Plus Jakarta Sans', sans-serif;
     font-size: 1.28rem;
     font-weight: 800;
     line-height: 1.22;
     padding-right: 38px;
   }

   .nhampule-services-root .modal-body {
     padding: 16px 28px 18px;
     overflow-y: auto;
     flex: 1;
   }

   .nhampule-services-root .modal-intro { font-size: 0.9rem; color: var(--text); margin-bottom: 12px; line-height: 1.55; }

   .nhampule-services-root .modal-columns {
     display: grid;
     grid-template-columns: repeat(2, minmax(0, 1fr));
     gap: 18px;
   }

   .nhampule-services-root .modal-section-label {
     font-size: 0.7rem;
     font-weight: 700;
     text-transform: uppercase;
     letter-spacing: 0.1em;
     color: var(--gold-600);
     margin-bottom: 8px;
     margin-top: 6px;
   }

   .nhampule-services-root .modal-list {
     list-style: none;
     display: flex;
     flex-direction: column;
     gap: 6px;
     margin-bottom: 6px;
   }

   .nhampule-services-root .modal-list li {
     position: relative;
     padding-left: 20px;
     font-size: 0.84rem;
     color: var(--muted);
     line-height: 1.42;
   }

   .nhampule-services-root .modal-list li::before {
     content: '✓';
       position: absolute;
       left: 0; top: 0;
       color: var(--navy-900);
       font-weight: 700;
   }

   .nhampule-services-root .modal-note {
     background: var(--gray-100);
     border-left: 3px solid var(--gold-500);
     padding: 10px 14px;
     border-radius: 4px;
     font-size: 0.82rem;
     color: var(--navy-900);
     margin: 12px 0 0;
   }

   .nhampule-services-root .modal-footer {
     padding: 12px 28px;
     background: var(--white);
     border-top: 1px solid var(--gray-200);
     display: flex;
     align-items: center;
     justify-content: space-between;
     gap: 12px;
     flex-wrap: wrap;
     flex-shrink: 0;
   }

   .nhampule-services-root .btn-wa-large {
     background: var(--wa-green);
     color: #052411;
     border: none;
     font-family: inherit;
     font-size: 0.85rem;
     font-weight: 700;
     padding: 11px 18px;
     border-radius: 6px;
     cursor: pointer;
     display: inline-flex;
     align-items: center;
     gap: 8px;
     text-decoration: none;
     transition: transform 0.25s var(--ease), filter 0.25s ease;
   }

   .nhampule-services-root .btn-wa-large:hover { transform: translateY(-2px); filter: brightness(1.04); }
   .nhampule-services-root .btn-wa-large svg { width: 17px; height: 17px; }

   .nhampule-services-root .btn-close-secondary {
     background: var(--gray-100);
     color: var(--navy-900);
     border: 1px solid var(--gray-200);
     font-family: inherit;
     font-size: 0.82rem;
     font-weight: 600;
     padding: 10px 16px;
     border-radius: 6px;
     cursor: pointer;
     transition: background 0.2s ease;
   }

   .nhampule-services-root .btn-close-secondary:hover { background: var(--gray-200); }

   @keyframes fadeDown {
     from { opacity: 0; transform: translateY(-16px); }
     to { opacity: 1; transform: translateY(0); }
   }

   @keyframes revealPanel {
     from { opacity: 0; transform: translateY(-8px); }
     to { opacity: 1; transform: translateY(0); }
   }

   @media (max-width: 960px) {
     .nhampule-services-root .services-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
   }

   @media (max-width: 700px) {
     .nhampule-services-root { padding: 26px 14px 64px; }
     .nhampule-services-root .landing-grid, .nhampule-services-root .services-grid { grid-template-columns: 1fr; }
     .nhampule-services-root .search-box { flex-wrap: wrap; padding: 12px 14px; border-radius: 24px; }
         .nhampule-services-root .beam-border-wrap { border-radius: 26px; }
         .nhampule-services-root .search-input { width: 100%; flex: 1 1 100%; padding: 6px 0; }
         .nhampule-services-root .btn-search-submit { width: 100%; justify-content: center; border-radius: 12px; }
         .nhampule-services-root .modal-columns { grid-template-columns: 1fr; }
         .nhampule-services-root .modal-header { padding: 6px 20px 14px; }
         .nhampule-services-root .modal-body { padding: 14px 20px; }
         .nhampule-services-root .modal-footer { padding: 10px 20px; flex-direction: column; align-items: stretch; }
         .nhampule-services-root .btn-wa-large, .nhampule-services-root .btn-close-secondary { justify-content: center; text-align: center; }
         .nhampule-services-root .liquid-btn { width: 100%; padding: 0 24px; height: 54px; font-size: 0.88rem; }
     }
`;

const BODY_HTML = `
  <!-- FILTRO SVG PARA O LIQUID GLASS -->
  <svg class="hidden" width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <filter id="container-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
         <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
         <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
         <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B"result="displaced" />
         <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
         <feComposite in="finalBlur" in2="finalBlur" operator="over" />
      </filter>
    </defs>
  </svg>

  <main class="wrapper">
    <!-- CABEÇALHO IDÊNTICO À IMAGEM -->
    <header class="section-header">
      <span class="eyebrow">O que fazemos</span>
      <h1 class="section-title">Áreas de Actuação</h1>
      <div class="header-bottom-row">
        <p class="section-subtitle">
          Disponibilizamos soluções jurídicas para particulares e empresas, com rigor técnico, responsabilidade e atenção a cada situação.
        </p>
        <button type="button" class="header-all-link" id="headerGoCatalog">
          <span>Conhecer todas as áreas</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
             <line x1="7" y1="17" x2="17" y2="7"/>
             <polyline points="7 7 17 7 17 17"/>
          </svg>
        </button>
      </div>
    </header>

     <!-- ============================================================
          FASE 1: LANDING PAGE (PESQUISA + 4 SERVIÇOS + BOTÃO LIQUID GLASS)
          ============================================================ -->
     <section id="landingView" class="page-view active" aria-label="Serviços em destaque">
       <div class="smart-search-wrap">
         <div class="beam-border-wrap">
           <div class="search-box">
             <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="7"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
             </svg>
             <input
                type="text"
                id="landingSearchInput"
                class="search-input"
                placeholder="Pesquisar por assunto"
                autocomplete="off"
             />
             <button type="button" id="landingClearBtn" class="btn-search-clear" title="Limpar">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
             </button>
             <button type="button" id="landingSearchSubmitBtn" class="btn-search-submit">
                Encontrar Solução
             </button>
           </div>
         </div>

           <div class="search-chips" id="landingChips">
         <span class="chips-label">Situações frequentes:</span>
         <button type="button" class="chip" data-situation="Fui agredida">Fui agredida</button>
         <button type="button" class="chip" data-situation="Não me pagam uma dívida">Não me pagam</button>
         <button type="button" class="chip" data-situation="Fui despedido sem justa causa">Fui despedido</button>
         <button type="button" class="chip" data-situation="Quero divorciar-me">Divórcio</button>
         <button type="button" class="chip" data-situation="Herança">Herança</button>
         <button type="button" class="chip" data-situation="Terreno sem DUAT ou regularização de casa">Terreno / DUAT</button>
         <button type="button" class="chip" data-situation="Carro apreendido na alfândega">Carro apreendido</button>
         <button type="button" class="chip" data-situation="Voo cancelado ou bagagem perdida">Voo cancelado</button>
         <button type="button" class="chip" data-situation="Quero abrir uma empresa">Abrir empresa</button>
       </div>
     </div>

     <div class="services-grid landing-grid" id="landingGrid"></div>

     <div class="landing-cta-wrap">
       <button type="button" class="liquid-btn" id="btnGoCatalog">
         <span class="liquid-btn-glass"></span>
         <span class="liquid-btn-refract"></span>
         <span class="liquid-btn-content">
            <span>Ver todos os serviços (40) &amp; Pesquisar por situação</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
         </span>
       </button>
     </div>
   </section>

   <!-- ============================================================
        FASE 2: PÁGINA COMPLETA DE CATÁLOGO & PESQUISA INTELIGENTE
        ============================================================ -->
   <section id="catalogView" class="page-view" aria-label="Catálogo completo de serviços">
     <div class="catalog-topbar">
       <button type="button" class="btn-back-home" id="btnBackLanding">
         <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
         </svg>
         <span>Voltar</span>
       </button>
       <span class="catalog-count-badge" id="catalogCountBadge">40 serviços disponíveis</span>
     </div>

     <div class="smart-search-wrap">
       <div class="beam-border-wrap">
         <div class="search-box">
           <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
           </svg>
           <input
              type="text"
              id="smartSearchInput"
              class="search-input"
              placeholder="Pesquisar por assunto"
              autocomplete="off"
           />
           <button type="button" id="clearSearchBtn" class="btn-search-clear" title="Limpar pesquisa">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
           </button>
           <button type="button" id="searchSubmitBtn" class="btn-search-submit">
              Encontrar Solução
           </button>
         </div>
       </div>

       <div class="search-chips" id="catalogChips">
         <span class="chips-label">Situações frequentes:</span>
         <button type="button" class="chip" data-situation="Fui agredida">Fui agredida</button>
         <button type="button" class="chip" data-situation="Não me pagam uma dívida">Não me pagam</button>
            <button type="button" class="chip" data-situation="Fui despedido sem justa causa">Fui despedido</button>
            <button type="button" class="chip" data-situation="Quero divorciar-me">Divórcio</button>
            <button type="button" class="chip" data-situation="Herança">Herança</button>
            <button type="button" class="chip" data-situation="Terreno sem DUAT ou regularização de casa">Terreno / DUAT</button>
            <button type="button" class="chip" data-situation="Carro apreendido na alfândega">Carro apreendido</button>
            <button type="button" class="chip" data-situation="Voo cancelado ou bagagem perdida">Voo cancelado</button>
            <button type="button" class="chip" data-situation="Quero abrir uma empresa">Abrir empresa</button>
          </div>

          <div id="aiResultPanel" class="ai-result-panel" aria-live="polite">
            <div class="ai-header">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                 <path d="M12 2a7 7 0 0 0-7 7c0 2.4 1.2 4.5 3 5.7V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.3c1.8-1.2 3-3.3 3-5.7a7 7 0 0 0-7-7z"/>
                 <line x1="9" y1="21" x2="15" y2="21"/>
               </svg>
               <span>Orientação Jurídica Inteligente</span>
            </div>
            <p id="aiResultText" class="ai-text"></p>
            <div id="aiMatchesContainer" class="ai-matches"></div>
          </div>
        </div>

        <div class="category-bar" id="categoryBar" role="tablist"></div>
        <div class="services-grid" id="servicesGrid" aria-label="Lista completa de serviços jurídicos"></div>
      </section>
    </main>

    <!-- POPUP BOTTOM SHEET: 50% ALTURA, 100% LARGURA (BAIXO PARA CIMA) -->
    <div class="sheet-overlay" id="serviceModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-sheet" id="modalSheet">
        <div class="sheet-handle-bar" id="sheetHandleBar" title="Fechar">
          <div class="sheet-handle"></div>
        </div>
        <div class="modal-header">
          <button type="button" class="modal-close" id="modalCloseBtn" aria-label="Fechar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
               <line x1="18" y1="6" x2="6" y2="18"/>
               <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <span class="modal-cat" id="modalCategory"></span>
          <h2 class="modal-title" id="modalTitle"></h2>
        </div>

        <div class="modal-body" id="modalBody">
          <p class="modal-intro" id="modalIntro"></p>
          <div class="modal-columns">
            <div>
               <div class="modal-section-label">Serviços principais</div>
               <ul class="modal-list" id="modalListMain"></ul>
            </div>
            <div id="modalExtraCol">
               <div class="modal-section-label" id="modalExtraLabel">Outros serviços abrangidos (Ver mais)</div>
               <ul class="modal-list" id="modalListExtra"></ul>
            </div>
          </div>
          <div class="modal-note" id="modalNote"></div>
        </div>

        <div class="modal-footer">
           <a href="https://wa.me/258844486666?text=Ol%C3%A1%2C%20gostaria%20de%20contactar%20o%20escrit%C3%B3rio%20NHAMPULE." target="_blank" rel="noopener noreferrer" class="btn-wa-large" id="modalWhatsAppBtn">
             <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.13c-.24.68-1.42 1.31-1.96 1.39-.5.08-1.14.11-1.84-.12-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.19-4.95-4.39-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.61-.07.17-.19.7-.81.89-1.09.19-.28.38-.23.64-.14.26.09 1.66.78 1.95.92.28.14.47.21.54.33.07.12.07.69-.17 1.37z"/>
             </svg>
             <span>Falar no WhatsApp</span>
           </a>
           <button type="button" class="btn-close-secondary" id="modalCloseSecondary">Fechar detalhes</button>
        </div>
      </div>
    </div>
  `;

  const SCRIPT_CODE = `
    (function() {
      const rootEl = document.querySelector('.nhampule-services-root');
      if (!rootEl || rootEl.dataset.nhampuleInit === '1') return;
      rootEl.dataset.nhampuleInit = '1';

      const WHATSAPP_NUMBER = "258844486666";

      const ICONS = {
        file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',
        scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7h14"/><path d="M5 7l-3 7h6L5 7z"/><path d="M19 7l-3 7h6l-3-7z"/><path d="M8 21h8"/></svg>',
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>',
        building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="9" y1="8" x2="9" y2="8.01"/><line x1="15" y1="8" x2="15" y2="8.01"/><line x1="9" y1="12" x2="9" y2="12.01"/><line x1="15" y1="12" x2="15" y2="12.01"/><path d="M10 21v-4h4v4"/></svg>',
        users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M21 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        contract: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="12" x2="14" y2="12"/><circle cx="16.5" cy="16.5" r="2.2" fill="currentColor" fill-opacity="0.18"/><path d="M15.2 18.5l-.4 2.3 1.7-1 1.7 1-.4-2.3"/></svg>',
        alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r=".8" fill="currentColor"/></svg>',
        tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="4" rx="1"/><rect x="3" y="17" width="6" height="4" rx="1"/><rect x="15" y="17" width="6" height="4" rx="1"/><path d="M12 7v4"/><path d="M6 17v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/></svg>',
        coins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="6"/><path d="M15 7.5a6 6 0 1 1-7.5 7.5"/></svg>',
        calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><line x1="8" y1="6.5" x2="16" y2="6.5"/><line x1="8" y1="11" x2="8" y2="11.01"/><line x1="12" y1="11" x2="12" y2="11.01"/><line x1="16" y1="11" x2="16" y2="11.01"/><line x1="8" y1="15" x2="8" y2="15.01"/><line x1="12" y1="15" x2="12" y2="15.01"/><line x1="16" y1="15" x2="16" y2="15.01"/><line x1="8" y1="18.5" x2="16" y2="18.5"/></svg>',
        briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="13.5" rx="2.5"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2.5" y1="12.5" x2="21.5" y2="12.5"/></svg>',
        globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></svg>',
        stamp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14"/><path d="M7 16h10v-2a3 3 0 0 0-2-2.8V8a3 3 0 1 0-6 0v3.2A3 3 0 0 0 7 14v2z"/></svg>',
        map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 8 3 16 6 23 3 23 18 16 21 8 18 1 21 1 6"/><line x1="8" y1="3" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="21"/></svg>',
        network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v4M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/></svg>',
        bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 1 12 2z"/></svg>',
        heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>',
        scroll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="14" y2="12"/></svg>',
        handshake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12l5-5 5 4 5-4 5 5-5 5-5-4-5 4-5-5z"/></svg>',
        gavel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6"/><path d="M11 7l6 6-2 2-6-6 2-2z"/><path d="M4 20h10"/><path d="M7 17l5-5"/></svg>',
        bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
        lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
        shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
        droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5C8.5 7 6 10 6 14a6 6 0 0 0 12 0c0-4-2.5-7-6-11.5z"/></svg>',
        pick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6-3 3-6-6 3-3z"/><path d="M11 7L3 15v6h6l8-8"/></svg>',
        anchor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><line x1="12" y1="7.5" x2="12" y2="21"/><path d="M5 13a7 7 0 0 0 14 0"/><line x1="3" y1="13" x2="7" y2="13"/><line x1="17" y1="13" x2="21" y2="13"/></svg>',
        plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
        lifebuoy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="4.9" y1="4.9" x2="8.5" y2="8.5"/><line x1="15.5" y1="15.5" x2="19.1" y2="19.1"/></svg>'
      };

   const SERVICES = [
     {
        id: 'registo-notariado',
        category: 'Registos & Notariado',
        title: 'Direito de Registo e Notariado',
        icon: 'stamp',
        short: 'Registos automóvel, civil, predial, comercial, procurações e actos notariais.',
        keywords: ['registo', 'notariado', 'notario', 'cartorio', 'escritura', 'procuracao', 'procuração', 'registo automovel', 'registo civil', 'registo predial', 'registo comercial', 'assinatura', 'traducao', 'tradução certificada', 'autenticacao', 'autenticação', 'fotocopia', 'beneficiario efectivo', 'licenciamento farmaceutico', 'anarme'],
        intro: 'Serviços completos de registo predial, civil, comercial, automóvel e actos notariais com acompanhamento profissional.',
        main: ['Registo automóvel', 'Registo civil', 'Registo predial', 'Registo comercial', 'Procurações'],
        extra: [
           'Reconhecimento de assinaturas junto do cartório notarial',
           'Notariado e acompanhamento da celebração de escrituras públicas',
           'Diligências de licenciamento farmacêutico junto da ANARME, IP',
           'Propriedade industrial',
           'Propriedade intelectual',
           'Autenticação de documentos em cartório notarial',
           'Certificação de documentos junto das entidades competentes',
           'Certificação de fotocópias por conferência com os originais',
           'Traduções certificadas de francês, espanhol, inglês e holandês, mediante confirmação da disponibilidade de tradutor habilitado',
           'Registo e actualização dos dados do beneficiário efectivo',
           'Documentos particulares autenticados em cartório',
           'Termos de autenticação e verificação das formalidades notariais'
        ],
        note: 'Tratamos de todo o processo documental e notarial com celeridade e segurança jurídica.'
     },
     {
        id: 'assessoria-juridica',
        category: 'Geral & Imigração',
        title: 'Assessoria Jurídica',
        icon: 'scale',
        short: 'Consulta presencial ou online, revisão de contratos, pareceres e mandato judicial.',
        keywords: ['consultoria', 'assessoria juridica', 'assessoria jurídica', 'consulta juridica', 'consulta jurídica', 'advogado', 'mandato judicial', 'parecer', 'revisao contrato', 'revisão contrato', 'vistos', 'imigracao', 'imigração', 'videoconferencia', 'online'],
        intro: 'Aconselhamento jurídico preventivo e contencioso, presencial ou por videoconferência, para pessoas eempresas.',
        main: ['Consulta jurídica presencial', 'Análise e revisão de contratos', 'Mandato judicial e patrocínio forense', 'Vistos e imigração'],
        extra: [
           'Apoio jurídico na análise de documentos e pareceres',
           'Aconselhamento jurídico geral e preventivo',
           'Representação perante órgãos administrativos e assessoria na elaboração de contratos',
           'Emissão de pareceres jurídicos',
           'Consulta jurídica online por videoconferência'
        ],
        note: 'Ideal para quem precisa de uma orientação inicial antes de avançar para tribunal ou negociação.'
     },
     {
        id: 'direito-imobiliario',
        category: 'Imobiliário & Terras',
        title: 'Direito Imobiliário',
        icon: 'home',
        short: 'Compra e venda, arrendamento, propriedade horizontal e regularização predial.',
        keywords: ['imovel', 'imóvel', 'casa', 'apartamento', 'terreno', 'compra e venda', 'vender casa', 'comprar casa', 'arrendamento', 'renda', 'propriedade horizontal', 'condominio', 'condomínio', 'cadastro', 'regularizacao predial', 'regularização predial', 'transacao imobiliaria', 'transação imobiliária'],
        intro: 'Assessoria completa em transacções imobiliárias, gestão de património e regularização de imóveis.',
        main: ['Assessoria em transacções imobiliárias', 'Gestão de património imobiliário', 'Cadastro e regularização predial', 'Transmissão e oneração de direitos sobre imóveis'],
        extra: [
           'Arrendamento de imóveis para habitação ou comércio',
           'Compra e venda de imóveis e verificação dos respectivos títulos',
           'Direitos e deveres dos proprietários em regime de propriedade horizontal',
           'Constituição e alteração do regime de propriedade horizontal',
           'Divisão de coisa comum por acordo ou por via judicial'
        ],
        note: 'Verificamos títulos, ónus e registos antes de qualquer assinatura.'
     },
     {
       id: 'comercial-societario',
       category: 'Empresas & Comercial',
       title: 'Direito Comercial e Societário',
       icon: 'building',
       short: 'Constituição de empresas, quotas, actas, fusões, cisões e marcas.',
       keywords: ['empresa', 'sociedade', 'abrir empresa', 'constituir empresa', 'constituicao sociedade', 'constituição sociedade', 'quotas', 'accoes', 'ações', 'gerente', 'acta', 'ata', 'fusao', 'fusão', 'cisao', 'cisão','dissolucao', 'dissolução', 'liquidacao', 'liquidação', 'marca', 'logotipo', 'patente', 'ipi', 'domiciliacao', 'domiciliação'],
       intro: 'Constituição, gestão e reestruturação de sociedades comerciais em Moçambique.',
       main: ['Constituição e registo de sociedades comerciais', 'Dissolução e liquidação de sociedades', 'Alterações da firma, da sede ou do objecto social', 'Cessão, divisão e unificação de quotas e transmissão de acções'],
       extra: [
          'Alterações estatutárias, transformação, fusão, cisão e registos societários',
          'Nomeação, renúncia e destituição de gerentes e administradores',
          'Redacção de actas e registo das deliberações sociais',
          'Assessoria na domiciliação de empresas',
          'Registo de marcas e logótipos e pedidos de patentes junto do IPI',
          'Acções executivas para cobrança de créditos comerciais'
       ],
       note: 'Apoiamos desde a constituição até alterações societárias e cobrança de créditos.'
     },
     {
       id: 'condominios',
       category: 'Imobiliário & Terras',
       title: 'Condomínios',
       icon: 'network',
       short: 'Cobrança de quotas, conflitos entre condóminos e assembleias.',
       keywords: ['condominio', 'condomínio', 'quotas', 'taxa condominio', 'taxa condomínio', 'assembleia condominos', 'assembleia condóminos', 'conflito vizinhos', 'administrador predio', 'administrador prédio', 'demarcacao', 'demarcação', 'georreferenciacao', 'georreferenciação'],
       intro: 'Apoio jurídico a administradores e condóminos na gestão, cobrança e resolução de conflitos.',
       main: ['Cobrança de quotas e encargos de condomínio', 'Mediação de conflitos entre condóminos', 'Acompanhamento e representação em assembleias de condóminos'],
       extra: [
          'Apoio à administração do condomínio e elaboração de regulamentos',
          'Acompanhamento de processos de demarcação de prédios',
          'Diligências de georreferenciação predial junto dos serviços de cadastro'
       ],
       note: 'Apoio tanto a administrações como a condóminos com quotas em atraso ou litígios.'
     },
     {
       id: 'contratos',
       category: 'Contratos & Crédito',
       title: 'Contratos',
       icon: 'contract',
       short: 'Arrendamento, fornecimento, trabalho, promessa, comodato, mútuo e empreitada.',
       keywords: ['contrato', 'arrendamento', 'fornecimento', 'distribuicao', 'distribuição', 'parceria', 'prestacaoservicos', 'prestação serviços', 'contrato trabalho', 'promessa compra venda', 'cpcv', 'minuta', 'doacao','doação', 'comodato', 'mutuo', 'mútuo', 'empreitada', 'permuta', 'rendas'],
       intro: 'Elaboração, revisão e negociação de todo o tipo de contratos civis e comerciais.',
       main: ['Contratos de arrendamento urbano', 'Contratos comerciais de fornecimento, distribuição, parceria e prestação de serviços', 'Contratos de trabalho e respectivas adendas', 'Contratos-promessa de compra e venda'],
       extra: [
          'Elaboração e negociação de minutas contratuais',
          'Doação de bens e direitos',
          'Comodato de bens móveis e imóveis',
          'Mútuo com ou sem garantia',
          'Empreitada de construção e de reparação de imóveis',
          'Permuta de bens',
          'Actualização, recebimento e cobrança de rendas'
       ],
       note: 'Um contrato bem redigido protege o seu património e evita litígios futuros.'
     },
     {
       id: 'insolvencias',
       category: 'Contratos & Crédito',
       title: 'Insolvências',
       icon: 'alert',
       short: 'Reclamação de créditos e aconselhamento a credores e devedores.',
       keywords: ['insolvencia', 'insolvência', 'falencia', 'falência', 'credor', 'devedor', 'reclamacao creditos','reclamação créditos', 'processo insolvencia'],
       intro: 'Acompanhamento de processos de insolvência, defesa de credores e aconselhamento a devedores.',
       main: ['Reclamação de créditos em processos de insolvência', 'Aconselhamento jurídico a credores e devedores'],
       extra: [],
       note: 'Prazos legais para reclamação de créditos são rigorosos — atue atempadamente.'
     },
     {
       id: 'herancas-partilhas',
       category: 'Família & Sucessões',
       title: 'Heranças e Partilhas',
       icon: 'tree',
       short: 'Relação de bens, mediação entre herdeiros, inventário e habilitações.',
       keywords: ['heranca', 'herança', 'partilha', 'partilhas', 'herdeiro', 'herdeiros', 'faleceu', 'morte', 'inventario', 'inventário', 'relacao bens', 'relação bens', 'testamento', 'usucapiao', 'usucapião', 'justificacaonotarial', 'justificação notarial'],
       intro: 'Preparação e condução de processos de herança, partilha extrajudicial ou judicial e protecção dos direitos dos herdeiros.',
       main: ['Preparação e apresentação da relação de bens da herança', 'Mediação entre herdeiros para a divisão epartilha dos bens'],
       extra: [
          'Identificação dos bens e análise do respectivo regime jurídico e tributário',
          'Patrocínio em inventário e partilha judicial na falta de acordo entre os herdeiros',
          'Preparação de habilitações de herdeiros, testamentos e actos de justificação notarial, incluindo a usucapião quando legalmente admissível'
       ],
       note: 'Ajudamos a evitar conflitos familiares e a regularizar os bens partilhados.'
     },
     {
       id: 'recuperacao-credito',
       category: 'Contratos & Crédito',
       title: 'Recuperação de Crédito e Cobrança de Dívidas',
       icon: 'coins',
       short: 'Interpelação, cobrança extrajudicial, acções declarativas e executivas.',
       keywords: ['divida', 'dívida', 'nao me pagam', 'não me pagam', 'cobrar', 'cobranca', 'cobrança', 'devedor', 'execucao', 'execução', 'penhora', 'penhoras', 'vendas judiciais', 'credito', 'crédito', 'pesquisa bens', 'titulo executivo', 'título executivo'],
       intro: 'Recuperação eficaz de créditos, desde a interpelação amigável até à execução e penhora de bens.',
       main: [
          'Interpelação do devedor e cobrança extrajudicial',
          'Acções declarativas para obter a condenação no pagamento da dívida',
          'Acções executivas, execução de garantias e acompanhamento de penhoras e vendas judiciais',
          'Avaliação prévia da viabilidade da execução e pesquisa de bens em registos públicos'
       ],
       extra: [],
       note: 'Analisamos a viabilidade da cobrança e os bens do devedor antes de definir os próximos passos. As condições da consulta são tratadas em privado.'
     },
     {
       id: 'direito-tributario',
       category: 'Fiscal & Laboral',
       title: 'Direito Tributário',
       icon: 'calc',
       short: 'IRPS, IRPC, IPRA, IVA, Imposto do Selo, Sisa, benefícios e reclamações.',
       keywords: ['imposto', 'impostos', 'tributario', 'tributário', 'irps', 'irpc', 'ipra', 'iva', 'selo', 'sisa','isenção', 'isencao', 'beneficio fiscal', 'benefício fiscal', 'financas', 'finanças', 'administracao tributaria', 'administração tributária', 'sucessoes e doacoes', 'sucessões e doações', 'reclamacao fiscal', 'reclamação fiscal'],
       intro: 'Planeamento e contencioso tributário em todos os principais impostos moçambicanos.',
       main: [
          'Enquadramento de isenções e benefícios fiscais',
          'Imposto do Selo',
          'Imposto sobre o Rendimento das Pessoas Singulares (IRPS)',
          'Imposto sobre o Rendimento das Pessoas Colectivas (IRPC)',
          'Imposto Predial Autárquico (IPRA)',
          'Sisa sobre a transmissão onerosa de imóveis',
          'Imposto sobre o Valor Acrescentado (IVA)',
          'Imposto sobre Sucessões e Doações',
          'Reclamações e recursos hierárquicos perante a Administração Tributária'
       ],
       extra: [],
       note: 'Apoiamos tanto empresas como particulares na gestão e defesa fiscal.'
     },
     {
       id: 'direito-trabalho',
       category: 'Fiscal & Laboral',
       title: 'Direito do Trabalho',
       icon: 'briefcase',
       short: 'Contratos, cessação, processos disciplinares, créditos laborais e conflitos.',
       keywords: ['trabalho', 'trabalhador', 'empregado', 'empregador', 'contrato trabalho', 'despedimento', 'fui despedido', 'creditos laborais', 'créditos laborais', 'processo disciplinar', 'conflito laboral', 'salario','salário', 'subsidio', 'subsídio', 'ferias', 'férias', 'horas extras'],
       intro: 'Assessoria laboral preventiva e contenciosa para trabalhadores e empregadores.',
       main: [
         'Cessação do contrato de trabalho e apuramento de créditos laborais',
         'Elaboração e revisão de contratos de trabalho e regulamentos internos',
         'Verificação do cumprimento das obrigações laborais',
         'Instrução de processos disciplinares e defesa de trabalhadores',
          'Negociação de acordos em conflitos individuais e colectivos de trabalho'
       ],
       extra: [],
       note: 'Prazos para impugnar despedimentos são curtos — procure apoio rapidamente.'
     },
     {
       id: 'solicitadoria-imigracao',
       category: 'Geral & Imigração',
       title: 'Solicitadoria Administrativa e Imigração',
       icon: 'globe',
       short: 'Requerimentos públicos, alvarás, vistos, residência e trabalho.',
       keywords: ['visto', 'vistos', 'imigracao', 'imigração', 'residencia', 'residência', 'autorizacao residencia','autorização residência', 'autorizacao trabalho', 'autorização trabalho', 'migracao', 'migração', 'alvara', 'alvará', 'licenciamento', 'requerimento', 'municipio', 'município', 'estrangeiro'],
       intro: 'Tratamento de processos administrativos, licenciamentos e autorizações de vistos e residência.',
       main: [
          'Elaboração e apresentação de requerimentos junto de entidades públicas',
          'Licenciamento de actividades económicas e renovação de alvarás',
          'Pedidos de concessão e renovação de vistos',
          'Autorizações de residência e de trabalho',
          'Representação perante serviços de migração, municípios e outras entidades administrativas'
       ],
       extra: [],
       note: 'Acompanhamos todo o processo burocrático até à emissão do documento.'
     },
     {
       id: 'certidoes-legalizacao',
       category: 'Registos & Notariado',
       title: 'Certidões, Averbamentos e Legalização de Documentos',
       icon: 'file',
       short: 'Certidões, averbamentos, empresário em nome individual e legalizações.',
       keywords: ['certidao', 'certidão', 'averbamento', 'rectificacao', 'retificação', 'legalizacao', 'legalização', 'documento', 'substabelecimento', 'revogacao procuracao', 'revogação procuração', 'empresario nome individual', 'empresário nome individual', 'copia assento', 'cópia assento'],
       intro: 'Obtenção de certidões, correcção de registos e legalização de documentos para uso em Moçambique ou noestrangeiro.',
       main: [
          'Pedidos de certidões e de cópias de assentos e escrituras',
          'Averbamentos e rectificações de registos',
          'Registo de empresários em nome individual e de outras entidades legais',
          'Elaboração de substabelecimentos e revogação de procurações',
          'Legalização de documentos para utilização em Moçambique e no estrangeiro'
       ],
       extra: [],
       note: 'Documentos legalizados evitam recusas em bancos, notários e entidades públicas.'
     },
     {
       id: 'direito-terras-duat',
       category: 'Imobiliário & Terras',
       title: 'Direito de Terras e Regularização de Imóveis (DUAT)',
       icon: 'map',
       short: 'DUAT, ónus e encargos, regularização de títulos e delimitação de terrenos.',
       keywords: ['duat', 'terra', 'terras', 'terreno', 'lote', 'regularizar terreno', 'regularizar casa', 'titulo','título', 'delimitacao', 'delimitação', 'onus', 'ónus', 'encargos', 'uso e aproveitamento da terra', 'cadastro'],
       intro: 'Regularização do Direito de Uso e Aproveitamento da Terra (DUAT) e defesa da posse de terrenos.',
       main: [
          'Pedidos e regularização do Direito de Uso e Aproveitamento da Terra (DUAT)',
          'Verificação dos ónus e encargos inscritos sobre imóveis',
          'Regularização de títulos e acompanhamento de processos de delimitação de terrenos'
       ],
       extra: [],
       note: 'Fundamental antes de construir, vender ou hipotecar qualquer terreno.'
     },
     {
       id: 'assessoria-empresas',
       category: 'Empresas & Comercial',
       title: 'Assessoria Jurídica a Empresas e Instituições',
       icon: 'network',
       short: 'Avença, secretariado societário, acordos parassociais, compliance e auditorias.',
       keywords: ['assessoria empresa', 'avença', 'avenca', 'secretariado societario', 'secretariado societário', 'acordo parassocial', 'investimento', 'auditoria', 'compliance', 'minutas', 'departamento juridico', 'departamento jurídico', 'orgaos sociais', 'órgãos sociais'],
       intro: 'Apoio jurídico contínuo ou por projecto a empresas, instituições e órgãos de administração.',
       main: [
         'Assistência jurídica por avença ou por projecto',
         'Secretariado societário e organização de reuniões dos órgãos sociais',
         'Elaboração de acordos parassociais e de investimento',
         'Apoio aos órgãos de administração, comités e departamentos jurídicos',
         'Gestão de diligências e prazos para as áreas de Operações, Administração, Secretariado, Recursos Humanos eFinanças',
          'Uniformização de minutas e apoio jurídico a auditorias internas e externas'
       ],
       extra: [],
       note: 'Funcionamos como departamento jurídico externo da sua empresa.'
     },
     {
       id: 'propriedade-intelectual',
       category: 'Empresas & Comercial',
       title: 'Propriedade Intelectual e Industrial',
       icon: 'bulb',
       short: 'Marcas, patentes, direitos de autor, licenciamento e contrafacção.',
       keywords: ['marca', 'marcas', 'patente', 'patentes', 'logotipo', 'direito autor', 'direitos de autor', 'ipi','propriedade intelectual', 'propriedade industrial', 'contrafacao', 'contrafacção', 'concorrencia desleal', 'concorrência desleal', 'licenciamento'],
       intro: 'Registo, protecção e defesa de marcas, patentes, direitos de autor e combate à contrafacção.',
       main: [
          'Renovação de registos e oposição a pedidos de terceiros junto do Instituto da Propriedade Industrial (IPI)',
          'Protecção de direitos de autor e direitos conexos',
          'Contratos de licenciamento e cessão de direitos',
          'Defesa contra a contrafacção e a concorrência desleal'
       ],
       extra: [],
       note: 'Registe a sua marca antes que terceiros o façam.'
     },
     {
       id: 'familia-menores',
       category: 'Família & Sucessões',
       title: 'Direito da Família e de Menores',
       icon: 'heart',
       short: 'Divórcio, guarda, visitas, pensão de alimentos, paternidade, adopção.',
       keywords: ['divorcio', 'divórcio', 'divorciar', 'separacao', 'separação', 'uniao de facto', 'união de facto','filhos', 'guarda', 'poder parental', 'visitas', 'pensao alimentos', 'pensão alimentos', 'alimentos', 'paternidade', 'adopcao', 'adopção', 'tutela', 'menores', 'criancas', 'crianças'],
       intro: 'Protecção jurídica nas relações familiares, divórcio, menores e responsabilidades parentais.',
       main: [
          'Divórcio, união de facto e partilha do património comum',
          'Regulação do exercício do poder parental, guarda e regime de visitas',
          'Fixação, alteração e cobrança de pensões de alimentos',
          'Acções de investigação e impugnação da paternidade',
          'Adopção e tutela de menores'
       ],
       extra: [],
       note: 'Priorizamos sempre o superior interesse da criança e a discrição do processo.'
     },
     {
       id: 'sucessoes-partilhas',
       category: 'Família & Sucessões',
       title: 'Sucessões e Formalização de Partilhas',
       icon: 'scroll',
       short: 'Acordos de partilha extrajudicial, registo de bens e impugnação de testamentos.',
       keywords: ['sucessao', 'sucessão', 'partilha extrajudicial', 'testamento', 'impugnar testamento', 'registar bens', 'adjudicacao herdeiros', 'adjudicação herdeiros', 'partilha bens'],
       intro: 'Formalização de partilhas e defesa em casos de testamentos ou partilhas contestadas.',
       main: [
          'Formalização de acordos de partilha extrajudicial',
          'Registo dos bens adjudicados aos herdeiros na partilha',
          'Impugnação judicial de testamentos e de partilhas'
       ],
       extra: [],
       note: 'A partilha extrajudicial depende de consenso entre os herdeiros e da verificação documental aplicável.'
     },
     {
       id: 'arbitragem-mediacao',
       category: 'Contencioso',
       title: 'Arbitragem, Mediação e Conciliação',
       icon: 'handshake',
       short: 'Resolução extrajudicial de litígios, convenções de arbitragem e acordos.',
       keywords: ['arbitragem', 'mediacao', 'mediação', 'conciliacao', 'conciliação', 'resolver sem tribunal', 'acordo', 'convencao arbitragem', 'convenção arbitragem', 'conflito comercial', 'litigio'],
       intro: 'Meios alternativos de resolução de litígios mais rápidos, confidenciais e económicos.',
       main: [
          'Elaboração e análise de convenções de arbitragem',
          'Representação de partes em processos arbitrais',
          'Acompanhamento de procedimentos de mediação e conciliação',
          'Negociação e formalização de acordos de resolução de litígios'
       ],
       extra: [],
       note: 'A arbitragem e a mediação são vias alternativas sujeitas às regras legais e ao acordo entre as partes.'
     },
     {
       id: 'patrocinio-judiciario',
       category: 'Contencioso',
       title: 'Patrocínio Judiciário, Providências Cautelares e Recursos',
       icon: 'gavel',
       short: 'Petições, contestações, medidas cautelares, audiências e recursos.',
       keywords: ['tribunal', 'processo judicial', 'peticao inicial', 'petição inicial', 'contestacao', 'contestação', 'reconvencao', 'reconvenção', 'providencia cautelar', 'providência cautelar', 'recurso', 'audiencia', 'audiência', 'alegacoes', 'alegações', 'execucao sentenca', 'execução sentença'],
       intro: 'Representação forense completa em tribunal, desde a petição inicial até à execução da sentença.',
       main: [
          'Análise da viabilidade da acção, dos prazos e dos meios de prova',
          'Elaboração de petições iniciais, contestações, reconvenções e outros articulados',
          'Requerimento de providências cautelares e oposição às medidas decretadas',
          'Representação em audiências, produção de prova e alegações finais',
          'Interposição de recursos e apresentação de contra-alegações',
          'Execução de decisões judiciais e arbitrais e oposição à execução'
       ],
       extra: [],
       note: 'Avaliamos a viabilidade do litígio antes de avançar para tribunal.'
     },
     {
       id: 'bancario-financeiro',
       category: 'Banca & Financeiro',
       title: 'Direito Bancário e Financeiro',
       icon: 'bank',
       short: 'Crédito, locação financeira, regulação bancária e deveres ao consumidor.',
       keywords: ['banco', 'bancario', 'bancário', 'financeiro', 'credito', 'crédito', 'locacao financeira', 'locação financeira', 'leasing', 'financiamento', 'microbanco', 'consumidor financeiro', 'clausula contrato banco', 'cláusula contrato banco'],
       intro: 'Assessoria a instituições financeiras e defesa de clientes em contratos de crédito e serviços bancários.',
       main: [
          'Assessoria a bancos, microbancos e outras instituições financeiras',
          'Preparação e negociação de contratos de crédito e de locação financeira',
          'Análise das condições jurídicas prévias ao desembolso de financiamentos',
          'Pareceres sobre regulação bancária e financeira nacional e internacional',
          'Análise de cláusulas contratuais e deveres de informação ao consumidor financeiro'
       ],
       extra: [],
       note: 'Apoiamos tanto bancos como clientes em negociação e contencioso bancário.'
     },
     {
       id: 'garantias-credito',
       category: 'Banca & Financeiro',
       title: 'Constituição e Perfeição de Garantias de Crédito',
       icon: 'lock',
       short: 'Hipotecas, penhores, fianças, avales e registo na CRGM.',
       keywords: ['hipoteca', 'penhor', 'penhores', 'garantia', 'garantias', 'fianca', 'fiança', 'aval', 'avales', 'crgm', 'garantia bancaria', 'garantia bancária', 'garantia mobiliaria', 'garantia mobiliária', 'cancelamento hipoteca'],
       intro: 'Criação, registo, alteração e cancelamento de garantias de crédito com total segurança jurídica.',
       main: [
          'Verificação da titularidade dos bens, dos poderes de representação e da suficiência dos documentos de garantia',
          'Constituição, registo, alteração e cancelamento de hipotecas e penhores',
          'Elaboração e revisão de garantias bancárias, fianças e avales',
          'Pesquisas, registos e certidões na Central de Registo de Garantias Mobiliárias (CRGM)',
          'Regularização de garantias pendentes e conferência dos comprovativos de registo',
          'Revisão dos procedimentos de movimentação e custódia de documentos de garantia'
       ],
       extra: [],
       note: 'Garantias mal registadas podem não ser oponíveis a terceiros.'
     },
     {
       id: 'reestruturacao-dividas',
       category: 'Contratos & Crédito',
       title: 'Regularização e Reestruturação de Dívidas',
       icon: 'coins',
       short: 'Renegociação de crédito, prazos de reembolso e planos de pagamento.',
       keywords: ['renegociar divida', 'renegociar dívida', 'reestruturacao', 'reestruturação', 'plano pagamento', 'plano de pagamento', 'reconhecimento divida', 'reconhecimento dívida', 'divida banco', 'dívida banco', 'prazos reembolso'],
       intro: 'Negociação e reestruturação de dívidas para evitar a execução ou a insolvência.',
       main: [
          'Análise de títulos executivos e de garantias de crédito',
          'Renegociação das condições de crédito e dos prazos de reembolso',
          'Elaboração de acordos de reconhecimento de dívida e planos de pagamento'
       ],
       extra: [],
       note: 'A negociação antes da penhora pode permitir avaliar alternativas de regularização da dívida.'
     },
     {
         id: 'contencioso-bancario',
         category: 'Banca & Financeiro',
         title: 'Contencioso Bancário e Financeiro',
         icon: 'shield',
         short: 'Débitos não autorizados, litígios com bancos e decisões de supervisão.',
         keywords: ['banco cobrou', 'debito indevido', 'débito indevido', 'levantamento nao autorizado', 'levantamentonão autorizado', 'transferencia errada', 'transferência errada', 'litigio banco', 'litígio banco', 'bancode mocambique', 'banco de moçambique', 'supervisao financeira', 'supervisão financeira'],
         intro: 'Defesa de consumidores e instituições em litígios bancários e financeiros.',
         main: [
            'Representação em litígios entre instituições financeiras e consumidores',
            'Acções de responsabilidade por transferências, débitos e levantamentos não autorizados',
            'Impugnação de decisões sancionatórias das autoridades de supervisão financeira'
         ],
         extra: [],
         note: 'Guarde extratos e comunicações com o banco como prova.'
     },
     {
         id: 'recuperacao-empresas',
         category: 'Contratos & Crédito',
         title: 'Recuperação de Empresas e Insolvência',
         icon: 'lifebuoy',
         short: 'Planos de recuperação, credores, devedores e impugnação de créditos.',
         keywords: ['recuperacao empresa', 'recuperação empresa', 'empresa em crise', 'plano recuperacao', 'plano de recuperação', 'insolvencia empresa', 'insolvência empresa', 'graduacao creditos', 'graduação créditos', 'credores empresa'],
         intro: 'Apoio estratégico a empresas em dificuldades e a credores em processos de insolvência.',
         main: [
            'Representação de credores e devedores em processos de recuperação de empresas',
            'Negociação de planos de recuperação e representação em processos de insolvência',
            'Impugnação da verificação ou graduação de créditos'
         ],
         extra: [],
         note: 'A análise atempada da situação financeira permite avaliar as opções legais disponíveis.'
     },
     {
         id: 'compliance-controlo',
         category: 'Banca & Financeiro',
         title: 'Conformidade Regulatória (Compliance) e Controlo Interno',
         icon: 'shield',
         short: 'Políticas de compliance, branqueamento de capitais, inspecções e riscos.',
         keywords: ['compliance', 'conformidade', 'branqueamento', 'branqueamento de capitais', 'terrorismo', 'inspecao', 'inspecção', 'banco de mocambique', 'banco de moçambique', 'risco juridico', 'risco jurídico', 'politicas conformidade', 'políticas conformidade', 'controlo interno'],
         intro: 'Implementação de sistemas de conformidade e resposta a inspecções de reguladores.',
         main: [
            'Elaboração e revisão de políticas e procedimentos de conformidade',
            'Avaliação de riscos jurídicos e elaboração de relatórios para os órgãos de gestão',
            'Prevenção do branqueamento de capitais e do financiamento do terrorismo',
            'Acompanhamento de inspecções e resposta a notificações do Banco de Moçambique e de outros reguladores sectoriais',
            'Pareceres sobre alterações regulamentares e o lançamento de novos produtos e serviços'
         ],
         extra: [],
         note: 'Evite sanções regulatórias com políticas internas actualizadas.'
     },
     {
         id: 'petroleo-gas',
         category: 'Energia & Minas',
         title: 'Petróleo e Gás Natural (Oil & Gas)',
         icon: 'droplet',
         short: 'Onshore/offshore, concessões, contratos de perfuração, pipelines e GNL.',
         keywords: ['petroleo', 'petróleo', 'gas', 'gás', 'oil', 'onshore', 'offshore', 'hidrocarbonetos', 'concessaopetroleo', 'concessão petróleo', 'perfuracao', 'perfuração', 'oleoduto', 'gasoduto', 'gnl', 'gas natural liquefeito', 'gás natural liquefeito', 'plataforma'],
         intro: 'Assessoria especializada em toda a cadeia de valor do petróleo e gás natural.',
         main: [
            'Assessoria a operadores e prestadores de serviços em terra (onshore) e no mar (offshore)',
            'Análise de contratos de concessão para pesquisa e produção de hidrocarbonetos',
            'Revisão de acordos de operação conjunta e de cessão de participações em concessões',
            'Negociação de contratos de perfuração, manutenção e apoio logístico a plataformas',
            'Contratos de transporte de petróleo e gás por oleodutos e gasodutos',
            'Acordos de compra e venda de gás natural liquefeito (GNL)'
         ],
         extra: [],
         note: 'Experiência em contratos complexos da indústria extractiva.'
     },
     {
         id: 'mineracao-titulos',
         category: 'Energia & Minas',
       title: 'Mineração e Títulos Mineiros',
       icon: 'pick',
       short: 'Licenças de prospecção, concessões, mineração artesanal e cadastro mineiro.',
       keywords: ['mineracao', 'mineração', 'mina', 'minas', 'titulo mineiro', 'título mineiro', 'licenca mineracao', 'licença mineração', 'prospeccao', 'prospecção', 'pesquisa mineira', 'concessao mineira', 'concessão mineira', 'mineracao artesanal', 'mineração artesanal', 'cadastro mineiro', 'minerio', 'minério'],
       intro: 'Licenciamento e gestão de títulos mineiros, da prospecção à comercialização.',
       main: [
          'Pedidos de licenças de prospecção e pesquisa e de concessões mineiras',
          'Licenciamento da mineração artesanal e de pequena escala',
          'Licenciamento do tratamento, processamento e comercialização de produtos minerais',
          'Verificação de títulos no cadastro mineiro e acompanhamento da sua renovação e transmissão',
          'Negociação de contratos de extracção, transporte e venda de minérios'
       ],
       extra: [],
       note: 'Verificamos a legalidade e ónus dos títulos mineiros antes de investir.'
     },
     {
       id: 'conteudo-local',
       category: 'Energia & Minas',
       title: 'Conteúdo Local e Contratação na Indústria Extractiva',
       icon: 'handshake',
       short: 'Pré-qualificação de fornecedores, consórcios e contratação local.',
       keywords: ['conteudo local', 'conteúdo local', 'fornecedor local', 'fornecedor mocambicano', 'fornecedor moçambicano', 'pre-qualificacao', 'pré-qualificação', 'consorcio', 'consórcio', 'subcontratacao', 'subcontratação', 'industria extractiva', 'indústria extractiva'],
       intro: 'Apoio a fornecedores nacionais e operadores no cumprimento das regras de conteúdo local.',
       main: [
          'Apoio a fornecedores moçambicanos na pré-qualificação e na apresentação de propostas',
          'Análise de requisitos de contratação de mão-de-obra e aquisição de bens e serviços locais',
          'Elaboração de acordos de consórcio, parceria e subcontratação',
          'Análise de cláusulas de pagamento, retenções, penalidades e revisão de preços'
       ],
       extra: [],
       note: 'Essencial para fornecedores que pretendem trabalhar com grandes operadores.'
     },
     {
       id: 'financiamento-projectos',
       category: 'Energia & Minas',
       title: 'Financiamento de Projectos Petrolíferos e Mineiros',
       icon: 'bank',
       short: 'Contratos de financiamento, acordos entre credores e garantias de projecto.',
       keywords: ['financiamento projecto', 'financiamento projeto', 'financiamento petrolifero', 'financiamento petrolífero', 'financiamento mineiro', 'credores', 'garantia boa execucao', 'garantia boa execução', 'reembolso adiantamentos', 'project finance'],
       intro: 'Estruturação jurídica de financiamentos de grande dimensão nos sectores extractivos.',
       main: [
          'Verificação de licenças, concessões e contratos para efeitos de financiamento',
          'Negociação de contratos de financiamento e de acordos entre credores',
          'Análise de garantias de boa execução e de reembolso de adiantamentos'
       ],
       extra: [],
       note: 'Due diligence jurídica completa para bancos e investidores.'
     },
     {
       id: 'ambiente-comunidades',
       category: 'Energia & Minas',
       title: 'Ambiente, Reassentamento e Comunidades Locais',
       icon: 'tree',
       short: 'Licenciamento ambiental, consultas públicas, compensação e reassentamento.',
       keywords: ['ambiente', 'ambiental', 'licenciamento ambiental', 'consultas publicas', 'consultas públicas', 'reassentamento', 'compensacao', 'compensação', 'comunidades locais', 'memorando entendimento', 'reabilitacaoambiental', 'reabilitação ambiental', 'fecho mina', 'encerramento minas'],
       intro: 'Acompanhamento jurídico em licenciamento ambiental, negociação com comunidades e reassentamento.',
       main: [
          'Acompanhamento jurídico do licenciamento ambiental e das consultas públicas',
          'Negociação de acordos de acesso à terra, compensação e reassentamento',
          'Elaboração de memorandos de entendimento com as comunidades locais',
          'Análise de cauções para a reabilitação ambiental e o encerramento de minas'
       ],
       extra: [],
       note: 'Previne conflitos sociais e sanções ambientais em projectos extractivos.'
     },
     {
       id: 'contencioso-extractiva',
       category: 'Energia & Minas',
       title: 'Contencioso da Indústria Extractiva',
       icon: 'gavel',
       short: 'Suspensão de licenças, falta de pagamento, desmobilização e danos ambientais.',
       keywords: ['contencioso mineiro', 'contencioso petrolifero', 'contencioso petrolífero', 'revogacao licenca','revogação licença', 'suspensao licenca', 'suspensão licença', 'desmobilizacao', 'desmobilização', 'danos ambientais', 'indemnizacao comunidades', 'indemnização comunidades', 'industria extractiva'],
       intro: 'Defesa em litígios regulatórios, contratuais e ambientais na indústria extractiva.',
       main: [
          'Impugnação de decisões de suspensão ou revogação de licenças e títulos mineiros',
          'Acções por falta de pagamento de trabalhos de perfuração, extracção e transporte',
          'Litígios sobre a repartição dos custos de desmobilização de instalações petrolíferas',
          'Pedidos de indemnização por danos ambientais e prejuízos causados às comunidades'
       ],
       extra: [],
       note: 'Actuação rápida em medidas administrativas e litígios de grande impacto.'
     },
     {
       id: 'contencioso-civel',
       category: 'Contencioso',
       title: 'Contencioso Cível e Comercial',
       icon: 'scale',
       short: 'Incumprimento de contratos, indemnizações, despejo, deliberações sociais.',
       keywords: ['incumprimento contrato', 'indemnizacao', 'indemnização', 'responsabilidade civil', 'despejo', 'reivindicacao propriedade', 'reivindicação propriedade', 'defesa posse', 'deliberacoes sociais', 'deliberações sociais', 'gerente responsabilidade', 'contencioso civel', 'contencioso cível'],
       intro: 'Litígios civis e comerciais entre empresas e particulares em tribunal.',
       main: [
          'Acções declarativas por incumprimento de contratos e pedidos de resolução contratual',
          'Acções de indemnização por responsabilidade civil contratual e extracontratual',
          'Acções de reivindicação de propriedade, de defesa da posse e de despejo',
          'Suspensão e impugnação de deliberações sociais',
          'Acções de responsabilidade contra gerentes e administradores'
       ],
       extra: [],
       note: 'Defendemos os seus interesses contratuais e patrimoniais em tribunal.'
     },
     {
       id: 'contencioso-criminal',
       category: 'Contencioso',
       title: 'Contencioso Criminal',
       icon: 'shield',
       short: 'Queixas, agressões, defesa de arguidos, medidas de coacção e habeas corpus.',
       keywords: ['fui agredida', 'agredida', 'agredido', 'agressao', 'agressão', 'violencia', 'violência', 'crime','criminal', 'queixa', 'denuncia', 'denúncia', 'ofendido', 'arguido', 'arguído', 'prisao', 'prisão', 'detido', 'detencao', 'detenção', 'habeas corpus', 'medidas de coaccao', 'medidas de coação', 'roubaram', 'furto', 'burla', 'ameaca', 'ameaça', 'bateram'],
       intro: 'Representação de ofendidos, assistentes e arguidos em todas as fases do processo penal.',
       main: [
          'Apresentação de queixas e denúncias e representação de ofendidos e assistentes',
          'Defesa de arguidos na instrução, na audiência preliminar e no julgamento',
          'Pedidos de substituição ou revogação de medidas de coacção',
          'Pedidos de habeas corpus por detenção ou prisão ilegal',
          'Dedução e contestação de pedidos de indemnização civil em processo penal'
       ],
       extra: [],
       note: 'Apoio urgente em detenções, agressões e processos criminais.'
     },
     {
       id: 'contencioso-laboral',
       category: 'Fiscal & Laboral',
       title: 'Contencioso Laboral',
       icon: 'briefcase',
       short: 'Impugnação de despedimentos, reintegração, salários em dívida e acidentes.',
       keywords: ['fui despedido', 'despedido', 'despedimento', 'impugnar despedimento', 'reintegracao', 'reintegração', 'salarios em divida', 'salários em dívida', 'salario em atraso', 'salário em atraso', 'acidente trabalho', 'acidente de trabalho', 'doenca profissional', 'doença profissional', 'tribunal trabalho'],
       intro: 'Defesa judicial de trabalhadores e empregadores em litígios laborais.',
       main: [
          'Impugnação de despedimentos e defesa judicial de trabalhadores e empregadores',
          'Acções de reintegração, cobrança de salários em dívida e indemnização',
          'Representação em processos de acidentes de trabalho e doenças profissionais'
       ],
       extra: [],
       note: 'Prazos curtos para impugnar despedimentos — contacte-nos com urgência.'
     },
     {
       id: 'contencioso-administrativo',
       category: 'Contencioso',
       title: 'Contencioso Administrativo',
       icon: 'building',
       short: 'Recursos de actos administrativos, concursos públicos e responsabilidade do Estado.',
       keywords: ['acto administrativo', 'recurso administrativo', 'concurso publico', 'concurso público', 'exclusaoconcurso', 'exclusão concurso', 'adjudicacao', 'adjudicação', 'estado', 'responsabilidade estado', 'municipio', 'município', 'decisao administrativa', 'decisão administrativa', 'indemnizacao estado', 'indemnizaçãoestado'],
       intro: 'Impugnação de decisões da Administração Pública e defesa em concursos públicos.',
       main: [
          'Recursos contenciosos e pedidos de suspensão da eficácia de actos administrativos',
          'Impugnação de decisões de exclusão e adjudicação em concursos públicos',
          'Acções de responsabilidade civil do Estado e de outras entidades públicas'
       ],
       extra: [],
       note: 'Prazos de impugnação administrativa são muito reduzidos.'
     },
     {
       id: 'contencioso-fiscal',
       category: 'Fiscal & Laboral',
       title: 'Contencioso Fiscal',
       icon: 'calc',
       short: 'Impugnação de liquidações, infracções fiscais, execução fiscal e penhoras.',
       keywords: ['multa fiscal', 'multa das financas', 'multa das finanças', 'impugnar imposto', 'impugnacao fiscal', 'impugnação fiscal', 'execucao fiscal', 'execução fiscal', 'penhora financas', 'penhora finanças', 'infracao fiscal', 'infração fiscal', 'liquidação imposto', 'liquidação de impostos', 'juros fiscais'],
       intro: 'Defesa em processos fiscais, impugnação de liquidações e oposição a execuções.',
       main: [
          'Impugnação judicial de liquidações de impostos e juros',
          'Defesa em processos por infracções fiscais',
          'Oposição à execução fiscal e impugnação de penhoras'
       ],
       extra: [],
       note: 'Verifique sempre a data de recepção da notificação das Finanças.'
     },
     {
       id: 'contencioso-aduaneiro',
       category: 'Contencioso',
       title: 'Contencioso Aduaneiro',
       icon: 'anchor',
       short: 'Classificação pautal, origem, valor aduaneiro, mercadorias apreendidas.',
       keywords: ['alfandega', 'alfândega', 'aduaneiro', 'carro apreendido', 'mercadoria apreendida', 'apreensao', 'apreensão', 'classificacao pautal', 'classificação pautal', 'valor aduaneiro', 'origem mercadoria', 'infracao aduaneira', 'infração aduaneira', 'restituicao mercadorias', 'restituição mercadorias', 'carro na alfandega', 'carro na alfândega'],
       intro: 'Defesa em litígios aduaneiros, importação, exportação e restituição de bens apreendidos.',
       main: [
          'Impugnação de decisões sobre classificação pautal, origem e valor aduaneiro das mercadorias',
          'Defesa em processos por infracções aduaneiras',
          'Pedidos de restituição de mercadorias e meios de transporte apreendidos'
       ],
       extra: [],
       note: 'Apoio urgente se teve veículo ou mercadoria apreendida na alfândega.'
     },
     {
       id: 'contencioso-maritimo',
       category: 'Contencioso',
       title: 'Contencioso Marítimo e Portuário',
       icon: 'anchor',
       short: 'Carga marítima, fretes, serviços portuários e arresto de embarcações.',
       keywords: ['maritimo', 'marítimo', 'portuario', 'portuário', 'navio', 'embarcacao', 'embarcação', 'carga', 'fretamento', 'frete', 'porto', 'arresto navio', 'arresto embarcacao', 'arresto embarcação', 'avaria carga','atraso carga'],
       intro: 'Litígios de transporte marítimo, fretes, avarias de carga e arresto de navios.',
       main: [
          'Acções por perda, avaria ou atraso na entrega de carga transportada por via marítima',
          'Litígios relativos a fretamento de navios, fretes e serviços portuários',
          'Arresto de embarcações e pedidos de levantamento do arresto'
       ],
       extra: [],
       note: 'Intervenção rápida em arrestos e disputas de carga portuária.'
     },
     {
       id: 'contencioso-aviacao',
       category: 'Contencioso',
       title: 'Contencioso da Aviação Civil',
       icon: 'plane',
       short: 'Voos cancelados, atrasos, recusa de embarque, bagagem perdida e acidentes.',
       keywords: ['voo cancelado', 'voo atrasado', 'atraso voo', 'atraso de voo', 'cancelamento voo', 'bagagem perdida', 'bagagem extraviada', 'avaria bagagem', 'recusa embarque', 'recusa de embarque', 'aviacao civil', 'aviação civil', 'acidente aereo', 'acidente aéreo', 'carga aerea', 'carga aérea', 'indemnizacao voo', 'indemnização voo', 'linha aerea', 'linha aérea'],
       intro: 'Indemnizações e acções judiciais contra companhias aéreas por cancelamentos, atrasos e perda de bagagem.',
       main: [
          'Acções por cancelamento ou atraso de voos e recusa de embarque',
          'Pedidos de indemnização por extravio ou avaria de bagagem e carga aérea',
          'Representação em acções de responsabilidade civil por acidentes aéreos'
       ],
       extra: [],
         note: 'Guarde cartões de embarque, talões de bagagem e comprovativos de despesas.'
     }
   ];

   const FEATURED_IDS = [
      'registo-notariado',
      'assessoria-juridica',
      'direito-imobiliario',
      'recuperacao-credito'
   ];

   const landingView = document.getElementById('landingView');
   const catalogView = document.getElementById('catalogView');
   const landingGrid = document.getElementById('landingGrid');
   const grid = document.getElementById('servicesGrid');
   const categoryBar = document.getElementById('categoryBar');
   const catalogCountBadge = document.getElementById('catalogCountBadge');
   const btnGoCatalog = document.getElementById('btnGoCatalog');
   const headerGoCatalog = document.getElementById('headerGoCatalog');
   const btnBackLanding = document.getElementById('btnBackLanding');

   const landingSearchInput = document.getElementById('landingSearchInput');
   const landingClearBtn = document.getElementById('landingClearBtn');
   const landingSearchSubmitBtn = document.getElementById('landingSearchSubmitBtn');
   const landingChips = document.getElementById('landingChips');

   const searchInput = document.getElementById('smartSearchInput');
   const clearSearchBtn = document.getElementById('clearSearchBtn');
   const searchSubmitBtn = document.getElementById('searchSubmitBtn');
   const catalogChips = document.getElementById('catalogChips');

   const aiResultPanel = document.getElementById('aiResultPanel');
   const aiResultText = document.getElementById('aiResultText');
   const aiMatchesContainer = document.getElementById('aiMatchesContainer');

   const modal = document.getElementById('serviceModal');
   const modalCategory = document.getElementById('modalCategory');
   const modalTitle = document.getElementById('modalTitle');
   const modalIntro = document.getElementById('modalIntro');
   const modalListMain = document.getElementById('modalListMain');
   const modalListExtra = document.getElementById('modalListExtra');
   const modalExtraCol = document.getElementById('modalExtraCol');
   const modalNote = document.getElementById('modalNote');
   const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');
   const modalCloseBtn = document.getElementById('modalCloseBtn');
   const modalCloseSecondary = document.getElementById('modalCloseSecondary');
   const sheetHandleBar = document.getElementById('sheetHandleBar');
   const modalBody = document.getElementById('modalBody');

   let activeCategory = 'Todos';
   let lastUserSituation = '';

   function normalize(str) {
     return (str || '')
       .toLowerCase()
       .normalize('NFD')
       .replace(/[\\u0300-\\u036f]/g, '')
       .replace(/[^a-z0-9\\s]/g, ' ')
       .replace(/\\s+/g, ' ')
       .trim();
   }

   function buildWhatsAppUrl() {
     const msg = "Olá, gostaria de contactar o escritório NHAMPULE.";
     return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
   }

   function openWhatsApp(service, customSituation = '') {
     window.open(buildWhatsAppUrl(service, customSituation), '_blank', 'noopener,noreferrer');
   }

   function showLandingView() {
     catalogView.classList.remove('active');
     landingView.classList.add('active');
       window.scrollTo({ top: 0, behavior: 'smooth' });
       animateCards(landingGrid);
   }

   function showCatalogView(preserveSearch = true) {
     landingView.classList.remove('active');
     catalogView.classList.add('active');
     renderCategories();
     if (!preserveSearch) {
       resetAll();
     } else {
       renderServices();
     }
   }

   btnGoCatalog.addEventListener('click', () => showCatalogView(false));
   headerGoCatalog.addEventListener('click', () => showCatalogView(false));
   btnBackLanding.addEventListener('click', showLandingView);

   function renderCategories() {
     const categories = ['Todos', ...new Set(SERVICES.map(s => s.category))];
     categoryBar.innerHTML = categories.map(cat => \`
       <button type="button" class="cat-pill \${cat === activeCategory ? 'active' : ''}" data-cat="\${cat}">
         \${cat}
       </button>
     \`).join('');

       categoryBar.querySelectorAll('.cat-pill').forEach(btn => {
         btn.addEventListener('click', () => {
           activeCategory = btn.dataset.cat;
           aiResultPanel.classList.remove('visible');
           renderCategories();
           renderServices();
         });
       });
   }

   const STOP_WORDS = new Set(['com','sem','para','por','uma','uns','umas','das','dos','que','meu','minha','meus','minhas','sobre','problema','problemas','quero','preciso','tenho','fui','nao','como','ter','esta','este','isso','estou','entre','pelo','pela','pelos','pelas','mais','menos']);

   function hasWord(text, word) {
     const escaped = word.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');
     return new RegExp('(?:^|\\\\s)' + escaped + '(?:\\\\s|$)').test(text);
   }

   function scoreService(service, query) {
     const q = normalize(query);
     if (!q) return 0;
     const tokens = q.split(' ').filter(t => t.length >= 3 && !STOP_WORDS.has(t));
     if (tokens.length === 0) return 0;
     let score = 0;

       const normTitle = normalize(service.title);
       const normShort = normalize(service.short);
       const normCat = normalize(service.category);
       const normIntro = normalize(service.intro);
       const normKeywords = service.keywords.map(k => normalize(k));
       const normMain = service.main.map(m => normalize(m)).join(' ');
       const normExtra = (service.extra || []).map(m => normalize(m)).join(' ');

       for (const kw of normKeywords) {
         if (kw.length >= 4 && hasWord(q, kw)) score += 30;
         else if (q.length >= 4 && hasWord(kw, q)) score += 20;
       }

       for (const token of tokens) {
         if (normKeywords.some(kw => hasWord(kw, token))) score += 12;
         if (hasWord(normTitle, token)) score += 9;
         if (hasWord(normShort, token)) score += 6;
         if (hasWord(normIntro, token)) score += 4;
         if (hasWord(normMain, token)) score += 3;
         if (hasWord(normExtra, token)) score += 2;
         if (hasWord(normCat, token)) score += 2;
       }

       return score;
   }

   function runSmartSearch(query, fromLanding = false) {
     const clean = (query || '').trim();
     lastUserSituation = clean;

       if (fromLanding) {
         landingView.classList.remove('active');
         catalogView.classList.add('active');
         window.scrollTo({ top: 0, behavior: 'smooth' });
         searchInput.value = clean;
       }

       if (!clean) {
         clearSearchBtn.classList.remove('visible');
         aiResultPanel.classList.remove('visible');
         renderCategories();
         renderServices();
         return;
       }

       clearSearchBtn.classList.add('visible');

       const scored = SERVICES.map(service => ({
         service,
         score: scoreService(service, clean)
       }))
       .filter(item => item.score > 0)
       .sort((a, b) => b.score - a.score);

       if (scored.length === 0) {
         aiResultText.textContent = '';
         aiResultText.append('Não encontrámos um serviço específico para ');
         const strongTerm = document.createElement('strong');
         strongTerm.textContent = '"' + clean + '"';
         aiResultText.append(strongTerm, ', mas pode contactar o escritório ou explorar as categorias abaixo.');
         aiMatchesContainer.innerHTML = \`
           <a href="\${buildWhatsAppUrl()}"
              target="_blank" rel="noopener noreferrer" class="ai-wa-btn">
             Falar no WhatsApp
           </a>
         \`;
         aiResultPanel.classList.add('visible');
         renderCategories();
         renderServices();
         return;
       }

       const filteredForSituation = /fui despedido/i.test(clean)
         ? scored.filter(item => item.service.id !== 'condominios')
         : scored;

       if (filteredForSituation.length === 0) {
         aiResultText.textContent = '';
         aiResultText.append('Não encontrámos um serviço específico para ');
         const strongTerm = document.createElement('strong');
         strongTerm.textContent = '"' + clean + '"';
         aiResultText.append(strongTerm, '.');
         aiMatchesContainer.innerHTML = \`
           <a href="\${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="ai-wa-btn">
             Falar no WhatsApp
           </a>
         \`;
         aiResultPanel.classList.add('visible');
         renderCategories();
         renderServices();
         return;
       }

       const topMatches = filteredForSituation.slice(0, filteredForSituation.length <= 2 ? filteredForSituation.length : 3).map(x => x.service);
       const topIds = new Set(filteredForSituation.map(x => x.service.id));

       aiResultText.textContent = '';
       aiResultText.append('Áreas relacionadas com ');
       const strongQuery = document.createElement('strong');
       strongQuery.textContent = '"' + clean + '"';
       const strongTop = document.createElement('strong');
       strongTop.textContent = topMatches[0].title;
       aiResultText.append(strongQuery, ': ', strongTop, '.');
       aiMatchesContainer.innerHTML = topMatches.map(srv => \`
         <button type="button" class="ai-match-btn" data-open-service="\${srv.id}">
           \${srv.title} — ver detalhes
         </button>
       \`).join('') + \`
         <a href="\${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="ai-wa-btn">
           Falar no WhatsApp
         </a>
       \`;

       aiResultPanel.classList.add('visible');
       activeCategory = 'Todos';
       renderCategories();
       renderServices(topIds);
   }

   function animateCards(container) {
     const cards = container.querySelectorAll('.service-card');
     cards.forEach((card, i) => {
       card.classList.remove('visible');
       setTimeout(() => card.classList.add('visible'), Math.min(i * 30, 300));
     });
   }

   function createCardHTML(srv) {
     return \`
       <article class="service-card" data-service-id="\${srv.id}" tabindex="0" role="button" aria-label="Ver mais detalhes sobre \${srv.title}">
         <div>
           <div class="card-top">
             <div class="icon-badge" aria-hidden="true">\${ICONS[srv.icon] || ICONS.file}</div>
             <span class="cat-tag">\${srv.category}</span>
           </div>
           <h3 class="service-title">\${srv.title}</h3>
           <p class="service-short">\${srv.short}</p>
         </div>
         <div class="card-actions">
           <button type="button" class="btn-details" data-details="\${srv.id}">
             Saber mais
             <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/>
                  <polyline points="7 7 17 7 17 17"/>
               </svg>
             </button>
             <button type="button" class="btn-wa-mini" data-wa="\${srv.id}">
               <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.13c-.24.68-1.42 1.31-1.96 1.39-.5.08-1.14.11-1.84-.12-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.19-4.95-4.39-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.61-.07.17-.19.7-.81.89-1.09.19-.28.38-.23.64-.14.26.09 1.66.78 1.95.92.28.14.47.21.54.33.07.12.07.69-.17 1.37z"/></svg>
               WhatsApp
             </button>
           </div>
         </article>
       \`;
   }

   function bindCardEvents(container) {
     const cards = container.querySelectorAll('.service-card');

       cards.forEach(card => {
         const id = card.dataset.serviceId;
         card.addEventListener('click', (e) => {
           if (e.target.closest('[data-wa]')) return;
           openModal(id);
         });
         card.addEventListener('keydown', (e) => {
           if (e.key === 'Enter' || e.key === ' ') {
             e.preventDefault();
             openModal(id);
           }
         });
       });

       container.querySelectorAll('[data-wa]').forEach(btn => {
         btn.addEventListener('click', (e) => {
           e.stopPropagation();
           const srv = SERVICES.find(s => s.id === btn.dataset.wa);
           if (srv) openWhatsApp(srv, lastUserSituation);
         });
       });
   }

   function renderLandingServices() {
     const featured = FEATURED_IDS
       .map(id => SERVICES.find(s => s.id === id))
       .filter(Boolean);

       landingGrid.innerHTML = featured.map(createCardHTML).join('');
       bindCardEvents(landingGrid);
       animateCards(landingGrid);
   }

   function renderServices(filterIds = null) {
     let list = SERVICES;

       if (filterIds) {
         list = SERVICES.filter(s => filterIds.has(s.id));
       } else if (activeCategory !== 'Todos') {
         list = SERVICES.filter(s => s.category === activeCategory);
       }

       catalogCountBadge.textContent = \`\${list.length} de \${SERVICES.length} serviços\`;

       if (list.length === 0) {
         grid.innerHTML = \`
           <div class="empty-state">
             <p>Nenhum serviço encontrado.</p>
             <button type="button" id="resetAllBtn">Ver todos os \${SERVICES.length} serviços</button>
           </div>
         \`;
         document.getElementById('resetAllBtn')?.addEventListener('click', resetAll);
         return;
       }

       grid.innerHTML = list.map(createCardHTML).join('');
       bindCardEvents(grid);
       animateCards(grid);
   }

   function openModal(serviceId) {
     const srv = SERVICES.find(s => s.id === serviceId);
     if (!srv) return;

       modalCategory.textContent = srv.category;
       modalTitle.textContent = srv.title;
       modalIntro.textContent = srv.intro;
       modalListMain.innerHTML = srv.main.map(item => \`<li>\${item}</li>\`).join('');

       if (srv.extra && srv.extra.length > 0) {
         modalExtraCol.style.display = 'block';
         modalListExtra.innerHTML = srv.extra.map(item => \`<li>\${item}</li>\`).join('');
       } else {
         modalExtraCol.style.display = 'none';
         modalListExtra.innerHTML = '';
       }

       modalNote.textContent = srv.note;
       modalWhatsAppBtn.href = buildWhatsAppUrl(srv, lastUserSituation);

       modalBody.scrollTop = 0;
       modal.classList.add('open');
       document.body.classList.add('sheet-open');
   }

   function closeModal() {
     modal.classList.remove('open');
     document.body.classList.remove('sheet-open');
   }

   modalCloseBtn.addEventListener('click', closeModal);
   modalCloseSecondary.addEventListener('click', closeModal);
   sheetHandleBar.addEventListener('click', closeModal);
   modal.addEventListener('click', (e) => {
     if (e.target === modal) closeModal();
   });
   document.addEventListener('keydown', (e) => {
     if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
   });

   function resetAll() {
     searchInput.value = '';
     lastUserSituation = '';
     clearSearchBtn.classList.remove('visible');
     aiResultPanel.classList.remove('visible');
     activeCategory = 'Todos';
     document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
     renderCategories();
     renderServices();
   }

   landingSearchInput.addEventListener('input', () => {
     if (landingSearchInput.value.trim()) {
       landingClearBtn.classList.add('visible');
     } else {
       landingClearBtn.classList.remove('visible');
     }
   });

   landingSearchInput.addEventListener('keydown', (e) => {
     if (e.key === 'Enter') {
       e.preventDefault();
       runSmartSearch(landingSearchInput.value, true);
     }
   });

   landingSearchSubmitBtn.addEventListener('click', () => {
     runSmartSearch(landingSearchInput.value, true);
   });

   landingClearBtn.addEventListener('click', () => {
     landingSearchInput.value = '';
     landingClearBtn.classList.remove('visible');
     landingSearchInput.focus();
   });

   landingChips.querySelectorAll('.chip').forEach(chip => {
     chip.addEventListener('click', () => {
       const sit = chip.dataset.situation;
       landingSearchInput.value = sit;
            landingChips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            runSmartSearch(sit, true);
          });
        });

        searchInput.addEventListener('input', () => {
          if (!searchInput.value.trim()) {
            resetAll();
          } else {
            clearSearchBtn.classList.add('visible');
          }
        });

        searchInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            runSmartSearch(searchInput.value, false);
          }
        });

        searchSubmitBtn.addEventListener('click', () => {
          runSmartSearch(searchInput.value, false);
        });

        clearSearchBtn.addEventListener('click', () => {
          resetAll();
          searchInput.focus();
        });

        catalogChips.querySelectorAll('.chip').forEach(chip => {
          chip.addEventListener('click', () => {
            const sit = chip.dataset.situation;
            searchInput.value = sit;
            catalogChips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            runSmartSearch(sit, false);
          });
        });

        aiMatchesContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-open-service]');
          if (btn) openModal(btn.dataset.openService);
        });

        renderLandingServices();
        renderCategories();
        renderServices();
    })();
  `;

export default function AreasAtuacao() {
  useEffect(() => {
    document.title = "Áreas de Actuação | NHAMPULE";

        const fontLink = document.createElement("link");
        fontLink.rel = "stylesheet";
        fontLink.href =
          "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
        document.head.appendChild(fontLink);

        const scriptEl = document.createElement("script");
        scriptEl.textContent = SCRIPT_CODE;
        document.body.appendChild(scriptEl);

        return () => {
           if (document.head.contains(fontLink)) {
             document.head.removeChild(fontLink);
           }
           if (document.body.contains(scriptEl)) {
             document.body.removeChild(scriptEl);
           }
        };
      }, []);

      return (
         <>
            <style dangerouslySetInnerHTML={{ __html: CSS_STYLES }} />
            <div className="nhampule-services-root"><div dangerouslySetInnerHTML={{ __html: BODY_HTML }} /></div>
         </>
      );
  }

