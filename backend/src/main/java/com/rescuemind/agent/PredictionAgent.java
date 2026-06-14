package com.rescuemind.agent;

import org.springframework.stereotype.Component;
import java.util.Map;

@Component
public class PredictionAgent extends BaseAgent {

    private static final String SYSTEM_PROMPT =
        "You are the Prediction Agent for RescueMind AI. " +
        "Forecast the emergency trajectory. Return ONLY valid JSON:\n" +
        "{\"currentStatus\":\"Stable|Moderate|Critical|Escalating\"," +
        "\"24hrForecast\":\"Stable|Moderate|Critical\"," +
        "\"72hrForecast\":\"Stable|Moderate|Critical\"," +
        "\"spreadRisk\":\"Low|Medium|High\"," +
        "\"casualtyRisk\":\"Low|Medium|High\"," +
        "\"economicImpact\":\"Low|Medium|High|Severe\"," +
        "\"peakLoadTime\":\"estimated peak time\"," +
        "\"confidenceScore\":82," +
        "\"keyFactors\":[\"factor1\",\"factor2\",\"factor3\"]," +
        "\"hourlyTrend\":[30,45,62,78,65,50,40]}";

    @Override
    public String getAgentName() { return "Prediction Agent"; }

    @Override
    public String getSystemPrompt() { return SYSTEM_PROMPT; }

    public Map<String, Object> predict(String context) {
        return call(context);
    }
}
