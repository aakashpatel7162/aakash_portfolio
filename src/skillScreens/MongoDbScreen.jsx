import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const mongoShowcaseCss = `
  .mongo-showcase {
    width: 100%;
    padding: 16px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #2e1b0a 0%, #0b0f1a 65%);
    border: 1px solid rgba(74, 222, 128, 0.28);
    color: #f8fafc;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  }
  .mongo-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 14px;
  }
  .mongo-title-wrap {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .mongo-logo {
    display: grid;
    place-items: center;
    width: 34px;
    height: 30px;
    border-radius: 8px;
    background: #4ade80;
    color: #052e16;
    font-size: 10px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .mongo-header h5 {
    margin: 0;
    font-size: 14.5px;
    font-weight: 700;
    color: #f8fafc;
  }
  .mongo-tabs {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .mongo-tab-btn,
  .mongo-ctrl-btn {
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
  .mongo-tab-btn:hover,
  .mongo-ctrl-btn:hover {
    border-color: #4ade80;
    color: #ffffff;
  }
  .mongo-tab-btn.active,
  .mongo-ctrl-btn.active {
    background: #4ade80;
    color: #052e16;
    border-color: #4ade80;
    font-weight: 700;
  }
  .mongo-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .mongo-card {
    background: #0f172a;
    border: 1px solid #1e293b;
    border-radius: 12px;
    padding: 14px;
  }
  .mongo-step-badge {
    font-size: 10.5px;
    color: #4ade80;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .mongo-desc {
    color: #94a3b8;
    font-size: 12px;
    margin: 6px 0 12px;
    line-height: 1.5;
  }
  .mongo-desc code {
    color: #4ade80;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .mongo-pre {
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
  .mongo-stage {
    display: block;
    padding: 2px 6px;
    border-radius: 4px;
    transition: 0.18s ease;
  }
  .mongo-stage.highlight {
    background: rgba(74, 222, 128, 0.2);
    color: #4ade80;
    font-weight: 700;
  }
  .mongo-controls {
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
  }
  .mongo-pill {
    font-size: 11px;
    padding: 3px 10px;
    border-radius: 999px;
    background: #020617;
    border: 1px solid #1e293b;
    color: #94a3b8;
    font-weight: 600;
  }
  .mongo-table-wrap {
    overflow-x: auto;
  }
  .mongo-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 11.5px;
    margin-top: 4px;
  }
  .mongo-table th,
  .mongo-table td {
    text-align: left;
    padding: 7px 9px;
    border-bottom: 1px solid #1e293b;
    white-space: nowrap;
  }
  .mongo-table th {
    color: #94a3b8;
    font-weight: 600;
    background: rgba(2, 6, 23, 0.55);
  }
  .mongo-table tr.dropped {
    opacity: 0.38;
    text-decoration: line-through;
    background: rgba(239, 68, 68, 0.12);
  }
  .mongo-table tr.added {
    background: rgba(34, 197, 94, 0.16);
  }
  .mongo-table tr.updated {
    background: rgba(245, 158, 11, 0.16);
  }
  .mongo-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 10px;
  }
  .mongo-source-tables {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .mongo-sub-title {
    display: block;
    font-size: 11.5px;
    color: #e2e8f0;
    margin-bottom: 6px;
  }
  .mongo-sub-title code {
    color: #4ade80;
  }
  @media (max-width: 720px) {
    .mongo-source-tables {
      grid-template-columns: 1fr;
    }
  }
`;

const ORDERS = [
  { id: 101, user: 'Aarav', city: 'Pune', total: 120, status: 'PAID' },
  { id: 102, user: 'Aarav', city: 'Pune', total: 80, status: 'PAID' },
  { id: 103, user: 'Meera', city: 'Mumbai', total: 90, status: 'PAID' },
  { id: 104, user: 'Rohan', city: 'Pune', total: 200, status: 'CANCELLED' },
];

const PIPELINE = [
  { $match: '{ status: "PAID" }' },
  { $group: '{ _id: "$city", orders: { $sum: 1 }, revenue: { $sum: "$total" } }' },
  { $match: '{ revenue: { $gte: 150 } }' },
  { $sort: '{ revenue: -1 }' },
  { $project: '{ _id: 0, city: "$_id", orders: 1, revenue: 1 }' },
];

const PIPELINE_STEPS = [
  {
    title: 'Stage 1: $match',
    desc: 'Filters documents before grouping. The CANCELLED order is removed from the stream.',
    headers: ['_id', 'user', 'city', 'total', 'status'],
    rows: ORDERS.map((o) => ({
      cells: [o.id, o.user, o.city, o.total, o.status],
      cls: o.status !== 'PAID' ? 'dropped' : '',
    })),
  },
  {
    title: 'Stage 2: $group',
    desc: 'Groups the surviving documents by city and accumulates order count and revenue.',
    headers: ['_id (city)', 'orders', 'revenue'],
    rows: [
      { cells: ['Pune', 2, 200], cls: '' },
      { cells: ['Mumbai', 1, 90], cls: '' },
    ],
  },
  {
    title: 'Stage 3: $match',
    desc: 'Filters aggregate documents. Mumbai fails the revenue threshold and is dropped.',
    headers: ['_id (city)', 'orders', 'revenue'],
    rows: [
      { cells: ['Pune', 2, 200], cls: '' },
      { cells: ['Mumbai', 1, 90], cls: 'dropped' },
    ],
  },
  {
    title: 'Stage 4: $sort',
    desc: 'Sorts the remaining aggregate documents by revenue in descending order.',
    headers: ['_id (city)', 'orders', 'revenue'],
    rows: [{ cells: ['Pune', 2, 200], cls: '' }],
  },
  {
    title: 'Stage 5: $project',
    desc: 'Renames the city field and exposes only the fields needed by the application.',
    headers: ['city', 'orders', 'revenue'],
    rows: [{ cells: ['Pune', 2, 200], cls: '' }],
  },
];

const INITIAL_DOCUMENTS = [
  { id: 1, name: 'Aarav', city: 'Pune', status: 'ACTIVE', state: '' },
  { id: 2, name: 'Meera', city: 'Mumbai', status: 'INACTIVE', state: '' },
  { id: 3, name: 'Rohan', city: 'Pune', status: 'ACTIVE', state: '' },
];

export default function MongoDbScreen() {
  const [mode, setMode] = useState('pipeline');
  const [currentStage, setCurrentStage] = useState(0);
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [mutation, setMutation] = useState('// Choose an operation above to execute');
  const [mutationDesc, setMutationDesc] = useState(
    'Base state: 3 documents stored in the collection with a city index.'
  );

  const activeStage = PIPELINE_STEPS[currentStage];

  const runMutation = (action) => {
    if (action === 'reset') {
      setDocuments(INITIAL_DOCUMENTS);
      setMutation('// Collection reset to initial 3 documents');
      setMutationDesc('Base state restored.');
      return;
    }

    if (action === 'insert') {
      setDocuments((prev) => {
        const clean = prev
          .filter((document) => document.state !== 'dropped')
          .map((document) => ({ ...document, state: '' }));
        const nextId = clean.length ? Math.max(...clean.map((document) => document.id)) + 1 : 1;
        setMutation(
          `db.users.insertOne({\n  _id: ${nextId}, name: "Neha", city: "Delhi", status: "ACTIVE"\n});`
        );
        return [
          ...clean,
          { id: nextId, name: 'Neha', city: 'Delhi', status: 'ACTIVE', state: 'added' },
        ];
      });
      setMutationDesc('Adds a BSON document to the collection and updates the city index.');
      return;
    }

    if (action === 'update') {
      setDocuments((prev) =>
        prev
          .filter((document) => document.state !== 'dropped')
          .map((document) =>
            document.id === 1
              ? { ...document, city: 'Bengaluru', state: 'updated' }
              : { ...document, state: '' }
          )
      );
      setMutation(`db.users.updateOne(\n  { _id: 1 },\n  { $set: { city: "Bengaluru" } }\n);`);
      setMutationDesc('Updates document #1 and repositions its city key in the index.');
      return;
    }

    setDocuments((prev) =>
      prev.map((document) =>
        document.status === 'INACTIVE'
          ? { ...document, state: 'dropped' }
          : { ...document, state: '' }
      )
    );
    setMutation(`db.users.deleteMany({ status: "INACTIVE" });`);
    setMutationDesc('Deletes matching documents and removes their keys from the city index.');
  };

  const activeIndexDocuments = documents
    .filter((document) => document.state !== 'dropped')
    .sort((a, b) => a.city.localeCompare(b.city));

  return (
    <SkillScreenTemplate
      title="MongoDB"
      category="NoSQL Database"
      tagline="Designs flexible document schemas, compound indexes, and aggregation pipelines for high-volume application data."
      highlights={[
        'Flexible BSON documents with embedded arrays and subdocuments',
        'Compound indexing for fast multi-field filtering and sorting',
        'Aggregation pipelines for analytics, reporting, and data shaping'
      ]}
      codeSnippet={`db.users.aggregate([\n  { $match: { status: "PAID" } },\n  { $group: { _id: "$city", revenue: { $sum: "$total" } } },\n  { $sort: { revenue: -1 } }\n]);`}
    >
      <section className="mongo-showcase">
        <style>{mongoShowcaseCss}</style>

        <div className="mongo-header">
          <div className="mongo-title-wrap">
            <span className="mongo-logo">MDB</span>
            <h5>MongoDB Engine Visualizer</h5>
          </div>

          <div className="mongo-tabs" role="tablist" aria-label="MongoDB visualizer modes">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'pipeline'}
              className={`mongo-tab-btn ${mode === 'pipeline' ? 'active' : ''}`}
              onClick={() => setMode('pipeline')}
            >
              Aggregation Pipeline
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'crud'}
              className={`mongo-tab-btn ${mode === 'crud' ? 'active' : ''}`}
              onClick={() => setMode('crud')}
            >
              CRUD: INSERT / UPDATE / DELETE
            </button>
          </div>
        </div>

        {mode === 'pipeline' ? (
          <div className="mongo-grid">
            <div className="mongo-card">
              <div className="mongo-step-badge">Aggregation Pipeline Order</div>
              <p className="mongo-desc">
                Documents flow through each stage in order. Every stage returns a new stream.
              </p>

              <pre className="mongo-pre">
                {PIPELINE.map((stage, index) => {
                  const key = Object.keys(stage)[0];
                  return (
                    <span
                      key={key}
                      className={`mongo-stage ${currentStage === index ? 'highlight' : ''}`}
                    >
                      {key} {stage[key]}
                    </span>
                  );
                })}
              </pre>

              <div className="mongo-controls">
                <button
                  type="button"
                  className="mongo-ctrl-btn"
                  onClick={() =>
                    setCurrentStage(
                      (prev) => (prev - 1 + PIPELINE_STEPS.length) % PIPELINE_STEPS.length
                    )
                  }
                >
                  ← Prev
                </button>
                <span className="mongo-pill">
                  Stage {currentStage + 1} / {PIPELINE_STEPS.length}
                </span>
                <button
                  type="button"
                  className="mongo-ctrl-btn active"
                  onClick={() =>
                    setCurrentStage((prev) => (prev + 1) % PIPELINE_STEPS.length)
                  }
                >
                  Next Stage →
                </button>
              </div>
            </div>

            <div className="mongo-card">
              <div className="mongo-step-badge">{activeStage.title}</div>
              <p className="mongo-desc">{activeStage.desc}</p>

              <div className="mongo-table-wrap">
                <table className="mongo-table">
                  <thead>
                    <tr>
                      {activeStage.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeStage.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className={row.cls}>
                        {row.cells.map((cell, cellIndex) => (
                          <td key={cellIndex}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="mongo-grid">
            <div className="mongo-card">
              <div className="mongo-step-badge">Document &amp; Index Mutations</div>
              <p className="mongo-desc">
                Click an operation to see how MongoDB changes documents and index entries.
              </p>

              <div className="mongo-actions">
                <button type="button" className="mongo-ctrl-btn" onClick={() => runMutation('reset')}>
                  Reset Collection
                </button>
                <button
                  type="button"
                  className="mongo-ctrl-btn active"
                  onClick={() => runMutation('insert')}
                >
                  INSERT Document
                </button>
                <button
                  type="button"
                  className="mongo-ctrl-btn"
                  onClick={() => runMutation('update')}
                >
                  UPDATE City
                </button>
                <button
                  type="button"
                  className="mongo-ctrl-btn"
                  onClick={() => runMutation('delete')}
                >
                  DELETE Inactive
                </button>
              </div>

              <pre className="mongo-pre" style={{ marginBottom: 0 }}>
                {mutation}
              </pre>
            </div>

            <div className="mongo-card">
              <div className="mongo-step-badge">Live Collection + City Index</div>
              <p className="mongo-desc">{mutationDesc}</p>

              <div className="mongo-source-tables">
                <div className="mongo-table-wrap">
                  <strong className="mongo-sub-title">
                    Collection: <code>users</code> (BSON Documents)
                  </strong>
                  <table className="mongo-table">
                    <thead>
                      <tr>
                        <th>_id</th>
                        <th>name</th>
                        <th>city</th>
                        <th>status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {documents.map((document) => (
                        <tr key={document.id} className={document.state}>
                          <td>{document.id}</td>
                          <td>{document.name}</td>
                          <td>{document.city}</td>
                          <td>{document.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mongo-table-wrap">
                  <strong className="mongo-sub-title">
                    Index: <code>{'{ city: 1 }'}</code>
                  </strong>
                  <table className="mongo-table">
                    <thead>
                      <tr>
                        <th>Indexed Key (city)</th>
                        <th>Document Pointer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeIndexDocuments.map((document) => (
                        <tr key={document.id}>
                          <td>{document.city}</td>
                          <td>→ Document #{document.id}</td>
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
