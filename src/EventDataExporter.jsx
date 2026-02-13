import React, { useState } from 'react';
import { Download, Database, FileSpreadsheet, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

const EventDataExporter = () => {
  const [selectedEvent, setSelectedEvent] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  // 🔥 EVENTS LIST (CONSONITE ADDED)
  const events = [
    { id: 'consonite', name: 'Consonite' }, // ⭐ added
    { id: 'wallstreet', name: 'Wallstreet' },
    { id: 'ipl', name: 'IPL Auction' },
    { id: 'startup', name: 'Startup Expo' },
    { id: 'jugaad', name: 'Jugaad' },
  ];

  const handleDownload = async () => {
    if (!selectedEvent) {
      setStatus({ type: 'error', message: 'Please select an event.' });
      return;
    }

    setLoading(true);
    setStatus({ type: 'info', message: 'Connecting to MongoDB and generating file...' });

    try {
      const response = await fetch(
        `https://register-user-backend-slyu.onrender.com/api/export?event=${selectedEvent}`
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Export failed');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        `${selectedEvent}_data_${new Date().toISOString().split('T')[0]}.xlsx`
      );
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      setStatus({ type: 'success', message: 'Excel file downloaded successfully!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Database className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold">
              E-Cell VNIT <span className="text-indigo-500">Exporter</span>
            </h1>
          </div>

          <div className="space-y-6">

            {/* Dropdown */}
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
                Select Event Database
              </label>

              <select
                value={selectedEvent}
                onChange={(e) => {
                  setSelectedEvent(e.target.value);
                  setStatus({ type: '', message: '' });
                }}
                disabled={loading}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-50 transition-all cursor-pointer"
              >
                <option value="">Choose an event...</option>
                {events.map(ev => (
                  <option key={ev.id} value={ev.id}>
                    {ev.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              disabled={loading || !selectedEvent}
              className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold py-4 rounded-xl transition-all"
            >
              {loading 
                ? <RefreshCw className="w-5 h-5 animate-spin" /> 
                : <FileSpreadsheet className="w-5 h-5" />
              }
              {loading ? "GENERATING..." : "DOWNLOAD EXCEL"}
            </button>

            {/* Status Message */}
            {status.message && (
              <div className={`flex items-center gap-3 p-4 rounded-xl text-xs font-medium border animate-in fade-in zoom-in duration-300 ${
                status.type === 'error'
                  ? 'bg-red-500/10 border-red-500/20 text-red-400'
                  : status.type === 'success'
                  ? 'bg-green-500/10 border-green-500/20 text-green-400'
                  : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
              }`}>
                {status.type === 'error'
                  ? <AlertCircle className="w-4 h-4 shrink-0" />
                  : <CheckCircle className="w-4 h-4 shrink-0" />
                }
                {status.message}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDataExporter;
