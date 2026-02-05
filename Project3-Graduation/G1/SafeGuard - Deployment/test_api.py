import requests
import json



test_data = {
    "texts": [
        "يوم جميل اليوم",
        "شكرا لك",
        "يابن الوسخة",
        "المسلمين كلهم ارهابيين",
        "الناس ملهمش دماغ",
        "الطقس رائع",
        "أحبك يا صديقي"
    ]
}

try:
    response = requests.post(
        "http://127.0.0.1:5000/analyze",
        json=test_data,
        headers={'Content-Type': 'application/json'}
    )
    
    if response.status_code == 200:
        result = response.json()
        
        print("\n Analysis Results:")
        print("="*50)
        print(f"Total Texts: {result['total_texts']}")
        print(f"Safe Texts: {result['neutral_count']}")
        print(f"Bullying Texts: {result['bullying_count']}")
        print(f"Bullying: {result['bullying_percentage']}%")
        
        if result['label_counts']:
            print("\n Bullying Types:")
            for label, count in result['label_counts'].items():
                print(f"  • {label}: {count}")
        
        if result['bullying_examples']:
            print("\n Examples:")
            for ex in result['bullying_examples']:
                print(f"   {ex['type']}: {ex['text']}")
        
        
    else:
        print(f"Error: {response.status_code}")
        print(response.json())
        
except Exception as e:
    print(f"Test failed: {e}")