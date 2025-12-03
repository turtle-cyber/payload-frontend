import { useState } from "react";
import { Bandage, Download, Share, Trash } from "lucide-react";

interface Finding {
  severity: "Critical" | "High" | "Medium" | "Low" | "Unknown";
  cwe: string;
  file: string;
  line: number;
  confidence: string;
  cve: string;
}

const FindingPage = () => {
  // Dummy data matching the screenshot
  const [findings] = useState<Finding[]>([
    {
      severity: "Critical",
      cwe: "CWE-79",
      file: "cms.c",
      line: 967,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "High",
      cwe: "CWE-79",
      file: "cms.c",
      line: 1083,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "Critical",
      cwe: "CWE-79",
      file: "mac.a",
      line: 146,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "Medium",
      cwe: "CWE-79",
      file: "s_client.c",
      line: 1384,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "Critical",
      cwe: "CWE-79",
      file: "testrse.h",
      line: 1,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "Low",
      cwe: "CWE-79",
      file: "async_wait.c",
      line: 153,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "Critical",
      cwe: "CWE-79",
      file: "bf_buff.c",
      line: 967,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "Unknown",
      cwe: "CWE-79",
      file: "bf_buff.c",
      line: 86,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
    {
      severity: "Low",
      cwe: "CWE-79",
      file: "c_zlib.c",
      line: 185,
      confidence: "medium",
      cve: "CVE-2009-51b4",
    },
  ]);

  const severityCounts = {
    total: 46,
    critical: 44,
    high: 2,
    medium: 0,
    low: 0,
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "text-red-500";
      case "High":
        return "text-orange-500";
      case "Medium":
        return "text-yellow-500";
      case "Low":
        return "text-cyan-500";
      default:
        return "text-gray-400";
    }
  };

  return (
    <div className="">
      <div className="max-w-6xl mx-auto flex gap-6">
        {/* Left Sidebar - Scan Summary */}
        <div className="w-64 flex-shrink-0">
          <div className="glassmorphism-card rounded-lg p-4 border border-[#0D1117]">
            <h2 className="text-lg font-semibold mb-4">Scan Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center ">
                <span className="text-sm text-gray-400">Total Findings</span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {severityCounts.total}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-red-500">Critical</span>
                <span className="bg-red-900/30 px-3 py-1 rounded-full text-sm font-semibold text-red-400">
                  {severityCounts.critical}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-orange-500">High</span>
                <span className="bg-orange-900/30 px-3 py-1 rounded-full text-sm font-semibold text-orange-400">
                  {severityCounts.high}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Medium</span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm font-semibold text-gray-400">
                  {severityCounts.medium}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Low</span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm font-semibold text-gray-400">
                  {severityCounts.low}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Findings Table */}
        <div className="flex-1">
          {/* Header with buttons */}
          <div className="glassmorphism-card rounded-lg p-4 border border-red-500/20 mb-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Findings</h2>
              <div className="flex gap-2">
                <button className="border border-gray-600 hover:border-red-500 rounded-lg px-4 py-2 text-sm transition-colors flex items-center gap-2">
                  <span className="text-gray-500">
                    <Trash className="w-5" />
                  </span>
                  Clear Results
                </button>
                <button className="border border-gray-600 hover:border-red-500 rounded-lg px-4 py-2 text-sm transition-colors flex items-center gap-2">
                  <span className="text-gray-500">
                    <Share className="w-5" />
                  </span>
                  Export Results
                </button>
                <button className="border border-gray-600 hover:border-red-500 rounded-lg px-4 py-2 text-sm transition-colors flex items-center gap-2">
                  <span className="text-gray-500">
                    <Bandage className="w-5" />
                  </span>
                  Generate Patches
                </button>
              </div>
            </div>
          </div>

          {/* Findings Table */}
          <div className="glassmorphism-card rounded-lg border border-red-500/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left p-4 text-sm font-semibold text-gray-400">
                      Severity
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-gray-400">
                      CWE
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-gray-400">
                      File
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-gray-400">
                      Line
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-gray-400">
                      Confidence
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-gray-400">
                      CVE
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-gray-400">
                      Download Exploit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {findings.map((finding, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-800 hover:bg-gray-900/50 transition-colors"
                    >
                      <td className="p-4">
                        <span
                          className={`text-sm font-semibold ${getSeverityColor(
                            finding.severity
                          )}`}
                        >
                          {finding.severity}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-gray-300">
                        {finding.cwe}
                      </td>
                      <td className="p-4 text-sm text-gray-300">
                        {finding.file}
                      </td>
                      <td className="p-4 text-sm text-gray-400">
                        {finding.line}
                      </td>
                      <td className="p-4 text-sm text-gray-400">
                        {finding.confidence}
                      </td>
                      <td className="p-4 text-sm text-gray-400">
                        {finding.cve}
                      </td>
                      <td className="p-4">
                        <button className="bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-colors">
                          <Download size={16} className="text-gray-400" />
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
    </div>
  );
};

export default FindingPage;
