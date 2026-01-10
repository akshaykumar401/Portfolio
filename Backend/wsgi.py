from app import app
import os
from dotenv import load_dotenv

load_dotenv()


# -------------------------------------------------------------
# Run the Flask Application
# -------------------------------------------------------------
PORT = int(os.getenv('PORT', 8000))
if __name__ == '__main__':
  app.run(host='0.0.0.0', port=PORT, debug=True)
