import { useEffect, useMemo, useRef, useState } from 'react';
import { Brand, Empty, NavItem, NavLabel, SidebarShell, ThemeToggle, IApps, ISearch } from '@pipeville/ui';
import { navigate, Link } from '../router';
import { VIEWS } from '../views/registry';
import { GROUP_ORDER, PAGES } from './pages';
import { DocPageView } from './DocPage';
import { ViewPage, ViewsIndex } from './ViewPages';

export const VERSION = '0.1.0';

export function DocsApp({ path }: { path: string }) {
  const [palette, setPalette] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const [, section, slug] = path.split('/');
  let body: React.ReactNode;
  let title = 'Pipeville UI';
  if (section === 'docs') {
    const page = PAGES.find((p) => p.slug === (slug || 'getting-started'));
    body = page ? <DocPageView page={page} /> : <NotFound path={path} />;
    if (page) title = `${page.title} · Pipeville UI`;
  } else if (section === 'views' && !slug) {
    body = <ViewsIndex />;
    title = 'Views · Pipeville UI';
  } else if (section === 'views') {
    const v = VIEWS.find((x) => x.slug === slug);
    body = v ? <ViewPage key={v.slug} view={v} /> : <NotFound path={path} />;
    if (v) title = `${v.title} view · Pipeville UI`;
  } else {
    body = <NotFound path={path} />;
  }
  useEffect(() => { document.title = title; }, [title]);

  const groups = GROUP_ORDER.map((g) => ({ g, pages: PAGES.filter((p) => p.group === g) }));
  return (
    <>
      <SidebarShell
        label="Documentation"
        brand={<Brand tag="ui" small href="/" caret={false} />}
        onSearch={() => setPalette(true)}
        closeKey={path}
        nav={
          <div className="sb-nav">
            {groups.map(({ g, pages }) => (
              <div key={g} className="sb-nav-group">
                <NavLabel>{g}</NavLabel>
                {pages.map((p) => <NavItem key={p.slug} href={`/docs/${p.slug}`} active={path === `/docs/${p.slug}` || (p.slug === 'getting-started' && path === '/docs')}>{p.title}</NavItem>)}
              </div>
            ))}
            <div className="sb-nav-group">
              <NavLabel>Full views</NavLabel>
              <NavItem href="/views" icon={<IApps size={15} />} active={path === '/views'}>All views</NavItem>
              {VIEWS.map((v) => <NavItem key={v.slug} href={`/views/${v.slug}`} active={path === `/views/${v.slug}`}>{v.title}</NavItem>)}
            </div>
          </div>
        }
        footer={
          <>
            <div className="who"><div>@pipeville/ui</div><div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>v{VERSION} · MIT</div></div>
            <ThemeToggle compact />
          </>
        }
      >
        <div className="sb-main">{body}</div>
      </SidebarShell>
      {palette && <Palette onClose={() => setPalette(false)} />}
    </>
  );
}

function NotFound({ path }: { path: string }) {
  return (
    <div className="card">
      <Empty title="Page not found" action={<Link className="btn sm" href="/docs/getting-started">Getting started</Link>}>
        <span className="mono">{path}</span>
      </Empty>
    </div>
  );
}

interface Hit { href: string; label: string; sub: string }

/** ⌘K jump to any docs page or view. */
function Palette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const all: Hit[] = useMemo(() => [
    ...PAGES.map((p) => ({ href: `/docs/${p.slug}`, label: p.title, sub: p.group })),
    ...VIEWS.map((v) => ({ href: `/views/${v.slug}`, label: v.title, sub: `View · ${v.shell}` })),
  ], []);
  const t = q.trim().toLowerCase();
  const hits = (t ? all.filter((h) => h.label.toLowerCase().includes(t) || h.sub.toLowerCase().includes(t)) : all).slice(0, 14);
  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => { setSel(0); }, [q]);
  const go = (h?: Hit) => { if (h) { onClose(); navigate(h.href); } };
  return (
    <div className="dialog-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dialog wide" role="dialog" aria-modal="true" aria-label="Search the docs">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--divider)' }}>
          <ISearch size={16} style={{ color: 'var(--muted)' }} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to a component or view…" aria-label="Search"
            style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', font: 'inherit', fontSize: 15, color: 'var(--text)', height: 32 }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(hits.length - 1, s + 1)); }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              else if (e.key === 'Enter') go(hits[sel]);
            }} />
          <span className="mono faint" style={{ fontSize: 11 }}>esc</span>
        </div>
        <div className="palette-list" role="listbox" style={{ padding: 6 }}>
          {hits.map((h, i) => (
            <Link key={h.href} href={h.href} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={onClose}>
              <span className="grow trunc" style={{ fontWeight: 500 }}>{h.label}</span>
              <span className="mono faint" style={{ fontSize: 11 }}>{h.sub}</span>
            </Link>
          ))}
          {!hits.length && <div className="empty">No matches for <span className="mono">{q}</span></div>}
        </div>
      </div>
    </div>
  );
}
