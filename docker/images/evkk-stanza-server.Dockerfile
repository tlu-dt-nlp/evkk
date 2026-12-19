FROM evkk-stanza

RUN pip install numpy \
&& pip install pandas \
&& pip install Flask \
&& pip install estnltk \
&& pip install nltk \
&& pip install --no-cache-dir scikit-learn \
&& pip install joblib \
&& pip install py3langid~=0.4.0 \
&& pip install pydevd-pycharm~=252.27397.106

COPY ./stanza-server/ /app/
# Pins each replica to one core. Modulo the core count, so more replicas than cores share cores instead of failing to start.
# sh is only needed to calculate the core; exec replaces it (and taskset replaces itself) with python, so python runs as
# PID 1 and receives SIGTERM on docker stop.
ENTRYPOINT ["sh", "-c", "exec taskset -c $((CPU_CORE % $(nproc))) python /app/server.py"]
