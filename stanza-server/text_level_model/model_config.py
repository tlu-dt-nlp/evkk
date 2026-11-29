# Original feature lists created by Kais Allkivi

import os

# Trained models are kept here; train.py writes them and linguistic_analysis.py reads them.
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'models')

TRAINING_SET_PATH = os.path.join(os.path.dirname(__file__), 'train_test.csv')

# Predictive features by subscore, shared by training and prediction so the two cannot drift apart
MODEL_TYPES = {
    'lexical': {
        "model": 'lex_model.joblib',
        "scaler": 'lex_scaler.joblib',
        "feats": ['lemma_count', 'RTTR', 'CVV', 'MTLD', 'S_abstr']},
    'grammatical': {
        "model": 'gram_model.joblib',
        "scaler": 'gram_scaler.joblib',
        "feats": ['n_cases', 'Nom', 'Tra', 'Plur', 'S_cases',
                  'S_Nom', 'S_Tra', 'S_Plur', 'A_cases', 'A_Gen',
                  'A_Tra', 'A_Sing', 'A_Plur', 'P_cases', 'P_Ela',
                  'P_Prs', 'P_Dem', 'P_IntRel', 'V_Fin', 'V_Sing',
                  'V_Neg', 'K_Post', 'D', 'J', 'S_Prop']},
    'complexity': {
        "model": 'complex_model.joblib',
        "scaler": 'complex_scaler.joblib',
        "feats": ['word_count', 'word_len', 'syllables']},
    'error': {
        "model": 'error_model.joblib',
        "scaler": 'error_scaler.joblib',
        "feats": ['errors_per_word', 'errors_per_sentence']},
    # General score. Leaves out the grammar corrector's error count: the corrector finds more errors
    # than the training texts were annotated with, which made B1-C1 texts score too low.
    'mixed': {
        "model": 'mixed_model.joblib',
        "scaler": 'mixed_scaler.joblib',
        "feats": ['n_cases', 'Tra', 'Plur', 'S_cases', 'S_Plur',
                  'A_cases', 'P_cases', 'P_Prs', 'P_Dem', 'P_IntRel',
                  'V_Fin', 'lemma_count', 'RTTR', 'CVV', 'S_abstr',
                  'MTLD', 'word_count', 'sent_count', 'word_len',
                  'sent_len', 'SMOG', 'syllables']}
}


def model_path(model_type, kind):
    """kind is "model" or "scaler"."""
    return os.path.join(MODEL_DIR, MODEL_TYPES[model_type][kind])
