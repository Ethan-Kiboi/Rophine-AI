# Rophine AI Chat Application

A modern, web-based AI chat application powered by Rophine AI (Groq API). Features a beautiful UI with real-time conversation capabilities and local storage for chat history.

## Features

- **Modern UI**: Clean, responsive design with black and pink theme
- **Real-time Chat**: Interactive conversation with Rophine AI
- **Markdown Support**: Asterisk-based formatting (*italic* and **bold**)
- **Multiple Models**: Support for Llama 3.3, Llama 3.1, Mixtral, and Gemma models
- **Customizable Settings**: Adjust temperature and model parameters
- **Local Storage**: Saves conversation history and settings locally
- **Character Counter**: Track message length with 3,200 character limit
- **Typing Indicators**: Visual feedback when AI is responding
- **Error Handling**: Graceful error handling with user-friendly messages

## Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Application**:
   ```bash
   npm start
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:3000`

## Usage

1. The application comes pre-configured with your Groq API key
2. Type your message in the input field and press Enter or click Send
3. Use Shift+Enter for new lines in your message
4. Access settings to change the model or adjust parameters
5. Clear chat history using the Clear Chat button

## API Configuration

The application is configured to use:
- **API Key**: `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` (pre-configured)
- **Base URL**: `https://api.groq.com/openai/v1`
- **Default Model**: `llama-3.3-70b-versatile` (Llama 3.3 70B)
- **Temperature**: 0.7 (adjustable in settings)

## Project Structure

```
Rophine-AI/
├── index.html          # Main HTML file with UI structure
├── script.js           # JavaScript application logic
├── package.json        # Node.js dependencies and scripts
└── README.md          # This file
```

## Customization

### Changing API Key
1. Click the settings button (⚙️) in the header
2. Update the Groq API key field
3. Click Save

### Adjusting Model Parameters
1. Open settings
2. Select between `Llama 3.3 70B`, `Llama 3.1 8B`, `Mixtral 8x7B`, or `Gemma 2 9B`
3. Adjust temperature slider (0.0 = precise, 1.0 = creative)
4. Click Save

## Browser Compatibility

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Security Notes

- API key is stored locally in browser storage
- No server-side storage of conversations
- All API calls made directly from browser to Groq

## Troubleshooting

### API Errors
- Verify your Groq API key is valid and active
- Check internet connection
- Ensure Groq API service is available

### Local Issues
- Clear browser cache if settings don't persist
- Check browser console for error messages
- Ensure JavaScript is enabled

## Development

To run in development mode:
```bash
npm run dev
```

This uses the `serve` package to host the files locally.

## License

MIT License - feel free to modify and distribute.
