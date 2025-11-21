# MoodMix AI 🎵

A full-stack generative AI application that creates curated Spotify playlists based on natural language moods.

## 🛠 Tech Stack
* **Frontend:** React, CSS3, Axios
* **Backend:** Python, FastAPI
* **AI:** OpenAI GPT-4 API
* **Auth:** Spotify OAuth 2.0

## ✨ Features
* **Natural Language Processing:** Converts prompts like "sad rainy day jazz" into structured metadata.
* **Automated Curation:** Instantly builds playlists in your Spotify account.
* **Secure Auth:** Handles OAuth token exchange securely.

## 🚀 How to Run Locally
1. Clone the repo
2. Setup Backend:
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload
3. Setup Frontend:
   ```bash
    cd frontend
    npm install
    npm start
