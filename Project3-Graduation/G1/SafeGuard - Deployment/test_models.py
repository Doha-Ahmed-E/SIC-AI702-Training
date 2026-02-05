import pickle
try:
    with open('final_svm_model.pkl','rb') as f:
        svm=pickle.load(f)
    print('Model loaded successfuly')

    with open('final_tfidf_vectorizer.pkl','rb') as f:
        tfidf =pickle.load(f)
    print('Vectorizer loaded successfuly')

    with open('final_label_encoder.pkl','rb') as f:
        le =pickle.load(f)
    print('Label encoder loaded successfuly')

    test_texts = ["يلعن دينك", "شكلك معفن", "شكرا لك"]
    test_tfidf=tfidf.transform(test_texts)
    predictions=svm.predict(test_tfidf)
    label=le.inverse_transform(predictions)
    
    print("Testing predictions:")
    for text, label in zip(test_texts, label):
        print(f"Text: {text}")
        print(f"Prediction: {label}")
        print("-"*30)

except Exception as e:
    print(f"Error: {e}")