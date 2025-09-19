# Code Editor

A modern, web-based code editor built with React and Vite, featuring a clean interface and support for multiple programming languages.

![Code Editor Screenshot](./public/screenshot.png)

## Features

- 🌓 Dark/Light mode toggle
- 🎨 Syntax highlighting
- 🔤 Multiple language support
- ▶️ Code execution capability
- 📝 Real-time output display
- 📊 Line numbers
- ⌨️ Tab indentation support
- 🎯 Clean, responsive interface

## Tech Stack

- React 19.1.1
- Vite
- CSS Modules
- Modern JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ShivamrawatDev/code-editor.git
   ```

2. Navigate to the project directory:
   ```bash
   cd code-editor
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Usage

1. Select your preferred programming language from the dropdown menu
2. Write or paste your code in the editor
3. Click the "Run" button to execute the code
4. View the output in the right panel
5. Toggle between dark and light modes using the theme switch in the navbar

## Project Structure

```
src/
├── components/
│   ├── CodeInput.jsx      # Main code editor component
│   ├── CodeOutput.jsx     # Output display component
│   ├── LanguageSelector.jsx # Language selection dropdown
│   └── navbar.jsx         # Navigation bar with theme toggle
├── App.jsx               # Main application component
└── main.jsx             # Application entry point
```

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with [React](https://reactjs.org/) and [Vite](https://vitejs.dev/)
- Inspired by modern code editors and IDEs
