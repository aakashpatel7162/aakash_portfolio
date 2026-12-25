import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const gitShowcaseCss = `
  .git-showcase {
    width: 100%;
    padding: 16px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #172038 0%, #090d16 72%);
    color: #f8fafc;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  .git-header {
    margin-bottom: 14px;
  }
  .git-header h5 {
    margin: 0 0 5px;
    font-size: 15px;
  }
  .git-header p {
    margin: 0;
    color: #94a3b8;
    font-size: 11.5px;
    line-height: 1.5;
  }
  .git-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-bottom: 14px;
  }
  .git-button {
    border: 1px solid #334155;
    border-radius: 999px;
    padding: 7px 11px;
    background: #131c31;
    color: #cbd5e1;
    cursor: pointer;
    font-size: 11px;
    font-weight: 700;
    transition: 0.16s ease;
  }
  .git-button:hover:not(:disabled) {
    border-color: #38bdf8;
    color: #ffffff;
  }
  .git-button.edit {
    color: #38bdf8;
    border-color: rgba(56, 189, 248, 0.45);
  }
  .git-button.add {
    color: #fbbf24;
    border-color: rgba(245, 158, 11, 0.45);
  }
  .git-button.commit {
    color: #c084fc;
    border-color: rgba(168, 85, 247, 0.45);
  }
  .git-button.push,
  .git-button.sync {
    background: #10b981;
    border-color: #10b981;
    color: #022c22;
  }
  .git-button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .git-pipeline {
    display: grid;
    grid-template-columns: 1fr 32px 1fr 32px 1fr 32px 1fr;
    align-items: stretch;
    gap: 7px;
  }
  .git-node {
    min-width: 0;
    min-height: 215px;
    display: flex;
    flex-direction: column;
    padding: 11px;
    border: 1px solid #1e293b;
    border-radius: 12px;
    background: rgba(15, 23, 42, 0.94);
    transition: border-color 0.18s ease, box-shadow 0.18s ease;
  }
  .git-node.active {
    border-color: #38bdf8;
    box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
  }
  .git-node.ready {
    border-color: #10b981;
    box-shadow: 0 0 18px rgba(16, 185, 129, 0.22);
  }
  .git-node-head {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 8px;
    margin-bottom: 9px;
    border-bottom: 1px solid #1e293b;
  }
  .git-node-title {
    font-size: 11.5px;
    font-weight: 700;
  }
  .git-step {
    flex-shrink: 0;
    color: #94a3b8;
    font-size: 9px;
    text-transform: uppercase;
  }
  .git-data {
    flex: 1;
    display: grid;
    align-content: center;
    gap: 6px;
    overflow: hidden;
    padding: 9px;
    border: 1px solid #1e293b;
    border-radius: 8px;
    background: #020617;
    color: #cbd5e1;
    font-size: 10.5px;
  }
  .git-file {
    display: flex;
    justify-content: space-between;
    gap: 6px;
    padding: 5px 7px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.04);
  }
  .git-file span:last-child {
    color: #94a3b8;
  }
  .git-empty {
    color: #64748b;
    font-style: italic;
    text-align: center;
  }
  .git-node-foot {
    display: flex;
    justify-content: space-between;
    gap: 6px;
    margin-top: 9px;
    color: #94a3b8;
    font-size: 9.5px;
  }
  .git-status {
    padding: 3px 7px;
    border-radius: 999px;
    background: rgba(148, 163, 184, 0.12);
    color: #94a3b8;
    font-weight: 700;
    white-space: nowrap;
  }
  .git-status.ready {
    background: rgba(16, 185, 129, 0.15);
    color: #34d399;
  }
  .git-connector {
    display: grid;
    place-items: center;
    color: #475569;
    font-size: 22px;
  }
  .git-fanout {
    position: relative;
    height: 74px;
    margin: 7px 0 2px;
  }
  .git-fanout svg {
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .git-fanout-path {
    fill: none;
    stroke: #475569;
    stroke-width: 2;
    stroke-dasharray: 5 5;
    transition: stroke 0.18s ease, filter 0.18s ease;
  }
  .git-fanout-path.active {
    stroke: #38bdf8;
    filter: drop-shadow(0 0 5px rgba(56, 189, 248, 0.8));
    animation: git-flow 0.65s linear infinite;
  }
  .git-fanout-label {
    position: absolute;
    top: 2px;
    left: 50%;
    transform: translateX(-50%);
    padding: 3px 8px;
    border-radius: 999px;
    background: #0f172a;
    color: #94a3b8;
    font-size: 9px;
    font-weight: 700;
    white-space: nowrap;
  }
  .git-fanout-source {
    position: absolute;
    top: 2px;
    left: 85.7%;
    z-index: 1;
    transform: translateX(-50%);
    padding: 3px 8px;
    border: 1px solid #10b981;
    border-radius: 999px;
    background: #0f172a;
    color: #34d399;
    font-size: 9px;
    font-weight: 700;
    white-space: nowrap;
  }
  .git-fanout-source-stem {
    position: absolute;
    top: -8px;
    left: 85.7%;
    width: 2px;
    height: 8px;
    background: #10b981;
  }
  @keyframes git-flow {
    to {
      stroke-dashoffset: -10;
    }
  }
  .git-targets {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 12px;
  }
  .git-target {
    padding: 10px;
    border: 1px solid #1e293b;
    border-radius: 10px;
    background: rgba(15, 23, 42, 0.94);
  }
  .git-target.synced {
    border-color: #10b981;
  }
  .git-target.active {
    border-color: #38bdf8;
    box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
  }
  .git-target-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 10.5px;
    font-weight: 700;
  }
  .git-target-button {
    border: 1px solid rgba(56, 189, 248, 0.35);
    border-radius: 6px;
    padding: 4px 7px;
    background: rgba(56, 189, 248, 0.12);
    color: #38bdf8;
    cursor: pointer;
    font-size: 9.5px;
    font-weight: 700;
  }
  .git-target-button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .git-target-status {
    color: #94a3b8;
    font-family: ui-monospace, monospace;
    font-size: 9.5px;
  }
  .git-log {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: 12px;
    padding: 10px 12px;
    border: 1px solid #1e293b;
    border-radius: 10px;
    background: rgba(15, 23, 42, 0.9);
    color: #cbd5e1;
    font-size: 10.5px;
  }
  .git-log-message {
    line-height: 1.45;
  }
  .git-commit {
    flex-shrink: 0;
    color: #38bdf8;
    font-family: ui-monospace, monospace;
    font-weight: 700;
  }
  @media (max-width: 720px) {
    .git-pipeline {
      grid-template-columns: 1fr;
    }
    .git-connector {
      height: 28px;
      transform: rotate(90deg);
    }
    .git-node {
      min-height: 180px;
    }
    .git-targets {
      grid-template-columns: 1fr;
    }
    .git-fanout {
      height: 34px;
    }
    .git-fanout svg {
      display: none;
    }
    .git-fanout-label {
      top: 5px;
    }
    .git-fanout-source {
      display: none;
    }
    .git-fanout-source-stem {
      display: none;
    }
  }
`;

const INITIAL_HASH = 'a1b2';
const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration));

function FileItem({ name, label }) {
  return (
    <div className="git-file">
      <span>{name}</span>
      <span>{label}</span>
    </div>
  );
}

export default function GitGithubScreen() {
  const [version, setVersion] = useState(1);
  const [currentHash, setCurrentHash] = useState(INITIAL_HASH);
  const [remoteHash, setRemoteHash] = useState(INITIAL_HASH);
  const [phase, setPhase] = useState('idle');
  const [activeNode, setActiveNode] = useState(null);
  const [workFiles, setWorkFiles] = useState([]);
  const [stageFiles, setStageFiles] = useState([]);
  const [localCommits, setLocalCommits] = useState([
    { label: 'init commit', hash: INITIAL_HASH },
  ]);
  const [remoteCommits, setRemoteCommits] = useState([
    { label: 'init commit', hash: INITIAL_HASH },
  ]);
  const [targets, setTargets] = useState({
    dev: { synced: true, status: `Synced at #${INITIAL_HASH} (v1.0)` },
    cloud: { synced: true, status: `Live Build: #${INITIAL_HASH} (v1.0)` },
    bucket: { synced: true, status: `Artifacts: #${INITIAL_HASH} (v1.0)` },
  });
  const [logMessage, setLogMessage] = useState(
    'Click Edit Code to modify files in your working directory.'
  );

  const generateHash = () =>
    Math.random().toString(16).substring(2, 6).padEnd(4, '0');

  const editCode = () => {
    if (phase !== 'idle') return;
    setVersion((current) => current + 1);
    setCurrentHash(generateHash());
    setWorkFiles([
      { name: 'app.js', label: 'Modified' },
      { name: 'api.js', label: 'Modified' },
    ]);
    setActiveNode('work');
    setPhase('edited');
    setLogMessage('Edited app.js and api.js. Run git add . next.');
  };

  const gitAdd = async () => {
    if (phase !== 'edited') return;
    setPhase('busy');
    setActiveNode('stage');
    setLogMessage('Staging modified files into the index...');
    await wait(450);
    setWorkFiles([]);
    setStageFiles([
      { name: 'app.js', label: 'Staged' },
      { name: 'api.js', label: 'Staged' },
    ]);
    setActiveNode(null);
    setPhase('staged');
    setLogMessage(`Files staged. Run git commit to save snapshot #${currentHash}.`);
  };

  const gitCommit = async () => {
    if (phase !== 'staged') return;
    setPhase('busy');
    setActiveNode('local');
    setLogMessage(`Creating local commit #${currentHash}...`);
    await wait(450);
    setStageFiles([]);
    setLocalCommits((current) => [
      ...current,
      { label: `feat: v${version}.0`, hash: currentHash },
    ]);
    setActiveNode(null);
    setPhase('committed');
    setLogMessage(`Saved commit #${currentHash} locally. Run git push next.`);
  };

  const gitPush = async () => {
    if (phase !== 'committed') return;
    setPhase('busy');
    setActiveNode('remote');
    setLogMessage(`Pushing commit #${currentHash} to GitHub...`);
    await wait(550);
    setRemoteHash(currentHash);
    setRemoteCommits((current) => [
      ...current,
      { label: `feat: v${version}.0`, hash: currentHash },
    ]);
    setTargets({
      dev: { synced: false, status: 'New commit available' },
      cloud: { synced: false, status: 'Deployment pending' },
      bucket: { synced: false, status: 'Artifacts pending' },
    });
    setActiveNode(null);
    setPhase('pushed');
    setLogMessage(`Code is live on GitHub (#${currentHash}). Sync a target.`);
  };

  const syncTarget = async (type) => {
    if (phase !== 'pushed') return;
    setPhase('busy');
    setActiveNode(type);
    const labels = {
      dev: 'Developer 2 pulled',
      cloud: 'AWS / Azure CI/CD deployed',
      bucket: 'S3 / Blob synced',
    };
    setLogMessage(`${labels[type]} commit #${remoteHash}.`);
    await wait(450);
    setTargets((current) => ({
      ...current,
      [type]: {
        synced: true,
        status:
          type === 'dev'
            ? `Synced at #${remoteHash} (v${version}.0)`
            : type === 'cloud'
              ? `Deployed: #${remoteHash} (v${version}.0)`
              : `Uploaded: #${remoteHash} (v${version}.0)`,
      },
    }));
    setActiveNode(null);
    setPhase('pushed');
  };

  const syncAll = async () => {
    if (phase !== 'pushed') return;
    setPhase('busy');
    setActiveNode('all');
    setLogMessage('Syncing all downstream targets...');
    await wait(650);
    setTargets({
      dev: { synced: true, status: `Synced at #${remoteHash} (v${version}.0)` },
      cloud: { synced: true, status: `Deployed: #${remoteHash} (v${version}.0)` },
      bucket: { synced: true, status: `Uploaded: #${remoteHash} (v${version}.0)` },
    });
    setPhase('pushed');
    setActiveNode(null);
    setLogMessage(`All targets are synced with commit #${remoteHash}.`);
  };

  const reset = () => {
    setVersion(1);
    setCurrentHash(INITIAL_HASH);
    setRemoteHash(INITIAL_HASH);
    setPhase('idle');
    setActiveNode(null);
    setWorkFiles([]);
    setStageFiles([]);
    setLocalCommits([{ label: 'init commit', hash: INITIAL_HASH }]);
    setRemoteCommits([{ label: 'init commit', hash: INITIAL_HASH }]);
    setTargets({
      dev: { synced: true, status: `Synced at #${INITIAL_HASH} (v1.0)` },
      cloud: { synced: true, status: `Live Build: #${INITIAL_HASH} (v1.0)` },
      bucket: { synced: true, status: `Artifacts: #${INITIAL_HASH} (v1.0)` },
    });
    setLogMessage('Reset complete. Click Edit Code to start.');
  };

  const nodeClass = (node, ready = false) =>
    `git-node${activeNode === node ? ' active' : ready ? ' ready' : ''}`;

  return (
    <SkillScreenTemplate
      title="Git & GitHub"
      category="Version Control & Collaboration"
      tagline="An interactive Git workflow from local edits through staging, commits, GitHub push, and downstream synchronization."
      highlights={[
        'Clean feature branching and commit history',
        'Pull request reviews and branch protection',
        'GitHub automation and multi-target delivery',
      ]}
      codeSnippet={`git checkout -b feat/risk-scanner
git add .
git commit -m "feat: add risk checks"
git push origin feat/risk-scanner`}
    >
      <section className="git-showcase">
        <style>{gitShowcaseCss}</style>
        <div className="git-header">
          <h5>Git &amp; GitHub Multi-Target Workflow</h5>
          <p>Move code from your local machine to GitHub, then sync teammates and cloud targets.</p>
        </div>

        <div className="git-controls">
          <button type="button" className="git-button edit" disabled={phase !== 'idle'} onClick={editCode}>
            1. Edit Code
          </button>
          <button type="button" className="git-button add" disabled={phase !== 'edited'} onClick={gitAdd}>
            2. git add .
          </button>
          <button type="button" className="git-button commit" disabled={phase !== 'staged'} onClick={gitCommit}>
            3. git commit
          </button>
          <button type="button" className="git-button push" disabled={phase !== 'committed'} onClick={gitPush}>
            4. git push
          </button>
          <button type="button" className="git-button sync" disabled={phase !== 'pushed'} onClick={syncAll}>
            Sync All
          </button>
          <button type="button" className="git-button" onClick={reset}>Reset</button>
        </div>

        <div className="git-pipeline">
          <article className={nodeClass('work')}>
            <div className="git-node-head">
              <span className="git-node-title">Working Dir</span>
              <span className="git-step">Local</span>
            </div>
            <div className="git-data">
              {workFiles.length
                ? workFiles.map((file) => <FileItem key={file.name} {...file} />)
                : <span className="git-empty">Clean workspace</span>}
            </div>
            <div className="git-node-foot">
              <span>Folder: /src</span>
              <span className="git-status">{workFiles.length ? 'Unstaged' : 'Idle'}</span>
            </div>
          </article>

          <div className="git-connector" aria-hidden="true">→</div>

          <article className={nodeClass('stage')}>
            <div className="git-node-head">
              <span className="git-node-title">Staging Area</span>
              <span className="git-step">Index</span>
            </div>
            <div className="git-data">
              {stageFiles.length
                ? stageFiles.map((file) => <FileItem key={file.name} {...file} />)
                : <span className="git-empty">Nothing staged</span>}
            </div>
            <div className="git-node-foot">
              <span>git add</span>
              <span className={`git-status ${stageFiles.length ? 'ready' : ''}`}>
                {stageFiles.length ? 'Ready' : 'Empty'}
              </span>
            </div>
          </article>

          <div className="git-connector" aria-hidden="true">→</div>

          <article className={nodeClass('local', phase === 'committed' || phase === 'pushed')}>
            <div className="git-node-head">
              <span className="git-node-title">Local Repo</span>
              <span className="git-step">.git</span>
            </div>
            <div className="git-data">
              {localCommits.slice(-2).map((commit) => (
                <FileItem key={`${commit.hash}-${commit.label}`} name={commit.label} label={`#${commit.hash}`} />
              ))}
            </div>
            <div className="git-node-foot">
              <span>Branch: main</span>
              <span className="git-status">v{version}.0</span>
            </div>
          </article>

          <div className="git-connector" aria-hidden="true">→</div>

          <article className={nodeClass('remote', phase === 'pushed')}>
            <div className="git-node-head">
              <span className="git-node-title">GitHub Remote</span>
              <span className="git-step">Origin</span>
            </div>
            <div className="git-data">
              {remoteCommits.slice(-2).map((commit) => (
                <FileItem key={`${commit.hash}-${commit.label}`} name={commit.label} label={`#${commit.hash}`} />
              ))}
            </div>
            <div className="git-node-foot">
              <span>origin/main</span>
              <span className={`git-status ${phase === 'pushed' ? 'ready' : ''}`}>
                #{remoteHash}
              </span>
            </div>
          </article>
        </div>

        <div className="git-fanout" aria-label="GitHub remote fan-out to Developer 2, AWS/Azure, and S3/Blob">
          <span className="git-fanout-source-stem" aria-hidden="true" />
          <span className="git-fanout-label">GitHub remote fan-out ↓</span>
          <span className="git-fanout-source">GitHub Remote</span>
          <svg viewBox="0 0 1000 74" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <marker id="git-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8" />
              </marker>
            </defs>
            <path
              className={`git-fanout-path ${activeNode === 'dev' || activeNode === 'all' ? 'active' : ''}`}
              d="M857 0 L857 28 C857 38 167 38 167 74"
              markerEnd="url(#git-arrow)"
            />
            <path
              className={`git-fanout-path ${activeNode === 'cloud' || activeNode === 'all' ? 'active' : ''}`}
              d="M857 0 L857 28 C857 38 500 38 500 74"
              markerEnd="url(#git-arrow)"
            />
            <path
              className={`git-fanout-path ${activeNode === 'bucket' || activeNode === 'all' ? 'active' : ''}`}
              d="M857 0 L857 28 C857 38 833 38 833 74"
              markerEnd="url(#git-arrow)"
            />
          </svg>
        </div>

        <div className="git-targets">
          {[
            ['dev', 'Developer 2', 'git pull'],
            ['cloud', 'AWS / Azure App', 'CI/CD Deploy'],
            ['bucket', 'S3 / Blob Bucket', 'Sync Assets'],
          ].map(([type, title, action]) => (
            <article
              key={type}
              className={`git-target ${targets[type].synced ? 'synced' : ''} ${activeNode === type ? 'active' : ''}`}
            >
              <div className="git-target-head">
                <span>{title}</span>
                <button
                  type="button"
                  className="git-target-button"
                  disabled={phase !== 'pushed'}
                  onClick={() => syncTarget(type)}
                >
                  {action}
                </button>
              </div>
              <div className="git-target-status">{targets[type].status}</div>
            </article>
          ))}
        </div>

        <div className="git-log" aria-live="polite">
          <span className="git-log-message">{logMessage}</span>
          <span className="git-commit">Latest: #{remoteHash}</span>
        </div>
      </section>
    </SkillScreenTemplate>
  );
}
