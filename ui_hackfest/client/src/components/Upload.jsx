import React, { useState, useRef } from 'react';
import axios from 'axios';
import { UploadCloud, Loader2, FileText, X } from 'lucide-react';
import Papa from 'papaparse';

const Upload = ({ onProcessed }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleAnalyze = async () => {
    if (!text.trim() && !file) return;
    
    setLoading(true);
    try {
      let reviewPayload = [];

      // 1. If there's a CSV file, parse it first
      if (file) {
        const fileContent = await new Promise((resolve, reject) => {
          Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => resolve(results.data),
            error: (error) => reject(error)
          });
        });

        // Try to find the column containing the text (e.g., "text", "review", "content", or fallback to the first key)
        reviewPayload = fileContent.map((row) => {
          const keys = Object.keys(row);
          const textKey = keys.find(k => ['text', 'review', 'content'].includes(k.toLowerCase())) || keys[0];
          const ratingKey = keys.find(k => ['rating', 'stars', 'score'].includes(k.toLowerCase()));
          const authorKey = keys.find(k => ['author_id', 'user', 'author', 'name'].includes(k.toLowerCase()));
          
          return {
            text: row[textKey] || '',
            rating: ratingKey ? parseInt(row[ratingKey], 10) || 3 : 3,
            author_id: authorKey ? row[authorKey] : 'csv_user'
          };
        }).filter(r => r.text && r.text.trim().length > 0);
      }

      // 2. Add any manual text entered
      if (text.trim()) {
        const textReviews = text.split('\n').filter(r => r.trim().length > 0).map(r => ({
          text: r.trim(),
          rating: 3,
          author_id: 'manual_input'
        }));
        reviewPayload = [...reviewPayload, ...textReviews];
      }

      if (reviewPayload.length === 0) {
        alert("No valid reviews found to process.");
        setLoading(false);
        return;
      }

      // Call our Node API Gateway
      const response = await axios.post('http://localhost:5050/api/analyze', {
        product_id: '60d21b4667d0d8992e610c85', // dummy id
        reviews: reviewPayload
      });

      if (response.data && response.data.data) {
        onProcessed(response.data.data);
        setText('');
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error analyzing reviews:', error);
      alert('Failed to analyze. Make sure backend is running on port 5050.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.name.endsWith('.csv')) {
      setFile(selectedFile);
    } else {
      alert("Please upload a valid .csv file");
    }
  };

  return (
    <div className="glass p-6 rounded-2xl flex flex-col gap-4">
      <div className="flex items-center gap-2 mb-2">
        <UploadCloud className="text-purple-400" size={20} />
        <h2 className="text-lg font-medium">Ingest Raw Reviews</h2>
      </div>
      <p className="text-sm text-white/50 leading-relaxed mb-2">
        Paste raw customer reviews or upload a CSV file. Each entry will be processed as a separate review through our AI Agents.
      </p>
      
      {/* CSV File Dropzone / Selector */}
      <div 
        className={`w-full border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-colors cursor-pointer ${file ? 'border-purple-500/50 bg-purple-500/5' : 'border-white/10 hover:border-white/20 bg-black/40'}`}
        onClick={() => !file && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          accept=".csv" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
        />
        
        {file ? (
          <div className="flex items-center gap-3 w-full justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                <FileText size={20} />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-white/90">{file.name}</p>
                <p className="text-xs text-white/50">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <button 
              className="p-1 hover:bg-white/10 rounded transition-colors text-white/50 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-sm font-medium text-white/80">Click to upload a CSV file</p>
            <p className="text-xs text-white/40 mt-1">Columns: text, rating, author_id</p>
          </div>
        )}
      </div>

      <textarea
        className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-white/80 placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-purple-500/50 resize-none"
        placeholder="Or paste text directly... (e.g. This product broke immediately.)"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAnalyze}
        disabled={loading || (!text.trim() && !file)}
        className="mt-2 w-full py-3 rounded-xl bg-white text-black font-medium text-sm hover:bg-white/90 disabled:bg-white/20 disabled:text-white/40 transition-colors flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : 'Run Intelligence Engine'}
      </button>
    </div>
  );
};

export default Upload;
