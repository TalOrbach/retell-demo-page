# Retell Voice Agent Demo

A sleek web interface for interacting with Retell AI voice agents. Features real-time transcription in a chat-style interface with a luxurious dark navy and gold design.

## Features

- 🎙️ Real-time voice conversation in your browser
- 💬 Live chat-style transcript display
- 🎨 Premium dark navy and gold UI
- ✨ Animated avatar that pulses when agent speaks
- 🔒 Secure token generation via backend

## Prerequisites

- Node.js (v14 or higher)
- A Retell AI account with an API key
- A configured Retell agent

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/TalOrbach/retell-demo-page.git
cd retell-demo-page
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure your credentials

Create a `.env` file in the root directory:

```env
RETELL_API_KEY=your_api_key_here
RETELL_AGENT_ID=your_agent_id_here
PORT=3000
```

**Where to find these values:**

- **RETELL_API_KEY**: Get this from your [Retell AI Dashboard](https://beta.retellai.com/dashboard) → Settings → API Keys
- **RETELL_AGENT_ID**: Found in your Retell AI Dashboard → Agents → Select your agent → Copy the Agent ID (starts with `agent_`)

### 4. Run the server

```bash
npm start
```

### 5. Open in browser

Navigate to `http://localhost:3000` and click "Start Call" to begin talking with your agent.

## Using with Different Agents

To switch to a different agent, simply update the `RETELL_AGENT_ID` in your `.env` file:

```env
RETELL_AGENT_ID=agent_your_new_agent_id_here
```

Restart the server and you'll be connected to the new agent.

## Project Structure

```
retell-demo-page/
├── server.js           # Express backend for token generation
├── public/
│   └── index.html      # Frontend interface
├── package.json        # Dependencies
├── .env               # Your credentials (not tracked in git)
└── .gitignore         # Excludes sensitive files
```

## How It Works

1. **Frontend** requests an access token from the backend
2. **Backend** calls Retell's API with your credentials to generate a secure token
3. **Frontend** uses the token to establish a WebRTC connection with your voice agent
4. **Real-time transcript** updates as you and the agent speak

## Security

- API keys are stored in `.env` and never exposed to the client
- `.env` is excluded from git via `.gitignore`
- Access tokens expire after 30 seconds if not used

## Customization

### Change the Title

Edit `public/index.html` line 273:

```html
<h1>Voice Agent Demo</h1>
```

### Adjust Colors

The color scheme is defined in the `<style>` section of `public/index.html`:

- Navy: `#0a1628`, `#1a2940`, `#0f1922`
- Gold: `#d4af37`, `#c5a572`

## Troubleshooting

**"Failed to get access token"**
- Verify your `RETELL_API_KEY` is correct
- Check that the server is running on port 3000

**"Access token expired"**
- Tokens expire in 30 seconds. Click "Start Call" again to get a new token

**No audio/microphone not working**
- Grant microphone permissions when prompted by your browser
- Check your browser's microphone settings

## License

MIT

## Credits

Built with [Retell AI](https://www.retellai.com/)
