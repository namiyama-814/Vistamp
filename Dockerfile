FROM node:22-slim

# パッケージのインストール
RUN apt-get update && apt-get install -y \
    chromium \
    git \
    fonts-ipafont-gothic \
    fonts-wqy-zenhei \
    fonts-thai-tlwg \
    fonts-kacst \
    fonts-freefont-ttf \
    libxss1 \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
WORKDIR /app
COPY package.json yarn.lock* ./
RUN yarn install
COPY . .
CMD ["sh", "run.sh"]