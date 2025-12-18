python3 -m venv venv # create venv
source venv/bin/activate # go into venv
pip install -r requirements.txt # install reqs

python3 manage.py makemigrations
python3 manage.py migrate
python3 manage.py createsuperuser
python3 manage.py runserver
