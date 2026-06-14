package com.rescuemind.agent;

import org.springframework.stereotype.Component;
import java.util.Map;

@Component
public class HospitalRecommendationAgent extends BaseAgent {

    private static final String SYSTEM_PROMPT =
        "You are the Hospital Recommendation Agent for RescueMind AI. " +
        "Recommend hospitals near the incident location. Return ONLY valid JSON:\n" +
        "{\"primary\":{\"name\":\"Hospital Name\",\"specialization\":\"Trauma|Burns|General|ICU\"," +
        "\"bedAvailability\":24,\"distance\":\"2.3 km\",\"travelTime\":\"6 min\",\"contact\":\"+91-40-2345-6789\"}," +
        "\"secondary\":{\"name\":\"Hospital2\",\"specialization\":\"General\",\"bedAvailability\":18," +
        "\"distance\":\"4.1 km\",\"travelTime\":\"10 min\",\"contact\":\"+91-40-9876-5432\"}," +
        "\"tertiary\":{\"name\":\"Hospital3\",\"specialization\":\"General\",\"bedAvailability\":31," +
        "\"distance\":\"6.8 km\",\"travelTime\":\"15 min\",\"contact\":\"+91-40-1234-5678\"}}";

    @Override
    public String getAgentName() { return "Hospital Recommendation Agent"; }

    @Override
    public String getSystemPrompt() { return SYSTEM_PROMPT; }

    public Map<String, Object> recommend(String context) {
        return call(context);
    }
}
