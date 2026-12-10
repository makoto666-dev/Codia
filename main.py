#from flaskr import app
import os
from flask import Flask, render_template, request, jsonify, redirect
import psycopg2
import json
from flask_login import UserMixin, LoginManager, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

load_dotenv()  # .envファイルの内容を環境変数に読み込む

app = Flask(__name__)
app.config['SECRET_KEY'] = "secret_key" 

login_manager = LoginManager()
login_manager.init_app(app)
#未ログインで@login_requiredがついたページにアクセスした場合のリダイレクト先
login_manager.login_view = "login_page"

def connect_db():
    # 環境変数からDB接続情報を取得する
    conn = psycopg2.connect(os.environ.get('DATABASE_URL'))
    return conn

class User(UserMixin):
    def __init__(self, id, email):
        self.id = id
        self.email = email

@app.route("/")
def root():
    return redirect("/login")

@app.route("/signup", methods=["GET"])
def signup_page():
    return render_template("signup.html")

@app.route("/login", methods=["GET"])
def login_page():
    return render_template("login.html")

#ユーザー登録
@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")
    password_confirm = data.get("password_confirm")

    # パスワードと確認用パスワードが一致するか確認
    if password != password_confirm:
        return jsonify({"success": False, "message": "パスワードが一致しません"}), 400

    conn = connect_db()
    cur = conn.cursor()

    # メールアドレス重複確認
    cur.execute(
      """
      SELECT id
      FROM users
      WHERE email = %s;
      """, (email,)
    )

    if cur.fetchone():
        
        cur.close()
        conn.close()

        return jsonify({"success": False, "message": "メールアドレスはすでに使用されています"}), 400

    #パスワードをハッシュ化
    hashed_password = generate_password_hash(password)

    # 新規ユーザー作成
    cur.execute(
        """
        INSERT INTO users (email, password)
        VALUES (%s, %s)
        RETURNING id, email;
        """,
        (email, hashed_password)
    )

    user = cur.fetchone()
    conn.commit()

    cur.close()
    conn.close()

    login_user(User(id=user[0], email=user[1]))

    return jsonify({"success": True})

#ログイン画面
@app.route("/login", methods=["POST"])
def login():

  data = request.get_json()

  email = data.get("email")
  password = data.get("password")

  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
    SELECT id, email, password
    FROM users
    WHERE email = %s;
    """, (email,)
  )

  user = cur.fetchone()

  cur.close()
  conn.close()

  if user and check_password_hash(user[2], password):
    login_user(User(id=user[0], email=user[1]))

    return jsonify({"success": True})

  return jsonify({"success": False, "message": "Invalid email or password"}), 401

@app.route("/logout")
@login_required
def logout():
    logout_user()
    return redirect("/login")

@login_manager.user_loader
def load_user(user_id):
    
    conn = connect_db()
    cur = conn.cursor()

    cur.execute(
        """
        SELECT id, email
        FROM users
        WHERE id = %s;
        """, (user_id,)
    )

    user = cur.fetchone()

    cur.close()
    conn.close()

    if user:
        return User(id=user[0], email=user[1])
    return None


@app.route("/home")
@login_required
def home():
   
   songs = get_recent_songs()
   return render_template(
      'home.html',
      songs=songs
   )

@app.route('/index')
@login_required
def index():

  songs = get_all_songs()

  return render_template(
    'index.html',
    songs=songs
  )

@app.route("/edit/<int:song_id>")
@login_required
def edit(song_id):
  
  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
      SELECT id, title, artist, contents, display_columns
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
@login_required
def view(song_id):
  
  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
      SELECT id, title, artist, contents, display_columns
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


@app.route("/songs", methods=["POST"])
@login_required
def create_song():
   
  data = request.get_json()
  title = data["title"]
  artist = data["artist"]
  display_columns = data["display_columns"]

  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
     """
    INSERT INTO songs (user_id, title, artist, display_columns)
    VALUES (%s, %s, %s, %s)
    RETURNING id;
    """,
    (current_user.id, title, artist, display_columns)
  )
  
  song_id = cur.fetchone()[0]

  conn.commit()
  cur.close()
  conn.close()

  return jsonify({"id": song_id})

#曲削除
@app.route("/songs/<int:song_id>", methods=["DELETE"])
@login_required
def delete_song(song_id):
  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
    DELETE FROM songs
    WHERE id = %s
      AND user_id = %s;
    """,
    (song_id, current_user.id)
  )

  deleted_count = cur.rowcount

  conn.commit()
  cur.close()
  conn.close()

  if deleted_count == 0:
      return jsonify({
        "success": False,
        "message": "曲が見つからないか、削除する権限がありません。"
      }), 404

  return jsonify({"success": True, "message": "削除しました"})

@app.route("/songs/<int:song_id>/contents", methods=["PUT"])
@login_required
def update_contents(song_id):
   
  data = request.get_json()
  contents = json.dumps(data["contents"])
  display_columns = data["display_columns"]

  conn = connect_db()
  cur = conn.cursor()

  cur.execute(
    """
    UPDATE songs
    SET contents = %s,
        display_columns = %s
    WHERE id = %s;
    """,
    (contents, display_columns, song_id))

  conn.commit()

  cur.close()
  conn.close()

  return jsonify({"message": "保存しました"})


def get_recent_songs():
   
   conn = connect_db()
   cur = conn.cursor()

   cur.execute(
      """
        SELECT id, title, artist
        FROM songs
        WHERE user_id = %s
        ORDER BY created_at DESC
        LIMIT 3;
      """,
      (current_user.id,)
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
        WHERE user_id = %s
        ORDER BY created_at DESC;
      """,
      (current_user.id,)
   )

   songs = cur.fetchall()

   cur.close()
   conn.close()

   return songs


# def connect_db():
    # conn = psycopg2.connect(
        # host="localhost",
        # database="codia",
        # user="postgres",
        # password="makoto88",
    # )
    # return conn


if __name__ == "__main__":
    conn = connect_db()
    print("Connected to the database")
    conn.close()
    
    app.run(debug=True)