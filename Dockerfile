FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

# Instalar todo lo necesario
RUN apt-get update && apt-get install -y \
    curl \
    wget \
    supervisor \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && apt-get install -y python3.11 python3-pip \
    && curl -fsSL https://ollama.com/install.sh | sh \
    && apt-get clean

# Crear directorios
WORKDIR /app
RUN mkdir -p /app/logs

# Copiar todo el proyecto
COPY . /app/

# Instalar dependencias Node.js
WORKDIR /app
RUN npm install --legacy-peer-deps --ignore-scripts || true

# Instalar dependencias Python 
RUN pip3 install --no-cache-dir -r requirements.txt

# Configuración Supervisor
RUN echo "[supervisord]\n\
nodaemon=true\n\
\n\
[program:ollama]\n\
command=/usr/local/bin/ollama serve\n\
autostart=true\n\
autorestart=true\n\
\n\
[program:nodejs]\n\
command=node server.js\n\
directory=/app\n\
autostart=true\n\
autorestart=true\n\
environment=PORT=3001\n\
\n\
[program:flask]\n\
command=python3 app.py\n\
directory=/app/Flask_API\n\
autostart=true\n\
autorestart=true" > /etc/supervisor/conf.d/supervisord.conf

EXPOSE 3001 5000 11434

# Descargar modelo Qwen3 durante la construcción
RUN /usr/local/bin/ollama serve & \
    sleep 5 && \
    /usr/local/bin/ollama pull qwen3:8b && \
    pkill ollama

CMD ["/usr/bin/supervisord"]