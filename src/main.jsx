import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import config from '../wrapper.config.json';
import './style.css';

function App() {
  const [state, setState] = useState('checking');
  const [message, setMessage] = useState('Checking the product configuration…');

  useEffect(() => {
    const target = (config.startUrl || '').trim();
    const allowedOrigins = Array.isArray(config.allowedOrigins) ? config.allowedOrigins : [];

    if (!target) {
      setState('template');
      setMessage('No product website has been assigned to this wrapper yet.');
      return;
    }

    try {
      const parsed = new URL(target);
      const isAllowed = parsed.protocol === 'https:' &&
        !parsed.username && !parsed.password &&
        allowedOrigins.includes(parsed.origin);

      if (!isAllowed) {
        setState('blocked');
        setMessage('The configured website does not match an approved HTTPS origin. Navigation was stopped.');
        return;
      }

      setState('opening');
      setMessage(`Opening ${parsed.hostname} securely…`);
      window.location.replace(parsed.href);
    } catch {
      setState('blocked');
      setMessage('The configured website address is invalid. Navigation was stopped.');
    }
  }, []);

  const domains = config.allowedOrigins || [];

  return (
    <main className="shell">
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="HEW Wrapper home">
          <span className="brand-mark">H</span>
          <span><strong>HEW</strong><small>WRAPPER ENGINE</small></span>
        </a>
        <span className="version">ANDROID FOUNDATION <i>V1.0</i></span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="pulse" /> SHARED ANDROID ENGINE</div>
        <h1>One engine.<br /><span>Every HEW app.</span></h1>
        <p className="intro">A reusable, security-first Android shell for HEW products. Each product gets its own app identity and an explicitly approved website.</p>

        <div className={`status-card ${state}`}>
          <div className="status-icon">{state === 'blocked' ? '!' : state === 'opening' ? '↗' : state === 'template' ? '◇' : '·'}</div>
          <div className="status-copy">
            <strong>{state === 'blocked' ? 'Navigation blocked' : state === 'opening' ? 'Secure handoff' : state === 'template' ? 'Template ready' : 'Checking configuration'}</strong>
            <span>{message}</span>
          </div>
        </div>
      </section>

      <section className="grid">
        <article className="feature">
          <div className="feature-icon">01</div>
          <h2>HTTPS only</h2>
          <p>Product destinations must use encrypted HTTPS connections.</p>
        </article>
        <article className="feature">
          <div className="feature-icon">02</div>
          <h2>Origin allowlist</h2>
          <p>Only exact website origins configured for this build stay in the app WebView.</p>
        </article>
        <article className="feature">
          <div className="feature-icon">03</div>
          <h2>Minimal access</h2>
          <p>No broad device permissions or background services by default.</p>
        </article>
      </section>

      <section className="config-panel">
        <div className="panel-heading"><span>BUILD IDENTITY</span><b>{config.appName}</b></div>
        <div className="config-row"><span>Android package</span><code>{config.appId}</code></div>
        <div className="config-row"><span>Approved origins</span><b>{domains.length}</b></div>
        <div className="config-row"><span>Product website</span><b>{config.startUrl ? 'Configured' : 'Not configured'}</b></div>
      </section>

      <footer><span>HEW DIGITAL ENGINEERING</span><span>SECURE BY CONFIGURATION · NOT BY WARNING BYPASS</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
