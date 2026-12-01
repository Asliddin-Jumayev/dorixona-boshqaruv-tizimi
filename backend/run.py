import os
import sys
import uvicorn

# Ensure backend directory is on sys.path for PyCharm direct run
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

if __name__ == "__main__":
    uvicorn.run("api_server.backend:app", host="127.0.0.1", port=8000, reload=True)
