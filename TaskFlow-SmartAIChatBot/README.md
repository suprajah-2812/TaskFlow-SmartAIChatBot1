
# TaskFlow-SmartAIChatBot

## 📌 Project Overview
TaskFlow-SmartAIChatBot is a smart AI-powered chatbot system designed to help users manage tasks and interact with an AI assistant seamlessly.

## ✨ Features
- AI-powered chatbot for smart conversations.
- Task management and organization features.
- Backend server with Node.js and Express.
- Easy integration with frontend.
- Environment-based configuration with `.env` file.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express
- **AI Integration:** Google Generative AI API (from `@google/generative-ai`)
- **Package Manager:** npm

## 📂 Folder Structure
```
TaskFlow-SmartAIChatBot/
 └── TaskFlow-SmartAIChatBot/
     ├── backend/          # Backend server files
     │   ├── server.js     # Main backend entry point
     │   ├── package.json  # Backend dependencies
     │   ├── .env          # Environment variables (API keys, configs)
     │   └── node_modules/ # Installed packages
```

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repo-url>
cd TaskFlow-SmartAIChatBot/TaskFlow-SmartAIChatBot/backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file inside the `backend/` folder and add:
```
API_KEY=your_google_api_key_here
PORT=5000
```

### 4. Start the Server
```bash
node server.js
```

The backend will start on **http://localhost:5000**

## 🚀 Usage
- Connect this backend with your frontend app.
- Use API endpoints for chatbot interactions and task management.

## 🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## 📜 License
This project is licensed under the MIT License.
