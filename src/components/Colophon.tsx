import { useEffect, useRef, useState } from 'react';

const REPO = 'https://github.com/Zhreyu/zhreyu.github.io';

// Footer plus the llms.txt sheet. Cmd/Ctrl + . toggles the sheet from anywhere.
// Native <dialog> gives focus trapping, Esc and the backdrop. It opens with no animation on
// purpose: it is keyboard-triggered, and keyboard actions should feel instant.
export default function Colophon() {
  const sheet = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  function toggle() {
    const dialog = sheet.current!;
    if (dialog.open) return dialog.close();
    dialog.showModal();
    if (!text) {
      fetch('/llms.txt')
        .then((res) => (res.ok ? res.text() : Promise.reject()))
        .then(setText, () => setText('Could not load llms.txt. Try opening /llms.txt directly.'));
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === '.') {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (insecure context or denied permission). The text stays selectable.
    }
  }

  return (
    <footer className="colophon">
      Set in STIX Two Text. Built <time className="data">{__BUILD__.date}</time> from{' '}
      <a className="data" href={`${REPO}/commit/${__BUILD__.hash}`}>
        {__BUILD__.hash}
      </a>
      .{' '}
      <button type="button" className="linkish" onClick={toggle} title="Cmd/Ctrl + .">
        llms.txt
      </button>
      <dialog
        ref={sheet}
        className="sheet"
        aria-labelledby="llms-title"
        onClick={(e) => e.target === sheet.current && sheet.current.close()}
      >
        <header>
          <h2 id="llms-title">llms.txt</h2>
          <div>
            <button type="button" className="linkish" onClick={copy} disabled={!text}>
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" className="linkish" onClick={() => sheet.current?.close()}>
              Close
            </button>
          </div>
        </header>
        <pre>{text || 'Loading…'}</pre>
      </dialog>
    </footer>
  );
}
