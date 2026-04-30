# from flask import Flask, render_template, request, jsonify
# import sqlite3
# import json
# from datetime import datetime

# app = Flask(__name__)

# # Создание базы данных
# def init_db():
#     conn = sqlite3.connect("database.db")
#     cursor = conn.cursor()
#     cursor.execute("""
#     CREATE TABLE IF NOT EXISTS recordings (
#         id INTEGER PRIMARY KEY AUTOINCREMENT,
#         data TEXT,
#         created_at TEXT
#     )
#     """)
#     conn.commit()
#     conn.close()

# init_db()

# @app.route("/")
# def index():
#     return render_template("index.html")

# @app.route("/save", methods=["POST"])
# def save():
#     data = request.json["data"]

#     conn = sqlite3.connect("database.db")
#     cursor = conn.cursor()
#     cursor.execute(
#         "INSERT INTO recordings (data, created_at) VALUES (?, ?)",
#         (json.dumps(data), datetime.now())
#     )
#     conn.commit()
#     conn.close()

#     return jsonify({"status": "ok"})

# @app.route("/load", methods=["GET"])
# def load():
#     conn = sqlite3.connect("database.db")
#     cursor = conn.cursor()
#     cursor.execute("SELECT data FROM recordings ORDER BY id DESC LIMIT 1")
#     row = cursor.fetchone()
#     conn.close()

#     if row:
#         return jsonify(json.loads(row[0]))
#     return jsonify([])

# if __name__ == "__main__":
#     app.run(debug=True)
    




from flask import Flask, render_template, request
import json

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/save", methods=["POST"])
def save():
    data = request.json
    with open("melody.json", "w") as f:
        json.dump(data, f)
    return {"status": "ok"}

if __name__ == "__main__":
    app.run(debug=True)