"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import maplibregl, { type Map as MapLibreMap, Marker, Popup, NavigationControl } from "maplibre-gl";

type Park = { code: string; name: string; states: string; description: string; latitude: number; longitude: number; imageUrl: string | null; designation: string | null; websiteUrl: string | null };
const STORAGE_KEY = "wildtrails-visited-v1";
const styleUrl = process.env.NEXT_PUBLIC_MAP_STYLE_URL || "https://tiles.openfreemap.org/styles/liberty";
export default function NationalParksExplorer({ parks }: { parks: Park[] }) {
  const [query, setQuery] = useState(""); const [state, setState] = useState(""); const [status, setStatus] = useState("all");
  const [visited, setVisited] = useState<string[]>([]); const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string | null>(null); const [mobileList, setMobileList] = useState(false);
  const container = useRef<HTMLDivElement>(null); const map = useRef<MapLibreMap | null>(null);
  const markers = useRef<Marker[]>([]); const popup = useRef<Popup | null>(null);
  useEffect(() => { try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); if (Array.isArray(data)) setVisited(data.filter((x): x is string => typeof x === "string")); } catch { } setReady(true) }, []);
  const states = useMemo(() => Array.from(new Set(parks.flatMap(p => p.states.split(",").map(s => s.trim()).filter(Boolean)))).sort(), [parks]);
  const filtered = useMemo(() => parks.filter(p => (!query || `${p.name} ${p.states} ${p.description}`.toLowerCase().includes(query.toLowerCase())) && (!state || p.states.split(",").map(s => s.trim()).includes(state)) && (status === "all" || (status === "visited" ? visited.includes(p.code) : !visited.includes(p.code)))), [parks, query, state, status, visited]);
  const active = parks.find(p => p.code === selected);
  useEffect(() => {
    if (!container.current || map.current) return;
    const m = new maplibregl.Map({
  container: container.current,
  style: styleUrl,
  center: [-99, 39],
  zoom: 3.1,
  attributionControl: {},
});
    m.addControl(new NavigationControl({ showCompass: false }), "top-right"); map.current = m;
    return () => { popup.current?.remove(); markers.current.forEach(x => x.remove()); markers.current = []; m.remove(); map.current = null };
  }, []);
  useEffect(() => {
    const m = map.current; if (!m) return; popup.current?.remove(); markers.current.forEach(x => x.remove()); markers.current = [];
    for (const p of filtered) {
      const el = document.createElement("button"); el.type = "button"; el.className = "explorer-pin"; el.setAttribute("aria-label", `Select ${p.name}`); el.title = p.name; el.textContent = visited.includes(p.code) ? "✓" : "▲";
      el.addEventListener("click", () => setSelected(p.code)); markers.current.push(new Marker({ element: el }).setLngLat([p.longitude, p.latitude]).addTo(m));
    }
  }, [filtered, visited]);
  useEffect(() => {
    const m = map.current; if (!m || !active) return; popup.current?.remove(); m.flyTo({ center: [active.longitude, active.latitude], zoom: Math.max(m.getZoom(), 5), essential: true });
    const node = document.createElement("div"); node.className = "explorer-popup"; const title = document.createElement("strong"); title.textContent = active.name; const subtitle = document.createElement("span"); subtitle.textContent = active.states; const link = document.createElement("a"); link.href = `/parks/${encodeURIComponent(active.code)}`; link.textContent = "View park details →"; node.append(title, subtitle, link);
    popup.current = new Popup({ offset: 22, closeOnClick: false }).setLngLat([active.longitude, active.latitude]).setDOMContent(node).addTo(m);
  }, [selected, active]);
  function toggleVisited(code: string) { const next = visited.includes(code) ? visited.filter(x => x !== code) : [...visited, code]; setVisited(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); }
  return <main className="explorer-shell">
    <aside className={`explorer-sidebar ${mobileList ? "mobile-open" : ""}`} aria-label="National parks explorer">
      <div className="explorer-head"><span className="explorer-kicker">THE NATIONAL PARKS PASSPORT</span><h1>Explore the wild.</h1><p>Find your next adventure across America's designated national parks.</p></div>
      <div className="explorer-filters"><label htmlFor="park-search">Search parks</label><input id="park-search" type="search" placeholder="Park, state, or keyword…" value={query} onChange={e => setQuery(e.target.value)} />
        <label htmlFor="state-filter">State or territory</label><select id="state-filter" value={state} onChange={e => setState(e.target.value)}><option value="">All locations</option>{states.map(s => <option key={s} value={s}>{s}</option>)}</select>
        <div className="explorer-tabs" role="group" aria-label="Visited filter">{([['all', 'All'], ['visited', 'Visited'], ['unvisited', 'Not visited']] as const).map(([value, label]) => <button type="button" key={value} className={status === value ? 'active' : ''} aria-pressed={status === value} onClick={() => setStatus(value)}>{label}</button>)}</div>
      </div>
      <div className="explorer-stats"><div><strong>{ready ? visited.filter(c => parks.some(p => p.code === c)).length : '—'}</strong><span>Visited</span></div><div><strong>{parks.length}</strong><span>Parks on map</span></div><div><strong>{filtered.length}</strong><span>Matches</span></div></div>
      <div className="explorer-list" aria-live="polite">{filtered.length === 0 ? <p className="explorer-empty">No matching parks. Try another search or filter.</p> : filtered.map(p => <article className={`explorer-card ${selected === p.code ? 'selected' : ''}`} key={p.code}>
        <button className="explorer-card-main" type="button" onClick={() => { setSelected(p.code); setMobileList(false) }} aria-label={`Locate ${p.name} on map`}>
          {p.imageUrl ? <img src={p.imageUrl} alt="" loading="lazy" /> : <div className="explorer-image-placeholder">▲</div>}
          <span className="explorer-card-copy"><strong>{p.name}</strong><small>{p.states}</small><span className="explorer-card-description">{p.description.slice(0, 95)}{p.description.length > 95 ? '…' : ''}</span></span>
        </button><div className="explorer-card-actions"><button type="button" aria-pressed={visited.includes(p.code)} onClick={() => toggleVisited(p.code)}>{visited.includes(p.code) ? '✓ Visited' : '+ Mark visited'}</button><Link href={`/parks/${encodeURIComponent(p.code)}`}>Details →</Link></div>
      </article>)}</div>
      <p className="explorer-footnote">Visited parks are saved only in this browser. Sign in for account-based favorites and trip planning.</p>
    </aside>
    <section className="explorer-map-panel" aria-label="Map of US national parks"><div ref={container} className="explorer-map" /><div className="explorer-map-badge">▲ {filtered.length} parks shown</div>
      <button className="explorer-mobile-toggle" onClick={() => setMobileList(v => !v)}>{mobileList ? 'Show map' : '☰ Browse parks'}</button>
      {active && <div className="explorer-selected"><button className="explorer-close" aria-label="Close selected park" onClick={() => setSelected(null)}>×</button><strong>{active.name}</strong><span>{active.states}</span><div><Link href={`/parks/${encodeURIComponent(active.code)}`}>Park details</Link><button onClick={() => toggleVisited(active.code)}>{visited.includes(active.code) ? '✓ Visited' : 'Mark visited'}</button></div></div>}
    </section>
  </main>;
}
