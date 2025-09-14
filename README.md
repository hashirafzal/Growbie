# 🌱 Growbie - AI Learning Companion

Growbie is an intelligent learning assistant that provides personalized, step-by-step guidance for learners. It leverages AI to break down complex topics, provide clear explanations, and offer interactive learning experiences.

![Growbie Screenshot](https://via.placeholder.com/800x400?text=Growbie+Screenshot)

## ✨ Features

- 🤖 **Dual AI Provider Support**: Seamlessly switch between Google's and OpenAI's language models
- 🌙 **Dark/Light Mode**: Easy on the eyes, day or night
- ✍️ **Markdown Support**: Rich text formatting for better content presentation
- ⚡ **Real-time Responses**: Instant feedback on each step.
- 📚 **Step-by-Step Learning**: Breaking down complex topics into manageable chunks
- 🎯 **Personalized Guidance**: Adaptive responses based on user's learning pace

## 🚀 Quick Start

### Prerequisites

- Node.js 16.x or higher
- npm or yarn
- A Google AI or OpenAI API key

### Installation

1. **Clone the Repository**
   ```bash
   git clone [repository-url]
   cd growbie
   ```

2. **Set Up the Backend**
   ```bash
   cd backend
   npm install

   # Create and configure your .env file
   cp .env.example .env
   # Edit .env with your API keys
   ```

3. **Set Up the Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

1. Create a new file named `.env` in the `backend` directory:
   ```bash
   cd backend
   touch .env  # On Windows, use: type nul > .env
   ```

2. Add the following environment variables to your `.env` file:

   ```env
   # Google API
   GOOGLE_API_KEY=your_google_api_key_here
   GOOGLE_MODEL=gemini-2.0-flash

   # OpenAI API
   OPENAI_API_KEY=your_openai_key_here
   OPENAI_MODEL=gpt-4o-mini
   ```

   To get your API keys:
   - For Google API key: Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - For OpenAI API key: Visit [OpenAI Platform](https://platform.openai.com/api-keys)

3. Replace `your_google_api_key_here` and `your_openai_key_here` with your actual API keys.

⚠️ **Important**: Never commit your `.env` file or share your API keys. The `.env` file is already included in `.gitignore`.

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will be available at http://localhost:3000

## 🏗️ Project Structure

```
growbie/
├── frontend/                # Frontend application
│   ├── index.html          # Main HTML file
│   ├── app.js             # Frontend JavaScript
│   ├── style.css          # Styles
│   └── package.json       # Frontend dependencies
│
├── backend/                # Backend server
│   ├── server.js          # Express server setup
│   ├── routes/            # API routes
│   │   └── chat.js        # Chat endpoint handlers
│   ├── prompts/           # AI prompt templates
│   │   └── instructor.js  # Main instruction set
│   └── package.json       # Backend dependencies
│
└── README.md              # Project documentation
```

## 💻 API Endpoints

### POST /api/chat
Handles chat interactions with the AI.

**Request Body:**
```json
{
  "message": "string",
  "provider": "google" | "openai"
}
```

**Response:**
```json
{
  "reply": "string"
}
```

## 🛠️ Technology Stack

### Frontend
- Vanilla JavaScript
- CSS3 with animations
- Marked.js for Markdown rendering
- Live Server for development

### Backend
- Node.js & Express.js
- CORS for cross-origin requests
- dotenv for environment variables
- Google AI & OpenAI APIs

## 🔧 Development

### Code Style
- Use ES modules
- Follow JavaScript Standard Style
- Maintain consistent indentation (2 spaces)

### Best Practices
- Keep API keys secure in .env file
- Use meaningful commit messages
- Document new features and changes
- Test thoroughly before committing

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License. See the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for GPT models
- Google for Gemini models
- The open-source community

## 📫 Support

Having issues? Let us know:
- Create an issue in the repository
- Contact: hashirdev9t@gmail.com
---

Made with ❤️ by Hashir Afzal
