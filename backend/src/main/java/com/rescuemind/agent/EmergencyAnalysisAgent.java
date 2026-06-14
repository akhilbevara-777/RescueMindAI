package com.rescuemind.agent;

import org.springframework.stereotype.Component;
import java.util.Map;

@Component
public class EmergencyAnalysisAgent extends BaseAgent {

    private static final String SYSTEM_PROMPT =
        "You are the Emergency Analysis Agent for RescueMind AI. " +
        "Analyze the emergency report and return ONLY valid JSON with no markdown or backticks:\n" +
        "{\"category\":\"Fire|Flood|Earthquake|Road Accident|Crime|Medical Emergency|Building Collapse|Chemical Leak\"," +
        "\"riskLevel\":\"Critical|High|Medium|Low\"," +
        "\"priority\":\"P1|P2|P3|P4\"," +
        "\"confidence\":87," +
        "\"affectedArea\":\"estimated area\"," +
        "\"estimatedVictims\":\"range\"," +
        "\"immediateThreats\":[\"threat1\",\"threat2\"]," +
        "\"summary\":\"Two sentence analysis.\"," +
        "\"decisionTree\":{\"root\":\"Emergency Type\",\"branches\":[{\"condition\":\"if condition\",\"outcome\":\"then outcome\"}]}}";

    @Override
    public String getAgentName() { return "Emergency Analysis Agent"; }

    @Override
    public String getSystemPrompt() { return SYSTEM_PROMPT; }

    public Map<String, Object> analyze(String emergencyText, String location) {
        String userMessage = "Emergency Report: " + emergencyText + "\nLocation: " + location;
        return call(userMessage);
    }
}
