import React, { useEffect, useState } from 'react';
import SkillScreenTemplate from './SkillScreenTemplate';

const redisShowcaseCss = `
  .redis-showcase {
    width: 100%;
    padding: 16px;
    border-radius: 16px;
    background: radial-gradient(600px 320px at 50% -10%, #162038 0%, #090d16 70%);
    color: #f8fafc;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  .redis-header {
    margin-bottom: 14px;
  }
  .redis-header h5 {
    margin: 0 0 5px;
    font-size: 15px;
  }
  .redis-header p {
    margin: 0;
    color: #94a3b8;
    font-size: 11.5px;
    line-height: 1.5;
  }
  .redis-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-bottom: 14px;
  }
  .redis-button {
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
  .redis-button:hover:not(:disabled) {
    border-color: #38bdf8;
    color: #ffffff;
  }
  .redis-button.primary {
    background: #38bdf8;
    border-color: #38bdf8;
    color: #082f49;
  }
  .redis-button.update {
    color: #fbbf24;
    border-color: rgba(245, 158, 11, 0.45);
  }
  .redis-button.clear {
    color: #fb7185;
    border-color: rgba(244, 63, 94, 0.45);
  }
  .redis-button:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
  .redis-pipeline {
    display: grid;
    grid-template-columns: 1fr 42px 1fr 42px 1fr;
    align-items: stretch;
    gap: 7px;
  }
  .redis-node {
    min-width: 0;
    min-height: 225px;
    display: flex;
    flex-direction: column;
    padding: 12px;
    border: 1px solid #1e293b;
    border-radius: 12px;
    background: rgba(15, 23, 42, 0.94);
    transition: border-color 0.18s ease, box-shadow 0.18s ease;
  }
  .redis-node.active-blue {
    border-color: #38bdf8;
    box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
  }
  .redis-node.active-green {
    border-color: #10b981;
    box-shadow: 0 0 18px rgba(16, 185, 129, 0.22);
  }
  .redis-node.active-amber {
    border-color: #f59e0b;
    box-shadow: 0 0 18px rgba(245, 158, 11, 0.22);
  }
  .redis-node-head {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 8px;
    margin-bottom: 9px;
    border-bottom: 1px solid #1e293b;
  }
  .redis-node-title {
    font-size: 11.5px;
    font-weight: 700;
  }
  .redis-step {
    flex-shrink: 0;
    color: #94a3b8;
    font-size: 9px;
    text-transform: uppercase;
  }
  .redis-data {
    flex: 1;
    display: grid;
    place-items: center;
    overflow: hidden;
    padding: 9px;
    border: 1px solid #1e293b;
    border-radius: 8px;
    background: #020617;
    color: #cbd5e1;
    font-size: 10.5px;
    line-height: 1.45;
  }
  .redis-data pre {
    width: 100%;
    margin: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .redis-empty {
    color: #64748b;
    font-style: italic;
    text-align: center;
  }
  .redis-node-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    margin-top: 9px;
    color: #94a3b8;
    font-size: 9.5px;
  }
  .redis-status {
    padding: 3px 7px;
    border-radius: 999px;
    background: rgba(148, 163, 184, 0.12);
    color: #94a3b8;
    font-weight: 700;
    white-space: nowrap;
  }
  .redis-status.hit {
    background: rgba(16, 185, 129, 0.15);
    color: #34d399;
  }
  .redis-status.miss {
    background: rgba(244, 63, 94, 0.15);
    color: #fb7185;
  }
  .redis-connector {
    display: grid;
    place-items: center;
    color: #475569;
    font-size: 24px;
  }
  .redis-log {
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
  .redis-log-message {
    line-height: 1.45;
  }
  .redis-latency {
    flex-shrink: 0;
    color: #38bdf8;
    font-family: ui-monospace, monospace;
    font-weight: 700;
  }
  @media (max-width: 720px) {
    .redis-pipeline {
      grid-template-columns: 1fr;
    }
    .redis-connector {
      height: 28px;
      transform: rotate(90deg);
    }
    .redis-node {
      min-height: 190px;
    }
  }
`;

const INITIAL_MONGO_RECORD = {
  id: 101,
  name: 'Aarav Sharma',
  role: 'Full-Stack Engineer',
  version: 1,
};

const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration));

export default function RedisScreen() {
  const [mongoRecord, setMongoRecord] = useState(INITIAL_MONGO_RECORD);
  const [redisCache, setRedisCache] = useState(null);
  const [ttlRemaining, setTtlRemaining] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeNodes, setActiveNodes] = useState({});
  const [box1Status, setBox1Status] = useState('Idle');
  const [box2Status, setBox2Status] = useState('Empty');
  const [box3Status, setBox3Status] = useState('Standby');
  const [box1Content, setBox1Content] = useState('Waiting for a request...');
  const [box2Content, setBox2Content] = useState('Cache Empty (NULL)');
  const [logMessage, setLogMessage] = useState(
    'Ready. Click GET /api/user/101 to test the cache flow.'
  );
  const [latency, setLatency] = useState('Latency: --');

  useEffect(() => {
    if (!redisCache || ttlRemaining <= 0) return undefined;

    const interval = setInterval(() => {
      setTtlRemaining((current) => {
        if (current <= 1) {
          setRedisCache(null);
          setBox2Content('Cache Empty (NULL)');
          setBox2Status('Expired');
          setLogMessage('TTL expired: Redis evicted user:101 to prevent stale data.');
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [redisCache, ttlRemaining]);

  const resetHighlights = () => setActiveNodes({});

  const handleReadRequest = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    resetHighlights();
    setActiveNodes({ box1: 'blue' });
    setBox1Status('Requesting');
    setBox1Content('GET /api/user/101\nChecking Redis first...');
    setLogMessage('Checking Redis for key user:101...');
    await wait(350);

    if (redisCache) {
      setActiveNodes({ box1: 'green', box2: 'green' });
      setBox2Status('CACHE HIT');
      setLogMessage('Cache hit! Returning from Redis without touching MongoDB.');
      await wait(300);
      setBox1Status('200 OK (Cached)');
      setBox1Content(JSON.stringify(redisCache, null, 2));
      setLatency('Latency: 1.2 ms');
      setIsAnimating(false);
      return;
    }

    setActiveNodes({ box1: 'blue', box2: 'amber' });
    setBox2Status('CACHE MISS');
    setLogMessage('Cache miss. Querying MongoDB for fresh data...');
    await wait(350);
    setActiveNodes({ box1: 'blue', box2: 'amber', box3: 'amber' });
    setBox3Status('Querying Disk');
    await wait(600);

    const freshData = { ...mongoRecord };
    setRedisCache(freshData);
    setTtlRemaining(20);
    setBox2Content(JSON.stringify(freshData, null, 2));
    setBox2Status('Stored in RAM');
    setActiveNodes({ box1: 'green', box2: 'green', box3: 'amber' });
    setBox3Status('Standby');
    setLogMessage('MongoDB returned data. Saved to Redis with a 20-second TTL.');
    await wait(350);
    setBox1Status('200 OK (From DB)');
    setBox1Content(JSON.stringify(freshData, null, 2));
    setLatency('Latency: 54.0 ms');
    setIsAnimating(false);
  };

  const handleWriteUpdate = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    resetHighlights();
    setActiveNodes({ box3: 'amber' });

    setMongoRecord((current) => {
      const version = current.version + 1;
      return {
        ...current,
        version,
        role: version % 2 === 0 ? 'Senior Architect' : 'Full-Stack Engineer',
      };
    });
    setRedisCache(null);
    setTtlRemaining(0);
    setBox2Content('Invalidated (Deleted stale key)');
    setBox2Status('Invalidated');
    setBox3Status(`Updated v${mongoRecord.version + 1}`);
    setLogMessage(
      `Write update v${mongoRecord.version + 1}: MongoDB updated and stale Redis key deleted.`
    );
    setLatency('Cache Invalidated');
    await wait(900);
    resetHighlights();
    setBox3Status('Standby');
    setIsAnimating(false);
  };

  const clearRedis = () => {
    setRedisCache(null);
    setTtlRemaining(0);
    setBox2Content('Cache Empty (NULL)');
    setBox2Status('Empty');
    setLogMessage('Redis flushed. The next request will be a cache miss.');
  };

  const nodeClass = (node) =>
    `redis-node${activeNodes[node] ? ` active-${activeNodes[node]}` : ''}`;

  return (
    <SkillScreenTemplate
      title="Redis"
      category="In-Memory Caching"
      tagline="A live cache-aside simulator showing how Redis accelerates reads, expires keys, and invalidates stale data."
      highlights={[
        'Cache-aside reads with MongoDB fallback',
        '20-second TTL expiry and explicit cache flush',
        'Write-through invalidation for fresh data',
      ]}
      codeSnippet={`const cached = await redis.get('user:101');\nif (!cached) {\n  const user = await db.users.findOne({ id: 101 });\n  await redis.set('user:101', JSON.stringify(user), 'EX', 20);\n}`}
    >
      <section className="redis-showcase">
        <style>{redisShowcaseCss}</style>
        <div className="redis-header">
          <h5>Redis Cache-Aside Flow Visualizer</h5>
          <p>Watch requests move from the API to Redis and fall back to MongoDB only on a miss.</p>
        </div>

        <div className="redis-controls">
          <button
            type="button"
            className="redis-button primary"
            disabled={isAnimating}
            onClick={handleReadRequest}
          >
            GET /api/user/101
          </button>
          <button
            type="button"
            className="redis-button update"
            disabled={isAnimating}
            onClick={handleWriteUpdate}
          >
            PUT /api/user/101
          </button>
          <button
            type="button"
            className="redis-button clear"
            disabled={isAnimating}
            onClick={clearRedis}
          >
            Flush Redis
          </button>
        </div>

        <div className="redis-pipeline">
          <article className={nodeClass('box1')}>
            <div className="redis-node-head">
              <span className="redis-node-title">1. Client / Node API</span>
              <span className="redis-step">Entry</span>
            </div>
            <div className="redis-data">
              <pre>{box1Content}</pre>
            </div>
            <div className="redis-node-foot">
              <span>Endpoint: /user/101</span>
              <span className="redis-status">{box1Status}</span>
            </div>
          </article>

          <div className="redis-connector" aria-hidden="true">→</div>

          <article className={nodeClass('box2')}>
            <div className="redis-node-head">
              <span className="redis-node-title">2. Redis Cache</span>
              <span className="redis-step">~0.5 ms</span>
            </div>
            <div className="redis-data">
              <pre>{box2Content}</pre>
            </div>
            <div className="redis-node-foot">
              <span>{redisCache ? `TTL: ${ttlRemaining}s` : 'TTL: --'}</span>
              <span className={`redis-status ${box2Status === 'CACHE HIT' ? 'hit' : box2Status === 'CACHE MISS' || box2Status === 'Invalidated' ? 'miss' : ''}`}>
                {box2Status}
              </span>
            </div>
          </article>

          <div className="redis-connector" aria-hidden="true">→</div>

          <article className={nodeClass('box3')}>
            <div className="redis-node-head">
              <span className="redis-node-title">3. MongoDB</span>
              <span className="redis-step">~50 ms</span>
            </div>
            <div className="redis-data">
              <pre>{JSON.stringify(mongoRecord, null, 2)}</pre>
            </div>
            <div className="redis-node-foot">
              <span>Collection: users</span>
              <span className="redis-status">{box3Status}</span>
            </div>
          </article>
        </div>

        <div className="redis-log" aria-live="polite">
          <span className="redis-log-message">{logMessage}</span>
          <span className="redis-latency">{latency}</span>
        </div>
      </section>
    </SkillScreenTemplate>
  );
}
