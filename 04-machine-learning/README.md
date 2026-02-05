# 🤖 Machine Learning Projects

This section contains supervised and unsupervised machine learning projects demonstrating end-to-end ML workflows including EDA, preprocessing, modeling, and evaluation.

---

##  Project Structure

```
04-machine-learning/
├── classification/          # Supervised classification problems
├── regression/             # Supervised regression problems
├── clustering/             # Unsupervised clustering projects
└── time-series/           # Time series analysis and forecasting
```

---

##  Classification Projects

### 1. [Loan Status Prediction](./classification/loan-status-prediction/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1dXWCanOn-ztczn7cG6kAJD1O71drkjoo?usp=sharing)

**Binary classification to predict loan approval status**

- **Dataset**: `loan_data.csv`
- **Features**: Categorical (loan purpose, employment, home ownership) + Numerical (income, amount, credit history)
- **Techniques**: EDA with cross-tabulation, feature encoding, multiple classification models
- **Notebook**: `Task_13.ipynb`

---

### 2. [Credit Card Fraud Detection](./classification/credit-card-fraud-detection/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1uE1jNsT4gBfIqG2eM8UqU2qB9WXnN9fY?usp=sharing)

**Imbalanced classification for fraud detection**

- **Dataset**: `creditcard.csv` (PCA-transformed features)
- **Challenge**: Extreme class imbalance (~0.17% fraud cases)
- **Techniques**: SMOTE, undersampling, precision-recall optimization, ROC-AUC evaluation
- **Notebook**: `Credit_Card.ipynb`

---

### 3. [NSL-KDD Intrusion Detection](./classification/nsl-kdd-intrusion-detection/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1RfqRAA0WlS53wHaUi26Cupo9swpLSarB?usp=sharing)

**Multi-class network security classification**

- **Dataset**: `kdd_train.csv`, `kdd_test.csv`
- **Features**: Network connection characteristics (protocol, service, duration, bytes, etc.)
- **Techniques**: Correlation analysis, outlier detection, feature selection, multi-class classification
- **Notebook**: `Task_14.ipynb`

---

### 4. [Lung Cancer Detection](./classification/lung-cancer-detection/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1YKvxu_pPXOB4i9z9A-q7CiUARm_yo6gZ?usp=sharing)

**Binary classification for medical diagnosis**

- **Dataset**: `survey lung cancer.csv`
- **Features**: Age, gender, smoking habits, symptoms (coughing, chest pain, etc.), lifestyle factors
- **Techniques**: Duplicate removal, feature encoding, age binning, correlation analysis
- **Notebook**: `lung_cancer.ipynb`

---

##  Regression Projects

### 1. [Energy Consumption Prediction](./regression/energy-consumption-prediction/)
**Objective**: Predict median house values in California districts

**Dataset**: California Housing Dataset (20,640 samples)

**Techniques**:
- Linear Regression
- Ridge Regression
- Lasso Regression
- Random Forest Regressor
- Gradient Boosting

**Feature Engineering**:
- Geographic features
- Proximity to ocean
- Population density
- Room statistics

**Metrics**: R² Score (0.82+), RMSE, MAE

---

### 2. [Stock Price Prediction](./regression/stock-price-prediction/)
**Objective**: Forecast stock prices and gold prices using time series analysis

**Regression model to predict building energy consumption**

- **Dataset**: `train_energy_data.csv`
- **Features**: Square Footage, Number of Occupants, Appliances Used, Average Temperature, Building Type, Day of Week
- **Techniques**: Outlier detection (IQR), one-hot encoding, feature-target splitting, regression modeling
- **Notebook**: `Task_12.ipynb`

---

##  Clustering Projects

### 1. California Housing Clustering Analysis
**Notebook**: `Task_19(clustering).ipynb`

**Unsupervised learning on California housing data**

- **Dataset**: California Housing (sklearn)
- **Features**: MedInc, HouseAge, AveRooms, AveBedrms, Population, AveOccup, Latitude, Longitude
- **Techniques**: Log transformation, robust scaling, K-Means with elbow method, hierarchical clustering, silhouette score evaluation

---

### 2. Clustering - K-Means & Hierarchical
**Notebook**: `K_means+Heirirical.ipynb`

**A notebook demonstrating clustering techniques**

- **Dataset**: Synthetic data (make_blobs - 300 samples, 4 clusters)
- **Techniques**: Elbow method for K selection, WCSS evaluation, dendrogram visualization, cluster comparison

---

##  Time Series Projects

### 1. [Netflix Content Analysis](./time-series/netflix/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1OU5hc--yjUtuAUfzcMxkl7bk_v-Drg-A?usp=sharing)

**Temporal trend analysis of Netflix content**

- **Dataset**: `netflix_titles.csv`
- **Analysis**: Yearly/monthly content additions, Movies vs TV Shows trends, genre distribution, geographic analysis
- **Techniques**: Date parsing, time series visualization, categorical analysis
- **Notebook**: `NetFlix.ipynb`

---

### 2. [Gold Price Forecasting](./time-series/gold-prices/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1BngrtsElsPrC46tYf3eY8TvuTUO4YaFM?usp=sharing)

**Advanced time series forecasting for gold prices**

- **Dataset**: `FINAL_USO.csv` (GDX ETF closing prices)
- **Techniques**: Seasonal decomposition, stationarity testing (ADF, KPSS), ARIMA, SARIMAX, Auto-Regression, Exponential Smoothing, Prophet
- **Evaluation**: RMSE, MAE
- **Notebook**: `Gold_Price.ipynb`

---

### 3. [DJIA Stock Forecasting](./time-series/DJIA-stocks/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1XbeRuPBkZJRcBehbutZiOgTrCW3o5C1b?usp=sharing)

**ARIMA modeling for stock price prediction**

- **Dataset**: `DJIA Stock.csv`
- **Features**: OHLCV data (Open, High, Low, Close, Volume)
- **Techniques**: Stationarity testing, seasonal decomposition, ARIMA modeling, forecasting validation
- **Notebook**: `Time_series_analysis_and_Modeling_z.ipynb`

---

##  Technologies & Tools

**Core Libraries**:
- `scikit-learn` - Machine learning algorithms and evaluation
- `pandas` & `numpy` - Data manipulation and analysis
- `matplotlib` & `seaborn` - Data visualization
- `statsmodels` - Time series analysis (ARIMA, SARIMAX)
- `prophet` - Time series forecasting
- `imbalanced-learn` - Handling imbalanced datasets (SMOTE)

**Techniques Demonstrated**:
- Supervised Learning (Classification & Regression)
- Unsupervised Learning (Clustering)
- Time Series Analysis & Forecasting
- Imbalanced Data Handling
- Feature Engineering & Selection
- Model Evaluation & Optimization

---

##  Key Skills

- End-to-end ML pipeline development  
- Handling imbalanced datasets  
- Time series decomposition and forecasting  
- Feature engineering and preprocessing  
- Model evaluation and comparison  
- EDA and data visualization  
- Working with real-world datasets

---

**Skills Tags**: `Machine Learning` `Classification` `Regression` `Clustering` `Time Series` `ARIMA` `SMOTE` `Feature Engineering` `Scikit-learn` `Python`
