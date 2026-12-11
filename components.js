/* ==========================================================================
   ProofLens React UI Components (components.js)
   Uses React 18 + HTM for zero-build GitHub Pages deployment
   ========================================================================== */

(function (global) {
  "use strict";

  const { useState } = React;
  const html = htm.bind(React.createElement);

  // Track cursor coordinates inside luxury buttons and cards for dynamic glow
  function handleCursorSpotlight(e) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", x.toFixed(2) + "%");
    el.style.setProperty("--my", y.toFixed(2) + "%");
  }

  function SpotlightButton({
    children,
    variant = "ghost",
    size = "md",
    className = "",
    onClick,
    disabled = false,
    type = "button",
    title = ""
  }) {
    const variantClass = variant === "primary" ? "lux-btn-primary" : "lux-btn-ghost";
    const sizeClass = size === "sm" ? "lux-btn-sm" : "";
    return html`
      <button
        type=${type}
        title=${title}
        disabled=${disabled}
        onClick=${onClick}
        onMouseMove=${handleCursorSpotlight}
        className=${`lux-btn ${variantClass} ${sizeClass} ${className}`.trim()}
      >
        ${children}
      </button>
    `;
  }

  function BrandLogo() {
    return html`
      <svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="navLensGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f3d58d" />
            <stop offset="55%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
        <circle cx="29" cy="29" r="17" stroke="url(#navLensGrad)" strokeWidth="4.2" />
        <path
          d="M22 29.5L27 34.5L37 23.5"
          stroke="#f3d58d"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M41.5 41.5L54 54" stroke="url(#navLensGrad)" strokeWidth="5" strokeLinecap="round" />
      </svg>
    `;
  }

  function Navbar({ engineLabel, onOpenSettings }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return html`
      <header className="navbar">
        <div className="container">
          <div className="navbar-inner">
            <a href="#top" className="brand">
              <span className="brand-mark"><${BrandLogo} /></span>
              <span className="brand-text">
                <span className="brand-name">ProofLens</span>
                <span className="brand-tag">AI Claim Verification</span>
              </span>
            </a>

            <nav className="nav-links" aria-label="Primary navigation">
              <a className="nav-link" href="#verify">Verify</a>
              <a className="nav-link" href="#features">Capabilities</a>
              <a className="nav-link" href="#architecture">Architecture</a>
            </nav>

            <div className="nav-actions">
              <div className="engine-pill" title="Active verification engine">
                <span className="pulse-dot"></span>
                <span>${engineLabel}</span>
              </div>
              <${SpotlightButton} size="sm" onClick=${onOpenSettings}>
                <span>Engine Settings</span>
              <//>
              <button
                type="button"
                className="mobile-toggle"
                aria-label="Toggle navigation menu"
                aria-expanded=${menuOpen}
                onClick=${() => setMenuOpen((v) => !v)}
              >
                ${menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>

          <div className=${`mobile-drawer ${menuOpen ? "open" : ""}`}>
            <a className="nav-link" href="#verify" onClick=${() => setMenuOpen(false)}>Verify Article</a>
            <a className="nav-link" href="#features" onClick=${() => setMenuOpen(false)}>Key Capabilities</a>
            <a className="nav-link" href="#architecture" onClick=${() => setMenuOpen(false)}>Architecture</a>
            <div className="engine-pill" style=${{ display: "inline-flex", width: "fit-content" }}>
              <span className="pulse-dot"></span>
              <span>${engineLabel}</span>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function HeroWorkspace({
    inputText,
    setInputText,
    inputType,
    setInputType,
    isVerifying,
    onVerify,
    onClear,
    onLoadSample,
    samples
  }) {
    async function handlePaste() {
      try {
        const clip = await navigator.clipboard.readText();
        if (clip) setInputText(clip);
      } catch {
        // Clipboard permission denied on some browsers; user can paste manually
      }
    }

    return html`
      <section id="verify" className="hero">
        <div className="container">
          <div className="hero-header">
            <div className="eyebrow">
              <span>✦</span>
              <span>Precision Misinformation Defense</span>
            </div>
            <h1 className="hero-title">
              Truth, Illuminated <span className="gradient-serif">With Proof.</span>
            </h1>
            <p className="hero-subtitle">
              Paste any news article, viral headline, or social media claim. ProofLens extracts core factual
              propositions, cross-checks trusted online sources, and delivers an evidence-backed report in seconds.
            </p>
          </div>

          <div className="console-card">
            <div className="console-top">
              <div className="input-tabs" role="tablist" aria-label="Content type">
                ${["Article", "Headline", "Social Claim"].map(
                  (tab) => html`
                    <button
                      key=${tab}
                      type="button"
                      role="tab"
                      aria-selected=${inputType === tab}
                      className=${`input-tab ${inputType === tab ? "active" : ""}`}
                      onClick=${() => setInputType(tab)}
                    >
                      ${tab}
                    </button>
                  `
                )}
              </div>

              <div className="console-utils">
                <${SpotlightButton} size="sm" onClick=${handlePaste}>
                  <span>Paste Clipboard</span>
                <//>
                ${inputText &&
                html`
                  <${SpotlightButton} size="sm" onClick=${onClear}>
                    <span>Clear</span>
                  <//>
                `}
              </div>
            </div>

            <div className="textarea-wrap">
              <textarea
                className="article-input"
                value=${inputText}
                onChange=${(e) => setInputText(e.target.value)}
                placeholder="Paste a full news paragraph, breaking headline, or forwarded claim here to extract and verify every factual assertion..."
                aria-label="Article, headline, or claim text"
              ></textarea>
            </div>

            <div className="console-footer">
              <div className="samples-strip">
                <span className="samples-label">Try sample:</span>
                ${samples.map(
                  (s) => html`
                    <button
                      key=${s.id}
                      type="button"
                      className="sample-chip"
                      onMouseMove=${handleCursorSpotlight}
                      onClick=${() => onLoadSample(s)}
                    >
                      ${s.label}
                    </button>
                  `
                )}
              </div>

              <div className="console-submit">
                <span className="char-badge">${inputText.trim().length} chars</span>
                <${SpotlightButton}
                  variant="primary"
                  disabled=${isVerifying || inputText.trim().length < 12}
                  onClick=${onVerify}
                >
                  <span>${isVerifying ? "Verifying Claims…" : "Analyze & Verify Claims"}</span>
                  <span>→</span>
                <//>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function PipelineVisualizer({ stage }) {
    const stages = [
      { id: 1, name: "AI Claim Extraction", sub: "Isolating factual propositions" },
      { id: 2, name: "Search Reliable Sources", sub: "Querying live trusted indexes" },
      { id: 3, name: "Evidence Comparison", sub: "Matching figures & entities" },
      { id: 4, name: "AI Explanation", sub: "Drafting classification rationale" },
      { id: 5, name: "Verification Dashboard", sub: "Compiling shareable report" }
    ];

    return html`
      <div className="container">
        <div className="pipeline-card" role="status" aria-live="polite">
          <div className="pipeline-head">
            <h2 className="pipeline-title">Running ProofLens Verification Pipeline…</h2>
            <span className="report-id">Stage ${stage} / 5</span>
          </div>
          <div className="pipeline-steps">
            ${stages.map((s) => {
              const cls = stage > s.id ? "done" : stage === s.id ? "active" : "";
              return html`
                <div key=${s.id} className=${`pipe-step ${cls}`}>
                  <div className="pipe-num">${stage > s.id ? "✓ Complete" : "0" + s.id}</div>
                  <div className="pipe-name">${s.name}</div>
                  <div className="arch-detail" style=${{ marginTop: "4px" }}>${s.sub}</div>
                </div>
              `;
            })}
          </div>
        </div>
      </div>
    `;
  }

  function TrustScoreRing({ score, tone }) {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const strokeColor =
      tone === "supported"
        ? "#34d399"
        : tone === "contradicted"
          ? "#fb7185"
          : tone === "unverified"
            ? "#fbbf24"
            : "#f3d58d";

    return html`
      <div className="score-ring-wrap">
        <svg className="score-ring-svg" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r=${radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="10"
          />
          <circle
            cx="60"
            cy="60"
            r=${radius}
            fill="none"
            stroke=${strokeColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray=${circumference}
            strokeDashoffset=${offset}
            style=${{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        </svg>
        <div className="score-ring-center">
          <div className="score-value">${score}</div>
          <div className="score-label">Trust Score</div>
        </div>
      </div>
    `;
  }

  function verdictToClass(verdict) {
    if (verdict === "Supported") return "supported";
    if (verdict === "Contradicted") return "contradicted";
    return "unverified";
  }

  function verdictSymbol(verdict) {
    if (verdict === "Supported") return "✓";
    if (verdict === "Contradicted") return "✕";
    return "?";
  }

  function ClaimCard({ item, index }) {
    const cls = verdictToClass(item.verdict);
    const barColor =
      cls === "supported" ? "var(--supported)" : cls === "contradicted" ? "var(--contradicted)" : "var(--unverified)";

    return html`
      <article className="claim-card">
        <div className=${`claim-card-accent ${cls}`}></div>

        <div className="claim-header">
          <span className="claim-index">Extracted Claim #${index + 1}</span>
          <div className="claim-metrics">
            <div className="confidence-wrap" title="Evidence alignment confidence">
              <span>${item.confidence}% confidence</span>
              <div className="confidence-bar">
                <div
                  className="confidence-fill"
                  style=${{ width: item.confidence + "%", background: barColor }}
                ></div>
              </div>
            </div>
            <span className=${`verdict-pill ${cls}`}>
              <span>${verdictSymbol(item.verdict)}</span>
              <span>${item.verdict}</span>
            </span>
          </div>
        </div>

        <p className="claim-quote">“${item.claim}”</p>

        <div className="explanation-box">
          <div className="explanation-label">
            <span>✦</span>
            <span>Why this classification</span>
          </div>
          <p className="explanation-text">${item.explanation}</p>
        </div>

        <div>
          <div className="sources-heading">
            Evidence & Trusted Source Links (${(item.sources || []).length})
          </div>
          <div className="sources-grid">
            ${(item.sources || []).map(
              (src, idx) => html`
                <a
                  key=${idx}
                  className="source-card"
                  href=${src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div>
                    <div className="source-top">
                      <span className="source-domain">${src.domain}</span>
                      <span className="source-tier">${src.tier || "Source"}</span>
                    </div>
                    <div className="source-title" style=${{ marginTop: "6px" }}>${src.title}</div>
                  </div>
                  <div className="source-snippet">${src.snippet}</div>
                </a>
              `
            )}
          </div>
        </div>
      </article>
    `;
  }

  function VerificationDashboard({ report, onOpenShare }) {
    const [filter, setFilter] = useState("All");

    const filteredClaims =
      filter === "All" ? report.claims : report.claims.filter((c) => c.verdict === filter);

    return html`
      <section className="dashboard-section" aria-label="Verification Dashboard">
        <div className="container">
          <div className="report-banner">
            <${TrustScoreRing} score=${report.trustScore} tone=${report.overallTone} />

            <div>
              <div className="report-meta-kicker">
                <span className=${`verdict-pill ${report.overallTone}`}>
                  ${report.overallVerdict}
                </span>
                <span className="report-id">Report ${report.reportId}</span>
                <span className="report-id">• ${report.engineMode}</span>
              </div>
              <h2 className="report-heading">Verification Intelligence Report</h2>
              <p className="report-summary">${report.summary}</p>
            </div>

            <div className="report-actions">
              <${SpotlightButton} variant="primary" onClick=${onOpenShare}>
                <span>Share Report</span>
                <span>↗</span>
              <//>
              <${SpotlightButton} onClick=${() => window.print()}>
                <span>Print / Save PDF</span>
              <//>
            </div>
          </div>

          <div className="stats-filter-bar">
            <div className="stat-pills" role="group" aria-label="Filter claims by verdict">
              ${[
                { key: "All", count: report.claims.length },
                { key: "Supported", count: report.counts.Supported },
                { key: "Contradicted", count: report.counts.Contradicted },
                { key: "Unverified", count: report.counts.Unverified }
              ].map(
                (tab) => html`
                  <button
                    key=${tab.key}
                    type="button"
                    className=${`filter-pill ${filter === tab.key ? "active" : ""}`}
                    onClick=${() => setFilter(tab.key)}
                  >
                    <span>${tab.key}</span>
                    <span className="count-badge">${tab.count}</span>
                  </button>
                `
              )}
            </div>

            <span className="report-id">
              Verified ${new Date(report.createdAt).toLocaleString()}
            </span>
          </div>

          <div className="claims-list">
            ${filteredClaims.map(
              (item, idx) => html`<${ClaimCard} key=${item.id || idx} item=${item} index=${idx} />`
            )}
          </div>
        </div>
      </section>
    `;
  }

  function FeaturesAndArchitecture({ history, onSelectHistory }) {
    const features = [
      {
        icon: "◈",
        title: "AI-Powered Claim Extraction",
        desc: "Breaks dense articles and viral posts into clean, atomic factual assertions while filtering out filler rhetoric."
      },
      {
        icon: "⊕",
        title: "Trusted Online Source Lookup",
        desc: "Cross-references claims against authoritative reference, institutional, and peer-reviewed knowledge indexes."
      },
      {
        icon: "⚖",
        title: "Clear 3-Tier Classification",
        desc: "Every extracted claim is transparently graded as Supported, Contradicted, or Unverified with confidence scoring."
      },
      {
        icon: "✦",
        title: "Evidence-Backed Explanations",
        desc: "Explains exactly why a claim received its verdict and cites clickable primary sources with excerpt snippets."
      },
      {
        icon: "↗",
        title: "Shareable Verification Reports",
        desc: "Generates instant shareable URLs, copy-ready briefs, JSON exports, and clean print/PDF dossiers."
      },
      {
        icon: "▣",
        title: "Mobile-First Luxury Studio",
        desc: "Engineered with responsive glassmorphism, touch-friendly controls, and cursor-reactive precision on desktop."
      }
    ];

    const archSteps = [
      { step: "01", name: "User Submits Article", detail: "Paste news text, headline, or claim on mobile or desktop." },
      { step: "02", name: "React Web App", detail: "Responsive luxury UI captures input and manages live state." },
      { step: "03", name: "FastAPI Backend / Live Engine", detail: "Connects to FastAPI REST API or runs live browser verification." },
      { step: "04", name: "AI Claim Extraction", detail: "Isolates verifiable facts, dates, entities, and statistics." },
      { step: "05", name: "Search Reliable Sources", detail: "Queries Wikipedia, Crossref, and trusted reference authorities." },
      { step: "06", name: "Evidence Comparison", detail: "Scores semantic and numerical alignment against source excerpts." },
      { step: "07", name: "AI Explanation", detail: "Synthesizes human-readable justification for each verdict." },
      { step: "08", name: "Verification Dashboard", detail: "Displays trust score, source cards, and shareable report links." }
    ];

    return html`
      <div>
        ${history.length > 0 &&
        html`
          <section className="section-block" style=${{ paddingBottom: "10px" }}>
            <div className="container">
              <div className="section-head" style=${{ marginBottom: "18px" }}>
                <h2 className="section-title" style=${{ fontSize: "1.75rem" }}>Recent Verifications</h2>
              </div>
              <div className="history-row">
                ${history.map(
                  (item) => html`
                    <button
                      key=${item.reportId}
                      type="button"
                      className="history-item"
                      onClick=${() => onSelectHistory(item)}
                    >
                      <div className="report-meta-kicker" style=${{ marginBottom: "6px" }}>
                        <span className=${`verdict-pill ${item.overallTone}`}>${item.overallVerdict}</span>
                        <span className="report-id">${item.trustScore}/100</span>
                      </div>
                      <div style=${{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                        ${item.headlinePreview}
                      </div>
                    </button>
                  `
                )}
              </div>
            </div>
          </section>
        `}

        <section id="features" className="section-block">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Designed For Clarity Over Noise</h2>
              <p className="section-sub">
                Every verification check combines structured claim decomposition with transparent citations.
              </p>
            </div>
            <div className="features-grid">
              ${features.map(
                (f) => html`
                  <div
                    key=${f.title}
                    className="lux-feature-card"
                    onMouseMove=${handleCursorSpotlight}
                  >
                    <div className="feature-icon">${f.icon}</div>
                    <h3 className="feature-title">${f.title}</h3>
                    <p className="feature-desc">${f.desc}</p>
                  </div>
                `
              )}
            </div>
          </div>
        </section>

        <section id="architecture" className="section-block">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">End-to-End Verification Architecture</h2>
              <p className="section-sub">
                Works instantaneously on GitHub Pages out of the box, with seamless support for the included FastAPI backend.
              </p>
            </div>
            <div className="arch-flow">
              ${archSteps.map(
                (a) => html`
                  <div key=${a.step} className="arch-node">
                    <div className="arch-step">STEP ${a.step}</div>
                    <div className="arch-name">${a.name}</div>
                    <div className="arch-detail">${a.detail}</div>
                  </div>
                `
              )}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function ShareReportModal({ report, onClose, onNotify }) {
    if (!report) return null;
    const shareUrl = global.ProofLensEngine.encodeReportShareUrl(report);

    async function copyText(value, label) {
      try {
        await navigator.clipboard.writeText(value);
        onNotify(label + " copied to clipboard");
      } catch {
        onNotify("Unable to access clipboard automatically — copy from the box above.");
      }
    }

    function downloadJson() {
      const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ProofLens-${report.reportId}.json`;
      a.click();
      URL.revokeObjectURL(url);
      onNotify("Downloaded verification report JSON");
    }

    return html`
      <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Share Verification Report">
        <div className="modal-panel">
          <div className="modal-header">
            <h3 className="modal-title">Share Verification Report</h3>
            <button type="button" className="close-btn" onClick=${onClose} aria-label="Close modal">✕</button>
          </div>

          <div className="field-group">
            <label className="field-label">Direct Shareable Report Link</label>
            <div className="share-link-box">
              <input className="text-input" readOnly value=${shareUrl} onClick=${(e) => e.target.select()} />
              <${SpotlightButton}
                variant="primary"
                size="sm"
                onClick=${() => copyText(shareUrl, "Shareable report link")}
              >
                Copy Link
              <//>
            </div>
            <p className="helper-note">
              Anyone who opens this link sees this exact ProofLens verification dashboard immediately.
            </p>
          </div>

          <div style=${{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "18px" }}>
            <${SpotlightButton}
              onClick=${() =>
                copyText(global.ProofLensEngine.formatReportAsText(report), "Formatted text summary")
              }
            >
              Copy Text Summary
            <//>
            <${SpotlightButton} onClick=${downloadJson}>Download JSON Report<//>
            <${SpotlightButton}
              onClick=${() => {
                onClose();
                setTimeout(() => window.print(), 150);
              }}
            >
              Print / Save PDF
            <//>
          </div>
        </div>
      </div>
    `;
  }

  function SettingsModal({ isOpen, settings, onSave, onClose }) {
    const [backendUrl, setBackendUrl] = useState(settings.backendUrl || "");
    const [geminiApiKey, setGeminiApiKey] = useState(settings.geminiApiKey || "");

    if (!isOpen) return null;

    function handleSave(e) {
      e.preventDefault();
      onSave({
        backendUrl: backendUrl.trim(),
        geminiApiKey: geminiApiKey.trim()
      });
      onClose();
    }

    return html`
      <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Engine Settings">
        <div className="modal-panel">
          <div className="modal-header">
            <h3 className="modal-title">Verification Engine Settings</h3>
            <button type="button" className="close-btn" onClick=${onClose} aria-label="Close settings">✕</button>
          </div>

          <p className="helper-note" style=${{ marginBottom: "16px", fontSize: "0.86rem" }}>
            ProofLens works out-of-the-box with zero configuration. Optionally connect your deployed FastAPI
            backend or add a personal Gemini API key (stored only in your browser).
          </p>

          <form onSubmit=${handleSave}>
            <div className="field-group">
              <label className="field-label" htmlFor="backendUrlInput">
                FastAPI Backend URL (Optional)
              </label>
              <input
                id="backendUrlInput"
                className="text-input"
                type="url"
                placeholder="https://your-prooflens-api.onrender.com"
                value=${backendUrl}
                onChange=${(e) => setBackendUrl(e.target.value)}
              />
              <p className="helper-note">
                Leave blank to use the built-in Live Browser + Reference Verification Engine.
              </p>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="geminiKeyInput">
                Gemini API Key (Optional — Browser Direct AI)
              </label>
              <input
                id="geminiKeyInput"
                className="text-input"
                type="password"
                placeholder="AIza..."
                value=${geminiApiKey}
                onChange=${(e) => setGeminiApiKey(e.target.value)}
              />
              <p className="helper-note">
                Stored locally in your browser via localStorage and never uploaded anywhere else.
              </p>
            </div>

            <div style=${{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
              <${SpotlightButton} onClick=${onClose}>Cancel<//>
              <${SpotlightButton} type="submit" variant="primary">Save Settings<//>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  function Footer() {
    return html`
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <span>ProofLens • AI Claim Verification & Evidence Studio</span>
            <span>Built for Desktop & Mobile • GitHub Pages Ready</span>
          </div>
        </div>
      </footer>
    `;
  }

  global.ProofLensComponents = {
    Navbar,
    HeroWorkspace,
    PipelineVisualizer,
    VerificationDashboard,
    FeaturesAndArchitecture,
    ShareReportModal,
    SettingsModal,
    Footer
  };
})(window);
