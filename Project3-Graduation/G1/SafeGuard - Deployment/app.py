from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
from langdetect import detect, DetectorFactory
from langdetect.lang_detect_exception import LangDetectException
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split
from imblearn.over_sampling import SMOTE
from imblearn.pipeline import Pipeline as ImbPipeline  
import fasttext
import joblib


DetectorFactory.seed = 0
app = Flask(__name__)
CORS(app) 

try:
    with open('final_svm_model.pkl','rb') as f:
        svm_model=pickle.load(f)
    print('Model loaded successfuly')

    with open('final_tfidf_vectorizer.pkl','rb') as f:
        tfidf =pickle.load(f)
    print('Vectorizer loaded successfully')

    with open('final_label_encoder.pkl','rb') as f:
        label_encoder =pickle.load(f)
    print('Label encoder loaded successfully')

except Exception as e:
    print(f"Error: {e}")
    exit(1)

try:
    vectorizer = fasttext.load_model('vectorizer.bin')
    eng_model= joblib.load("eng_model.pkl")
    print('English pipeline loaded successfuly')
except Exception as e:
    print(f"Error: {e}")
    exit(1)


#detect language
def detect_language(text):
    try:
        lang = detect(text)
        if lang == 'ar':
            return 'arabic'
        elif lang == 'en':
            return 'english'
        else:
            return 'unknown'
    except LangDetectException:
        return 'unknown'
    
#dominant language in texts
def detect_dominant_language(texts):
    arabic_count = 0
    english_count = 0
    
    sample_texts = texts[:20]
    
    for text in sample_texts:
        lang = detect_language(text)
        if lang == 'arabic':
            arabic_count += 1
        elif lang == 'english':
            english_count += 1
    
    if arabic_count >= english_count:
        return 'arabic'
    elif english_count > arabic_count:
        return 'english'
    else:
        return 'arabic'



#analyze with arabic model
def analyze_arabic(texts):
            #predict
        texts_tfidf = tfidf.transform(texts)
        predictions = svm_model.predict(texts_tfidf)
        labels = label_encoder.inverse_transform(predictions)

        #analyze results
        total = len(texts)
        neutral_count = np.sum(labels == 'Neutral')
        bullying_count = total - neutral_count
        bullying_percentage = (bullying_count / total) * 100 if total > 0 else 0

        if bullying_percentage <= 5:
            safety_rating = "safe"
            safety_text = "الصفحة امنة"
            safety_color = "#4CAF50"
        elif bullying_percentage <= 20:
            safety_rating = "warning"
            safety_text = "تحذير - يوجد محتوى مسيء"
            safety_color = "#FF9800"
        else:
            safety_rating = "dangerous"
            safety_text = "خطر - محتوى مسيء كثير"
            safety_color = "#F44336"
        
        #count labels
        label_counts = {}
        for label in label_encoder.classes_:
            if label != 'Neutral':
                count = int(np.sum(labels == label))
                if count > 0:
                    label_counts[label] = count
        
        #shorten showing text (show 5 examples each 100 words only)
        bullying_examples = []
        for i, (text, label) in enumerate(zip(texts, labels)):
            if label != 'Neutral' and len(bullying_examples) < 5:
                bullying_examples.append({
                    'text': text[:100] + '...' if len(text) > 100 else text,
                    'type': label
                })
        
        #response
        return {
            'total_texts': total,
            'neutral_count': int(neutral_count),
            'bullying_count': int(bullying_count),
            'bullying_percentage': round(bullying_percentage, 2),
            'safety_rating': safety_rating,
            'safety_text': safety_text,
            'safety_color': safety_color,
            'label_counts': label_counts,
            'bullying_examples': bullying_examples,
            'timestamp': None,  
            'status': 'success'
        }





def analyze_english(texts):
    # Clean texts: remove newlines and extra spaces
    cleaned_texts = []
    for text in texts:
        
        cleaned = text.replace('\n', ' ').replace('\r', ' ')
        cleaned = ' '.join(cleaned.split())  
        if cleaned:  
            cleaned_texts.append(cleaned)
    
    if not cleaned_texts:
        return {
            'language': 'english',
            'total_texts': 0,
            'neutral_count': 0,
            'bullying_count': 0,
            'bullying_percentage': 0,
            'safety_rating': 'safe',
            'safety_text': 'No valid text found',
            'safety_color': '#4CAF50',
            'label_counts': {},
            'bullying_examples': [],
            'has_types': False,
            'status': 'success'
        }
    
   
    try:
        vectors = [vectorizer.get_sentence_vector(t) for t in cleaned_texts]
        predictions = eng_model.predict(vectors)
    except Exception as e:
        print(f"Error in vectorization: {str(e)}")
        # Fallback to Arabic model
        return analyze_arabic(texts)
    
    total = len(cleaned_texts)
    bullying_count = int(np.sum(predictions == "bully"))
    neutral_count = total - bullying_count
    bullying_percentage = (bullying_count / total) * 100 if total > 0 else 0
    
    if bullying_percentage <= 5:
        safety_rating = "safe"
        safety_text = "Page is Safe"
        safety_color = "#4CAF50"
    elif bullying_percentage <= 20:
        safety_rating = "warning"
        safety_text = "Warning - Offensive Content Detected"
        safety_color = "#FF9800"
    else:
        safety_rating = "dangerous"
        safety_text = "Danger - High Offensive Content"
        safety_color = "#F44336"
    
    bullying_examples = []
    for i, (text, pred) in enumerate(zip(cleaned_texts, predictions)):
        if pred == "bully" and len(bullying_examples) < 5:
            bullying_examples.append({
                'text': text[:100] + '...' if len(text) > 100 else text,
                'type': 'Bullying'
            })
    
    return {
        'language': 'english',
        'total_texts': total,
        'neutral_count': int(neutral_count),
        'bullying_count': int(bullying_count),
        'bullying_percentage': round(bullying_percentage, 2),
        'safety_rating': safety_rating,
        'safety_text': safety_text,
        'safety_color': safety_color,
        'label_counts': {},
        'bullying_examples': bullying_examples,
        'has_types': False,
        'status': 'success'
    }





@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        #get data
        data = request.get_json()
        texts = data.get('texts', [])

        if not texts or len(texts) == 0:
            return jsonify({'error': 'No texts provided'}), 400

        dominant_lang = detect_dominant_language(texts)

        print(f"Detected language: {dominant_lang}")

        if dominant_lang == 'arabic':
            result = analyze_arabic(texts)
        elif dominant_lang == 'english':
            result = analyze_english(texts)
        else:
            # Default to english if mixed
            result = analyze_english(texts)
            result['language'] = 'mixed'
        
        result['status'] = 'success'
        return jsonify(result), 200
    
    except Exception as e:
        print(f"Error in /analyze: {str(e)}")
        return jsonify({'error': str(e), 'status': 'error'}), 500


@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'running',
        'message': 'API is Active',
    }), 200

if __name__ == '__main__':
    print("\n" + "="*60)
    print("SafeGuard API Starting...")
    print("API URL: http://127.0.0.1:5000")
    print("="*60 + "\n")
    app.run(host='0.0.0.0', port=5000, debug=True)