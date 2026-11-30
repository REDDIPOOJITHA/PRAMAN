FROM nginx:alpine
COPY index.html app.js extract.js clips.js record.html sw.js manifest.json icon-192.png icon-512.png /usr/share/nginx/html/
COPY audio /usr/share/nginx/html/audio/
EXPOSE 80
