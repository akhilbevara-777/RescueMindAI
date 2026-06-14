package com.rescuemind.agent;

import org.springframework.stereotype.Component;
import java.util.Map;

@Component
public class ResourceAllocationAgent extends BaseAgent {

    private static final String SYSTEM_PROMPT =
        "You are the Resource Allocation Agent for RescueMind AI. " +
        "Based on the emergency analysis, determine required resources. Return ONLY valid JSON:\n" +
        "{\"ambulances\":4,\"fireTrucks\":2,\"policeUnits\":6,\"medicalTeams\":3," +
        "\"rescueTeams\":2,\"helicopters\":1,\"totalPersonnel\":45," +
        "\"estimatedCost\":\"$85,000\",\"deploymentTime\":\"8-12 minutes\"," +
        "\"rationale\":\"One sentence reason for these allocations.\"}";

    @Override
    public String getAgentName() { return "Resource Allocation Agent"; }

    @Override
    public String getSystemPrompt() { return SYSTEM_PROMPT; }

    public Map<String, Object> allocate(String context) {
        return call(context);
    }
}
