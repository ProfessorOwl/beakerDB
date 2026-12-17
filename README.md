<p align="center">
    <img src="assets/Logo.svg" width="500px"
</p>

<p align="center">
<a><img src=https://badgen.net/badge/Licence/CC%20BY-NC-SA%204.0></a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">

*beakerDB* is a database for chemicals that makes inventory management in your lab a piece of cake. Use a barcode scanner and custom barcodes to quickly go around when doing an inventory and add, update, or archive the chemicals you have.

*beakerDB* currently has the following features that enhance it beyond using a plain excel table:
- Quickly catalogue chemicals using a **barcode scanner** for searching and creating new entries
- Run a **server** to give your group up-to-date information about chemicals that you have stored
- Automatically set the **date of inspection** when changing or creating entries
- Quickly **see when a chemical is going to be empty** when an entry decreases in amount over time
- Make interval based **automatic backups** of the database
- **Archive** chemicals that where sorted out or are empty, to keep a well documented history of all chemicals
- Connect chemicals with a **safety sheet** from [GESTIS](https://gestis-database.dguv.de/)
- Manage **masterdata** to keep your suppliers, manufacturers, rooms and buildings in order
- **Track usage** of your chemicals using an editable usage history in a graph and a table 

> [!NOTE]
> *beakerDB* is currently primarily to be used by one person at a time. This is because it uses SQLite as its database backend, which can sometimes cause errors when two people want to write to it at the same time. 
> The easiest way to let multiple people use the same database at the moment is to put the project on a network drive or cloud, so everyone executing the project uses the same database. Your ``.venv`` folder should be kept locally, however!

## Screenshots
<div style="display: flex; gap: 20px">
  <div style="flex: 1">

### Full page
![Full page preview](/../screenshots/full%20page.png "Full page preview")
### New entry
![New entry preview](/../screenshots/new%20entry.png "New entry preview")
### Archive
![Archive preview](/../screenshots/archive.png "Archive preview")

  </div>
  <div style="flex: 1">

### Amount history
![Amount history preview](/../screenshots/amount%20history.png "Amount history preview")
### Masterdata
![Masterdata preview](/../screenshots/masterdata.png "Masterdata preview")
### Database search
![Database search preview](/../screenshots/database%20search.png "Database search preview")
### Settings
![Settings preview](/../screenshots/settings.png "Settings preview")

  </div>
</div>


## Installation
*beakerDB* is a Python application that runs a local webserver under `http://localhost:8050/` by default.

### Disclaimer
Because it was originally developed for a german group, the server starts by default in german. This can be changed temporarily by running the server as
```bash
python3 init.py -l en
```
or permanently by changing `LANG` in [`default_values.py`](https://github.com/ProfessorOwl/beakerDB/blob/main/default_values.py) to `"en"`

### Instructions
1. The application uses Python 3.14. You can download Python here: https://www.python.org/downloads/.
2. Download the [latest version](https://github.com/ProfessorOwl/beakerDB/releases/latest) of *beakerDB*  and unpack it somewhere.
3. You should create a virtual environment for Python, so that the Python modules won't be installed globally. *Warning: Make sure that you are in the installation folder of the app containing init.py.*
    - macOS/Linux:
        ```bash
        python3 -m venv .venv
        source .venv/bin/activate
        pip install -r requirements.txt
        ```
    - Windows:
        ```bash
        python3 -m venv .venv
        .\.venv\Scripts\Activate.ps1
        pip install -r requirements.txt
        ```
4.  The local server can then be started by running
    ```bash
    python init.py
    ```
    The app supports **command line arguments**. With them, you can quickly change the port or IP adress of the app. For a quick overview run
    ```bash
    python init.py -h
    ```
5. You can access the server under `http://localhost:8050`.

## Updating
If you already have a running system of *beakerDB* you can update it by downloading the [latest release](https://github.com/ProfessorOwl/beakerDB/releases/latest) and extracting it into your existing installation.

> [!CAUTION]
> Do not delete the whole folder of your existing installation, just replace the files inside.
> Otherwise your database and all its backups will be lost!

Don't forget to update the installed packages of your virtual environments, as these can change in a new release. Open a terminal and move into your install directory. Then execute the following code:
- macOS/Linux:
    ```bash
    source .venv/bin/activate
    pip install -r requirements.txt
    ```
- Windows:
    ```bash
    .\.venv\Scripts\Activate.ps1
    pip install -r requirements.txt
    ```