import { useEffect, useRef } from 'react';
export default function Modal({ onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { const dialog = ref.current; if (!dialog) return; if (!dialog.open) dialog.showModal(); const close = () => onClose?.(); dialog.addEventListener('close', close); return () => dialog.removeEventListener('close', close); }, [onClose]);
  return <dialog ref={ref} className="portfolio-dialog" onClick={e => { if (e.target === ref.current) ref.current.close(); }}>{children}<button className="dialog-close" onClick={() => ref.current?.close()}>Close ✕</button></dialog>;
}
