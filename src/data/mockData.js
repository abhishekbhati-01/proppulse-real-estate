export const kpiMetrics = {
  totalSalesVolume: "$428,500,000",
  volumeGrowth: "+15.8% YoY",
  avgPricePerSqFt: "$342.50",
  priceSqFtGrowth: "+8.4%",
  totalHomesSold: "648",
  homesGrowth: "+11.2%",
  avgDaysOnMarket: "28.4 Days",
  domChange: "-4.2 Days (Faster Sales)",
  inventoryAbsorption: "3.2 Months",
  commissionPayout: "$10,712,500"
};

export const monthlySalesTrends = [
  { month: 'Jan', volume: 28500000, avgPriceSqFt: 318, homesSold: 45 },
  { month: 'Feb', volume: 31200000, avgPriceSqFt: 322, homesSold: 48 },
  { month: 'Mar', volume: 36800000, avgPriceSqFt: 330, homesSold: 56 },
  { month: 'Apr', volume: 34500000, avgPriceSqFt: 334, homesSold: 52 },
  { month: 'May', volume: 41200000, avgPriceSqFt: 340, homesSold: 61 },
  { month: 'Jun', volume: 45800000, avgPriceSqFt: 348, homesSold: 68 },
  { month: 'Jul', volume: 42900000, avgPriceSqFt: 345, homesSold: 64 },
  { month: 'Aug', volume: 48100000, avgPriceSqFt: 352, homesSold: 71 },
  { month: 'Sep', volume: 51400000, avgPriceSqFt: 358, homesSold: 76 },
  { month: 'Oct', volume: 46200000, avgPriceSqFt: 355, homesSold: 69 },
  { month: 'Nov', volume: 39100000, avgPriceSqFt: 349, homesSold: 58 },
  { month: 'Dec', volume: 32800000, avgPriceSqFt: 342, homesSold: 49 }
];

export const neighborhoodPerformance = [
  { name: 'Waterfront Marina', volume: 142000000, avgPriceSqFt: 485, avgDOM: 18, color: '#10b981' },
  { name: 'Tech Valley District', volume: 118000000, avgPriceSqFt: 412, avgDOM: 22, color: '#3b82f6' },
  { name: 'Downtown Heights', volume: 89000000, avgPriceSqFt: 395, avgDOM: 26, color: '#8b5cf6' },
  { name: 'Suburban Hills', volume: 52500000, avgPriceSqFt: 278, avgDOM: 38, color: '#f59e0b' },
  { name: 'Historic Old Town', volume: 27000000, avgPriceSqFt: 310, avgDOM: 42, color: '#ec4899' }
];

export const propertyTypeMix = [
  { type: 'Single Family Home', percentage: 46, sales: 197110000, count: 298 },
  { type: 'Luxury Condos', percentage: 28, sales: 119980000, count: 181 },
  { type: 'Townhouses', percentage: 16, sales: 68560000, count: 104 },
  { type: 'Multi-Family / Estates', percentage: 10, sales: 42850000, count: 65 }
];

export const topAgents = [
  { id: 'AGT-01', name: 'Sarah Jenkins', salesVolume: '$24,800,000', propertiesSold: 28, commissionEarned: '$620,000', tier: 'Top Producer' },
  { id: 'AGT-04', name: 'Marcus Vance', salesVolume: '$19,500,000', propertiesSold: 21, commissionEarned: '$487,500', tier: 'Top Producer' },
  { id: 'AGT-08', name: 'Elena Rostova', salesVolume: '$16,200,000', propertiesSold: 18, commissionEarned: '$405,000', tier: 'Senior Partner' },
  { id: 'AGT-02', name: 'David Miller', salesVolume: '$12,900,000', propertiesSold: 15, commissionEarned: '$322,500', tier: 'Senior Partner' },
  { id: 'AGT-05', name: 'Chloe Lin', salesVolume: '$9,800,000', propertiesSold: 11, commissionEarned: '$245,000', tier: 'Associate' }
];

export const postgresRealEstateQueries = [
  {
    id: 'req-1',
    title: 'Rolling 3-Month Price Per SqFt by Neighborhood (Window Function)',
    description: 'Calculates the 3-month moving average of property price per square foot per neighborhood to track appreciation trends.',
    category: 'Market Trend Analysis',
    executionTime: '1.82 ms',
    sql: `SELECT 
    n.neighborhood_name,
    DATE_TRUNC('month', st.closing_date)::DATE AS sales_month,
    ROUND(AVG(st.sale_price / NULLIF(p.square_feet, 0)), 2) AS monthly_avg_price_sqft,
    ROUND(
        AVG(AVG(st.sale_price / NULLIF(p.square_feet, 0))) OVER (
            PARTITION BY n.neighborhood_name
            ORDER BY DATE_TRUNC('month', st.closing_date)
            ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
        ), 2
    ) AS rolling_3m_avg_price_sqft
FROM sales_transactions st
JOIN properties p ON st.property_id = p.property_id
JOIN neighborhoods n ON p.neighborhood_id = n.neighborhood_id
GROUP BY n.neighborhood_name, DATE_TRUNC('month', st.closing_date)
ORDER BY n.neighborhood_name, sales_month DESC
LIMIT 10;`,
    sampleResults: [
      { neighborhood_name: 'Waterfront Marina', sales_month: '2026-08-01', monthly_avg_price_sqft: '$492.50', rolling_3m_avg_price_sqft: '$485.10' },
      { neighborhood_name: 'Waterfront Marina', sales_month: '2026-07-01', monthly_avg_price_sqft: '$488.20', rolling_3m_avg_price_sqft: '$481.40' },
      { neighborhood_name: 'Tech Valley District', sales_month: '2026-08-01', monthly_avg_price_sqft: '$418.90', rolling_3m_avg_price_sqft: '$412.30' },
      { neighborhood_name: 'Downtown Heights', sales_month: '2026-08-01', monthly_avg_price_sqft: '$398.00', rolling_3m_avg_price_sqft: '$394.50' }
    ]
  },
  {
    id: 'req-2',
    title: 'Agent Tier Commission Audit & Volume Ranking (CTE + CASE)',
    description: 'Ranks real estate agents by total sales volume, calculates tiered commission payouts (2.5% vs 3.0%), and total earnings.',
    category: 'Agent Performance',
    executionTime: '1.45 ms',
    sql: `WITH AgentVolume AS (
    SELECT 
        a.agent_id,
        a.agent_name,
        a.agency_branch,
        COUNT(st.transaction_id) AS total_homes_sold,
        SUM(st.sale_price) AS total_sales_volume
    FROM agents a
    JOIN sales_transactions st ON a.agent_id = st.listing_agent_id
    GROUP BY a.agent_id, a.agent_name, a.agency_branch
)
SELECT 
    agent_name,
    agency_branch,
    total_homes_sold,
    total_sales_volume,
    CASE 
        WHEN total_sales_volume >= 20000000 THEN '3.0% (Top Producer)'
        ELSE '2.5% (Standard Tier)'
    END AS commission_tier,
    ROUND(
        total_sales_volume * CASE WHEN total_sales_volume >= 20000000 THEN 0.030 ELSE 0.025 END, 2
    ) AS total_commission_payout,
    DENSE_RANK() OVER (ORDER BY total_sales_volume DESC) AS agent_volume_rank
FROM AgentVolume
ORDER BY agent_volume_rank ASC;`,
    sampleResults: [
      { agent_name: 'Sarah Jenkins', agency_branch: 'Downtown Hub', total_homes_sold: 28, total_sales_volume: '$24,800,000', commission_tier: '3.0% (Top Producer)', total_commission_payout: '$744,000', agent_volume_rank: 1 },
      { agent_name: 'Marcus Vance', agency_branch: 'Waterfront Branch', total_homes_sold: 21, total_sales_volume: '$19,500,000', commission_tier: '2.5% (Standard Tier)', total_commission_payout: '$487,500', agent_volume_rank: 2 },
      { agent_name: 'Elena Rostova', agency_branch: 'Tech Valley Office', total_homes_sold: 18, total_sales_volume: '$16,200,000', commission_tier: '2.5% (Standard Tier)', total_commission_payout: '$405,000', agent_volume_rank: 3 }
    ]
  },
  {
    id: 'req-3',
    title: 'Property Inventory Absorption & Days on Market (DOM)',
    description: 'Calculates inventory turnover speed (months of available inventory) and average days on market by property type.',
    category: 'Inventory Analytics',
    executionTime: '2.10 ms',
    sql: `SELECT 
    p.property_type,
    COUNT(DISTINCT p.property_id) AS total_listed_properties,
    COUNT(DISTINCT CASE WHEN p.status = 'AVAILABLE' THEN p.property_id END) AS currently_available,
    COUNT(DISTINCT st.transaction_id) AS sold_in_last_12m,
    ROUND(
        COUNT(DISTINCT CASE WHEN p.status = 'AVAILABLE' THEN p.property_id END)::NUMERIC / 
        NULLIF(COUNT(DISTINCT st.transaction_id)::NUMERIC / 12, 0), 1
    ) AS months_of_inventory,
    ROUND(AVG(st.days_on_market), 1) AS avg_days_on_market
FROM properties p
LEFT JOIN sales_transactions st ON p.property_id = st.property_id
GROUP BY p.property_type
ORDER BY months_of_inventory ASC;`,
    sampleResults: [
      { property_type: 'SINGLE_FAMILY', total_listed_properties: 340, currently_available: 48, sold_in_last_12m: 292, months_of_inventory: '2.0 Months', avg_days_on_market: '24.2 Days' },
      { property_type: 'LUXURY_VILLA', total_listed_properties: 75, currently_available: 18, sold_in_last_12m: 57, months_of_inventory: '3.8 Months', avg_days_on_market: '38.5 Days' },
      { property_type: 'CONDO', total_listed_properties: 210, currently_available: 35, sold_in_last_12m: 175, months_of_inventory: '2.4 Months', avg_days_on_market: '21.0 Days' }
    ]
  }
];

export const excelRealEstateTemplates = [
  {
    id: 'rep-re-1',
    name: 'Real Estate Sales & Agent Commission Audit',
    tabs: ['Executive KPI Summary', 'Property Sales Register', 'Agent Commission Audit', 'DAX Measures'],
    format: '.xlsx (Formatted with openpyxl)',
    rowsCount: '6,450 rows',
    description: 'Formatted audit sheet with green header fills, currency cell formatting ($#,##0), tier commission calculations, and total sum formulas.'
  },
  {
    id: 'rep-re-2',
    name: 'Neighborhood Price Per SqFt & Appreciation Model',
    tabs: ['Neighborhood Summary', 'Price/SqFt Trends', 'Days on Market Analysis'],
    format: '.xlsx (Formatted with openpyxl)',
    rowsCount: '1,890 rows',
    description: 'Calculates 3-month moving average property price per sqft per neighborhood with conditional color heatmaps.'
  },
  {
    id: 'rep-re-3',
    name: 'Python Hedonic ML Property Valuation Audit',
    tabs: ['Valuation Predictions', 'Model Confusion Matrix', 'Feature Importance Rankings'],
    format: '.xlsx (Formatted with openpyxl)',
    rowsCount: '500 rows',
    description: 'Highlights property market price predictions vs actual sale prices with error percentage tolerance bounds.'
  }
];

export const daxRealEstateMeasures = [
  {
    name: 'Total Property Sales Volume',
    dax: `Total Sales Volume = SUM(SalesTransactions[SalePrice])`
  },
  {
    name: 'Average Price Per Square Foot',
    dax: `Avg Price Per SqFt = 
AVERAGEX(
    SalesTransactions,
    DIVIDE(SalesTransactions[SalePrice], RELATED(Properties[SquareFeet]), 0)
)`
  },
  {
    name: 'YoY Property Sales Growth %',
    dax: `YoY Volume Growth % = 
VAR CurrentVol = [Total Sales Volume]
VAR PriorVol = CALCULATE(
    [Total Sales Volume],
    SAMEPERIODLASTYEAR('Calendar'[Date])
)
RETURN
DIVIDE(CurrentVol - PriorVol, PriorVol, 0)`
  },
  {
    name: 'Inventory Absorption Rate (Months)',
    dax: `Inventory Absorption Rate = 
VAR AvailableHomes = CALCULATE(COUNTROWS(Properties), Properties[Status] = "AVAILABLE")
VAR MonthlySold = CALCULATE(
    COUNTROWS(SalesTransactions),
    DATESINPERIOD('Calendar'[Date], MAX('Calendar'[Date]), -1, MONTH)
)
RETURN
DIVIDE(AvailableHomes, MonthlySold, 0)`
  }
];
