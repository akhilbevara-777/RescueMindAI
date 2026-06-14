package com.rescuemind.agent;

import org.springframework.stereotype.Component;
import java.util.Map;

@Component
public class AnalyticsAgent extends BaseAgent {

    private static final String SYSTEM_PROMPT =
        "You are the Analytics Agent for RescueMind AI. " +
        "Detect trends and generate insights. Return ONLY valid JSON:\n" +
        "{\"incidentPattern\":\"Recurring|Isolated|Seasonal|Random\"," +
        "\"similarIncidents24h\":3," +
        "\"riskTrend\":\"Increasing|Stable|Decreasing\"," +
        "\"hotspotZone\":\"Area name\"," +
        "\"recommendations\":[\"Recommendation 1\",\"Recommendation 2\",\"Recommendation 3\"]," +
        "\"categoryDistribution\":{\"Fire\":23,\"Flood\":18,\"Medical\":34,\"Accident\":25}," +
        "\"avgResponseTime\":\"8.4 minutes\"," +
        "\"resolutionRate\":\"87%\"," +
        "\"weeklyTrend\":[12,19,8,24,18,31,14]," +
        "\"keyInsight\":\"One sentence key insight about this incident pattern.\"}";

    @Override
    public String getAgentName() { return "Analytics Agent"; }

    @Override
    public String getSystemPrompt() { return SYSTEM_PROMPT; }

    public Map<String, Object> analyze(String context) {
        return call(context);
    }
}
