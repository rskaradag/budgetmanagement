#!/bin/bash
# Bütçe portalını yerel ağda (sadece bu PC'de) http üzerinden servis eder.
# file:// yerine http:// kullanmak, tarayıcının canlı kur/fiyat çekme (fetch)
# isteklerini engellemesini önler.
cd "$(dirname "$0")"
PORT=8420
echo "Bütçe portalı şu adreste yayında: http://gelirgider:${PORT}/butce-portali.html"
echo "(Durdurmak için Ctrl+C)"
python3 -m http.server "$PORT" --bind 127.0.0.1
