from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
# Enable CORS so the React app running on port 5173 can access the API
CORS(app)

# Emotion to Song mapping
EMOTION_MAP = {
    "happy": {
        "emotion": "Happy",
        "emoji": "😄",
        "message": "You look super happy! Keep the vibe going.",
        "song_url": "https://www.youtube.com/embed/A66TYFdz8YA?autoplay=1" # Vaathi Coming (Master)
    },
    "sad": {
        "emotion": "Sad",
        "emoji": "😢",
        "message": "Feeling down? This legendary tune will help you chill out.",
        "song_url": "https://www.youtube.com/embed/YR12Z8f1Dh8?autoplay=1" # Why This Kolaveri Di (3)
    },
    "angry": {
        "emotion": "Angry",
        "emoji": "😡",
        "message": "Let the rage out! Time for some intense beats.",
        "song_url": "https://www.youtube.com/embed/1vRzT111r94?autoplay=1" # Aaluma Doluma (Vedalam)
    },
    "neutral": {
        "emotion": "Neutral",
        "emoji": "😐",
        "message": "You're calm and relaxed. Enjoy this beautiful melody.",
        "song_url": "https://www.youtube.com/embed/PBJMNAmBAUo?autoplay=1" # Munbe Vaa (Sillunu Oru Kaadhal)
    },
    "surprised": {
        "emotion": "Surprised",
        "emoji": "😲",
        "message": "Whoa! Whatever surprised you, this energetic track matches the mood.",
        "song_url": "https://www.youtube.com/embed/8FAUEv_E_xQ?autoplay=1" # Arabic Kuthu (Beast)
    },
    "fear": {
        "emotion": "Fear",
        "emoji": "😨",
        "message": "Don't be afraid. Relax with this soothing classic.",
        "song_url": "https://www.youtube.com/embed/4oEamzVqG4Y?autoplay=1" # Vaseegara (Minnale)
    }
}

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "Backend is running!"}), 200

@app.route('/detect-emotion', methods=['POST'])
def detect_emotion():
    data = request.json
    
    if not data or 'emotion' not in data:
        return jsonify({"error": "No emotion provided"}), 400
        
    detected_emotion = data.get('emotion', '').lower()
    confidence = data.get('confidence', 0.0)
    
    # Check if we have a mapping for this emotion
    # Note: face-api.js returns these 7 labels: 'neutral', 'happy', 'sad', 'angry', 'fearful', 'disgusted', 'surprised'
    if detected_emotion == 'fearful':
        detected_emotion = 'fear'
        
    if detected_emotion in EMOTION_MAP:
        result = EMOTION_MAP[detected_emotion].copy()
        result['confidence'] = confidence
        return jsonify(result), 200
    else:
        # Default fallback to neutral
        result = EMOTION_MAP['neutral'].copy()
        result['confidence'] = confidence
        result['message'] = f"Detected {detected_emotion}, interpreting as Neutral."
        return jsonify(result), 200

if __name__ == '__main__':
    # Run the server locally on port 5000
    app.run(debug=True, host='0.0.0.0', port=5000)
