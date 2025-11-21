import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setError('');
    setPlaylistUrl('');

    try {
      // Note: Using 127.0.0.1 to match backend configuration
      const response = await axios.post('http://127.0.0.1:8000/generate', {
        prompt: prompt
      });
      setPlaylistUrl(response.data.link);
    } catch (err) {
      console.error(err);
      setError('Error! Check the backend terminal. You might need to authorize Spotify.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="logo">MoodMix AI</h1>
        <p className="subtitle">Describe your mood. Get a playlist.</p>
        
        <textarea
          className="input-box"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Late night coding session with rain sounds..."
        />

        <button onClick={handleGenerate} disabled={loading} className="btn-generate">
          {loading ? 'AI IS THINKING...' : 'GENERATE PLAYLIST'}
        </button>

        {playlistUrl && (
          <div className="result-box">
            <p>Playlist Ready!</p>
            <a href={playlistUrl} target="_blank" rel="noreferrer" className="btn-spotify">
              OPEN IN SPOTIFY
            </a>
          </div>
        )}

        {error && <p className="error-msg">{error}</p>}
      </div>
    </div>
  );
}

export default App;