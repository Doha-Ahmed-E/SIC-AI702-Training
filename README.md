# SIC Data Science Training - Projects & Tasks Repository

## 👋 About This Repository

This repository documents my **3-month intensive AI training at SIC (Samsung Innovation Campus)**, containing projects and completed during the program. The training covered the full data science pipeline from Python fundamentals to deep learning and model deployment.

## 🛠️ Technical Skills

### Programming & Data Analysis
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-150458?style=flat&logo=pandas&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=flat&logo=numpy&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=flat&logo=scikit-learn&logoColor=white)

### Deep Learning & AI
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=flat&logo=tensorflow&logoColor=white)
![Keras](https://img.shields.io/badge/Keras-D00000?style=flat&logo=keras&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat&logo=pytorch&logoColor=white)

### Visualization & BI Tools
![Power BI](https://img.shields.io/badge/Power_BI-F2C811?style=flat&logo=powerbi&logoColor=black)
![Tableau](https://img.shields.io/badge/Tableau-E97627?style=flat&logo=tableau&logoColor=white)
![Matplotlib](https://img.shields.io/badge/Matplotlib-11557c?style=flat&logo=python&logoColor=white)
![Seaborn](https://img.shields.io/badge/Seaborn-3776AB?style=flat&logo=python&logoColor=white)

### Deployment & Tools
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat&logo=streamlit&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-F37626?style=flat&logo=jupyter&logoColor=white)
![Google Colab](https://img.shields.io/badge/Colab-F9AB00?style=flat&logo=googlecolab&logoColor=white)

---

## 📂 Training Curriculum & Projects

The repository is organized by topics covered during the training program:

### [Python Fundamentals](./01-python-fundamentals/)
**Tasks**: 
   - Library management system implementation using OOP principles

**Topics Covered**:
   - Python OOP, Data Structures, CRUD Operations, Data Validation  
**Notebook**: `Task-1(python fundamentals).ipynb`

---

### [Statistics & Probability](./02-statistics-probability/)

**Tasks**:
   - Comprehensive statistical analysis and probability theory

**Topics Covered**: 
  - Probability distributions
  - Random variables
  - Hypothesis testing
  - Statistical inference
  - Descriptive statistics

**Deliverables**: `Task-2 (probability).pdf`, `Task-3 (probability2).pdf`, `Task-4.pdf`, `Task5.pdf`

---

### [Data Analysis](./03-data-analysis/)

**Tasks**: 
  - Data wrangling and preprocessing techniques  
  - Titanic dataset - Complete EDA pipeline

**Topics Covered**: 
   - Pandas, Data Cleaning, Feature Engineering, EDA, Visualization  
**Notebooks**: `Task-6.ipynb`, `Task_7.ipynb`  

---

### [Machine Learning](./04-machine-learning/)

**Tasks**:
   - Energy consumption prediction (Regression)
   - Loan status prediction (Binary classification)
   - NSL-KDD intrusion detection (Multi-class)
   - Lung cancer detection
   - Credit card fraud detection (Imbalanced data)
   - Netflix content analysis, Gold prices forecasting
   - DJIA stock price forecasting, California housing clustering

**Topics Covered**: 
   - Supervised learning (Classification & Regression)
   - Unsupervised learning (Clustering)
   - Time series analysis (ARIMA, SARIMAX, Prophet)
   - Imbalanced data handling (SMOTE)
   - Model evaluation and optimization

**Key Technologies**: Scikit-learn, Statsmodels, Pandas, NumPy, Matplotlib, Seaborn

---

### [Deep Learning](./05-deep-learning/)

**ANN Tasks**
   - Breast cancer classification with ANNs
   - Regression & classification with deep learning

**CNN Tasks**
   - Image processing fundamentals
   - MiniNet custom architecture design
   - Transfer learning with MobileNet

**RNN & LSTM Task**
   - Apple stock price prediction with LSTMs

**NLP Taks**
   - LLMs as vectorizers & tokenizers, Survey of LLM architectures
   - Text classification

**Topics Covered**:
   - Neural network architecture design
   - Backpropagation and optimization
   - CNNs for computer vision
   - Transfer learning and fine-tuning
   - Sequence modeling with RNNs/LSTMs
   - NLP and transformer architectures
   - Large Language Models

**Key Technologies**: TensorFlow, Keras, PyTorch

---

### [Deployment](./06-deployment/)

**Tasks**:
   - Streamlit - Customer churn prediction dashboard
   - Online retail dashboard deployment

**Topics Covered**: 
   - Streamlit web applications
   - Interactive dashboards
   - Model deployment
   - Real-time predictions
   - User interface design

---

### [Business Intelligence & Visualization](./07-visualization/)

**Tasks**:
   - Power BI dashboards for business analytics  
   - Tableau dashboards and visualizations

**Topics Covered**: 
   - Power BI dashboard design
   - Tableau visualizations
   - Business metrics and KPIs
   - Data storytelling
   - Interactive reports

**Deliverables**: 
   - `Task-8.pbix`, `Task-9.pbix` (Power BI)
   - `Task-10.twb` (Tableau)
   - Screenshots of visualizations

---

### [Automation](./08-automation/)

**Task**: LinkedIn to Google Sheets automation using Make.com

**Topics Covered**: 
    - Workflow automation
    - API integration
    - Data pipeline creation
    - No-code automation tools

**Deliverables**: Screenshots and documentation

---

## 🎯 Major Projects

### [Project 1: Data Analysis & Visualization - Crimes Against Women in India](./project1-Data-Analysis-&-Visualization/)

**Overview**: Comprehensive analysis of crime statistics against women across Indian states and union territories from 2001 to 2021.

**Dataset**: CrimesOnWomenData.csv with variables including:
   - Rape cases
   - Kidnapping & Abduction (K&A)
   - Dowry Deaths (DD)
   - Assault on Women (AoW)
   - Domestic Violence (DV)
   - Women Trafficking (WT)

**Key Features**:
   - Extensive exploratory data analysis
   - Statistical trend analysis over 20 years
   - Geographic distribution of crime patterns
   - Interactive Power BI dashboard

**Technologies**: Python, Pandas, NumPy, Matplotlib, Seaborn, Power BI

**Deliverables**: 
   - `Crimes_againest_women_in_India.ipynb` - Complete EDA notebook
   - `Crimes_againest_women_in_India.pbix` - Power BI dashboard
   - `Crimes againest women in India.pptx` - Presentation

---

### [Project 2: Machine Learning - Predictive Maintenance](./Project2-Machine-Learning/)

**Overview**: Predictive maintenance system for smart manufacturing using machine learning to detect equipment failures before they occur, reducing downtime and maintenance costs.

**Dataset**: Smart manufacturing data with machine status indicators (idle, running, in_failure)

**Key Features**:
   - Exploratory data analysis with visualizations
   - Feature engineering for failure prediction
   - Machine learning model development
   - Performance evaluation and optimization

**Technologies**: Python, Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn

**Business Impact**: 
   - From machine fever to zero downtime
   - Proactive maintenance scheduling
   - Cost reduction through failure prevention

**Deliverables**: 
   - `Project_2_EDA_Vizs_Qs.ipynb` - EDA and visualization
   - `Samsung_Project_2_Modeling.ipynb` - ML modeling
   - `Predictive Maintenance From Machine Fever to Zero Downtime.pdf` 
   - `Predictive Maintenance From Machine Fever to Zero Downtime.pptx`

---

### [Project 3: Graduation Project - SafeGuard](./Project3-Graduation/G1/)

**Overview**: Final graduation project implementing an AI-powered safety and security solution.

**Project Components**:
   - **SafeGuard Extension**: Browser extension component
   - **SafeGuard Deployment**: Production deployment system
   - **Models**: Machine learning and deep learning models
   - **Demo**: Live demonstration materials

**Key Features**:
   - End-to-end AI solution development
   - Full-stack implementation
   - Model deployment and integration
   - Production-ready application

**Technologies**: AI/ML frameworks, Web development, Cloud deployment

**Deliverables**: 
   - `SafeGuard-Unified-Project-Presentation.pptx` - Final presentation
   - Complete codebase across extension and deployment modules
   - Trained models and documentation

---


## 🚀 Getting Started

### Option 1: Work on Google Colab (Recommended for Quick Start)

**No installation required!** All notebooks include Colab badges in their header cells.

1. **Browse to any project folder** and open the `.ipynb` file
2. **Click the Colab badge** at the top of the notebook
3. **Run directly in your browser** with free GPU access

> 💡 **Tip**: Each notebook has a [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)]() badge linking directly to the Colab version. Just click and start coding!

---

### Option 2: Local Setup (Full Control)

1. **Clone the repository (with submodules)**
```bash
# Clone with all submodules included
git clone --recursive https://github.com/YOUR-USERNAME/sic-data-science-training.git
cd sic-data-science-training

# Or if you already cloned without --recursive, initialize submodules:
git submodule update --init --recursive
```

> 📌 **Note**: This repository uses git submodules for some projects (e.g., Online Retail Dashboard). The `--recursive` flag ensures you get all linked repositories.

2. **Create virtual environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Explore the notebooks**
```bash
# Launch Jupyter
jupyter notebook

# Or use VS Code with Jupyter extension
code .
```

---

###  Requirements

See [requirements.txt](./requirements.txt) for the complete package list. Main dependencies:
- **Python 3.8+**
- **Data Science**: pandas, numpy, scikit-learn, scipy, statsmodels
- **Deep Learning**: tensorflow, keras, pytorch
- **Visualization**: matplotlib, seaborn, plotly
- **Deployment**: streamlit
- **Tools**: jupyter, google-colab

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---