package com.rescuemind.agent;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.client.RestTemplate;

import java.util.*;

/**
 * BaseAgent — supports both OpenRouter (free) and Anthropic API.
 *
 * Priority:
 *   1. OPENROUTER_API_KEY  → free models (meta-llama, mistral, gemma)
 *   2. ANTHROPIC_API_KEY   → Claude (paid)
 *   3. Neither set         → returns mock response
 */
public abstract class BaseAgent {

    @Value("${openrouter.api.key:}")
    private String openRouterKey;

    @Value("${anthropic.api.key:}")
    private String anthropicKey;

    @Value("${openrouter.model:meta-llama/llama-3.1-8b-instruct:free}")
    private String openRouterModel;

    @Value("${anthropic.model:claude-sonnet-4-6}")
    private String anthropicModel;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public abstract String getAgentName();
    public abstract String getSystemPrompt();

    @SuppressWarnings("unchecked")
    protected Map<String, Object> call(String userMessage) {
        // 1. Try OpenRouter
        if (openRouterKey != null && !openRouterKey.isBlank()) {
            return callOpenRouter(userMessage);
        }
        // 2. Try Anthropic
        if (anthropicKey != null && !anthropicKey.isBlank()) {
            return callAnthropic(userMessage);
        }
        // 3. Mock
        System.out.println("[" + getAgentName() + "] No API key — returning mock. Set OPENROUTER_API_KEY or ANTHROPIC_API_KEY.");
        return mockResponse();
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> callOpenRouter(String userMessage) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + openRouterKey);
            headers.set("HTTP-Referer", "http://localhost:8080");
            headers.set("X-Title", "RescueMind AI");

            Map<String, Object> body = new LinkedHashMap<>();
            body.put("model", openRouterModel);
            body.put("max_tokens", 1000);
            body.put("messages", List.of(
                Map.of("role", "system", "content", getSystemPrompt()),
                Map.of("role", "user",   "content", userMessage)
            ));

            ResponseEntity<Map> response = restTemplate.exchange(
                "https://openrouter.ai/api/v1/chat/completions",
                HttpMethod.POST,
                new HttpEntity<>(body, headers),
                Map.class
            );

            List<Map<String, Object>> choices =
                (List<Map<String, Object>>) response.getBody().get("choices");
            Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
            String text = (String) message.get("content");
            String clean = text.replaceAll("```json|```", "").trim();
            return objectMapper.readValue(clean, Map.class);

        } catch (Exception e) {
            System.err.println("[" + getAgentName() + "] OpenRouter error: " + e.getMessage());
            return mockResponse();
        }
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> callAnthropic(String userMessage) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("x-api-key", anthropicKey);
            headers.set("anthropic-version", "2023-06-01");

            Map<String, Object> body = new LinkedHashMap<>();
            body.put("model", anthropicModel);
            body.put("max_tokens", 1000);
            body.put("system", getSystemPrompt());
            body.put("messages", List.of(Map.of("role", "user", "content", userMessage)));

            ResponseEntity<Map> response = restTemplate.exchange(
                "https://api.anthropic.com/v1/messages",
                HttpMethod.POST,
                new HttpEntity<>(body, headers),
                Map.class
            );

            List<Map<String, Object>> content =
                (List<Map<String, Object>>) response.getBody().get("content");
            String text = (String) content.get(0).get("text");
            String clean = text.replaceAll("```json|```", "").trim();
            return objectMapper.readValue(clean, Map.class);

        } catch (Exception e) {
            System.err.println("[" + getAgentName() + "] Anthropic error: " + e.getMessage());
            return mockResponse();
        }
    }

    private Map<String, Object> mockResponse() {
        return Map.of(
            "agent",  getAgentName(),
            "status", "MOCK — set OPENROUTER_API_KEY in application.properties or env variable",
            "hint",   "Free key at https://openrouter.ai"
        );
    }
}
