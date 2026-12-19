Your AI Developer Assistant 🤖

An AI-powered developer assistant that helps programmers generate code, debug errors, understand programming concepts, and improve their development skills.

Built with React, Vite, Node.js, Express, and the OpenAI API.

✨ Features

- AI-powered programming assistant
- Code generation
- Code debugging and error explanations
- Programming tutorials and learning support
- Modern responsive user interface
- Markdown-formatted AI responses
- Copy AI-generated answers
- New conversation functionality
- Secure server-side API key handling
- Mobile-friendly design

🛠️ Technologies

- React
- JavaScript
- Vite
- Node.js
- Express.js
- OpenAI API
- CSS
- Lucide React

📁 Project Structure

your-ai-developer-assistant/
├── server/
│   └── index.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── vite.config.js
└── README.md

🚀 Getting Started

1. Install Node.js

Download and install Node.js from:

https://nodejs.org/

2. Clone the repository

git clone https://github.com/YOUR_USERNAME/your-ai-developer-assistant.git

3. Open the project

cd your-ai-developer-assistant

4. Install dependencies

npm install

5. Configure the API key

Copy ".env.example" and rename the copy to ".env".

Add your OpenAI API key:

OPENAI_API_KEY=your_actual_api_key
OPENAI_MODEL=gpt-6.3-astra
PORT=3000

Get your API key:

https://platform.openai.com/api-keys

Make sure your API account has access to the selected model and sufficient API credits.

6. Start the backend

Open a terminal:

npm run server

7. Start the frontend

Open a second terminal:

npm run dev

8. Open the application

Visit:

http://localhost:5173

Your AI Developer Assistant is ready!

🏗️ Production Build

Build the frontend:

npm run build

Start the production server:

npm start

Open:

http://localhost:3000

🔐 Security

- API keys are stored in environment variables.
- ".env" is excluded from Git.
- API requests are processed through the backend.
- Do not publish private credentials.

For public deployment, add authentication, rate limiting, and usage controls to protect your API endpoint.

📸 Screenshots

Add your application screenshots here after running the project.

![Application Screenshot](screenshots/home.png)

🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork this repository.
2. Create a feature branch.
3. Commit your changes.
4. Submit a pull request.

📄 License

This project is licensed under the MIT License.

See the "LICENSE" file for details.

---

Built with ❤️ for developers and learners.
