# Email Reply Generator Backend

A Spring Boot REST API that generates intelligent email replies using Google's Gemini AI API. This service allows users to generate contextual email responses with customizable tone settings.

## Features

- 🤖 AI-powered email reply generation using Google Gemini API
- 🎨 Customizable tone (professional, casual, friendly, etc.)
- 🚀 RESTful API built with Spring Boot
- ⚡ Reactive HTTP client using WebFlux
- 🔧 Easy configuration via environment variables
- 🌐 CORS enabled for cross-origin requests

## Tech Stack

- **Java 21**
- **Spring Boot 4.0.3**
- **Spring WebFlux** - For reactive HTTP calls
- **Spring Web MVC** - For REST API
- **Lombok** - For reducing boilerplate code
- **Google Gemini AI API** - For AI-powered text generation
- **Maven** - Build tool

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd email-writer-backend
   ```

2. **Set up environment variables**
   
   Create a `.env` file or set the following environment variables:
   ```bash
   export GEMINI_KEY=your_gemini_api_key_here
   export GEMINI_URL=https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=
   ```

3. **Build the project**
   ```bash
   ./mvnw clean install
   ```

4. **Run the application**
   ```bash
   ./mvnw spring-boot:run
   ```

   The application will start on `http://localhost:8080`

## Configuration

The application can be configured via environment variables in `application.properties`:

```properties
spring.application.name=email-writer-sb

# Gemini API Configuration
gemini.api.key=${GEMINI_KEY}
gemini.api.url=${GEMINI_URL}
```

## API Documentation

### Generate Email Reply

Generates an AI-powered email reply based on the provided email content and tone.

**Endpoint:** `POST /api/email/generate`

**Request Body:**
```json
{
  "emailContent": "The original email content that needs a reply",
  "tone": "professional"
}
```

**Parameters:**
- `emailContent` (required): The original email content that you want to reply to
- `tone` (optional): The desired tone for the reply. Defaults to "professional" if not provided.
  - Examples: "professional", "casual", "friendly", "formal", "enthusiastic"

**Response:**
```json
"Dear [Name],\n\nThank you for your email...\n\nBest regards"
```

**Example cURL Request:**
```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
    "emailContent": "Hi, I would like to schedule a meeting to discuss the project timeline.",
    "tone": "professional"
  }'
```

**Example JavaScript Fetch:**
```javascript
fetch('http://localhost:8080/api/email/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    emailContent: 'Hi, I would like to schedule a meeting to discuss the project timeline.',
    tone: 'professional'
  })
})
.then(response => response.text())
.then(data => console.log(data));
```

## Project Structure

```
email-writer-backend/
├── src/
│   ├── main/
│   │   ├── java/com/email/writer/
│   │   │   ├── EmailWriterSbApplication.java    # Main application class
│   │   │   ├── controller/
│   │   │   │   └── EmailGeneratorController.java # REST API controller
│   │   │   ├── entity/
│   │   │   │   └── EmailRequest.java             # Request DTO
│   │   │   └── service/
│   │   │       └── EmailGeneratorService.java    # Business logic for email generation
│   │   └── resources/
│   │       └── application.properties             # Application configuration
│   └── test/
│       └── java/com/email/writer/
│           └── EmailWriterSbApplicationTests.java # Test class
├── pom.xml                                        # Maven configuration
└── README.md                                      # This file
```

## How It Works

1. The API receives an email content and optional tone from the client
2. The service constructs a prompt for the Gemini AI based on the input
3. A reactive HTTP call is made to Google's Gemini API
4. The AI-generated response is extracted and returned to the client
5. Error handling ensures graceful degradation if the API call fails

## Error Handling

If the Gemini API fails or returns an unexpected response, the service returns:
```
"Sorry, I couldn't generate a response at this time."
```

## Development

To run the application in development mode with auto-reload:
```bash
./mvnw spring-boot:run
```

## CORS Configuration

The API is configured to accept requests from all origins (`*`). For production, consider restricting this in the `@CrossOrigin` annotation:

```java
@CrossOrigin(origins = "https://your-frontend-domain.com")
```

## Troubleshooting

### Common Issues

1. **"API Key not found"**
   - Make sure you've set the `GEMINI_KEY` environment variable
   - Verify your API key is valid

2. **"Connection refused"**
   - Check that the Gemini API URL is correct
   - Verify your internet connection

3. **"Port 8080 already in use"**
   - Change the port in `application.properties`: `server.port=8081`

## Future Enhancements

- [ ] Add authentication and authorization
- [ ] Implement rate limiting
- [ ] Add response caching
- [ ] Support multiple email threads
- [ ] Add email template selection
- [ ] Implement database storage for history
- [ ] Add more AI model options