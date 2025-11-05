require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Retell = require('retell-sdk');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Retell client
const retellClient = new Retell.default({
  apiKey: process.env.RETELL_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Endpoint to create web call and get access token
app.post('/api/create-web-call', async (req, res) => {
  try {
    console.log('Creating web call for agent:', process.env.RETELL_AGENT_ID);

    const webCallResponse = await retellClient.call.createWebCall({
      agent_id: process.env.RETELL_AGENT_ID,
    });

    console.log('Web call created successfully:', webCallResponse.call_id);

    res.json({
      access_token: webCallResponse.access_token,
      call_id: webCallResponse.call_id,
    });
  } catch (error) {
    console.error('Error creating web call:', error);
    res.status(500).json({
      error: 'Failed to create web call',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Agent ID: ${process.env.RETELL_AGENT_ID}`);
});
