-- ============================================================
-- RescueMind AI — Database Schema
-- Compatible with H2 (dev) and PostgreSQL (prod)
-- ============================================================

-- Emergency Reports (Core table)
CREATE TABLE emergency_reports (
    id                BIGSERIAL PRIMARY KEY,
    message           VARCHAR(2000) NOT NULL,
    location          VARCHAR(500)  NOT NULL,
    category          VARCHAR(100),
    risk_level        VARCHAR(50),
    priority          VARCHAR(10),
    confidence_score  DECIMAL(5,2),
    status            VARCHAR(50)   DEFAULT 'ACTIVE',
    affected_area     TEXT,
    estimated_victims VARCHAR(100),
    immediate_threats TEXT,
    ai_summary        TEXT,
    timestamp         TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_er_status    ON emergency_reports(status);
CREATE INDEX idx_er_risk      ON emergency_reports(risk_level);
CREATE INDEX idx_er_category  ON emergency_reports(category);
CREATE INDEX idx_er_timestamp ON emergency_reports(timestamp DESC);

-- Resource Allocations
CREATE TABLE resource_allocations (
    id               BIGSERIAL PRIMARY KEY,
    report_id        BIGINT REFERENCES emergency_reports(id) ON DELETE CASCADE,
    ambulances       INTEGER DEFAULT 0,
    fire_trucks      INTEGER DEFAULT 0,
    police_units     INTEGER DEFAULT 0,
    medical_teams    INTEGER DEFAULT 0,
    rescue_teams     INTEGER DEFAULT 0,
    helicopters      INTEGER DEFAULT 0,
    total_personnel  INTEGER DEFAULT 0,
    estimated_cost   VARCHAR(100),
    deployment_time  VARCHAR(100),
    rationale        TEXT,
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ra_report ON resource_allocations(report_id);

-- Hospital Recommendations
CREATE TABLE hospital_recommendations (
    id               BIGSERIAL PRIMARY KEY,
    report_id        BIGINT REFERENCES emergency_reports(id) ON DELETE CASCADE,
    priority         VARCHAR(20),   -- PRIMARY / SECONDARY / TERTIARY
    hospital_name    VARCHAR(200),
    specialization   VARCHAR(100),
    bed_availability INTEGER,
    distance         VARCHAR(50),
    travel_time      VARCHAR(50),
    contact          VARCHAR(50),
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_hr_report ON hospital_recommendations(report_id);

-- Alert Logs
CREATE TABLE alert_logs (
    id          BIGSERIAL PRIMARY KEY,
    report_id   BIGINT REFERENCES emergency_reports(id) ON DELETE CASCADE,
    target      VARCHAR(200),
    level       VARCHAR(50),
    message     TEXT,
    channel     VARCHAR(50),
    alert_code  VARCHAR(50),
    status      VARCHAR(50) DEFAULT 'SENT',
    sent_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_al_report ON alert_logs(report_id);
CREATE INDEX idx_al_level  ON alert_logs(level);
CREATE INDEX idx_al_sent   ON alert_logs(sent_at DESC);

-- Prediction Logs
CREATE TABLE prediction_logs (
    id               BIGSERIAL PRIMARY KEY,
    report_id        BIGINT REFERENCES emergency_reports(id) ON DELETE CASCADE,
    current_status   VARCHAR(50),
    forecast_24h     VARCHAR(50),
    forecast_72h     VARCHAR(50),
    spread_risk      VARCHAR(50),
    casualty_risk    VARCHAR(50),
    economic_impact  VARCHAR(50),
    peak_load_time   VARCHAR(100),
    confidence_score INTEGER,
    key_factors      TEXT,  -- JSON array
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pl_report ON prediction_logs(report_id);

-- Decision Support
CREATE TABLE decision_support (
    id                      BIGSERIAL PRIMARY KEY,
    report_id               BIGINT REFERENCES emergency_reports(id) ON DELETE CASCADE,
    immediate_actions       TEXT,  -- JSON array
    evacuation_plan         TEXT,
    traffic_diversion       TEXT,
    safety_measures         TEXT,  -- JSON array
    resource_deployment     TEXT,
    communication_plan      TEXT,
    estimated_response_time VARCHAR(100),
    command_center          VARCHAR(200),
    created_at              TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ds_report ON decision_support(report_id);

-- Analytics Summaries
CREATE TABLE analytics_summaries (
    id                    BIGSERIAL PRIMARY KEY,
    report_id             BIGINT REFERENCES emergency_reports(id) ON DELETE CASCADE,
    incident_pattern      VARCHAR(100),
    similar_incidents_24h INTEGER,
    risk_trend            VARCHAR(50),
    hotspot_zone          VARCHAR(200),
    recommendations       TEXT,  -- JSON array
    category_distribution TEXT,  -- JSON object
    avg_response_time     VARCHAR(50),
    resolution_rate       VARCHAR(20),
    created_at            TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_as_report ON analytics_summaries(report_id);

-- ============================================================
-- Sample seed data
-- ============================================================
INSERT INTO emergency_reports (message, location, category, risk_level, priority, confidence_score, status, ai_summary)
VALUES
('Building fire reported at Jubilee Hills Road No 36, people trapped on 5th floor',
 'Jubilee Hills, Hyderabad', 'Fire', 'Critical', 'P1', 94.0, 'RESOLVED',
 'High-rise fire with confirmed trapped occupants. Multi-unit response dispatched.'),

('Road accident involving 3 vehicles on NH-44 near Shamirpet toll plaza',
 'NH-44, Shamirpet, Hyderabad', 'Road Accident', 'High', 'P2', 88.5, 'ACTIVE',
 'Multi-vehicle collision causing road blockage and multiple injuries.'),

('Flash flooding in Kukatpally Housing Board colony, families stranded',
 'Kukatpally, Hyderabad', 'Flood', 'High', 'P2', 91.2, 'ACTIVE',
 'Rising water levels stranding residents. Boat rescue teams deployed.'),

('Cardiac arrest at LB Nagar market, bystander CPR in progress',
 'LB Nagar, Hyderabad', 'Medical Emergency', 'Critical', 'P1', 96.0, 'RESOLVED',
 'Cardiac arrest with bystander first aid. Ambulance dispatched immediately.'),

('Chemical smell from Patancheru industrial area spreading to residences',
 'Patancheru, Hyderabad', 'Chemical Leak', 'High', 'P1', 85.3, 'RESOLVED',
 'Probable ammonia leak from industrial facility. Evacuation advisory issued.');
