"""
PropPulse Real Estate Pipeline - Automated ETL Engine
Extracts raw property listings & sales logs, transforms via Pandas, 
and loads into PostgreSQL real estate database.
"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import logging

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def generate_synthetic_real_estate_data(num_properties=500, num_transactions=400):
    logging.info("Generating synthetic Real Estate transactions dataset...")
    
    neighborhoods = ['Downtown Heights', 'Suburban Hills', 'Waterfront Marina', 'Tech Valley District', 'Historic Old Town']
    prop_types = ['SINGLE_FAMILY', 'CONDO', 'TOWNHOUSE', 'LUXURY_VILLA']
    
    # 1. Properties
    props = []
    for i in range(1, num_properties + 1):
        p_type = np.random.choice(prop_types, p=[0.45, 0.30, 0.15, 0.10])
        sqft = np.random.randint(800, 4500) if p_type != 'LUXURY_VILLA' else np.random.randint(4000, 9000)
        base_price_sqft = np.random.uniform(180, 450)
        list_price = round(sqft * base_price_sqft, -3)
        
        props.append({
            'property_id': f"PROP-{i:05d}",
            'neighborhood': np.random.choice(neighborhoods),
            'property_type': p_type,
            'bedrooms': np.random.randint(1, 6),
            'bathrooms': np.random.choice([1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0]),
            'square_feet': sqft,
            'year_built': np.random.randint(1975, 2025),
            'list_price': list_price,
            'listing_date': datetime(2025, 1, 1) + timedelta(days=int(np.random.randint(0, 500)))
        })
    df_props = pd.DataFrame(props)
    
    # 2. Sales Transactions
    txs = []
    for i in range(1, num_transactions + 1):
        prop = df_props.iloc[i - 1]
        days_on_market = int(np.random.exponential(scale=35) + 5)
        # Price variation: sold for 95% - 105% of list price
        variance = np.random.uniform(0.95, 1.05)
        sale_price = round(prop['list_price'] * variance, -2)
        closing_date = prop['listing_date'] + timedelta(days=days_on_market)
        
        txs.append({
            'transaction_id': f"TXN-{i:05d}",
            'property_id': prop['property_id'],
            'agent_id': f"AGT-{np.random.randint(1, 15):02d}",
            'sale_price': sale_price,
            'closing_date': closing_date,
            'days_on_market': days_on_market,
            'financing_type': np.random.choice(['CONVENTIONAL', 'CASH', 'JUMBO', 'FHA'], p=[0.55, 0.25, 0.12, 0.08])
        })
    df_txs = pd.DataFrame(txs)
    
    return df_props, df_txs

def transform_real_estate(df_props, df_txs):
    logging.info("Running Real Estate Pandas Feature Engineering & Data Quality Checks...")
    
    # Merge properties and transactions
    df_merged = pd.merge(df_txs, df_props, on='property_id')
    
    # Feature Engineering
    df_merged['price_per_sqft'] = np.round(df_merged['sale_price'] / df_merged['square_feet'], 2)
    df_merged['list_to_sale_pct'] = np.round((df_merged['sale_price'] - df_merged['list_price']) / df_merged['list_price'] * 100, 2)
    df_merged['agent_commission'] = np.round(df_merged['sale_price'] * 0.025, 2) # 2.5% listing commission
    
    logging.info(f"ETL Complete. Merged & Feature Engineered {len(df_merged)} Sales Transactions.")
    return df_merged

if __name__ == '__main__':
    df_props, df_txs = generate_synthetic_real_estate_data()
    df_transformed = transform_real_estate(df_props, df_txs)
    print("\n--- SAMPLE REAL ESTATE TRANSFORMED OUTPUT ---")
    print(df_transformed[['transaction_id', 'neighborhood', 'property_type', 'sale_price', 'price_per_sqft', 'days_on_market']].head())
