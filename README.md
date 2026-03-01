# Email Reply Generator

An AI-powered email reply generation system that helps users craft contextual email responses with customizable tones using Google's Gemini AI.

## 🏗️ Architecture

This project consists of three main components:

### 1. Backend API (`email-writer-backend/`)
Spring Boot REST API that integrates with Google Gemini AI to generate intelligent email replies.
- **Tech**: Java 21, Spring Boot 4.0.3, WebFlux
- **Port**: 8080
- **[View detailed documentation →](email-writer-backend/README.md)**

### 2. Frontend (`email-writer-frontend/`)
Streamlit-based web interface for generating email replies.
- **Tech**: Python, Streamlit
- **Interface**: Web-based UI

### 3. Chrome Extension (`google-chrome-extension/`)
Browser extension that integrates directly into Gmail for seamless reply generation.
- **Tech**: JavaScript, Chrome Extension API
- **[View detailed documentation →](google-chrome-extension/README.md)**

## 🚀 Quick Start

1. **Start the Backend**
   ```bash
   cd email-writer-backend
   export GEMINI_KEY=your_api_key
   ./mvnw spring-boot:run
   ```

2. **Run the Frontend** (Optional)
   ```bash
   cd email-writer-frontend
   streamlit run streamlit_app.py
   ```

3. **Install Chrome Extension** (Optional)
   - Open `chrome://extensions/`
   - Enable Developer mode
   - Load unpacked extension from `google-chrome-extension/`

## 📝 Features

- ✨ AI-powered email reply generation
- 🎨 Multiple tone options (Professional, Casual, Friendly, Formal)
- 🌐 Multiple interfaces (Web, Chrome Extension)
- ⚡ Real-time generation
- 🔌 RESTful API

## 📚 Documentation

For detailed setup instructions, API endpoints, and configuration options, please refer to the README files in each component directory.

## 🔑 Requirements

- Java 21 (for backend)
- Python 3.x (for frontend)
- Google Gemini API Key
- Chrome/Chromium browser (for extension)
