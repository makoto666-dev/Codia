#from flaskr import app
from flask import Flask, render_template, request, jsonify
import psycopg2
import json

app = Flask(__name__)

@app.route('/index')
def index():

  songs = get_all_songs()

  return render_template(
    'index.html',
    songs=songs
  )

@app.route("/edit/<int:song_id>")
def edit(song_id):
  
  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
      SELECT id, title, artist, contents
      FROM songs
      WHERE id = %s;
    """, (song_id,)
  )

  song = cur.fetchone()

  cur.close()
  conn.close()
  
  return render_template(
    'edit.html',
    song=song
  )


@app.route("/view/<int:song_id>")
def view(song_id):
  
  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
      SELECT id, title, artist, contents
      FROM songs
      WHERE id = %s;
    """, (song_id,)
  )

  song = cur.fetchone()

  cur.close()
  conn.close()
  
  return render_template(
    'view.html',
    song=song
  )

@app.route("/")
def home():
   
   songs = get_recent_songs()
   return render_template(
      'home.html',
      songs=songs
   )

@app.route("/songs", methods=["POST"])
def create_song():
   
  data = request.get_json()
  title = data["title"]
  artist = data["artist"]

  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
     """
    INSERT INTO songs (user_id, title, artist)
    VALUES (%s, %s, %s)
    RETURNING id;
    """,
    (1, title, artist)
  )
  
  song_id = cur.fetchone()[0]

  conn.commit()
  cur.close()
  conn.close()

  return jsonify({"id": song_id})

@app.route("/songs/<int:song_id>/contents", methods=["PUT"])
def update_contents(song_id):
   
  data = request.get_json()
  contents = json.dumps(data["contents"])

  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
    UPDATE songs
    SET contents = %s
    WHERE id = %s;
    """,
    (contents, song_id))

  conn.commit()

  cur.close()
  conn.close()

  return jsonify({"message": "保存しました"})


def connect_db():
    conn = psycopg2.connect(
        host="localhost",
        database="codia",
        user="postgres",
        password="makoto88",
    )
    return conn

def get_recent_songs():
   
   conn = connect_db()
   cur = conn.cursor()

   cur.execute(
      """
        SELECT id, title, artist
        FROM songs
        ORDER BY created_at DESC
        LIMIT 3;
      """
   )

   songs = cur.fetchall()

   cur.close()
   conn.close()

   return songs

def get_all_songs():
   
   conn = connect_db()
   cur = conn.cursor()

   cur.execute(
      """
        SELECT id, title, artist
        FROM songs
        ORDER BY created_at DESC;
      """
   )

   songs = cur.fetchall()

   cur.close()
   conn.close()

   return songs


if __name__ == "__main__":
    conn = connect_db()
    print("Connected to the database")
    conn.close()
    
    app.run(debug=True)