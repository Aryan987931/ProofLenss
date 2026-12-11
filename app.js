/* ==========================================================================
   ProofLens Main React Application (app.js)
   ========================================================================== */

(function () {
  "use strict";

  const { useState, useEffect, useMemo } = React;
  const html = htm.bind(React.createElement);

  const Engine = window.ProofLensEngine;
  const UI = window.ProofLensComponents;

  function ProofLensApp() {
    const [settings, setSettings] = useState(() => Engine.loadSettings());
    const [history, setHistory] = useState(() => Engine.loadHistory());
    const [inputText, setInputText] = useState(Engine.SAMPLE_ARTICLES[0].text);
    const [inputType, setInputType] = useState("Article");
    const [isVerifying, setIsVerifying] = useState(false);
    const [pipelineStage, setPipelineStage] = useState(0);
    const [report, setReport] = useState(() => Engine.decodeReportFromHash(window.location.hash));
    const [shareOpen, setShareOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [toast, setToast] = useState("");

    function showToast(msg) {
      setToast(msg);
      window.clearTimeout(window.__plToastTimer);
      window.__plToastTimer = window.setTimeout(() => setToast(""), 3200);
    }

    // Listen to hash changes so clicking Back/Forward on shared links works smoothly
    useEffect(() => {
      function onHashChange() {
        const decoded = Engine.decodeReportFromHash(window.location.hash);
        if (decoded) {
          setReport(decoded);
        }
      }
      window.addEventListener("hashchange", onHashChange);
      return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    const engineLabel = useMemo(() => {
      if (settings.backendUrl) return "FastAPI Backend";
      if (settings.geminiApiKey) return "Gemini AI + Web";
      return "Live Web + Reference";
    }, [settings]);

    async function handleVerify() {
      if (isVerifying) return;
      setIsVerifying(true);
      setPipelineStage(1);
      try {
        const result = await Engine.runVerification(inputText, settings, (stage) => {
          setPipelineStage(stage);
        });
        setReport(result);

        // Save to recent verification history
        const nextHistory = [result, ...history.filter((h) => h.reportId !== result.reportId)].slice(0, 6);
        setHistory(nextHistory);
        Engine.saveHistory(nextHistory);

        // Update URL hash softly so report can be bookmarked/shared immediately
        try {
          const shareUrl = Engine.encodeReportShareUrl(result);
          const hashPart = "#" + shareUrl.split("#")[1];
          window.history.replaceState(null, "", hashPart);
        } catch {
          // Ignore if running in restricted context
        }
      } catch (err) {
        showToast(err && err.message ? err.message : "Could not complete verification.");
      } finally {
        setIsVerifying(false);
      }
    }

    function handleLoadSample(sample) {
      setInputText(sample.text);
      setInputType(sample.type === "Claim" ? "Social Claim" : sample.type === "Headline" ? "Headline" : "Article");
      showToast("Loaded sample: " + sample.label);
    }

    function handleSaveSettings(next) {
      setSettings(next);
      Engine.saveSettings(next);
      showToast("Verification engine settings saved");
    }

    return html`
      <div id="top">
        <div className="ambient-canvas" aria-hidden="true"></div>
        <div className="ambient-grid" aria-hidden="true"></div>

        <${UI.Navbar} engineLabel=${engineLabel} onOpenSettings=${() => setSettingsOpen(true)} />

        <main>
          <${UI.HeroWorkspace}
            inputText=${inputText}
            setInputText=${setInputText}
            inputType=${inputType}
            setInputType=${setInputType}
            isVerifying=${isVerifying}
            onVerify=${handleVerify}
            onClear=${() => {
              setInputText("");
              setReport(null);
            }}
            onLoadSample=${handleLoadSample}
            samples=${Engine.SAMPLE_ARTICLES}
          />

          ${isVerifying && html`<${UI.PipelineVisualizer} stage=${pipelineStage} />`}

          ${!isVerifying &&
          report &&
          html`<${UI.VerificationDashboard} report=${report} onOpenShare=${() => setShareOpen(true)} />`}

          <${UI.FeaturesAndArchitecture}
            history=${history}
            onSelectHistory=${(item) => {
              setReport(item);
              window.scrollTo({ top: 420, behavior: "smooth" });
            }}
          />
        </main>

        <${UI.Footer} />

        ${shareOpen &&
        html`
          <${UI.ShareReportModal}
            report=${report}
            onClose=${() => setShareOpen(false)}
            onNotify=${showToast}
          />
        `}

        ${settingsOpen &&
        html`
          <${UI.SettingsModal}
            isOpen=${settingsOpen}
            settings=${settings}
            onSave=${handleSaveSettings}
            onClose=${() => setSettingsOpen(false)}
          />
        `}

        ${toast && html`<div className="toast" role="status">${toast}</div>`}
      </div>
    `;
  }

  const rootEl = document.getElementById("root");
  if (rootEl && window.ReactDOM && window.React && window.htm) {
    ReactDOM.createRoot(rootEl).render(html`<${ProofLensApp} />`);
  }
})();
