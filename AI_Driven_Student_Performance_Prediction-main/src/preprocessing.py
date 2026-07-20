from pathlib import Path

import pandas as pd


DATA_PATH = Path(__file__).resolve().parents[1] / "dataset" / "student_performance.csv"
FEATURES = [
    "weekly_self_study_hours",
    "attendance_percentage",
    "class_participation",
]
TARGET = "total_score"


def load_data():
    """Load the project CSV and return model-ready features and target values."""
    df = pd.read_csv(DATA_PATH)

    required_columns = [*FEATURES, TARGET]
    missing_columns = set(required_columns) - set(df.columns)
    if missing_columns:
        raise ValueError(f"Dataset is missing required columns: {sorted(missing_columns)}")

    df = df.dropna(subset=required_columns)
    return df[FEATURES], df[TARGET]
