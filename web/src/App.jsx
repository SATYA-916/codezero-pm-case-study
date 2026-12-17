import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import pmData from '../../data/pmData.json';

function impactPill(impact) {
  if (impact === 'Breaking') return 'pill-breaking';
  if (impact === 'Needs Sync') return 'pill-sync';
  return 'pill-safe';
}

const ARCHITECTURE_STEPS = [
  '1. Dev edits route or Mongoose schema',
  '2. PR Reviewer / Git Tree triggers Guard',
  '3. Local web-tree-sitter AST diff vs HEAD',
  '4. Query sql.js + Org Graph callers',
  '5. Classify Breaking / Sync / Safe & stage Tasks',
];

export default function App() {
  const [tab, setTab] = useState('prototype');
  const [horizonFilter, setHorizonFilter] = useState('All');
  const [scenarioId, setScenarioId] = useState(pmData.prototypeScenarios[0].id);
  const [includeOfflineFallback, setIncludeOfflineFallback] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(false);

  const filteredOpps = useMemo(() => {
    if (horizonFilter === 'All') return pmData.opportunities;
    return pmData.opportunities.filter((o) => o.horizon.startsWith(horizonFilter));
  }, [horizonFilter]);

  const activeScenario = useMemo(
    () =>
      pmData.prototypeScenarios.find((s) => s.id === scenarioId) ||
      pmData.prototypeScenarios[0],
    [scenarioId]
  );

  const visibleConsumers = useMemo(() => {
    if (!includeOfflineFallback) return activeScenario.consumers;
    return activeScenario.consumers.filter((c) => c.scope === 'Local checkout');
  }, [activeScenario, includeOfflineFallback]);

  return (
    <div className="shell">
      <header className="header">
        <div className="brand">
          <div className="mark">PM</div>
          <div>
            <h1>CodeZero Product Management Case Study &amp; Prototype</h1>
            <p>
              Product Management Intern Deliverable · <span className="mono">frigga.code0@2.3.4</span> · Satya Sampath
            </p>
          </div>
        </div>
      </header>

      <div className="tabs" role="tablist">
        <button
          type="button"
          className={`tab ${tab === 'prototype' ? 'active' : ''}`}
          onClick={() => setTab('prototype')}
        >
          Interactive Contract Guard Prototype
        </button>
        <button
          type="button"
          className={`tab ${tab === 'opportunities' ? 'active' : ''}`}
          onClick={() => setTab('opportunities')}
        >
          12 Prioritized Opportunities
        </button>
        <button
          type="button"
          className={`tab ${tab === 'prd' ? 'active' : ''}`}
          onClick={() => setTab('prd')}
        >
          Full PRD &amp; Top 3 Proposals
        </button>
        <button
          type="button"
          className={`tab ${tab === 'teardown' ? 'active' : ''}`}
          onClick={() => setTab('teardown')}
        >
          Product Teardown &amp; Exploration
        </button>
      </div>

      {tab === 'prototype' && (
        <div className="panel">
          <div className="panel-head">
            <h2>Clickable Prototype — OPP-01: Blast-Radius &amp; Cross-Repo Contract Guard</h2>
            <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <input
                type="checkbox"
                checked={includeOfflineFallback}
                onChange={(e) => setIncludeOfflineFallback(e.target.checked)}
              />
              Simulate Offline Mode (local sql.js only)
            </label>
          </div>
          <div className="panel-body">
            <div className="proto-shell">
              <aside className="proto-sidebar">
                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                  Select Working-Tree Change
                </div>
                {pmData.prototypeScenarios.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    className={`scenario-btn ${sc.id === activeScenario.id ? 'active' : ''}`}
                    onClick={() => {
                      setScenarioId(sc.id);
                      setGeneratedPlan(false);
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                      <strong style={{ fontSize: '13px' }}>{sc.label}</strong>
                    </div>
                    <div style={{ marginTop: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="mono">{sc.file.split('/').pop()}</span>
                      <span className={`pill ${impactPill(sc.severity)}`}>{sc.severity}</span>
                    </div>
                  </button>
                ))}

                <div style={{ marginTop: '14px', fontSize: '12px', color: 'var(--ink-muted)' }}>
                  Simulates CodeZero comparing local <span className="mono">web-tree-sitter</span> AST changes against indexed callers before commit.
                </div>
              </aside>

              <main className="proto-main">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <span className="mono">{activeScenario.file}</span>{' '}
                    <span className={`pill ${impactPill(activeScenario.severity)}`}>
                      {activeScenario.severity}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setGeneratedPlan(true)}
                  >
                    <Sparkles size={14} /> Create Cross-Repo Sync Plan (Planned)
                  </button>
                </div>

                <div className="code-diff">{activeScenario.diffSnippet}</div>

                {includeOfflineFallback && (
                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: 'var(--warn-bg)',
                      color: 'var(--warn)',
                      fontSize: '12px',
                      marginBottom: '12px',
                    }}
                  >
                    Org graph offline — showing local repository callers from <span className="mono">sql.js</span> cache only.
                  </div>
                )}

                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                  Impacted Consumers ({visibleConsumers.length})
                </div>

                {visibleConsumers.map((consumer) => (
                  <div className="caller-card" key={`${consumer.repo}-${consumer.path}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                      <div>
                        <span className="mono">{consumer.repo}</span>{' '}
                        <strong style={{ fontSize: '13px' }}>{consumer.path}</strong>
                      </div>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <span className="mono">{consumer.kind}</span>
                        <span className={`pill ${impactPill(consumer.impact)}`}>{consumer.impact}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: '12.5px', color: 'var(--ink-muted)', marginTop: '5px' }}>
                      {consumer.reason}
                    </div>
                  </div>
                ))}

                {generatedPlan && (
                  <div
                    style={{
                      marginTop: '14px',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--ok-bg)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--ok)' }}>
                      <CheckCircle2 size={16} /> Sync Plan Staged in CodeZero Tasks (Planned Mode — No Files Modified)
                    </div>
                    <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '13px' }}>
                      {activeScenario.planTasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </main>
            </div>
          </div>
        </div>
      )}

      {tab === 'opportunities' && (
        <div className="panel">
          <div className="panel-head">
            <h2>Impact vs. Effort Matrix (12 Opportunities)</h2>
            <select
              value={horizonFilter}
              onChange={(e) => setHorizonFilter(e.target.value)}
              style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid var(--border-strong)' }}
            >
              <option value="All">All Horizons</option>
              <option value="Now">Now</option>
              <option value="Next">Next</option>
              <option value="Later">Later</option>
            </select>
          </div>
          <div className="panel-body">
            <svg viewBox="0 0 640 240" style={{ width: '100%', maxWidth: '720px', display: 'block', margin: '0 auto 18px', background: '#faf9f5', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <line x1="60" y1="205" x2="610" y2="205" stroke="#cfc9bc" />
              <line x1="60" y1="20" x2="60" y2="205" stroke="#cfc9bc" />
              <text x="320" y="230" textAnchor="middle" fontSize="11" fill="#5f5b52">
                Engineering Effort (1 = Low, 10 = High)
              </text>
              <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#5f5b52" transform="rotate(-90 18 115)">
                User Impact
              </text>
              {filteredOpps.map((opp) => {
                const cx = 60 + (opp.effort / 10) * 530;
                const cy = 205 - (opp.impact / 10) * 175;
                const isTop3 = opp.rank <= 3;
                return (
                  <g key={opp.id}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isTop3 ? 9 : 6}
                      fill={isTop3 ? '#1d4ed8' : '#5f5b52'}
                      opacity={0.88}
                    />
                    <text x={cx + 11} y={cy + 4} fontSize="10" fill="#1c1b18">
                      {opp.id}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Opportunity</th>
                    <th>Target Persona</th>
                    <th>Impact / Effort</th>
                    <th>Priority</th>
                    <th>Horizon</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOpps.map((opp) => (
                    <tr key={opp.id}>
                      <td>
                        <span className="mono">#{opp.rank}</span>
                      </td>
                      <td>
                        <strong>{opp.title}</strong>
                        <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>{opp.problem}</div>
                      </td>
                      <td>{opp.persona}</td>
                      <td>
                        <span className="mono">
                          {opp.impact} / {opp.effort}
                        </span>
                      </td>
                      <td>
                        <strong>{opp.priorityScore}</strong>
                      </td>
                      <td>
                        <span className={`pill ${opp.horizon.startsWith('Now') ? 'pill-now' : 'pill-safe'}`}>
                          {opp.horizon}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'prd' && (
        <>
          <div className="panel">
            <div className="panel-head">
              <h2>User Journey &amp; System Architecture Flow</h2>
              <span className="pill pill-now">OPP-01 Selected PRD</span>
            </div>
            <div className="panel-body">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                {ARCHITECTURE_STEPS.map((step, idx) => (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className="caller-card" style={{ marginBottom: 0, fontSize: '12.5px', fontWeight: 600 }}>
                      {step}
                    </div>
                    {idx < ARCHITECTURE_STEPS.length - 1 && <ArrowRight size={15} color="#8a8478" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="panel">
              <div className="panel-head">
                <h2>PRD — Blast-Radius &amp; Cross-Repo Contract Guard</h2>
              </div>
              <div className="panel-body">
                <p>
                  <strong>Problem:</strong> Modifying shared routes or Mongoose/SQL fields silently breaks downstream React views or sibling org services until CI fails.
                </p>
                <p>
                  <strong>Functional Requirements:</strong>
                </p>
                <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--ink-muted)' }}>
                  <li><strong>FR-1:</strong> Local <span className="mono">web-tree-sitter</span> AST signature diff vs HEAD.</li>
                  <li><strong>FR-2:</strong> Query local <span className="mono">sql.js</span> + Frigga Org Graph for cross-repo callers.</li>
                  <li><strong>FR-3:</strong> Classify callers as <span className="pill pill-breaking">Breaking</span>, <span className="pill pill-sync">Needs Sync</span>, or <span className="pill pill-safe">Safe</span>.</li>
                  <li><strong>FR-4/5:</strong> Interactive consumer drawer + one-click <span className="mono">Planned</span> sync plan in Tasks.</li>
                </ul>
                <p>
                  <strong>Non-Functional:</strong> Zero raw source upload (NFR-1), &lt;2.5s scan latency (NFR-2), offline <span className="mono">sql.js</span> fallback (NFR-3).
                </p>
                <p>
                  <strong>4-Week Milestones:</strong> W1 AST diff &rarr; W2 Org graph query &rarr; W3 PR Reviewer drawer &rarr; W4 Tasks bridge &amp; beta telemetry.
                </p>
                <p style={{ marginBottom: 0 }}>
                  <strong>Target KPIs:</strong> &ge;35% PR Reviewer adoption, &ge;25% Breaking-to-Sync-Plan conversion, &lt;2% false positives.
                </p>
              </div>
            </div>

            <div className="panel">
              <div className="panel-head">
                <h2>Top 3 Feature Proposals</h2>
              </div>
              <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="caller-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>1. Blast-Radius &amp; Cross-Repo Contract Guard</strong>
                    <span className="mono">Score 95</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--ink-muted)' }}>
                    Turns CodeZero&apos;s passive Code Graph into a pre-commit safety net inside PR Reviewer &amp; Git Tree.
                  </p>
                </div>
                <div className="caller-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>2. Windows &amp; CLI Pre-Flight Doctor</strong>
                    <span className="mono">Score 92</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--ink-muted)' }}>
                    Detects Windows <span className="mono">.cmd</span> wrapper issues for <span className="mono">claude</span> / <span className="mono">copilot</span> and resolves native <span className="mono">.exe</span> paths automatically.
                  </p>
                </div>
                <div className="caller-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>3. Plan Command Risk Classifier &amp; Dry-Run</strong>
                    <span className="mono">Score 86</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--ink-muted)' }}>
                    Labels allowed plan commands as Read-Only, Mutating, or Destructive before plan approval.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'teardown' && (
        <div className="grid-2">
          <div className="panel">
            <div className="panel-head">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Layers size={16} /> Core Strengths &amp; Verified Manifest Facts
              </h2>
            </div>
            <div className="panel-body">
              <ul style={{ paddingLeft: '18px', fontSize: '13.5px', color: 'var(--ink-muted)' }}>
                <li><strong>Local-First Structural Indexing:</strong> Tree-sitter parses code locally; raw files never leave the developer&apos;s machine.</li>
                <li><strong>Execution Mode Trust Boundaries:</strong> Explicit separation between <span className="mono">Planned</span> (read-only) and <span className="mono">Coffee</span> (no commits/pushes).</li>
                <li><strong>Flexible Provider Model:</strong> Works with free OpenRouter accounts or existing <span className="mono">claude</span>, <span className="mono">codex</span>, <span className="mono">copilot</span>, and <span className="mono">cursor-agent</span> CLIs.</li>
                <li><strong>Built-In Specialist Team:</strong> 5 focused read-only subagents prevent monolithic prompt drift.</li>
              </ul>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldAlert size={16} /> Key Friction Points Identified
              </h2>
            </div>
            <div className="panel-body">
              <ul style={{ paddingLeft: '18px', fontSize: '13.5px', color: 'var(--ink-muted)' }}>
                <li><strong>Windows CLI Wrapper Trap:</strong> Global npm <span className="mono">.cmd</span> shims break SDK spawn without manual <span className="mono">code0.providerPaths</span> overrides.</li>
                <li><strong>Passive Cross-Repo Graph:</strong> Developers must manually check Code Graph instead of receiving automatic edit-time contract alerts.</li>
                <li><strong>Collapsed Settings &amp; Usage:</strong> Both sidebar panels start collapsed, hiding OpenRouter setup and token telemetry.</li>
                <li><strong>Unclassified Plan Commands:</strong> Approval cards mix safe tests and mutating shell commands without risk tags.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
