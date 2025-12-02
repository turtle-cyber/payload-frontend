import { useState } from "react";
import { toast } from "../utils/toast";

interface FormData {
  projectPath: string;
  applicationName: string;
  maxTokenLength: string;
  batchSize: string;
  minConfidence: string;
  exportProjectPath: string;
  exportFormat: string;
}

const ScanPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    projectPath: "",
    applicationName: "My App",
    maxTokenLength: "512",
    batchSize: "32",
    minConfidence: "0.3",
    exportProjectPath: "",
    exportFormat: "Excel.xlsx",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBrowse = (field: string) => {
    // File browser functionality would be implemented here
    console.log(`Browse for ${field}`);
  };

  const handleScan = () => {
    // Validation example
    if (!formData.projectPath) {
      toast.error("Project path is required", "Please select a project directory");
      return;
    }

    console.log("Scanning with data:", formData);
    toast.success("Scan started successfully", `Scanning ${formData.applicationName}`);
    // Implement scan logic
  };

  const handleStop = () => {
    console.log("Stopping scan");
    toast.warning("Scan stopped", "The scanning process has been stopped");
    // Implement stop logic
  };

  return (
    <div className="overflow-auto text-white px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Repository Section */}
        <div className="glassmorphism-card rounded-xl p-8 border border-red-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <svg
              className="w-5 h-5 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
              />
            </svg>
            <h2 className="text-xl font-semibold text-white">Repository</h2>
          </div>

          <div className="space-y-6">
            {/* Project Path */}
            <div>
              <label className="block text-sm text-gray-400 mb-3">
                Project Path
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  name="projectPath"
                  value={formData.projectPath}
                  onChange={handleInputChange}
                  placeholder="Enter Project Path"
                  className="flex-1 bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-red-500/50 transition-colors"
                />
                <button
                  onClick={() => handleBrowse("projectPath")}
                  className="px-6 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all flex items-center space-x-2"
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
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                  <span>Browse</span>
                </button>
              </div>
            </div>

            {/* Application Name */}
            <div>
              <label className="block text-sm text-cyan-400 mb-3">
                Enter Application Name:
              </label>
              <input
                type="text"
                name="applicationName"
                value={formData.applicationName}
                onChange={handleInputChange}
                className="w-full max-w-md bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Scan Configuration Section */}
        <div className="glassmorphism-card rounded-xl p-8 border border-red-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <svg
              className="w-5 h-5 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <h2 className="text-xl font-semibold text-white">
              Scan Configuration
            </h2>
          </div>

          <div className="space-y-6">
            {/* Max Token Length */}
            <div>
              <label className="block text-sm text-gray-400 mb-3">
                Max Token Length
              </label>
              <div className="relative">
                <select
                  name="maxTokenLength"
                  value={formData.maxTokenLength}
                  onChange={handleInputChange}
                  className="w-full max-w-md bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-red-500/50 transition-colors cursor-pointer"
                >
                  <option value="128">128</option>
                  <option value="256">256</option>
                  <option value="512">512</option>
                  <option value="1024">1024</option>
                  <option value="2048">2048</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Batch Size */}
            <div>
              <label className="block text-sm text-gray-400 mb-3">
                Batch Size
              </label>
              <div className="relative">
                <select
                  name="batchSize"
                  value={formData.batchSize}
                  onChange={handleInputChange}
                  className="w-full max-w-md bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-red-500/50 transition-colors cursor-pointer"
                >
                  <option value="8">8</option>
                  <option value="16">16</option>
                  <option value="32">32</option>
                  <option value="64">64</option>
                  <option value="128">128</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Min Confidence */}
            <div>
              <label className="block text-sm text-gray-400 mb-3">
                Min Confidence (0.0 - 1.0)
              </label>
              <div className="relative">
                <select
                  name="minConfidence"
                  value={formData.minConfidence}
                  onChange={handleInputChange}
                  className="w-full max-w-md bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-red-500/50 transition-colors cursor-pointer"
                >
                  <option value="0.1">0.1</option>
                  <option value="0.2">0.2</option>
                  <option value="0.3">0.3</option>
                  <option value="0.4">0.4</option>
                  <option value="0.5">0.5</option>
                  <option value="0.6">0.6</option>
                  <option value="0.7">0.7</option>
                  <option value="0.8">0.8</option>
                  <option value="0.9">0.9</option>
                  <option value="1.0">1.0</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Export Settings Section */}
        <div className="glassmorphism-card rounded-xl p-8 border border-red-500/20">
          <div className="flex items-center space-x-3 mb-6">
            <svg
              className="w-5 h-5 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
              />
            </svg>
            <h2 className="text-xl font-semibold text-white">
              Export Settings
            </h2>
          </div>

          <div className="space-y-6">
            {/* Export Project Path */}
            <div>
              <label className="block text-sm text-gray-400 mb-3">
                Project Path
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  name="exportProjectPath"
                  value={formData.exportProjectPath}
                  onChange={handleInputChange}
                  placeholder="Enter Output File Path"
                  className="flex-1 bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-red-500/50 transition-colors"
                />
                <button
                  onClick={() => handleBrowse("exportProjectPath")}
                  className="px-6 py-3 bg-gray-800/50 border border-gray-700/50 rounded-lg text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all flex items-center space-x-2"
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
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                  <span>Browse</span>
                </button>
              </div>
            </div>

            {/* Export Format */}
            <div>
              <label className="block text-sm text-cyan-400 mb-3">
                Export Format:
              </label>
              <div className="relative">
                <select
                  name="exportFormat"
                  value={formData.exportFormat}
                  onChange={handleInputChange}
                  className="w-full max-w-md bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-cyan-500/50 transition-colors cursor-pointer"
                >
                  <option value="Excel.xlsx">Excel.xlsx</option>
                  <option value="CSV.csv">CSV.csv</option>
                  <option value="JSON.json">JSON.json</option>
                  <option value="PDF.pdf">PDF.pdf</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center items-center space-x-6 pt-8">
          <button
            onClick={handleStop}
            className="px-12 py-3 bg-gray-800/30 border border-gray-600/30 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:border-gray-500/50 hover:text-gray-200 transition-all font-medium"
          >
            Stop
          </button>
          <button
            onClick={handleScan}
            className="px-12 py-3 bg-red-600/20 border border-red-500/50 rounded-lg text-red-400 hover:bg-red-600/30 hover:border-red-500/70 hover:text-red-300 transition-all font-medium"
          >
            Scan
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScanPage;
