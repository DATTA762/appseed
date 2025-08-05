import React, { useEffect, useState } from 'react';

const API_SERVERS = [
  { name: 'Traceon API', url: 'https://api.appseed.in/traceonapi/api/v1' },
  { name: 'JSON Placeholder', url: 'https://jsonplaceholder.typicode.com/posts' },
  { name: 'Invalid Server', url: 'https://invalid-url.example.com' },
];

type Status = 'loading' | 'success' | 'failure';

const App: React.FC = () => {
  const [statuses, setStatuses] = useState<Record<string, Status>>({});

  useEffect(() => {
    checkServerStatuses();
  }, []);

  const checkServerStatuses = async () => {
    // Set all to 'loading'
    const loadingStatuses: Record<string, Status> = {};
    API_SERVERS.forEach(server => {
      loadingStatuses[server.url] = 'loading';
    });
    setStatuses(loadingStatuses);

    // Check each server's status asynchronously
    API_SERVERS.forEach(async (server) => {
      try {
        const res = await fetch(server.url);
        setStatuses(prev => ({
          ...prev,
          [server.url]: res.ok ? 'success' : 'failure',
        }));
      } catch (error) {
        setStatuses(prev => ({
          ...prev,
          [server.url]: 'failure',
        }));
      }
    });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h3>🔍 Server Status Checker</h3>
      <ul>
        {API_SERVERS.map((server) => (
          <li key={server.url}>
            <strong>{server.name}</strong>:<br />
            {statuses[server.url] === 'loading' && (
              <span style={{ color: 'orange' }}>⏳ Checking...</span>
            )}
            {statuses[server.url] === 'success' && (
              <span style={{ color: 'green' }}>✅ Server is UP</span>
            )}
            {statuses[server.url] === 'failure' && (
              <span style={{ color: 'red' }}>❌ Server is DOWN</span>
            )}
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
