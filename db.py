import os
from pymongo import MongoClient
from dotenv import load_dotenv


load_dotenv()
MONGO_URI = os.getenv('MONGO_URI')

# Extract DB name from URI or set default
from urllib.parse import urlparse
def get_db_name(uri):
    parsed = urlparse(uri)
    if parsed.path and len(parsed.path) > 1:
        return parsed.path[1:]
    # fallback: try to get from env or hardcode
    return os.getenv('MONGO_DB_NAME', 'failforward')

DB_NAME = get_db_name(MONGO_URI)
client = MongoClient(MONGO_URI)
db = client[DB_NAME]

users_col = db['users']
stories_col = db['stories']
comments_col = db['comments']
checkins_col = db['checkins']
