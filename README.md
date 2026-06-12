# AI Text Simplifier Chrome Extension

A Chrome extension that allows users to highlight text on any website and instantly simplify it using OpenAI.

## Features

- Highlight text anywhere on the web
- Floating "Simplify" button
- Multiple AI modes:
  - Simplify
  - Explain Like I'm 10
  - Summarize
  - Professor Mode
- Draggable results popup
- Copy-to-clipboard support
- Response caching
- Flask backend with OpenAI integration

## Tech Stack

Frontend:
- HTML
- CSS
- JavaScript
- Chrome Extension APIs

Backend:
- Python
- Flask
- OpenAI API

## Architecture

Chrome Extension
→ Flask Backend
→ OpenAI API
→ Simplified Response

## Installation

1. Clone repository
2. Install Python dependencies

```bash
pip install -r requirements.txt
```

3. Create a `.env` file

```env
OPENAI_API_KEY=your_key_here
```

4. Run backend

```bash
python app.py
```

5. Load the extension in Chrome using Developer Mode

## Future Improvements

- User accounts
- Simplification history
- Cloud deployment
- Additional AI modes
