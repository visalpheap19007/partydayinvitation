import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/**
 * Full-screen map viewer.
 * Starts with the WHOLE map fitted to the screen. Then:
 *  - pinch with two fingers to zoom in / out
 *  - drag with one finger to move around (when zoomed in)
 *  - double-tap (or double-click) to zoom in / back out
 *  - mouse wheel, or the + / − buttons, on desktop
 */
export default function MapViewer({ src, alt, hint, closeLabel, onClose }) {
  const box = useRef(null);
  const img = useRef(null);
  const tf = useRef({ x: 0, y: 0, s: 1 });
  const pts = useRef(new Map());
  const gesture = useRef(null);
  const lastTap = useRef({ t: 0, x: 0, y: 0 });
  const tapInfo = useRef({ ok: false, t: 0, x: 0, y: 0 });
  const MAX = 6;

  const apply = (t) => {
    const b = box.current, i = img.current;
    if (!b || !i) return;
    const s = Math.min(MAX, Math.max(1, t.s));
    // how far the zoomed image may move before its edge leaves the screen
    const maxX = Math.max(0, (i.offsetWidth * s - b.clientWidth) / 2);
    const maxY = Math.max(0, (i.offsetHeight * s - b.clientHeight) / 2);
    const x = Math.min(maxX, Math.max(-maxX, t.x));
    const y = Math.min(maxY, Math.max(-maxY, t.y));
    tf.current = { x, y, s };
    i.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  };

  // zoom to scale s2, keeping the point (cx, cy) – measured from the box centre – under the finger
  const zoomAt = (s2, cx, cy) => {
    const { x, y, s } = tf.current;
    const ns = Math.min(MAX, Math.max(1, s2));
    const k = ns / s;
    apply({ s: ns, x: cx - (cx - x) * k, y: cy - (cy - y) * k });
  };

  const centre = (e) => {
    const r = box.current.getBoundingClientRect();
    return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
  };

  const onDown = (e) => {
    if (e.isPrimary) pts.current.clear();                    // a new gesture starts: forget stale fingers
    box.current.setPointerCapture(e.pointerId);
    if (pts.current.size === 0) tapInfo.current = { ok: true, t: Date.now(), x: e.clientX, y: e.clientY };
    else tapInfo.current.ok = false;                         // second finger = not a tap
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesture.current = null;
  };

  const onMove = (e) => {
    const p = pts.current.get(e.pointerId);
    if (!p) return;
    const prev = { ...p };
    p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(e.clientX - tapInfo.current.x, e.clientY - tapInfo.current.y) > 10) tapInfo.current.ok = false;
    const list = [...pts.current.values()];
    const r = box.current.getBoundingClientRect();
    if (list.length >= 2) {
      const [a, b] = list;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2 - r.left - r.width / 2;
      const my = (a.y + b.y) / 2 - r.top - r.height / 2;
      const g = gesture.current;
      if (g && g.dist) {
        const dx = mx - g.mx, dy = my - g.my;
        const { x, y, s } = tf.current;
        apply({ s, x: x + dx, y: y + dy });                 // two-finger drag
        zoomAt(tf.current.s * (dist / g.dist), mx, my);       // pinch
      }
      gesture.current = { dist, mx, my };
    } else if (tf.current.s > 1) {                           // one finger: pan
      const { x, y, s } = tf.current;
      apply({ s, x: x + (e.clientX - prev.x), y: y + (e.clientY - prev.y) });
    }
  };

  const onUp = (e) => {
    pts.current.delete(e.pointerId);
    gesture.current = null;
    const ti = tapInfo.current;
    if (pts.current.size === 0 && ti.ok && e.type === "pointerup" && Date.now() - ti.t < 350) {
      // double-tap detection
      const now = Date.now(), lt = lastTap.current;
      const c = centre(e);
      if (now - lt.t < 320 && Math.hypot(c.x - lt.x, c.y - lt.y) < 30) {
        tf.current.s > 1.05 ? apply({ s: 1, x: 0, y: 0 }) : zoomAt(2.6, c.x, c.y);
        lastTap.current = { t: 0, x: 0, y: 0 };
      } else lastTap.current = { t: now, x: c.x, y: c.y };
    }
  };

  useEffect(() => {
    const b = box.current;
    const wheel = (e) => {                                   // desktop: wheel / trackpad pinch
      e.preventDefault();
      const c = centre(e);
      zoomAt(tf.current.s * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), c.x, c.y);
    };
    b.addEventListener("wheel", wheel, { passive: false });
    const resize = () => apply(tf.current);
    window.addEventListener("resize", resize);
    return () => { b.removeEventListener("wheel", wheel); window.removeEventListener("resize", resize); };
  }, []);

  return createPortal(
    <div className="mapview" role="dialog" aria-modal="true"
         onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button type="button" className="mapview-close" aria-label={closeLabel}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onClose}>✕</button>

      <div className="mapview-stage" ref={box}
           onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <img ref={img} src={src} alt={alt} draggable={false} />
      </div>

      <div className="mapview-bar">
        <button type="button" aria-label="Zoom out" onClick={() => zoomAt(tf.current.s / 1.6, 0, 0)}>−</button>
        <button type="button" aria-label="Fit" onClick={() => apply({ s: 1, x: 0, y: 0 })}>⤢</button>
        <button type="button" aria-label="Zoom in" onClick={() => zoomAt(tf.current.s * 1.6, 0, 0)}>+</button>
      </div>
      <p className="mapview-hint">{hint}</p>
    </div>,
    document.body
  );
}