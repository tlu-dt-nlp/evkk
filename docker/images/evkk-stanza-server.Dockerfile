FROM evkk-stanza

RUN pip install numpy \
&& pip install pandas \
&& pip install Flask \
&& pip install estnltk \
&& pip install nltk \
&& pip install --no-cache-dir scikit-learn \
&& pip install joblib \
&& pip install pydevd-pycharm~=252.27397.106

COPY ./stanza-server/ /app/
# Train the text level models once, at build time, with the scikit-learn version the server runs on
RUN cd /app && python -m text_level_model.train
ENTRYPOINT taskset -c $((CPU_CORE)) python /app/server.py
