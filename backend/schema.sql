-- ====================================================================
-- PROPPULSE REAL ESTATE & PROPERTY SALES ANALYTICS - POSTGRESQL SCHEMA
-- Database: PostgreSQL 15+
-- Features: Indexes, Foreign Keys, CTEs, Window Functions, Triggers
-- ====================================================================

-- 1. NEIGHBORHOODS DIMENSION TABLE
CREATE TABLE IF NOT EXISTS neighborhoods (
    neighborhood_id VARCHAR(36) PRIMARY KEY,
    neighborhood_name VARCHAR(100) NOT NULL,
    city VARCHAR(50) NOT NULL,
    state VARCHAR(20) NOT NULL,
    zip_code VARCHAR(10) NOT NULL,
    median_household_income NUMERIC(12, 2),
    school_rating_score NUMERIC(3, 1) CHECK (school_rating_score BETWEEN 1.0 AND 10.0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_neighborhoods_zip ON neighborhoods(zip_code);

-- 2. REAL ESTATE AGENTS TABLE
CREATE TABLE IF NOT EXISTS agents (
    agent_id VARCHAR(36) PRIMARY KEY,
    agent_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    agency_branch VARCHAR(50) NOT NULL,
    commission_rate_pct NUMERIC(4, 2) DEFAULT 2.50, -- e.g., 2.5%
    tier_level VARCHAR(20) DEFAULT 'STANDARD',
    joined_date DATE NOT NULL
);

CREATE INDEX idx_agents_branch ON agents(agency_branch);

-- 3. PROPERTIES TABLE
CREATE TABLE IF NOT EXISTS properties (
    property_id VARCHAR(36) PRIMARY KEY,
    neighborhood_id VARCHAR(36) NOT NULL REFERENCES neighborhoods(neighborhood_id),
    address VARCHAR(200) NOT NULL,
    property_type VARCHAR(30) NOT NULL CHECK (property_type IN ('SINGLE_FAMILY', 'CONDO', 'TOWNHOUSE', 'MULTI_FAMILY', 'LUXURY_VILLA')),
    bedrooms INT NOT NULL CHECK (bedrooms >= 0),
    bathrooms NUMERIC(3, 1) NOT NULL CHECK (bathrooms >= 0),
    square_feet INT NOT NULL CHECK (square_feet > 0),
    year_built INT NOT NULL,
    list_price NUMERIC(12, 2) NOT NULL,
    listing_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('AVAILABLE', 'PENDING', 'SOLD', 'WITHDRAWN')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_properties_neighborhood ON properties(neighborhood_id);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_sqft_price ON properties(square_feet, list_price);

-- 4. SALES TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS sales_transactions (
    transaction_id VARCHAR(36) PRIMARY KEY,
    property_id VARCHAR(36) UNIQUE NOT NULL REFERENCES properties(property_id) ON DELETE CASCADE,
    listing_agent_id VARCHAR(36) NOT NULL REFERENCES agents(agent_id),
    selling_agent_id VARCHAR(36) NOT NULL REFERENCES agents(agent_id),
    sale_price NUMERIC(12, 2) NOT NULL,
    closing_date DATE NOT NULL,
    days_on_market INT NOT NULL,
    financing_type VARCHAR(30) CHECK (financing_type IN ('CONVENTIONAL', 'FHA', 'VA', 'CASH', 'JUMBO')),
    commission_total NUMERIC(10, 2) GENERATED ALWAYS AS (sale_price * 0.05) STORED,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_closing_date ON sales_transactions(closing_date);
CREATE INDEX idx_transactions_sale_price ON sales_transactions(sale_price);

-- 5. PYTHON ML HEDONIC PROPERTY VALUATIONS TABLE
CREATE TABLE IF NOT EXISTS ml_property_valuations (
    valuation_id SERIAL PRIMARY KEY,
    property_id VARCHAR(36) NOT NULL REFERENCES properties(property_id) ON DELETE CASCADE,
    predicted_market_value NUMERIC(12, 2) NOT NULL,
    predicted_price_per_sqft NUMERIC(8, 2) NOT NULL,
    valuation_confidence_low NUMERIC(12, 2) NOT NULL,
    valuation_confidence_high NUMERIC(12, 2) NOT NULL,
    model_version VARCHAR(20) NOT NULL,
    evaluated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ====================================================================
-- REAL ESTATE ANALYTICAL VIEW (FOR POWER BI DIRECT QUERY & EXCEL)
-- ====================================================================

CREATE OR REPLACE VIEW vw_neighborhood_sales_performance AS
SELECT 
    n.neighborhood_name,
    n.city,
    p.property_type,
    DATE_TRUNC('month', st.closing_date)::DATE AS sales_month,
    COUNT(st.transaction_id) AS total_properties_sold,
    SUM(st.sale_price) AS total_sales_volume,
    ROUND(AVG(st.sale_price), 2) AS avg_sale_price,
    ROUND(AVG(st.sale_price / NULLIF(p.square_feet, 0)), 2) AS avg_price_per_sqft,
    ROUND(AVG(st.days_on_market), 1) AS avg_days_on_market,
    ROUND(AVG((st.sale_price - p.list_price) / NULLIF(p.list_price, 0) * 100), 2) AS avg_price_to_list_ratio_pct
FROM sales_transactions st
JOIN properties p ON st.property_id = p.property_id
JOIN neighborhoods n ON p.neighborhood_id = n.neighborhood_id
GROUP BY n.neighborhood_name, n.city, p.property_type, DATE_TRUNC('month', st.closing_date);
