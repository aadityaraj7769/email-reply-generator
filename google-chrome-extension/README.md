# Email Reply Generator Chrome Extension

An AI-powered Chrome extension that integrates with Gmail to help you generate professional email replies with customizable tones. The extension adds a convenient toolbar button and tone selector directly into Gmail's compose interface.

## 🎯 Features

- **AI-Powered Reply Generation**: Automatically generates contextual email replies based on the original email content
- **Customizable Tone**: Choose from multiple tone options to match your communication style
- **Seamless Gmail Integration**: Works directly within Gmail's compose window
- **Real-time Generation**: Quick API-based generation with visual feedback

## 📋 Prerequisites

Before using this extension, ensure you have:

1. **Google Chrome Browser** (or Chromium-based browser)
2. **Backend API Server** running on `http://localhost:8080`
   - The server must provide a `/api/email/generate` endpoint
   - Accepts POST requests with JSON payload

## 🚀 Installation

### Step 1: Load the Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select the `hello-world-extension` folder
5. The extension should now appear in your extensions list

### Step 2: Start Your Backend API

Ensure your backend server is running on `http://localhost:8080` and provides the required endpoint.

### Step 3: Open Gmail

1. Navigate to [Gmail](https://mail.google.com)
2. Open any email or compose a new one
3. You should see the AI Reply button and tone dropdown in the compose toolbar

## 📖 How to Use

1. **Open Gmail** and click on any email you want to reply to
2. Click the **Reply** or **Compose** button to open the compose window
3. **Select a tone** from the dropdown menu:
   - Professional
   - Friendly
   - Casual
   - Formal
   - Confident
4. Click the **AI Reply** button
5. The button will show "Generating..." while processing
6. The generated reply will be automatically inserted into the compose box
7. Review and edit the generated reply as needed
8. Send your email!

## 🏗️ Project Structure

```
hello-world-extension/
├── manifest.json       # Chrome extension configuration
├── content.js          # Main extension logic and Gmail integration
├── content.css         # Stylesheet for custom UI elements (currently empty)
└── README.md          # This file
```

### File Descriptions

#### `manifest.json`
Defines the extension configuration including:
- Extension name and description
- Required permissions (`activeTab`, `storage`)
- Host permissions for Gmail and localhost API
- Content scripts that run on Gmail pages

#### `content.js`
Contains the core functionality:
- **UI Components**: Creates AI button and tone dropdown
- **Gmail Integration**: Detects compose windows and injects custom UI
- **API Communication**: Sends requests to backend with email content and tone
- **Text Insertion**: Modern implementation using Selection API (not deprecated `execCommand`)

#### `content.css`
Reserved for custom styling (currently empty, inline styles are used)

## 🔌 API Endpoint Specification

### Request

**Endpoint**: `POST http://localhost:8080/api/email/generate`

**Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "emailContent": "Original email text that requires a reply...",
  "tone": "professional"
}
```

### Response

**Content-Type**: `text/plain`

**Body**: Generated email reply text

### Example

```javascript
// Request
{
  "emailContent": "Hi, I wanted to discuss the project timeline...",
  "tone": "friendly"
}

// Response (plain text)
"Hi! Thanks for reaching out. I'd be happy to discuss the project timeline with you. When would be a good time for a quick call?"
```

## 🎨 Available Tones

The extension supports the following tone options:

| Tone | Description |
|------|-------------|
| **Professional** | Formal business communication |
| **Friendly** | Warm and approachable |
| **Casual** | Relaxed and informal |
| **Formal** | Very professional and structured |
| **Confident** | Assertive and decisive |

## 🔧 Technical Details

### Key Functions

#### `createAIButton()`
Creates the main AI Reply button with Gmail-like styling.

#### `createToneDropdown()`
Creates a dropdown selector for tone options with proper styling and event handling.

#### `insertTextIntoComposeBox(composeBox, text)`
Modern implementation for inserting generated text into Gmail's contenteditable compose box using the Selection API instead of the deprecated `document.execCommand()`.

#### `findComposeToolbar()`
Locates Gmail's compose toolbar using multiple selector strategies for robustness.

#### `getEmailContent()`
Extracts the original email content from various Gmail email display elements.

#### `injectButton()`
Main injection function that adds UI elements to the compose toolbar and sets up event handlers.

### DOM Observer

The extension uses a `MutationObserver` to detect when Gmail opens compose windows:

```javascript
observer.observe(document.body, {
    childList: true,
    subtree: true
});
```

This ensures the AI Reply button appears automatically whenever a compose window opens.

## 🔒 Permissions Explained

The extension requires the following permissions:

- **activeTab**: Access the current Gmail tab
- **storage**: Store user preferences (for future use)
- **host_permissions**:
  - `http://localhost:8080/*`: Communicate with the local API server
  - `*://mail.google.com/*`: Inject scripts into Gmail pages

## 📝 Development Notes

### Modifying the Extension

1. Make changes to `content.js`, `content.css`, or `manifest.json`
2. Go to `chrome://extensions/`
3. Click the **Reload** button on the extension card
4. Refresh your Gmail tab to see changes

### Debugging

- Use `console.log()` statements in `content.js`
- Open Chrome DevTools on the Gmail page (F12)
- Check the Console tab for logs and errors
- Use the Network tab to monitor API requests

**Version**: 1.0  
**Last Updated**: March 1, 2026
