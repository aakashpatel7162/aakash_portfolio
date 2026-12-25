import React, { useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const dockerShowcaseCss = `
  .docker-showcase {
    width: 100%;
    padding: 16px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #17233a 0%, #090d16 72%);
    color: #f8fafc;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  .docker-header {
    margin-bottom: 14px;
  }
  .docker-header h5 {
    margin: 0 0 5px;
    font-size: 15px;
  }
  .docker-header p {
    margin: 0;
    color: #94a3b8;
    font-size: 11.5px;
    line-height: 1.5;
  }
  .docker-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-bottom: 14px;
  }
  .docker-button {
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
  .docker-button:hover:not(:disabled) {
    border-color: #38bdf8;
    color: #ffffff;
  }
  .docker-button.primary {
    background: #38bdf8;
    border-color: #38bdf8;
    color: #082f49;
  }
  .docker-button.stop {
    color: #fb7185;
    border-color: rgba(244, 63, 94, 0.45);
  }
  .docker-button:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
  .docker-pipeline {
    display: grid;
    grid-template-columns: 1fr 42px 1fr 42px 1fr;
    align-items: stretch;
    gap: 7px;
  }
  .docker-node {
    min-width: 0;
    min-height: 235px;
    display: flex;
    flex-direction: column;
    padding: 12px;
    border: 1px solid #1e293b;
    border-radius: 12px;
    background: rgba(15, 23, 42, 0.94);
    transition: border-color 0.18s ease, box-shadow 0.18s ease;
  }
  .docker-node.active {
    border-color: #38bdf8;
    box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
  }
  .docker-node.ready {
    border-color: #10b981;
    box-shadow: 0 0 18px rgba(16, 185, 129, 0.22);
  }
  .docker-node-head {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 8px;
    margin-bottom: 9px;
    border-bottom: 1px solid #1e293b;
  }
  .docker-node-title {
    font-size: 11.5px;
    font-weight: 700;
  }
  .docker-step {
    flex-shrink: 0;
    color: #94a3b8;
    font-size: 9px;
    text-transform: uppercase;
  }
  .docker-data {
    flex: 1;
    overflow: hidden;
    padding: 9px;
    border: 1px solid #1e293b;
    border-radius: 8px;
    background: #020617;
    color: #cbd5e1;
    font-size: 10.5px;
    line-height: 1.45;
  }
  .docker-data pre {
    width: 100%;
    margin: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .docker-node-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    margin-top: 9px;
    color: #94a3b8;
    font-size: 9.5px;
  }
  .docker-status {
    padding: 3px 7px;
    border-radius: 999px;
    background: rgba(148, 163, 184, 0.12);
    color: #94a3b8;
    font-weight: 700;
    white-space: nowrap;
  }
  .docker-status.running {
    background: rgba(16, 185, 129, 0.15);
    color: #34d399;
  }
  .docker-status.building {
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
  }
  .docker-connector {
    display: grid;
    place-items: center;
    color: #475569;
    font-size: 24px;
  }
  .docker-log {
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
  .docker-log-message {
    line-height: 1.45;
  }
  .docker-layers {
    flex-shrink: 0;
    color: #38bdf8;
    font-family: ui-monospace, monospace;
    font-weight: 700;
  }
  @media (max-width: 720px) {
    .docker-pipeline {
      grid-template-columns: 1fr;
    }
    .docker-connector {
      height: 28px;
      transform: rotate(90deg);
    }
    .docker-node {
      min-height: 190px;
    }
  }
`;

const DOCKERFILE = `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build`;

const IMAGE = `portfolio:latest
Size: 148 MB
Layers: 7
Base: node:20-alpine`;

const COMPOSE = `services:
  frontend:
    image: portfolio:latest
    ports:
      - "3000:3000"
  redis:
    image: redis:7-alpine`;

const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration));

export default function DockerScreen() {
  const [phase, setPhase] = useState('idle');
  const [activeNode, setActiveNode] = useState(null);
  const [imageStatus, setImageStatus] = useState('Not built');
  const [containerStatus, setContainerStatus] = useState('Stopped');
  const [logMessage, setLogMessage] = useState(
    'Ready. Build the image, then start the Compose stack.'
  );
  const [layers, setLayers] = useState('Layers: --');

  const buildImage = async () => {
    if (phase !== 'idle') return;
    setPhase('building');
    setActiveNode('dockerfile');
    setImageStatus('Building...');
    setLogMessage('Reading Dockerfile and resolving node:20-alpine...');
    await wait(450);
    setActiveNode('image');
    setLogMessage('Caching layers and packaging the production application...');
    await wait(650);
    setImageStatus('Built');
    setLayers('7 layers cached');
    setLogMessage('Image portfolio:latest built successfully.');
    setActiveNode(null);
    setPhase('built');
  };

  const runStack = async () => {
    if (phase !== 'built') return;
    setPhase('running');
    setActiveNode('compose');
    setContainerStatus('Starting...');
    setLogMessage('Docker Compose is creating frontend and Redis services...');
    await wait(650);
    setActiveNode('containers');
    setContainerStatus('Running');
    setLogMessage('Stack is running: frontend on port 3000 and Redis on port 6379.');
    await wait(350);
    setActiveNode(null);
  };

  const stopStack = async () => {
    if (phase !== 'running') return;
    setPhase('stopping');
    setActiveNode('containers');
    setContainerStatus('Stopping...');
    setLogMessage('Stopping containers and removing the Compose network...');
    await wait(550);
    setContainerStatus('Stopped');
    setLogMessage('Compose stack stopped. The image remains available for reuse.');
    setActiveNode(null);
    setPhase('built');
  };

  const nodeClass = (node) => {
    if (activeNode === node) return 'docker-node active';
    if (node === 'image' && imageStatus === 'Built') return 'docker-node ready';
    if (node === 'containers' && containerStatus === 'Running') return 'docker-node ready';
    return 'docker-node';
  };

  return (
    <SkillScreenTemplate
      title="Docker"
      category="Containerization"
      tagline="An interactive Docker workflow showing how a Dockerfile becomes an image and a Compose stack becomes running containers."
      highlights={[
        'Multi-stage builds for lean production images',
        'Docker Compose orchestration for API and Redis',
        'Portable environments from development to production',
      ]}
      codeSnippet={`docker build -t portfolio:latest .
docker compose up -d
docker compose ps`}
    >
      <section className="docker-showcase">
        <style>{dockerShowcaseCss}</style>
        <div className="docker-header">
          <h5>Docker Build &amp; Compose Visualizer</h5>
          <p>Build the image, start the stack, and watch the container lifecycle.</p>
        </div>

        <div className="docker-controls">
          <button
            type="button"
            className="docker-button primary"
            disabled={phase !== 'idle'}
            onClick={buildImage}
          >
            Build Image
          </button>
          <button
            type="button"
            className="docker-button"
            disabled={phase !== 'built'}
            onClick={runStack}
          >
            docker compose up
          </button>
          <button
            type="button"
            className="docker-button stop"
            disabled={phase !== 'running'}
            onClick={stopStack}
          >
            docker compose down
          </button>
        </div>

        <div className="docker-pipeline">
          <article className={nodeClass('dockerfile')}>
            <div className="docker-node-head">
              <span className="docker-node-title">1. Dockerfile</span>
              <span className="docker-step">Build input</span>
            </div>
            <div className="docker-data">
              <pre>{DOCKERFILE}</pre>
            </div>
            <div className="docker-node-foot">
              <span>Source: ./Dockerfile</span>
              <span className={`docker-status ${phase === 'building' ? 'building' : ''}`}>
                {phase === 'building' ? 'Building' : 'Ready'}
              </span>
            </div>
          </article>

          <div className="docker-connector" aria-hidden="true">→</div>

          <article className={nodeClass('image')}>
            <div className="docker-node-head">
              <span className="docker-node-title">2. Docker Image</span>
              <span className="docker-step">Immutable</span>
            </div>
            <div className="docker-data">
              <pre>{IMAGE}</pre>
            </div>
            <div className="docker-node-foot">
              <span>Registry: local</span>
              <span className={`docker-status ${imageStatus === 'Built' ? 'running' : ''}`}>
                {imageStatus}
              </span>
            </div>
          </article>

          <div className="docker-connector" aria-hidden="true">→</div>

          <article className={nodeClass('containers')}>
            <div className="docker-node-head">
              <span className="docker-node-title">3. Compose Stack</span>
              <span className="docker-step">Runtime</span>
            </div>
            <div className="docker-data">
              <pre>{COMPOSE}</pre>
            </div>
            <div className="docker-node-foot">
              <span>Services: frontend + redis</span>
              <span className={`docker-status ${containerStatus === 'Running' ? 'running' : ''}`}>
                {containerStatus}
              </span>
            </div>
          </article>
        </div>

        <div className="docker-log" aria-live="polite">
          <span className="docker-log-message">{logMessage}</span>
          <span className="docker-layers">{layers}</span>
        </div>
      </section>
    </SkillScreenTemplate>
  );
}
