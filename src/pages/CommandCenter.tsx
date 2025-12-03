import { useEffect, useRef, useState } from "react";
import { http } from "../utils/http";
import { toast } from "sonner";
import {
  GET_PLATFORM_METRICS,
  GET_RECON_ANALYTICS,
} from "../endpoints/commandcenter.endpoints";

interface PlatformMetrics {
  totalRepos: number;
  totalExploits: number;
  activeScans: number;
  pendingVulnerabilities: number;
}

function useGetPlatformMetrics() {
  const [platformMetricsData, setPlatformMetricsData] =
    useState<PlatformMetrics | null>(null);
  const [platformMetricsLoading, setPlatformMetricsLoading] = useState(false);
  const hasFetched = useRef(false);

  const fetchPlatformMetrics = async () => {
    setPlatformMetricsLoading(true);
    try {
      const response = await http.get(GET_PLATFORM_METRICS);

      // Handle API response data structure
      const data = response?.data?.data || {};

      if (response.status === 200) {
        toast.success("Metrics loaded successfully");
        setPlatformMetricsData(data);
      }
    } catch (error) {
      toast.error("Error fetching metrics");
      console.error("Error fetching metrics:", error);
      setPlatformMetricsData(null);
    } finally {
      setPlatformMetricsLoading(false);
    }
  };

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchPlatformMetrics();
    }
  }, []);

  return { platformMetricsData, platformMetricsLoading, fetchPlatformMetrics };
}

function useGetReconAnalytics() {
  const [platformMetricsData, setPlatformMetricsData] = useState(null);
  const [platformMetricsLoading, setPlatformMetricsLoading] = useState(false);
  const hasFetched = useRef(false);

  const fetchPlatformMetrics = async () => {
    setPlatformMetricsLoading(true);
    try {
      const response = await http.get(GET_RECON_ANALYTICS);

      // Handle API response data structure
      const data = response?.data?.data || {};

      if (response.status === 200) {
        toast.success("Metrics loaded successfully");
        setPlatformMetricsData(data);
      }
    } catch (error) {
      toast.error("Error fetching metrics");
      console.error("Error fetching metrics:", error);
      setPlatformMetricsData(null);
    } finally {
      setPlatformMetricsLoading(false);
    }
  };

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchPlatformMetrics();
    }
  }, []);

  return { platformMetricsData, platformMetricsLoading, fetchPlatformMetrics };
}

const CommandCenter: React.FC = () => {
  const { platformMetricsData, platformMetricsLoading } =
    useGetPlatformMetrics();

  // Map API data to metrics array
  const metrics = [
    {
      label: "Total Repos Uploaded",
      value: platformMetricsData?.totalRepos?.toString() || "0",
    },
    {
      label: "Total Exploits Generated",
      value: platformMetricsData?.totalExploits?.toString() || "0",
    },
    {
      label: "Active Scans",
      value: platformMetricsData?.activeScans?.toString() || "0",
    },
    {
      label: "Pending Vulnerabilities",
      value: platformMetricsData?.pendingVulnerabilities?.toString() || "0",
    },
  ];

  const severityData = [
    { color: "bg-red-500", label: "HIGH SEVERITY", percentage: 40 },
    { color: "bg-yellow-500", label: "MEDIUM SEVERITY", percentage: 35 },
    { color: "bg-cyan-500", label: "LOW SEVERITY", percentage: 25 },
  ];

  const exploitTypes = [
    { type: "CWE-9", value: 5 },
    { type: "CWE-71", value: 35 },
    { type: "CWE-54", value: 18 },
    { type: "CWE-79", value: 8 },
  ];

  const heatmapData = [
    [0, 0, 0, 0, 0, 0, 0], // Week 1
    [0, 0, 0, 0, 0, 2, 0], // Week 2
    [0, 0, 0, 0, 0, 0, 3], // Week 3
    [0, 2, 2, 3, 2, 0, 0], // Week 4
  ];

  return (
    <div className="min-h-screen text-white px-8 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Platform Metrics */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Platform Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {platformMetricsLoading ? (
              // Skeleton Loader
              <>
                {[...Array(4)].map((_, index) => (
                  <div
                    key={index}
                    className="glassmorphism-card rounded-lg p-6 border border-red-500/20 animate-pulse"
                  >
                    <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
                    <div className="h-10 bg-gray-700 rounded w-1/2"></div>
                  </div>
                ))}
              </>
            ) : (
              // Actual Metrics Cards
              metrics.map((metric, index) => (
                <div
                  key={index}
                  className="glassmorphism-card rounded-lg p-6 border border-red-500/20"
                >
                  <p className="text-sm text-gray-400 mb-2">{metric.label}</p>
                  <p className="text-4xl font-bold">{metric.value}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recon Analytics */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Recon Analytics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Repos By Severity - Donut Chart */}
            <div className="glassmorphism-card rounded-lg p-6 border border-red-500/20">
              <h3 className="text-lg font-semibold mb-6">
                Top Repos By Severity
              </h3>
              <div className="flex items-center justify-center">
                <div className="relative w-64 h-64">
                  {/* Donut Chart */}
                  <svg viewBox="0 0 200 200" className="transform -rotate-90">
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#1a1a1a"
                      strokeWidth="30"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="30"
                      strokeDasharray="201 502"
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#eab308"
                      strokeWidth="30"
                      strokeDasharray="176 502"
                      strokeDashoffset="-201"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="30"
                      strokeDasharray="126 502"
                      strokeDashoffset="-377"
                    />
                  </svg>
                </div>
                <div className="ml-8 space-y-3">
                  {severityData.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="text-sm text-gray-300">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Severity Heatmap */}
            <div className="glassmorphism-card rounded-lg p-6 border border-red-500/20">
              <h3 className="text-lg font-semibold mb-6">Severity Heatmap</h3>
              <div className="space-y-1">
                <div className="flex justify-end space-x-1 text-xs text-gray-500 mb-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    (day) => (
                      <div key={day} className="w-10 text-center">
                        {day}
                      </div>
                    )
                  )}
                </div>
                {heatmapData.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex items-center space-x-1">
                    <span className="text-xs text-gray-500 w-16">
                      Week {weekIndex + 1}
                    </span>
                    {week.map((value, dayIndex) => (
                      <div
                        key={dayIndex}
                        className={`w-10 h-10 rounded ${
                          value === 0
                            ? "bg-gray-800"
                            : value === 1
                            ? "bg-red-900/40"
                            : value === 2
                            ? "bg-red-700/60"
                            : "bg-red-500"
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Exploit By Type - Bar Chart */}
            <div className="glassmorphism-card rounded-lg p-6 border border-red-500/20">
              <h3 className="text-lg font-semibold mb-6">Exploit By Type</h3>
              <div className="space-y-4">
                {exploitTypes.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">{item.type}</span>
                      <span className="text-gray-300">{item.value}</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-8">
                      <div
                        className="bg-gradient-to-r from-red-900 to-red-600 h-8 rounded-full transition-all duration-500"
                        style={{ width: `${(item.value / 40) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exploit By OWASP - Radar Chart */}
            <div className="glassmorphism-card rounded-lg p-6 border border-red-500/20">
              <h3 className="text-lg font-semibold mb-6">Exploit By OWASP</h3>
              <div className="flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <svg viewBox="0 0 200 200">
                    {/* Radar background */}
                    <polygon
                      points="100,20 173,60 173,140 100,180 27,140 27,60"
                      fill="none"
                      stroke="#333"
                      strokeWidth="1"
                    />
                    <polygon
                      points="100,50 145,75 145,125 100,150 55,125 55,75"
                      fill="none"
                      stroke="#333"
                      strokeWidth="1"
                    />
                    {/* Data polygon */}
                    <polygon
                      points="100,30 165,65 160,130 105,165 40,135 45,70"
                      fill="rgba(239, 68, 68, 0.3)"
                      stroke="#ef4444"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="ml-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-xs text-gray-300">Exploits</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-1">
                {[
                  "Memory Safety",
                  "Broken Access Control",
                  "Insecure Design",
                ].map((item, index) => (
                  <div key={index} className="text-xs text-gray-500">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandCenter;
