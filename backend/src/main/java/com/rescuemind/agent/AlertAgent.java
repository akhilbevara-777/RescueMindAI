package com.rescuemind.agent;

import org.springframework.stereotype.Component;
import java.util.Map;

@Component
public class AlertAgent extends BaseAgent {

    private static final String SYSTEM_PROMPT =
        "You are the Alert Generation Agent for RescueMind AI. " +
        "Generate targeted emergency alerts. Return ONLY valid JSON:\n" +
        "{\"alerts\":[" +
        "{\"target\":\"Fire Department\",\"level\":\"Critical\",\"message\":\"Alert under 15 words\",\"channel\":\"Radio\"}," +
        "{\"target\":\"Police Control Room\",\"level\":\"High\",\"message\":\"Alert message\",\"channel\":\"Radio\"}," +
        "{\"target\":\"Nearest Hospital\",\"level\":\"High\",\"message\":\"Alert message\",\"channel\":\"Phone\"}," +
        "{\"target\":\"Public Warning\",\"level\":\"Medium\",\"message\":\"Public alert\",\"channel\":\"SMS\"}" +
        "],\"broadcastTime\":\"now\",\"alertCode\":\"RM-2024-XXXX\"}";

    @Override
    public String getAgentName() { return "Alert Agent"; }

    @Override
    public String getSystemPrompt() { return SYSTEM_PROMPT; }

    public Map<String, Object> generateAlerts(String context) {
        return call(context);
    }
}
