# Original code created by Kais Allkivi

import os

import pandas as pd
from joblib import dump
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression, LogisticRegressionCV
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

from text_level_model.model_config import MODEL_DIR, MODEL_TYPES, TRAINING_SET_PATH, model_path

# Classification method by subscore
CLASSIFIERS = {
    'lexical': lambda: LogisticRegressionCV(cv=5, max_iter=10000),
    'grammatical': lambda: LinearDiscriminantAnalysis(),
    'complexity': lambda: LogisticRegression(max_iter=10000),
    'error': lambda: RandomForestClassifier(random_state=0),
    'mixed': lambda: SVC(probability=True),
}


def train():
    """Trains every subscore's model and saves it, with its scaler, to MODEL_DIR."""
    # The training set consists of 720 texts, stratified by proficiency level.
    training_set = pd.read_csv(TRAINING_SET_PATH)
    # Array containing the proficiency level labels
    y = training_set['prof_level'].to_numpy().ravel()

    os.makedirs(MODEL_DIR, exist_ok=True)

    for model_type, config in MODEL_TYPES.items():
        # Data matrix containing the subscore's feature values
        x = training_set[config["feats"]].to_numpy()
        scaler = StandardScaler().fit(x)
        model = CLASSIFIERS[model_type]().fit(scaler.transform(x), y)
        dump(model, model_path(model_type, "model"))
        dump(scaler, model_path(model_type, "scaler"))


# Run at image build time (python -m text_level_model.train), so the server starts with trained models
if __name__ == '__main__':
    train()
