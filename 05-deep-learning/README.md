# Deep Learning Projects

This section showcases neural network architectures across various domains: ANNs, CNNs, RNNs/LSTMs, and NLP applications with transformers.

---

## Project Structure

```
05-deep-learning/
├── ann/                    # Artificial Neural Networks
├── cnn/                    # Convolutional Neural Networks
├── rnn-lstm/              # Recurrent Networks & LSTMs
└── nlp/                   # Natural Language Processing
```

---

##  Artificial Neural Networks (ANN)

### 1. [Diabetes Progression Prediction](./ann/diabetes/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1vlT0soggwwbSHFYlONCrS1DY6HwK8NsD?usp=sharing)

**ANN for regression (diabetes progression) and classification (breast cancer)**

- **Datasets**: Diabetes & Breast Cancer (sklearn)
- **Architecture**: Sequential Dense layers with MinMaxScaler
- **Tasks**: Disease progression prediction + tumor classification
- **Notebook**: `Task_23.ipynb`

---

### 2. [Activation Functions Comparison](./ann/regression-&-classification/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1gX9yYeQqoqVvUaPFZUtjg_6agyJVWYJd?usp=sharing)

**Comprehensive study of activation functions across tasks**

- **Functions Tested**: ReLU, Sigmoid, Tanh, ELU, LeakyReLU, Swish
- **Comparison**: Performance across regression & classification
- **Analysis**: MSE and accuracy metrics for each activation
- **Notebook**: `ANN.ipynb`

---

### 3. [Regularization Techniques](./ann/regularization-techniques/)

**Implementation and comparison of neural network regularization methods**

- **Techniques**: L1/L2 regularization, Dropout, Early Stopping, Batch Normalization
- **Documentation**: `Optimization-for-Neural-Networks.pptx`, `Back propagation.pdf`

---

##  Convolutional Neural Networks (CNN)

### 1. [Image Preprocessing Techniques](./cnn/image-processing/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1Ob0BSmBbAcBL_MoVLTlSumBG60RQ1uTN?usp=sharing)

**Essential preprocessing and augmentation for computer vision**

- **Preprocessing**: Resizing, color conversion, normalization (Min-Max, Z-score)
- **Augmentation**: Rotation, flipping, scaling, brightness/contrast adjustment, noise injection, cutout, mixup
- **Tools**: OpenCV, scikit-image
- **Notebook**: `image_processing.ipynb`

---

### 2. [MiniNet Architecture](./cnn/mininet-architecture/)

**Custom CNN architecture design**

- **Documentation**: `CNN Design Report.pdf`, `MiniNet Diagram.png`
- **Features**: Multi-block architecture with BatchNorm, Dropout, MaxPooling

---

### 3. [Transfer Learning with MobileNetV2](./cnn/transfer-learning-mobilenet/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1pQpX1dXOwFnrKvDjQ6vx5d_X8C-O5bh8?usp=sharing)

**Custom CNN vs Pre-trained MobileNetV2 comparison**

- **Custom CNN**: Built from scratch with multiple Conv2D blocks
- **Transfer Learning**: Pre-trained MobileNetV2 with ImageNet weights
- **Comparison**: Training time, accuracy, confusion matrix
- **Data Augmentation**: ImageDataGenerator for better generalization
- **Notebook**: `Task_27.ipynb`

---

##  RNN & LSTM

### [Stock Price Forecasting with LSTM](./rnn-lstm/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1scifTHKDix57rK7xix5S87Is4CjVNkZP?usp=sharing)

**Time series prediction using Long Short-Term Memory networks**

- **Dataset**: Apple stock prices (Yahoo Finance via yfinance)
- **Architecture**: LSTM layers with Dropout regularization
- **Features**: Sliding window sequences, MinMaxScaler normalization, Early Stopping
- **Evaluation**: MSE, MAE metrics
- **Notebook**: `LSTMS.ipynb`

---

## Natural Language Processing (NLP)

### 1. [Text Classification with Multiple Embeddings](./nlp/text-classification/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1hWXjwCxe853kxCEKDUZMKjwWAPNLVyU7?usp=sharing)

**Comparing TF-IDF, Word2Vec, and BERT for text classification**

- **Vectorization Methods**: 
  - TF-IDF (traditional)
  - Word2Vec (Gensim pre-trained)
  - BERT (Transformer-based contextual embeddings)
- **Classifiers**: SVM, Logistic Regression
- **Evaluation**: Accuracy, precision, recall, F1-score, confusion matrix
- **Notebook**: `Text_Classification_(Session_32).ipynb`

---

### 2. [LLMs as Vectorizers & Tokenizers](./nlp/llm-exploration/)
[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/drive/1zyZfgMF4wIN_gqX4hSguZ5wEARhBcBv8?usp=sharing)

**Educational survey of Large Language Models**

- **Topics**: 
  - Contextual vs Static embeddings (BERT/GPT vs Word2Vec)
  - Pooling strategies (CLS token, mean pooling, max pooling)
  - Tokenization methods (Word-level, BPE, WordPiece, SentencePiece)
  - LLM architecture survey
- **Implementation**: BERT embeddings extraction and comparison
- **Documentation**: Survey of LLM architectures
- **Notebook**: `LLMs_as_Vectorizers_&_Tokenizers.ipynb`

---

##  Technologies & Frameworks

**Deep Learning**: `TensorFlow` `Keras` `PyTorch`  
**Computer Vision**: `OpenCV` `scikit-image`  
**NLP**: `Transformers` `BERT` `Hugging Face` `NLTK` `Gensim`  
**Data**: `Pandas` `NumPy` `yfinance`  
**Visualization**: `Matplotlib` `Seaborn`

---

**Skills Tags**: `Deep Learning` `TensorFlow` `Keras` `CNN` `RNN` `LSTM` `Transfer Learning` `BERT` `Transformers` `NLP` `Computer Vision` `MobileNet` `Image Processing`
- Confusion matrix

---

### 2. [Transfer Learning with MobileNet](./cnn/transfer-learning-mobilenet/)
**Objective**: Fine-tune pre-trained MobileNet for custom image classification

**Approach**:
1. Load pre-trained MobileNet (ImageNet weights)
2. Freeze base layers
3. Add custom classification head
4. Fine-tune top layers
5. Optionally unfreeze and train entire network

**Advantages of Transfer Learning**:
-  Requires less training data
-  Faster convergence
-  Better generalization
-  Leverages learned features

**Use Cases**:
- Small dataset scenarios
- Domain-specific classification
- Quick prototyping

---

### 3. [Image Processing Techniques](./cnn/image-processing/)
**Objective**: Fundamental computer vision operations and preprocessing

**Topics Covered**:
- Image loading and manipulation
- Color space transformations
- Filtering and edge detection
- Image augmentation
- Feature extraction

**Libraries**: OpenCV, PIL, scikit-image

**Augmentation Techniques**:
- Rotation, flipping, scaling
- Color jittering
- Cropping and padding
- Gaussian noise addition

---

##  Recurrent Neural Networks (RNN/LSTM)

### [Stock Price Prediction with LSTM](./rnn-lstm/stock-price-prediction/)
**Objective**: Time series forecasting using Long Short-Term Memory networks

**Dataset**: Apple stock prices historical data

**Architecture**:
- LSTM layers with dropout
- Dense output layer
- Sequence length: 60 time steps
- Features: Open, High, Low, Close, Volume

**Preprocessing**:
- MinMax scaling
- Sequence generation
- Train-test temporal split

**Evaluation**:
- RMSE on test set
- Visual comparison of predictions
- Trend capture analysis

**Applications**:
- Financial forecasting
- Portfolio management
- Trading strategy development

**Key Concepts**:
-  Sequence modeling
-  LSTM cell architecture
-  Vanishing gradient problem solution
-  Stateful vs stateless RNNs

---

##  Natural Language Processing (NLP)

### 1. [Text Classification](./nlp/text-classification/)
**Objective**: Classify text documents into predefined categories

**Pipeline**:
1. Text preprocessing
   - Tokenization
   - Lowercasing
   - Stop word removal
   - Lemmatization
2. Vectorization
   - TF-IDF
   - Word embeddings (Word2Vec, GloVe)
3. Model training
   - Traditional ML (Naive Bayes, SVM)
   - Deep Learning (LSTM, CNN for text)
4. Evaluation

**Applications**: Sentiment analysis, spam detection, topic classification

---

### 2. [LLM Exploration](./nlp/llm-exploration/)
**Objective**: Survey and understand Large Language Model architectures

**Topics Covered**:
- Transformer architecture
- Self-attention mechanism
- Positional encoding
- BERT, GPT architectures
- Tokenization strategies
- Fine-tuning approaches

**Documentation**: `Survey of LLM Architectures.pdf`

**Practical Applications**:
- Text generation
- Question answering
- Summarization
- Translation

**Exploration Areas**:
- Hugging Face Transformers library
- Pre-trained model usage
- Prompt engineering
- Vector embeddings for semantic search

---

##  Tools & Frameworks

### Deep Learning Frameworks
- **TensorFlow/Keras**: Primary framework for model building
- **PyTorch**: Alternative framework for research projects

### Key Libraries
- **NumPy**: Numerical computations
- **Pandas**: Data manipulation
- **Matplotlib/Seaborn**: Visualization
- **OpenCV**: Computer vision operations
- **NLTK/SpaCy**: NLP preprocessing
- **Transformers**: Pre-trained language models

---

### Skills Tags
`Deep Learning` `TensorFlow` `Keras` `PyTorch` `CNN` `RNN` `LSTM` `Transfer Learning` `NLP` `Computer Vision` `Neural Networks`

---
