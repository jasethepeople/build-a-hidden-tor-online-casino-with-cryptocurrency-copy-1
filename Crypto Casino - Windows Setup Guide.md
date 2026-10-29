# Crypto Casino - Windows Setup Guide

This guide provides instructions for setting up and running the Crypto Casino application on a Windows machine for development and testing purposes.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup (Flask)](#backend-setup-flask)
3. [Frontend Setup (React)](#frontend-setup-react)
4. [Running the Application](#running-the-application)
5. [Accessing the Live TOR Hidden Service](#accessing-the-live-tor-hidden-service)
6. [Important Disclaimer](#important-disclaimer)

## 1. Prerequisites

Before you begin, ensure you have the following software installed on your Windows machine:

### a. Git
- Download and install Git from [git-scm.com](https://git-scm.com/download/win).
- During installation, select the option to add Git to your system PATH.

### b. Python 3.11+
- Download and install Python 3.11 or newer from [python.org](https://www.python.org/downloads/windows/).
- **Important**: During installation, make sure to check the box that says "Add Python to PATH".

### c. Node.js 20+
- Download and install Node.js 20 or newer from [nodejs.org](https://nodejs.org/en/download/).
- This will also install npm (Node Package Manager).

### d. Code Editor (Recommended)
- Visual Studio Code (VS Code) is highly recommended for development. Download it from [code.visualstudio.com](https://code.visualstudio.com/).

## 2. Backend Setup (Flask)

This section guides you through setting up the Flask backend.

### a. Clone the Repository

First, you need to get the casino backend code. Open `Git Bash` or `Command Prompt` (CMD) or `PowerShell` and run the following commands:

```bash
# Navigate to a directory where you want to store the project
cd C:\Users\YourUser\Documents\Projects

# Clone the casino backend repository
git clone https://github.com/your-repo/casino-backend.git # Replace with actual repo URL if available
cd casino-backend
```

**Note**: If you don't have a repository URL, you will need to manually transfer the `casino-backend` folder to your Windows machine.

### b. Create and Activate Virtual Environment

It's best practice to use a virtual environment to manage Python dependencies.

```bash
# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# For Command Prompt/CMD:
venv\Scripts\activate.bat

# For PowerShell:
venv\Scripts\Activate.ps1

# For Git Bash:
source venv/Scripts/activate
```

### c. Install Python Dependencies

With the virtual environment activated, install the required Python packages:

```bash
pip install Flask Flask-Cors Flask-SQLAlchemy
```

### d. Database Initialization

The Flask application uses SQLite, and the database will be created automatically when the application runs for the first time. No manual setup is required.

## 3. Frontend Setup (React)

This section guides you through setting up the React frontend.

### a. Clone the Repository

Similar to the backend, get the frontend code. Open a new `Git Bash` or `Command Prompt` (CMD) or `PowerShell` window and run:

```bash
# Navigate to the same parent directory as your backend project
cd C:\Users\YourUser\Documents\Projects

# Clone the casino frontend repository
git clone https://github.com/your-repo/casino-frontend.git # Replace with actual repo URL if available
cd casino-frontend
```

**Note**: If you don't have a repository URL, you will need to manually transfer the `casino-frontend` folder to your Windows machine.

### b. Install Node.js Dependencies

Install the necessary Node.js packages using npm:

```bash
npm install
```

## 4. Running the Application

To run the full Crypto Casino application, you will need to start both the backend and the frontend simultaneously.

### a. Start the Backend (Flask)

Open your `Command Prompt` (CMD) or `PowerShell` or `Git Bash`, navigate to the `casino-backend` directory, activate the virtual environment, and start the Flask application:

```bash
cd C:\Users\YourUser\Documents\Projects\casino-backend

# Activate virtual environment (choose one based on your shell)
venv\Scripts\activate.bat   # For CMD
venv\Scripts\Activate.ps1   # For PowerShell
source venv/Scripts/activate # For Git Bash

# Start the Flask application
python src\main.py
```

Leave this window open. The backend will be running on `http://127.0.0.1:5000`.

### b. Start the Frontend (React)

Open a **new** `Command Prompt` (CMD) or `PowerShell` or `Git Bash` window, navigate to the `casino-frontend` directory, and start the React development server:

```bash
cd C:\Users\YourUser\Documents\Projects\casino-frontend

npm run dev
```

Leave this window open. The frontend development server will typically start on `http://localhost:5173`.

### c. Access the Casino

Once both the backend and frontend are running, open your web browser and navigate to:

`http://localhost:5173`

You should see the Crypto Casino login/registration page. You can now register a new user, log in, and play the games. The frontend will communicate with the backend running on port 5000.

## 5. Accessing the Live TOR Hidden Service

If you wish to access the live, permanently deployed TOR hidden service version of the casino, you will need the Tor Browser.

### a. Download Tor Browser

- Download and install Tor Browser from the official website: [torproject.org/download/](https://www.torproject.org/download/)

### b. Navigate to the Onion Address

- Once Tor Browser is installed, open it.
- In the address bar, enter the casino's onion address:

  `http://xei5fbuwdzwmm7unmz5stckacspqiekfvllqlw3jiiucpuvbvcoq34qd.onion`

- The casino website will load through the Tor network, providing you with anonymous access to the live deployment.

## 6. Important Disclaimer

**This guide is for development and testing purposes on a Windows machine only.**

- **Production Deployment**: Running a TOR hidden service directly on a Windows machine for production is generally **not recommended** due to security and stability concerns. Production deployments are best handled on secure Linux servers, as was done in the previous step.
- **Legal Compliance**: Operating an online casino may be subject to strict legal regulations and licensing requirements in your jurisdiction. Ensure you comply with all applicable laws.
- **Security**: While the application itself has security features, the overall security of your development environment depends on your system's configuration and practices.

---



## Accessing the Live TOR Hidden Service

If you wish to access the live, permanently deployed TOR hidden service version of the casino, you will need the Tor Browser.

### a. Download Tor Browser

- Download and install Tor Browser from the official website: [torproject.org/download/](https://www.torproject.org/download/)

### b. Navigate to the Onion Address

- Once Tor Browser is installed, open it.
- In the address bar, enter the casino's onion address:

  `http://xei5fbuwdzwmm7unmz5stckacspqiekfvllqlw3jiiucpuvbvcoq34qd.onion`

- The casino website will load through the Tor network, providing you with anonymous access to the live deployment.




## Important Disclaimer

**This guide is for development and testing purposes on a Windows machine only.**

- **Production Deployment**: Running a TOR hidden service directly on a Windows machine for production is generally **not recommended** due to security and stability concerns. Production deployments are best handled on secure Linux servers, as was done in the previous step.
- **Legal Compliance**: Operating an online casino may be subject to strict legal regulations and licensing requirements in your jurisdiction. Ensure you comply with all applicable laws.
- **Security**: While the application itself has security features, the overall security of your development environment depends on your system's configuration and practices.

---

