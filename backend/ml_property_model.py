"""
PropPulse Machine Learning Engine - Hedonic Property Valuation
Models property market prices using Scikit-Learn Regression & Agent K-Means Clustering.
"""

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.cluster import KMeans
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_percentage_error

def train_hedonic_valuation_model(df_properties):
    """
    Trains a Random Forest Regressor to predict property market value based on structural & location features.
    """
    X = df_properties[['bedrooms', 'bathrooms', 'square_feet', 'year_built', 'neighborhood', 'property_type']]
    y = df_properties['sale_price']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Categorical & Numerical Feature Transformation
    cat_cols = ['neighborhood', 'property_type']
    num_cols = ['bedrooms', 'bathrooms', 'square_feet', 'year_built']
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), num_cols),
            ('cat', OneHotEncoder(handle_unknown='ignore'), cat_cols)
        ]
    )
    
    model_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('regressor', RandomForestRegressor(n_estimators=100, max_depth=8, random_state=42))
    ])
    
    model_pipeline.fit(X_train, y_train)
    
    y_pred = model_pipeline.predict(X_test)
    r2 = r2_score(y_test, y_pred)
    mape = mean_absolute_percentage_error(y_test, y_pred)
    
    print(f"[PropPulse ML] Hedonic Valuation Model Trained. R2 Score: {r2:.4f}, MAPE: {mape*100:.2f}%")
    return model_pipeline

def predict_single_property_value(model_pipeline, beds, baths, sqft, year_built, neighborhood, prop_type):
    sample_input = pd.DataFrame([{
        'bedrooms': beds,
        'bathrooms': baths,
        'square_feet': sqft,
        'year_built': year_built,
        'neighborhood': neighborhood,
        'property_type': prop_type
    }])
    
    predicted_val = model_pipeline.predict(sample_input)[0]
    conf_low = round(predicted_val * 0.95, -2)
    conf_high = round(predicted_val * 1.05, -2)
    price_per_sqft = round(predicted_val / sqft, 2)
    
    return {
        'predicted_value': round(predicted_val, -2),
        'price_per_sqft': price_per_sqft,
        'range_low': conf_low,
        'range_high': conf_high
    }

if __name__ == '__main__':
    from etl_pipeline import generate_synthetic_real_estate_data, transform_real_estate
    df_props, df_txs = generate_synthetic_real_estate_data()
    df_data = transform_real_estate(df_props, df_txs)
    
    model = train_hedonic_valuation_model(df_data)
    est = predict_single_property_value(model, beds=4, baths=3.0, sqft=2800, year_built=2018, neighborhood='Waterfront Marina', prop_type='SINGLE_FAMILY')
    print("\n--- SAMPLE ML VALUATION OUTPUT ---")
    print(est)
