# FinGuru 💰🛡️

FinGuru is a Python-based web app that combines financial alerting, a trust/anomaly-detection engine, and a custom guardrail extension into a single Streamlit application.

**🔗 Live app:** [finguru-app-1.streamlit.app](https://finguru-app-1.streamlit.app/)

## ✨ Features

- **Alert Engine** (`alert_engine.py`) — generates real-time alerts based on defined rules/thresholds.
- **Trust Engine** (`trust_engine_model.pkl`) — a trained model that scores trust/risk on incoming data.
- **Custom Healthcare Model** (`custom_healthcare_model.joblib`) — a supplementary ML model used within the app.
- **Guardrail Extension** (`guardrail_extension/`) — safety/validation layer to keep outputs within defined bounds.
- **Webhook API** (`webhook_api.py`) — exposes endpoints for external systems to push/pull events.
- **Model Training Script** (`train_custom_model.py`) — reproducible training pipeline for the custom model.

## 🗂️ Project Structure

```
finguru-webapp/
├── .devcontainer/          # Dev container config for consistent environments
├── .github/workflows/      # CI/CD automation
├── guardrail_extension/    # Guardrail logic module
├── screens/                 # UI screens/pages for the Streamlit app
├── utils/                   # Shared utility functions
├── alert_engine.py          # Alerting logic
├── app.py                   # Main Streamlit app entry point
├── custom_healthcare_model.joblib
├── train_custom_model.py    # Model training script
├── trust_engine_model.pkl
├── webhook_api.py           # Webhook API server
└── requirements.txt         # Python dependencies
```

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- pip

### Installation

```bash
git clone https://github.com/himanshuwalde/finguru-webapp.git
cd finguru-webapp
pip install -r requirements.txt
```

### Run locally

```bash
streamlit run app.py
```

The app will open at `http://localhost:8501`.

## 🧠 Model Training

To retrain the custom model:

```bash
python train_custom_model.py
```

This will regenerate `custom_healthcare_model.joblib` using the training pipeline defined in the script.

## 🔌 Webhook API

Run the webhook API separately if your workflow needs external event handling:

```bash
python webhook_api.py
```

## 🛠️ Tech Stack

- **Language:** Python (97.9%), JavaScript, HTML
- **Framework:** Streamlit
- **ML:** scikit-learn / joblib / pickle-based models

## 📄 License

Add your preferred license here (e.g. MIT, Apache 2.0) — see [choosealicense.com](https://choosealicense.com/) for guidance.

## 🙋 Authors

- **Himanshu Walde** — [@himanshuwalde](https://github.com/himanshuwalde)
- **Ayush Yeole** — [@Ayushyeole18](https://github.com/Ayushyeole18)
