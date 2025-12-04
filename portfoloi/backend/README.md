# Django backend for Rama's portfolio

This folder contains a minimal Django project wired to SQLite and the admin site for editing Profile, Skills and Projects.

Quick start (Windows PowerShell):

1. Create a virtual environment and install dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Run migrations, create superuser and start server:

```powershell
cd backend
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

3. Open http://127.0.0.1:8000/ to view the portfolio and http://127.0.0.1:8000/admin/ to edit data.

Notes:
- Uploaded images are stored in `backend/media/` during development.
- Tailwind is included via CDN in templates for quick styling; for production you may want to build Tailwind locally.
