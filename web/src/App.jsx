import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, FileCode2, GitBranch, Layers, MessageSquare, Network, ShieldAlert, Sparkles, Target } from 'lucide-react';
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
  const [protoView, setProtoView] = useState('diff');
  const [horizonFilter, setHorizonFilter] = useState('All');
  const [selectedOppId, setSelectedOppId] = useState(pmData.opportunities[0].id);
  const [scenarioId, setScenarioId] = useState(pmData.prototypeScenarios[0].id);
  const [selectedConsumerPath, setSelectedConsumerPath] = useState(pmData.prototypeScenarios[0].consumers[0].path);
  const [includeOfflineFallback, setIncludeOfflineFallback] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(false);
  const [teamSize, setTeamSize] = useState(18);
  const [crossRepoPrs, setCrossRepoPrs] = useState(24);
  const [debugHours, setDebugHours] = useState(3.5);

  const estimatedBreakagesPrevented = Math.round(crossRepoPrs * 13 * 0.14 * 0.65);
  const estimatedHoursSaved = Math.round(estimatedBreakagesPrevented * debugHours);

  const filteredOpps = useMemo(() => {
    if (horizonFilter === 'All') return pmData.opportunities;
    return pmData.opportunities.filter((o) => o.horizon.startsWith(horizonFilter));
  }, [horizonFilter]);

  const selectedOpp = useMemo(
    () => filteredOpps.find((o) => o.id === selectedOppId) || filteredOpps[0],
    [filteredOpps, selectedOppId]
  );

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

  const activeConsumer = useMemo(
    () =>
      visibleConsumers.find((c) => c.path === selectedConsumerPath) ||
      visibleConsumers[0] ||
      null,
    [visibleConsumers, selectedConsumerPath]
  );

  return (
    <>
      <header className="nav-banner">
        <div className="nav-inner">
          <div className="brand">
            <div className="mark">PM</div>
            <div>
              <h1>CodeZero Product Strategy &amp; Interactive Prototype</h1>
              <p>
                Product Management Intern Case Study · <span className="mono" style={{ background: '#27272a', color: '#fcd34d', borderColor: '#3f3f46' }}>frigga.code0@2.3.4</span> · Satya Sampath
              </p>
            </div>
          </div>
          <span className="pill pill-now">North Star: Zero Silent Cross-Repo Breakages</span>
        </div>
      </header>

      <div className="shell">
        <div className="panel" style={{ marginBottom: '18px', borderLeft: '4px solid #d97706' }}>
          <div className="panel-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ maxWidth: '760px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#b45309', marginBottom: '4px' }}>
                15-Second Executive TL;DR
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>
                CodeZero already builds a cross-repo structural graph locally via <span className="mono">web-tree-sitter</span>, but that graph stays passive until a developer manually opens it. Turning it into an edit-time <strong>Cross-Repo Contract Guard</strong> inside <span className="mono">PR Reviewer</span> &amp; <span className="mono">Git Tree</span> prevents silent breaking changes before merge.
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a className="btn" href="https://github.com/SATYA-916/codezero-pm-case-study/blob/main/docs/04-prd-blast-radius-contract-guard.md" target="_blank" rel="noreferrer">
                Full PRD (GitHub)
              </a>
              <a className="btn" href="https://shipgate-release-tracker.vercel.app/" target="_blank" rel="noreferrer">
                Target Repo App
              </a>
            </div>
          </div>
        </div>

        <section className="kpi-grid">
          <div className="kpi">
            <div className="kpi-label">Product Opportunities</div>
            <div className="kpi-val">{pmData.opportunities.length}</div>
            <div className="kpi-sub">Scored by Impact &times; Reach / Effort</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Deep-Dive Proposals</div>
            <div className="kpi-val">3</div>
            <div className="kpi-sub">Contract Guard, Windows Doctor, Risk Tags</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Selected PRD Target</div>
            <div className="kpi-val">OPP-01</div>
            <div className="kpi-sub">Score 95 · 4-week phased rollout</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">30-Day Success Goal</div>
            <div className="kpi-val">&ge; 35%</div>
            <div className="kpi-sub">PR Reviewer / Git Tree adoption</div>
          </div>
        </section>

        <div className="tabs" role="tablist">
          <button
            type="button"
            className={`tab ${tab === 'prototype' ? 'active' : ''}`}
            onClick={() => setTab('prototype')}
          >
            IDE Wireframe Prototype
          </button>
          <button
            type="button"
            className={`tab ${tab === 'opportunities' ? 'active' : ''}`}
            onClick={() => setTab('opportunities')}
          >
            12 Opportunities Matrix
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
            Product Teardown
          </button>
        </div>

        {tab === 'prototype' && (
          <div className="panel">
            <div className="panel-head">
              <h2>Interactive CodeZero IDE Simulator — OPP-01: Cross-Repo Contract Guard</h2>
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
              <div className="ide-frame">
                <div className="ide-activity" aria-hidden="true">
                  <div className="ide-activity-icon"><FileCode2 size={17} /></div>
                  <div className="ide-activity-icon"><GitBranch size={17} /></div>
                  <div className="ide-activity-icon"><MessageSquare size={17} /></div>
                  <div className="ide-activity-icon active"><Network size={17} /></div>
                </div>

                <aside className="ide-sidebar">
                  <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#a1a1aa', marginBottom: '10px', letterSpacing: '0.05em' }}>
                    CodeZero · Contract Guard
                  </div>
                  {pmData.prototypeScenarios.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      className={`scenario-btn ${sc.id === activeScenario.id ? 'active' : ''}`}
                      onClick={() => {
                        setScenarioId(sc.id);
                        setSelectedConsumerPath(sc.consumers[0]?.path || '');
                        setGeneratedPlan(false);
                      }}
                    >
                      <strong style={{ fontSize: '12.5px', display: 'block' }}>{sc.label}</strong>
                      <div style={{ marginTop: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="mono" style={{ background: '#18181b', color: '#d4d4d8', borderColor: '#3f3f46' }}>
                          {sc.file.split('/').pop()}
                        </span>
                        <span className={`pill ${impactPill(sc.severity)}`}>{sc.severity}</span>
                      </div>
                    </button>
                  ))}

                  <div style={{ marginTop: '14px', fontSize: '12px', color: '#a1a1aa', lineHeight: 1.5 }}>
                    Compares working-tree <span className="mono" style={{ background: '#18181b', color: '#fcd34d', borderColor: '#3f3f46' }}>web-tree-sitter</span> AST against indexed org callers in &lt;2.5s without uploading source code.
                  </div>
                </aside>

                <main className="ide-main">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span className="mono" style={{ background: '#27272a', color: '#f4f4f5', borderColor: '#3f3f46' }}>
                        {activeScenario.file}
                      </span>
                      <span className={`pill ${impactPill(activeScenario.severity)}`}>
                        {activeScenario.severity}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn"
                        style={{ background: protoView === 'diff' ? '#3f3f46' : '#27272a', color: '#f4f4f5', borderColor: '#52525b', padding: '6px 11px', fontSize: '12px' }}
                        onClick={() => setProtoView('diff')}
                      >
                        Contract Diff
                      </button>
                      <button
                        type="button"
                        className="btn"
                        style={{ background: protoView === 'graph' ? '#3f3f46' : '#27272a', color: '#f4f4f5', borderColor: '#52525b', padding: '6px 11px', fontSize: '12px' }}
                        onClick={() => setProtoView('graph')}
                      >
                        Blast-Radius Graph
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setGeneratedPlan(true)}
                      >
                        <Sparkles size={14} /> Create Sync Plan (Planned)
                      </button>
                    </div>
                  </div>

                  {protoView === 'diff' ? (
                    <div className="code-diff">{activeScenario.diffSnippet}</div>
                  ) : (
                    <svg viewBox="0 0 640 210" style={{ width: '100%', background: '#141416', border: '1px solid #27272a', borderRadius: '8px', margin: '12px 0 16px' }}>
                      <rect x="20" y="75" width="165" height="52" rx="8" fill="#27272a" stroke="#f59e0b" strokeWidth="2" />
                      <text x="102" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fcd34d">
                        {activeScenario.file.split('/').pop()}
                      </text>
                      <text x="102" y="114" textAnchor="middle" fontSize="9.5" fill="#a1a1aa">
                        Modified Contract
                      </text>
                      {visibleConsumers.map((consumer, idx) => {
                        const y = 24 + idx * (170 / Math.max(visibleConsumers.length, 1));
                        const strokeColor = consumer.impact === 'Breaking' ? '#fb7185' : consumer.impact === 'Needs Sync' ? '#fbbf24' : '#34d399';
                        return (
                          <g
                            key={`${consumer.repo}-${consumer.path}`}
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedConsumerPath(consumer.path)}
                          >
                            <line
                              x1="185"
                              y1="101"
                              x2="320"
                              y2={y + 15}
                              stroke={strokeColor}
                              strokeWidth={activeConsumer?.path === consumer.path ? '3' : '1.6'}
                              strokeDasharray={consumer.scope.includes('uncloned') ? '5,4' : undefined}
                            />
                            <rect
                              x="320"
                              y={y}
                              width="300"
                              height="30"
                              rx="6"
                              fill={activeConsumer?.path === consumer.path ? '#3f3f46' : '#27272a'}
                              stroke={strokeColor}
                              strokeWidth={activeConsumer?.path === consumer.path ? '2.2' : '1.2'}
                            />
                            <text x="332" y={y + 19} fontSize="10.5" fill="#f4f4f5">
                              {consumer.repo === 'deploy-metrics-cli' ? '[org] ' : ''}{consumer.path} ({consumer.impact})
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  )}

                  {activeConsumer && (
                    <div style={{ marginBottom: '14px', padding: '12px', borderRadius: '8px', border: '1px solid #3f3f46', background: '#141416' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '6px' }}>
                        <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#fcd34d' }}>
                          CodeZero Index Preview ({activeConsumer.scope}): {activeConsumer.repo}/{activeConsumer.path}
                        </span>
                        <span className={`pill ${impactPill(activeConsumer.impact)}`}>{activeConsumer.impact}</span>
                      </div>
                      <pre style={{ margin: 0, fontFamily: 'var(--mono)', fontSize: '11.5px', color: '#e4e4e7', overflowX: 'auto' }}>
                        {activeConsumer.codePreview}
                      </pre>
                    </div>
                  )}

                  {includeOfflineFallback && (
                    <div
                      style={{
                        padding: '9px 12px',
                        borderRadius: '8px',
                        background: 'rgba(245, 158, 11, 0.14)',
                        border: '1px solid rgba(245, 158, 11, 0.35)',
                        color: '#fcd34d',
                        fontSize: '12px',
                        marginBottom: '12px',
                      }}
                    >
                      Org graph offline — showing local repository callers from <span className="mono" style={{ background: '#18181b', color: '#fcd34d', borderColor: '#3f3f46' }}>sql.js</span> cache only.
                    </div>
                  )}

                  <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#a1a1aa', marginBottom: '8px', letterSpacing: '0.05em' }}>
                    Impacted Consumers ({visibleConsumers.length}) — Click any row or graph node to inspect source
                  </div>

                  {visibleConsumers.map((consumer) => (
                    <div
                      className="ide-caller"
                      key={`${consumer.repo}-${consumer.path}`}
                      onClick={() => setSelectedConsumerPath(consumer.path)}
                      style={{
                        cursor: 'pointer',
                        borderColor: activeConsumer?.path === consumer.path ? '#f59e0b' : '#3f3f46',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                        <div>
                          <span className="mono" style={{ background: '#18181b', color: '#93c5fd', borderColor: '#3f3f46' }}>
                            {consumer.repo}
                          </span>{' '}
                          <strong style={{ fontSize: '13px', color: '#fafafa' }}>{consumer.path}</strong>
                        </div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <span className="mono" style={{ background: '#18181b', color: '#d4d4d8', borderColor: '#3f3f46' }}>
                            {consumer.kind}
                          </span>
                          <span className={`pill ${impactPill(consumer.impact)}`}>{consumer.impact}</span>
                        </div>
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#a1a1aa', marginTop: '5px' }}>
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
                        border: '1px solid rgba(16, 185, 129, 0.45)',
                        background: 'rgba(16, 185, 129, 0.12)',
                        color: '#d1fae5',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#6ee7b7' }}>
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
              <h2>Interactive Impact vs. Effort Matrix (12 Prioritized Opportunities)</h2>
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
              <div className="grid-2" style={{ alignItems: 'center', marginBottom: '18px' }}>
                <svg viewBox="0 0 640 250" style={{ width: '100%', background: '#faf8f5', border: '1px solid var(--border)', borderRadius: '10px' }}>
                  <rect x="60" y="20" width="275" height="92" fill="#ecfdf5" opacity="0.55" />
                  <text x="72" y="38" fontSize="10" fontWeight="700" fill="#047857">QUICK WINS / HIGH ROI</text>
                  <line x1="60" y1="208" x2="610" y2="208" stroke="#d4cdc0" />
                  <line x1="60" y1="20" x2="60" y2="208" stroke="#d4cdc0" />
                  <text x="335" y="234" textAnchor="middle" fontSize="11" fill="#52525b">
                    Engineering Effort (1 = Low, 10 = High)
                  </text>
                  <text x="18" y="115" textAnchor="middle" fontSize="11" fill="#52525b" transform="rotate(-90 18 115)">
                    User Impact
                  </text>
                  {filteredOpps.map((opp) => {
                    const cx = 60 + (opp.effort / 10) * 530;
                    const cy = 208 - (opp.impact / 10) * 175;
                    const active = opp.id === selectedOpp?.id;
                    return (
                      <g
                        key={opp.id}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedOppId(opp.id)}
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={active ? 10 : opp.rank <= 3 ? 8 : 6}
                          fill={active ? '#d97706' : opp.rank <= 3 ? '#047857' : '#52525b'}
                          stroke={active ? '#18181b' : 'none'}
                          strokeWidth="2"
                        />
                        <text x={cx + 12} y={cy + 4} fontSize="10" fontWeight={active ? '700' : '400'} fill="#18181b">
                          {opp.id}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {selectedOpp && (
                  <div className="caller-card" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span className="mono">{selectedOpp.id} · Rank #{selectedOpp.rank}</span>
                      <span className="pill pill-now">{selectedOpp.horizon}</span>
                    </div>
                    <h3 style={{ margin: '0 0 6px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Target size={16} color="#d97706" /> {selectedOpp.title}
                    </h3>
                    <p style={{ margin: '0 0 10px', fontSize: '13.5px', color: 'var(--ink-muted)' }}>
                      {selectedOpp.problem}
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', fontSize: '12px' }}>
                      <span className="mono">Persona: {selectedOpp.persona}</span>
                      <span className="mono">Impact: {selectedOpp.impact}/10</span>
                      <span className="mono">Effort: {selectedOpp.effort}/10</span>
                      <span className="mono">Score: {selectedOpp.priorityScore}</span>
                    </div>
                  </div>
                )}
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Opportunity</th>
                      <th>Target Persona</th>
                      <th>Impact / Effort</th>
                      <th>Score</th>
                      <th>Horizon</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOpps.map((opp) => (
                      <tr
                        key={opp.id}
                        className={`opp-row ${opp.id === selectedOpp?.id ? 'selected' : ''}`}
                        onClick={() => setSelectedOppId(opp.id)}
                      >
                        <td><span className="mono">#{opp.rank}</span></td>
                        <td>
                          <strong>{opp.title}</strong>
                          <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>{opp.problem}</div>
                        </td>
                        <td>{opp.persona}</td>
                        <td><span className="mono">{opp.impact} / {opp.effort}</span></td>
                        <td><strong>{opp.priorityScore}</strong></td>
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
                      {idx < ARCHITECTURE_STEPS.length - 1 && <ArrowRight size={15} color="#71717a" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="panel-head">
                <h2>Quarterly ROI &amp; Regression Prevention Simulator (OPP-01)</h2>
                <span className="mono">Interactive Product Model</span>
              </div>
              <div className="panel-body">
                <div className="grid-2" style={{ alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <label style={{ fontSize: '13px', fontWeight: 600 }}>
                      Engineering Team Size: <span className="mono">{teamSize} devs</span>
                      <input type="range" min="5" max="100" value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))} style={{ width: '100%' }} />
                    </label>
                    <label style={{ fontSize: '13px', fontWeight: 600 }}>
                      Cross-Repo PRs / Week: <span className="mono">{crossRepoPrs} PRs</span>
                      <input type="range" min="5" max="120" value={crossRepoPrs} onChange={(e) => setCrossRepoPrs(Number(e.target.value))} style={{ width: '100%' }} />
                    </label>
                    <label style={{ fontSize: '13px', fontWeight: 600 }}>
                      Avg. Breakage Triage + Fix Time: <span className="mono">{debugHours} hrs</span>
                      <input type="range" min="1" max="12" step="0.5" value={debugHours} onChange={(e) => setDebugHours(Number(e.target.value))} style={{ width: '100%' }} />
                    </label>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div className="caller-card" style={{ marginBottom: 0 }}>
                      <div className="kpi-label">Breakages Caught Early / Qtr</div>
                      <div className="kpi-val" style={{ color: '#047857' }}>{estimatedBreakagesPrevented}</div>
                      <div className="kpi-sub">Based on 14% contract drift rate &times; 65% catch</div>
                    </div>
                    <div className="caller-card" style={{ marginBottom: 0 }}>
                      <div className="kpi-label">Dev Hours Saved / Qtr</div>
                      <div className="kpi-val" style={{ color: '#d97706' }}>{estimatedHoursSaved} hrs</div>
                      <div className="kpi-sub">~{(estimatedHoursSaved / (teamSize * 40)).toFixed(1)} sprints reclaimed</div>
                    </div>
                  </div>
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
                  <p><strong>Functional Requirements:</strong></p>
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
    </>
  );
}
