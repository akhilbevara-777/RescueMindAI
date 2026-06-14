package com.rescuemind.agent;

import org.springframework.stereotype.Component;
import java.util.Map;

@Component
public class DecisionSupportAgent extends BaseAgent {

    private static final String SYSTEM_PROMPT =
        "You are the Decision Support Agent for RescueMind AI. " +
        "Generate actionable recommendations. Return ONLY valid JSON:\n" +
        "{\"immediateActions\":[\"Action 1 — specific\",\"Action 2 — specific\",\"Action 3 — specific\"]," +
        "\"evacuationPlan\":\"Two sentence evacuation plan with specific routes.\"," +
        "\"trafficDiversion\":\"Specific road diversion instruction.\"," +
        "\"safetyMeasures\":[\"Measure 1\",\"Measure 2\",\"Measure 3\"]," +
        "\"resourceDeployment\":\"Deployment strategy sentence.\"," +
        "\"communicationPlan\":\"Communication strategy.\"," +
        "\"estimatedResponseTime\":\"X minutes\"," +
        "\"commandCenter\":\"Specific location\"," +
        "\"explanation\":\"Two sentence AI explanation of why these decisions were made.\"}";

    @Override
    public String getAgentName() { return "Decision Support Agent"; }

    @Override
    public String getSystemPrompt() { return SYSTEM_PROMPT; }

    public Map<String, Object> decide(String context) {
        return call(context);
    }
}
