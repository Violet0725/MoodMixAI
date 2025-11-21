# MoodMix AI 🎵

A full-stack generative AI application that creates curated Spotify playlists based on natural language moods.
<img width="1885" height="907" alt="image" src="https://github.com/user-attachments/assets/f6234273-a151-4c6a-be6b-909f6e405a6c" />

## 🛠 Tech Stack
* **Frontend:** React, CSS3, Axios
* **Backend:** Python, FastAPI
* **AI:** OpenAI GPT-4 API
* **Auth:** Spotify OAuth 2.0

## ✨ Features
* **Natural Language Processing:** Converts prompts like "sad rainy day jazz" into structured metadata.
* **Automated Curation:** Instantly builds playlists in your Spotify account.
* **Secure Auth:** Handles OAuth token exchange securely.

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### **1. Prerequisites**
- Node.js & npm installed
- Python 3.8+ installed
- Spotify Developer Account (for Client ID/Secret)
- OpenAI API Key (with active credits)

### **2. Clone the Repository**
```bash
git clone [https://github.com/Violet0725/MoodMix-AI.git](https://github.com/Violet0725/MoodMix-AI.git)
cd MoodMix-AI
```

### **3. Backend Setup**
Navigate to the backend folder and install Python dependencies.

```bash
cd backend
pip install fastapi uvicorn spotipy openai python-dotenv
```

**Configure Environment Variables:**
Create a file named `.env` in the `backend/` directory and add your keys:

```ini
OPENAI_API_KEY=sk-proj-your_openai_key_here
SPOTIPY_CLIENT_ID=your_spotify_client_id
SPOTIPY_CLIENT_SECRET=your_spotify_client_secret
```

> **Note:** Ensure your Spotify Dashboard Redirect URI is set to `http://127.0.0.1:8000/callback`

### **4. Frontend Setup**
Open a new terminal, navigate to the frontend folder, and install dependencies.

```bash
cd ../frontend
npm install
```

---

## 🚀 Usage

You need to run both the backend and frontend terminals simultaneously.

**Terminal 1: Start Backend**
```bash
# Inside /backend folder
python -m uvicorn main:app --reload
```

**Terminal 2: Start Frontend**
```bash
# Inside /frontend folder
npm start
```

Visit **`http://localhost:3000`** in your browser.

1. Type your mood (e.g., *"Songs for a road trip through the desert"*).
2. Click **Generate Playlist**.
3. (First time only) Check your backend terminal to authorize Spotify access.
4. Enjoy your new playlist!

## 👤 Author

**Eric Zhou**
- [GitHub](https://github.com/Violet0725)
- [LinkedIn](https://www.linkedin.com/in/ericzhou040725)
- [Portfolio](https://violet0725.github.io/my-portfolio/)

