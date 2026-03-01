package com.email.writer.service;

import com.email.writer.entity.EmailRequest;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;


@Service
public class EmailGeneratorService {

    private final WebClient webClient;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    @Value("${gemini.api.url}")
    private String geminiApiUrl;

    public EmailGeneratorService(WebClient webClient) {
        this.webClient = webClient;
    }

    public String generateEmailReply(EmailRequest emailRequest) {

          String generatorPrompt = buildPrompt(emailRequest);

          Map<String, Object> requestBody = Map.of(
              "contents", new Object[] {
                  Map.of("parts", new Object[] {
                      Map.of("text", generatorPrompt)
                  })
              }
          );
            String urlKey = geminiApiUrl + geminiApiKey;
          String response = webClient.post()
              .uri(geminiApiUrl + geminiApiKey)
              .header("Content-Type", "application/json")
              .bodyValue(requestBody)
              .retrieve()
              .bodyToMono(String.class)
              .block();

          return extractResponseContent(response);
      }

  private String extractResponseContent(String response) {
      try {
          ObjectMapper mapper = new ObjectMapper();
          JsonNode rootNode = mapper.readTree(response);
          return rootNode.path("candidates")
              .get(0)
              .path("content")
              .path("parts")
              .get(0)
              .path("text")
              .asString();
      }catch (Exception e) {
          return "Sorry, I couldn't generate a response at this time.";
      }
  }

  private String buildPrompt(EmailRequest emailRequest) {
          StringBuilder promptBuilder = new StringBuilder();
          promptBuilder.append("You are an email assistant that helps users generate email replies. "
                                                + "Please don't generate the subject line.");

          if(emailRequest.getTone() != null && !emailRequest.getTone().isEmpty()) {
              promptBuilder.append(" The tone of the email should be ").append(emailRequest.getTone()).append(".");
          } else {
              promptBuilder.append(" The tone of the email should be professional.");
          }

          promptBuilder.append(" Here is the email content that needs a reply: ").append(emailRequest.getEmailContent());

          return promptBuilder.toString();
    }
}
