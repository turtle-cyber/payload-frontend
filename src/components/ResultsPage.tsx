import { useState } from 'react';
import { dashboardBg } from '../helpers/assetExport';

const ResultsPage: React.FC = () => {
  const [filterOpen, setFilterOpen] = useState(false);

  // Sample findings data
  const findings = [
    {
      name: 'FastAPI-Server',
      size: '4.8 MB',
      fileLocation: '/usr/local/services/fastapi/',
      executionTime: '14:12:08',
      date: '2025-11-22',
      runTime: '0m 02s'
    },
    {
      name: 'NodeBench',
      size: '12.1 MB',
      fileLocation: '/opt/node/tools/',
      executionTime: '10:49:33',
      date: '2025-11-21',
      runTime: '0m 04s'
    },
    {
      name: 'RustScan-Pro',
      size: '6.4 MB',
      fileLocation: '/bin/security/scanners/',
      executionTime: '09:17:51',
      date: '2025-11-21',
      runTime: '0m 01s'
    },
    {
      name: 'GitSync-Agent',
      size: '2.2 MB',
      fileLocation: '/usr/bin/git-sync/',
      executionTime: '18:03:26',
      date: '2025-11-20',
      runTime: '0m 00s'
    },
    {
      name: 'DockerSnapshot',
      size: '34.6 MB',
      fileLocation: '/var/docker/utilities/',
      executionTime: '22:41:10',
      date: '2025-11-19',
      runTime: '0m 06s'
    },
    {
      name: 'Traefik-Monitor',
      size: '3.9 MB',
      fileLocation: '/etc/monitoring/traefik/',
      executionTime: '13:27:59',
      date: '2025-11-18',
      runTime: '0m 02s'
    },
    {
      name: 'FastAPI-Server',
      size: '18.7 MB',
      fileLocation: '/services/kafka-tools/',
      executionTime: '08:55:44',
      date: '2025-11-18',
      runTime: '0m 05s'
    },
    {
      name: 'Kafka-Stream Checker',
      size: '1.1 MB',
      fileLocation: '/usr/local/vault/',
      executionTime: '20:14:22',
      date: '2025-11-17',
      runTime: '0m 00s'
    },
    {
      name: 'VaultClient-Cli',
      size: '780 KB',
      fileLocation: '/opt/prometheus/tools/',
      executionTime: '11:06:15',
      date: '2025-11-16',
      runTime: '0m 00s'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Background Image */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${dashboardBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.5
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Header with Filter Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" 
              />
            </svg>
            Filter
          </button>
        </div>

        {/* Findings Section */}
        <div className="glassmorphism-card p-8 rounded-lg border border-red-500/20">
          <h2 className="text-xl font-semibold mb-6 text-gray-400">Findings</h2>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">Name</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">Size</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">File Location</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">Execution Time</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">Date</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">Run time</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-medium text-sm">Download Exploit</th>
                </tr>
              </thead>
              <tbody>
                {findings.map((finding, index) => (
                  <tr 
                    key={index}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-4 text-white">{finding.name}</td>
                    <td className="py-4 px-4 text-gray-400">{finding.size}</td>
                    <td className="py-4 px-4 text-gray-400">{finding.fileLocation}</td>
                    <td className="py-4 px-4 text-gray-400">{finding.executionTime}</td>
                    <td className="py-4 px-4 text-gray-400">{finding.date}</td>
                    <td className="py-4 px-4 text-gray-400">{finding.runTime}</td>
                    <td className="py-4 px-4">
                      <button className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors flex items-center justify-center">
                        <svg 
                          className="w-4 h-4 text-white" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" 
                          />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
