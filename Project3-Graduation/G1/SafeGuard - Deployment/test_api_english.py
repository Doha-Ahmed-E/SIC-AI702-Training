import requests
import json

print("="*60)
print("Testing API English Text")
print("="*60)

test_data = {
    "texts": [
        "Hello, how are you?",
        "Have a great day!",
        "You are stupid",
        "I hate you",
        "Thank you so much",
        "Nice weather today"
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
        
        print("\nAnalysis Results:")
        print("="*60)
        print(f"Language: {result.get('language', 'N/A')}")
        print(f"Total Texts: {result['total_texts']}")
        print(f"Safe Texts: {result['neutral_count']}")
        print(f"Bullying Texts: {result['bullying_count']}")
        print(f"Bullying %: {result['bullying_percentage']}%")
        print(f"\n{result.get('safety_emoji', '')} {result['safety_text']}")
        
        if result.get('bullying_examples'):
            print("\nExamples:")
            for ex in result['bullying_examples']:
                print(f"  [{ex['type']}] {ex['text']}")
        
        print("\n✅ Test Passed!")
        
    else:
        print(f"Error: {response.status_code}")
        print(response.json())
        
except Exception as e:
    print(f"Test failed: {e}")