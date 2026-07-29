import { useRef, useState, useCallback, useEffect } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, BarChart2, Trash2, Clock } from 'lucide-react';
import { uploadResume, analyzeResume } from '@/services/resumeService';
import type { AnalyzeResumeResult } from '@/services/resumeService';

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

interface UploadRecord {
  name: string;
  date: string; // ISO string
  size: number;
  score?: number;
}

const HISTORY_KEY = 'jb_resume_history';

function loadHistory(): UploadRecord[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function saveHistory(records: UploadRecord[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(records));
}

function fmtBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function ResumePage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [uploadedFileId, setUploadedFileId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [analysis, setAnalysis] = useState<AnalyzeResumeResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [history, setHistory] = useState<UploadRecord[]>(loadHistory);

  // Drag-and-drop handlers
  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    if (!dropRef.current?.contains(e.relatedTarget as Node)) setDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (!dropped) return;
    acceptFile(dropped);
  }, []);

  function acceptFile(selected: File) {
    if (selected.type !== 'application/pdf') {
      setErrorMessage('Please select a PDF file.');
      setStatus('error');
      return;
    }
    setFile(selected);
    setStatus('idle');
    setErrorMessage('');
    setAnalysis(null);
    setUploadedFileId(null);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected) acceptFile(selected);
  }

  async function handleUpload() {
    if (!file) return;
    setStatus('uploading');
    setErrorMessage('');
    try {
      const result = await uploadResume(file);
      setUploadedFileId(result.fileId);
      setStatus('success');
      // Record in history
      const record: UploadRecord = { name: file.name, date: new Date().toISOString(), size: file.size };
      const updated = [record, ...history].slice(0, 10);
      setHistory(updated);
      saveHistory(updated);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Upload failed. Please try again.');
      setStatus('error');
    }
  }

  async function handleAnalyze() {
    if (!uploadedFileId) return;
    setAnalyzing(true);
    try {
      const result = await analyzeResume(uploadedFileId);
      setAnalysis(result);
      // Update latest history entry with score
      const updated = history.map((r, i) => (i === 0 ? { ...r, score: result.overallScore } : r));
      setHistory(updated);
      saveHistory(updated);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  }

  function removeHistory(idx: number) {
    const updated = history.filter((_, i) => i !== idx);
    setHistory(updated);
    saveHistory(updated);
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-[22px] font-bold text-[#0A0A0B] tracking-tight leading-tight">Resume</h1>
        <p className="text-[13px] text-[#6B7280] mt-1">
          Upload your PDF resume to parse it and get an AI-powered quality score.
        </p>
      </div>

      {/* Upload card */}
      <div className="bg-white border border-[#E4E7EC] rounded-lg p-6 mb-4">
        {/* Drop zone */}
        <div
          ref={dropRef}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-10 flex flex-col items-center gap-4 cursor-pointer transition-colors ${
            dragging
              ? 'border-[#B8FF3C] bg-[#f7fff0]'
              : file
              ? 'border-[#B8FF3C] bg-[#faffec]'
              : 'border-[#E4E7EC] hover:border-[#B8FF3C] hover:bg-[#fafff5]'
          }`}
        >
          <div
            className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${
              file ? 'bg-[#f0ffe0] border-[#B8FF3C]' : 'bg-[#F7F8FA] border-[#E4E7EC]'
            }`}
          >
            {file ? (
              <CheckCircle2 className="w-6 h-6 text-[#3a6b00]" />
            ) : (
              <FileText className="w-6 h-6 text-[#9CA3AF]" />
            )}
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-[#0A0A0B]">
              {dragging ? 'Drop to select' : file ? file.name : 'Drag & drop or click to select'}
            </p>
            <p className="text-xs text-[#9CA3AF] mt-1">
              {file ? fmtBytes(file.size) : 'PDF only · max 10 MB'}
            </p>
          </div>
          <input ref={inputRef} type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
        </div>

        {/* Status */}
        {status === 'uploading' && (
          <div className="mt-4 flex items-center gap-2 text-sm text-[#6B7280]">
            <div className="w-4 h-4 border-2 border-[#E4E7EC] border-t-[#B8FF3C] rounded-full animate-spin" />
            Uploading…
          </div>
        )}
        {status === 'success' && !analyzing && !analysis && (
          <div className="mt-4 flex items-center gap-2 text-sm text-[#374151]">
            <CheckCircle2 className="w-4 h-4 text-[#B8FF3C]" />
            Uploaded successfully — run the analyser to get your score.
          </div>
        )}
        {status === 'error' && (
          <div className="mt-4 flex items-center gap-2 text-sm text-red-500">
            <AlertCircle className="w-4 h-4" />
            {errorMessage}
          </div>
        )}

        <div className="mt-5 flex gap-3">
          <button
            onClick={handleUpload}
            disabled={!file || status === 'uploading'}
            className="flex items-center gap-2 bg-[#B8FF3C] text-[#0A0A0B] font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-[#a8ef2c] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>

          {status === 'success' && (
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="flex items-center gap-2 bg-[#0A0A0B] text-white font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-[#1a1a22] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <BarChart2 className="w-4 h-4" />
              {analyzing ? 'Analysing…' : 'Analyse resume'}
            </button>
          )}
        </div>
      </div>

      {/* Analysis result */}
      {analysis && (
        <div className="bg-white border border-[#E4E7EC] rounded-lg p-6 mb-4 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#0A0A0B]">Analysis result</h2>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">Based on {file?.name}</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-[#0A0A0B]">{analysis.overallScore}</span>
              <span className="text-sm text-[#9CA3AF]">/100</span>
            </div>
          </div>

          <div className="h-1.5 w-full bg-[#E4E7EC] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#B8FF3C] rounded-full transition-all duration-700"
              style={{ width: `${analysis.overallScore}%` }}
            />
          </div>

          {analysis.strengths.length > 0 && (
            <div>
              <h3 className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold mb-2">Strengths</h3>
              <ul className="space-y-1.5">
                {analysis.strengths.map((s, i) => (
                  <li key={i} className="text-[13px] text-[#374151] flex gap-2">
                    <span className="text-[#B8FF3C] font-bold shrink-0 mt-0.5">+</span>{s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {analysis.weaknesses.length > 0 && (
            <div>
              <h3 className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold mb-2">Areas to improve</h3>
              <ul className="space-y-1.5">
                {analysis.weaknesses.map((w, i) => (
                  <li key={i} className="text-[13px] text-[#374151] flex gap-2">
                    <span className="text-[#9CA3AF] shrink-0 mt-0.5">–</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {analysis.recommendations.length > 0 && (
            <div>
              <h3 className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold mb-2">Recommendations</h3>
              <ul className="space-y-1.5">
                {analysis.recommendations.map((r, i) => (
                  <li key={i} className="text-[13px] text-[#374151] flex gap-2">
                    <span className="text-[#6B7280] shrink-0 mt-0.5">→</span>{r}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Upload history */}
      {history.length > 0 && (
        <div className="bg-white border border-[#E4E7EC] rounded-lg overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-[#E4E7EC]">
            <Clock className="w-4 h-4 text-[#9CA3AF]" />
            <span className="text-sm font-semibold text-[#0A0A0B]">Previous uploads</span>
          </div>
          <div className="divide-y divide-[#F3F4F6]">
            {history.map((r, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-3.5 group hover:bg-[#F9FAFB] transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-[#9CA3AF]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-[#0A0A0B] truncate">{r.name}</p>
                  <p className="text-[12px] text-[#9CA3AF]">{fmtDate(r.date)} · {fmtBytes(r.size)}</p>
                </div>
                {r.score !== undefined ? (
                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold text-[#0A0A0B]">{r.score}</span>
                    <span className="text-[11px] text-[#9CA3AF]">/100</span>
                  </div>
                ) : (
                  <span className="text-[11px] text-[#C1C8D4] shrink-0">No score</span>
                )}
                <button
                  onClick={() => removeHistory(i)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-[#F3F4F6] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
