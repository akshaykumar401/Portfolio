from flask import Flask, jsonify, request
from flask_mail import Mail, Message
import os
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)

#--------------------------------------------------------------
# Confuguration For Flask-Mail
#--------------------------------------------------------------
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USE_SSL'] = False
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_USERNAME')
mail = Mail(app)

# -------------------------------------------------------------
# Router for Starting Server
# -------------------------------------------------------------
@app.route('/')
def index():
  password = os.getenv('MAIL_PASSWORD')
  return jsonify({
    'message': f'Hello This Message is from Flask Mail App! Your mail password is {password} and your mail username is {os.getenv("MAIL_USERNAME")}',
    'status': 'success',
    'code': 200,
    'data': None
  }), 200

# -------------------------------------------------------------
# Router for Sending Mail
# -------------------------------------------------------------
@app.route('/send-mail', methods=['POST'])
def send_mail():
  contect_name = request.form.get("name")
  contect_email = request.form.get("email")
  content = request.form.get("content")
  
  if not contect_name or not contect_email or not content:
    return jsonify({
      'message': 'Name, Email and Content are required fields.',
      'status': 'error',
      'code': 400,
      'data': None
    }), 400
  
  msg = Message(
    'Contact US from Portfolio',   # Subject
    recipients=[os.getenv('MAIL_USERNAME')],
    html=f'''<body
  style="
    margin: 0;
    padding: 0;
    background-color: #f4f6f8;
    font-family: Arial, Helvetica, sans-serif;
  "
>
  <!-- Wrapper -->
  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    style="background-color: #f4f6f8; padding: 20px"
  >
    <tr>
      <td align="center">
        <!-- Email Container -->
        <table
          width="600"
          cellpadding="0"
          cellspacing="0"
          style="
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          "
        >
          <!-- Header -->
          <tr>
            <td
              style="
                background-color: #4f46e5;
                padding: 24px;
                text-align: center;
              "
            >
              <h1 style="color: #ffffff; margin: 0; font-size: 24px">
                Thank You for Contacting Us
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td
              style="
                padding: 30px;
                color: #333333;
                font-size: 16px;
                line-height: 1.6;
              "
            >
              <!-- Contect Name -->
              <p style="margin-top: 0"><strong>{contect_name}</strong>,</p>

              <!-- Message -->
              <p>
                {content}
              </p>

              <p
                style="
                  background-color: #f4f6f8;
                  padding: 12px;
                  border-radius: 6px;
                  text-align: center;
                "
              >
                ✉️ <strong>{contect_email}</strong>
              </p>

              <p style="margin-bottom: 0">
                <strong>Mail form Portfolio Website</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td
              style="
                background-color: #f4f6f8;
                padding: 20px;
                text-align: center;
                font-size: 13px;
                color: #777777;
              "
            >
              © 2025 Akshay kumar. All rights reserved.<br />
              <a
                href="{{Website}}"
                style="color: #4f46e5; text-decoration: none"
              >
                Visit our website
              </a>
            </td>
          </tr>
        </table>
        <!-- End Email Container -->
      </td>
    </tr>
  </table>
</body>
'''

  )
  try:
    mail.send(msg)
  except Exception as e:
    return jsonify({
      'message': str(e),
      'status': 'error',
      'code': 500,
      'data': None
    }), 500
  return jsonify({
    'message': 'Mail sent successfully!',
    'status': 'success',
    'code': 200,
    'data': None
  }), 200

# -------------------------------------------------------------
# Run the Flask Application
# -------------------------------------------------------------
PORT = int(os.getenv('PORT', 8000))
if __name__ == '__main__':
  app.run(host='0.0.0.0', port=PORT, debug=True)
