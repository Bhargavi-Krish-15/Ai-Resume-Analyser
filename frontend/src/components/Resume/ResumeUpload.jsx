import { useState, useRef } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../Common/Button';
import { useAnalysis } from '../../hooks/useAnalysis';
import { validateFile } from '../../utils/helpers';
import { ACCEPTED_FILE_TYPES } from '../../utils/constants';

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [fileError, setFileError] = useState('');
  const { loading, error, submitAnalysis } = useAnalysis();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  function handleFileChange(e) {
    const selected = e.target.files[0];
    if (!selected) return;
    const validationError = validateFile(selected);
    if (validationError) {
      setFileError(validationError);
      setFile(null);
    } else {
      setFileError('');
      setFile(selected);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFileChange({ target: { files: [dropped] } });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file || !jobDescription.trim()) return;
    try {
      const result = await submitAnalysis(file, jobDescription);
      navigate(`/analysis/${result.analysis.id}`);
    } catch {}
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Resume (PDF or Word)</label>
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
            ${file ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_FILE_TYPES}
            onChange={handleFileChange}
            className="hidden"
          />
          {file ? (
            <div className="flex items-center justify-center gap-3">
              <FileText size={24} className="text-blue-500" />
              <span className="text-sm font-medium text-gray-900">{file.name}</span>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                className="p-1 rounded-full hover:bg-blue-100"
              >
                <X size={14} className="text-gray-500" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload size={32} className="text-gray-400" />
              <p className="text-sm text-gray-600">
                <span className="font-medium text-blue-600">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-400">PDF, DOC, DOCX up to 10MB</p>
            </div>
          )}
        </div>
        {fileError && <p className="mt-1 text-xs text-red-600">{fileError}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full job description here..."
          rows={8}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          required
          minLength={50}
        />
        <p className="mt-1 text-xs text-gray-400">{jobDescription.length} characters (min. 50)</p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        loading={loading}
        disabled={!file || jobDescription.trim().length < 50}
      >
        {loading ? 'Analyzing with AI...' : 'Analyze My Resume'}
      </Button>
    </form>
  );
}
