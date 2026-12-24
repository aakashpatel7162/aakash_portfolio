import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const sqlShowcaseCss = `
  .sql-showcase {
    width: 100%;
    padding: 16px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #0b2922 0%, #0b0f1a 65%);
    border: 1px solid rgba(52, 211, 153, 0.28);
    color: #f8fafc;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .sql-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 14px;
  }
  .sql-title-wrap {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .sql-logo {
    display: grid;
    place-items: center;
    width: 34px;
    height: 30px;
    border-radius: 8px;
    background: #10b981;
    color: #052e16;
    font-size: 11px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .sql-header h5 {
    margin: 0;
    font-size: 14.5px;
    font-weight: 700;
    color: #f8fafc;
  }
  .sql-tabs {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .sql-tab-btn,
  .sql-ctrl-btn {
    background: #131c31;
    color: #cbd5e1;
    border: 1px solid #334155;
    padding: 6px 11px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 11.5px;
    font-weight: 600;
    transition: 0.15s ease;
  }
  .sql-tab-btn:hover,
  .sql-ctrl-btn:hover {
    border-color: #34d399;
    color: #ffffff;
  }
  .sql-tab-btn.active,
  .sql-ctrl-btn.active {
    background: #34d399;
    color: #052e16;
    border-color: #34d399;
    font-weight: 700;
  }

  .sql-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .sql-card {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 12px;
    padding: 14px;
  }
  .sql-step-badge {
    font-size: 10.5px;
    color: #34d399;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .sql-desc {
    color: #94a3b8;
    font-size: 12px;
    margin: 6px 0 12px;
    line-height: 1.5;
  }
  .sql-desc code {
    color: #34d399;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .sql-pre {
    background: #020617;
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid #1e293b;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    line-height: 1.55;
    overflow-x: auto;
    margin: 0 0 12px;
    color: #cbd5e1;
  }
  .sql-clause {
    display: block;
    padding: 2px 6px;
    border-radius: 4px;
    transition: 0.18s ease;
  }
  .sql-clause.highlight {
    background: rgba(52, 211, 153, 0.2);
    color: #34d399;
    font-weight: 700;
  }
  .sql-controls {
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
  }
  .sql-pill {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 999px;
    background: #020617;
    border: 1px solid #1e293b;
    color: #94a3b8;
    font-weight: 600;
  }

  .sql-table-wrap {
    overflow-x: auto;
  }
  .sql-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11.5px;
    margin-top: 4px;
  }
  .sql-table th,
  .sql-table td {
    text-align: left;
    padding: 7px 9px;
    border-bottom: 1px solid #1e293b;
    white-space: nowrap;
  }
  .sql-table th {
    color: #94a3b8;
    font-weight: 600;
    background: rgba(2, 6, 23, 0.55);
  }
  .sql-table tr.dropped {
    opacity: 0.38;
    text-decoration: line-through;
    background: rgba(239, 68, 68, 0.12);
  }
  .sql-table tr.added {
    background: rgba(34, 197, 94, 0.16);
  }
  .sql-table tr.updated {
    background: rgba(245, 158, 11, 0.16);
  }

  .sql-dml-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 10px;
  }
  .sql-source-tables {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .sql-sub-title {
    display: block;
    font-size: 11.5px;
    color: #e2e8f0;
    margin-bottom: 6px;
  }
  .sql-sub-title code {
    color: #34d399;
  }
  @media (max-width: 720px) {
    .sql-source-tables {
      grid-template-columns: 1fr;
    }
  }
`;

const USERS = [
  { id: 1, name: 'Aarav', city: 'Pune' },
  { id: 2, name: 'Meera', city: 'Mumbai' },
  { id: 3, name: 'Rohan', city: 'Pune' },
];

const ORDERS = [
  { id: 101, user_id: 1, total: 120, status: 'PAID' },
  { id: 102, user_id: 1, total: 80, status: 'PAID' },
  { id: 103, user_id: 2, total: 90, status: 'PAID' },
  { id: 104, user_id: 3, total: 200, status: 'CANCELLED' },
];

const CLAUSES = [
  { step: 5, text: 'SELECT u.city, COUNT(o.id) AS orders, SUM(o.total) AS revenue' },
  { step: 0, text: 'FROM users u' },
  { step: 1, text: 'INNER JOIN orders o ON u.id = o.user_id' },
  { step: 2, text: "WHERE o.status = 'PAID'" },
  { step: 3, text: 'GROUP BY u.city' },
  { step: 4, text: 'HAVING SUM(o.total) >= 150' },
  { step: 6, text: 'ORDER BY revenue DESC;' },
];

const DQL_STEPS = [
  {
    title: 'Step 1: FROM users u',
    desc: 'Fetches all rows from the primary table (users) as the starting working set.',
    headers: ['u.id', 'u.name', 'u.city'],
    rows: USERS.map((u) => ({ cells: [u.id, u.name, u.city], cls: '' })),
  },
  {
    title: 'Step 2: INNER JOIN orders o ON u.id = o.user_id',
    desc: 'Matches every user row with related order rows using the foreign key u.id = o.user_id.',
    headers: ['u.id', 'u.name', 'u.city', 'o.id', 'o.total', 'o.status'],
    rows: ORDERS.map((o) => {
      const u = USERS.find((x) => x.id === o.user_id);
      return { cells: [u.id, u.name, u.city, o.id, o.total, o.status], cls: '' };
    }),
  },
  {
    title: "Step 3: WHERE o.status = 'PAID'",
    desc: 'Filters individual joined rows BEFORE grouping. Order #104 (CANCELLED) is eliminated.',
    headers: ['u.id', 'u.name', 'u.city', 'o.id', 'o.total', 'o.status'],
    rows: ORDERS.map((o) => {
      const u = USERS.find((x) => x.id === o.user_id);
      return {
        cells: [u.id, u.name, u.city, o.id, o.total, o.status],
        cls: o.status !== 'PAID' ? 'dropped' : '',
      };
    }),
  },
  {
    title: 'Step 4: GROUP BY u.city',
    desc: 'Collapses surviving rows into buckets by city and computes aggregate metrics per bucket.',
    headers: ['u.city (Bucket)', 'COUNT(o.id)', 'SUM(o.total)'],
    rows: [
      { cells: ['Pune (Orders #101, #102)', 2, 200], cls: '' },
      { cells: ['Mumbai (Order #103)', 1, 90], cls: '' },
    ],
  },
  {
    title: 'Step 5: HAVING SUM(o.total) >= 150',
    desc: 'Filters entire groups AFTER aggregation. Mumbai (90) fails the threshold and is dropped.',
    headers: ['u.city', 'COUNT(o.id)', 'SUM(o.total)'],
    rows: [
      { cells: ['Pune', 2, 200], cls: '' },
      { cells: ['Mumbai', 1, 90], cls: 'dropped' },
    ],
  },
  {
    title: 'Step 6: SELECT u.city, COUNT(o.id) AS orders, SUM(o.total) AS revenue',
    desc: 'Projects only the requested columns and applies final column aliases.',
    headers: ['city', 'orders', 'revenue'],
    rows: [{ cells: ['Pune', 2, 200], cls: '' }],
  },
  {
    title: 'Step 7: ORDER BY revenue DESC',
    desc: 'Sorts the final result set before returning rows to the client.',
    headers: ['city', 'orders', 'revenue'],
    rows: [{ cells: ['Pune', 2, 200], cls: '' }],
  },
];

const INITIAL_DML_ROWS = [
  { id: 1, name: 'Aarav', city: 'Pune', status: 'ACTIVE', state: '' },
  { id: 2, name: 'Meera', city: 'Mumbai', status: 'INACTIVE', state: '' },
  { id: 3, name: 'Rohan', city: 'Pune', status: 'ACTIVE', state: '' },
];

export default function MySqlScreen() {
  const [mode, setMode] = useState('select');
  const [currentStep, setCurrentStep] = useState(0);
  const [dmlRows, setDmlRows] = useState(INITIAL_DML_ROWS);
  const [dmlSql, setDmlSql] = useState('-- Choose a mutation above to execute');
  const [dmlDesc, setDmlDesc] = useState(
    'Base state: 3 rows stored on disk pages, indexed by city.'
  );

  const activeStep = DQL_STEPS[currentStep];

  const runDML = (action) => {
    if (action === 'reset') {
      setDmlRows(INITIAL_DML_ROWS);
      setDmlSql('-- Table reset to initial 3 rows');
      setDmlDesc('Base state restored.');
    } else if (action === 'insert') {
      setDmlRows((prev) => {
        const clean = prev.filter((r) => r.state !== 'dropped').map((r) => ({ ...r, state: '' }));
        const nextId = clean.length ? Math.max(...clean.map((r) => r.id)) + 1 : 1;
        setDmlSql(
          `INSERT INTO users (id, name, city, status)\nVALUES (${nextId}, 'Neha', 'Delhi', 'ACTIVE');`
        );
        return [...clean, { id: nextId, name: 'Neha', city: 'Delhi', status: 'ACTIVE', state: 'added' }];
      });
      setDmlDesc(
        'Appends a new row to a heap page and inserts a sorted key entry into idx_users_city.'
      );
    } else if (action === 'update') {
      setDmlRows((prev) =>
        prev
          .filter((r) => r.state !== 'dropped')
          .map((r) => (r.id === 1 ? { ...r, city: 'Bengaluru', state: 'updated' } : { ...r, state: '' }))
      );
      setDmlSql(`UPDATE users\nSET city = 'Bengaluru'\nWHERE id = 1;`);
      setDmlDesc(
        'Modifies Row #1 and re-positions its key in idx_users_city from Pune to Bengaluru.'
      );
    } else if (action === 'delete') {
      setDmlRows((prev) =>
        prev.map((r) => (r.status === 'INACTIVE' ? { ...r, state: 'dropped' } : { ...r, state: '' }))
      );
      setDmlSql(`DELETE FROM users\nWHERE status = 'INACTIVE';`);
      setDmlDesc(
        'Marks matching rows dead in the heap and removes their pointers from idx_users_city.'
      );
    }
  };

  const activeIndexRows = dmlRows
    .filter((r) => r.state !== 'dropped')
    .sort((a, b) => a.city.localeCompare(b.city));

  return (
    <SkillScreenTemplate
      title="MySQL & SQL"
      category="Relational Database"
      tagline="Structures relational data with normalized schemas, ACID transactions, and B-Tree indexes. Understanding SQL's logical execution order (FROM before SELECT) enables fast joins, aggregations, and query tuning."
      highlights={[
        "Normalized 3NF schemas with foreign-key integrity and ACID commit guarantees",
        "B-Tree indexing (idx_users_city) accelerates WHERE lookups and ORDER BY sorts",
        "Step-by-step query optimization across JOIN, WHERE, GROUP BY, and HAVING"
      ]}
      codeSnippet={`SELECT u.city, COUNT(o.id) AS orders, SUM(o.total) AS revenue\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nWHERE o.status = 'PAID'\nGROUP BY u.city\nHAVING SUM(o.total) >= 150\nORDER BY revenue DESC;`}
    >
      <section className="sql-showcase">
        <style>{sqlShowcaseCss}</style>

        <div className="sql-header">
          <div className="sql-title-wrap">
            <span className="sql-logo">SQL</span>
            <h5>SQL Execution Engine Visualizer</h5>
          </div>

          <div className="sql-tabs" role="tablist" aria-label="SQL visualizer modes">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'select'}
              className={`sql-tab-btn ${mode === 'select' ? 'active' : ''}`}
              onClick={() => setMode('select')}
            >
              DQL: SELECT Pipeline
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'dml'}
              className={`sql-tab-btn ${mode === 'dml' ? 'active' : ''}`}
              onClick={() => setMode('dml')}
            >
              DML: INSERT / UPDATE / DELETE
            </button>
          </div>
        </div>

        {mode === 'select' ? (
          <div className="sql-grid">
            <div className="sql-card">
              <div className="sql-step-badge">Logical Execution Order</div>
              <p className="sql-desc">
                SQL writes <code>SELECT</code> first, but executes <code>FROM</code> first.
              </p>

              <pre className="sql-pre">
                {CLAUSES.map((c) => (
                  <span
                    key={c.step}
                    className={`sql-clause ${currentStep === c.step ? 'highlight' : ''}`}
                  >
                    {c.text}
                  </span>
                ))}
              </pre>

              <div className="sql-controls">
                <button
                  type="button"
                  className="sql-ctrl-btn"
                  onClick={() =>
                    setCurrentStep((prev) => (prev - 1 + DQL_STEPS.length) % DQL_STEPS.length)
                  }
                >
                  ← Prev
                </button>
                <span className="sql-pill">
                  Step {currentStep + 1} / {DQL_STEPS.length}
                </span>
                <button
                  type="button"
                  className="sql-ctrl-btn active"
                  onClick={() => setCurrentStep((prev) => (prev + 1) % DQL_STEPS.length)}
                >
                  Next Step →
                </button>
              </div>
            </div>

            <div className="sql-card">
              <div className="sql-step-badge">{activeStep.title}</div>
              <p className="sql-desc">{activeStep.desc}</p>

              <div className="sql-table-wrap">
                <table className="sql-table">
                  <thead>
                    <tr>
                      {activeStep.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeStep.rows.map((r, idx) => (
                      <tr key={idx} className={r.cls}>
                        {r.cells.map((c, cIdx) => (
                          <td key={cIdx}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="sql-grid">
            <div className="sql-card">
              <div className="sql-step-badge">Storage &amp; Index Mutations</div>
              <p className="sql-desc">
                Click an operation to see how SQL mutates disk rows and updates the B-Tree index.
              </p>

              <div className="sql-dml-actions">
                <button type="button" className="sql-ctrl-btn" onClick={() => runDML('reset')}>
                  Reset Table
                </button>
                <button type="button" className="sql-ctrl-btn active" onClick={() => runDML('insert')}>
                  INSERT Row
                </button>
                <button type="button" className="sql-ctrl-btn" onClick={() => runDML('update')}>
                  UPDATE City
                </button>
                <button type="button" className="sql-ctrl-btn" onClick={() => runDML('delete')}>
                  DELETE Inactive
                </button>
              </div>

              <pre className="sql-pre" style={{ marginBottom: 0 }}>
                {dmlSql}
              </pre>
            </div>

            <div className="sql-card">
              <div className="sql-step-badge">Live Heap Table + B-Tree Index (city)</div>
              <p className="sql-desc">{dmlDesc}</p>

              <div className="sql-source-tables">
                <div className="sql-table-wrap">
                  <strong className="sql-sub-title">
                    Table: <code>users</code> (Heap Pages)
                  </strong>
                  <table className="sql-table">
                    <thead>
                      <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>city</th>
                        <th>status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dmlRows.map((r) => (
                        <tr key={r.id} className={r.state}>
                          <td>{r.id}</td>
                          <td>{r.name}</td>
                          <td>{r.city}</td>
                          <td>{r.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="sql-table-wrap">
                  <strong className="sql-sub-title">
                    Index: <code>idx_users_city</code>
                  </strong>
                  <table className="sql-table">
                    <thead>
                      <tr>
                        <th>Indexed Key (city)</th>
                        <th>Row Pointer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeIndexRows.map((r) => (
                        <tr key={r.id}>
                          <td>{r.city}</td>
                          <td>→ Row #{r.id}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </SkillScreenTemplate>
  );
}
