from db import get_db_connection

conn = get_db_connection()

print("MySQL Connected Successfully!")

conn.close()