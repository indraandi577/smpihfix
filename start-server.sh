#!/bin/bash

echo "========================================"
echo " SMP Integral Hidayatullah Kebumen"
echo " Local Development Server"
echo "========================================"
echo ""

# Check if Python is installed
if command -v python3 &> /dev/null
then
    echo "[OK] Python terdeteksi"
    echo ""
    echo "Starting server di http://localhost:8000"
    echo ""
    echo "Website: http://localhost:8000"
    echo "Admin Panel: http://localhost:8000/admin/login.html"
    echo ""
    echo "Tekan Ctrl+C untuk stop server"
    echo "========================================"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null
then
    echo "[OK] Python terdeteksi"
    echo ""
    echo "Starting server di http://localhost:8000"
    echo ""
    echo "Website: http://localhost:8000"
    echo "Admin Panel: http://localhost:8000/admin/login.html"
    echo ""
    echo "Tekan Ctrl+C untuk stop server"
    echo "========================================"
    echo ""
    python -m http.server 8000
else
    echo "[ERROR] Python tidak terdeteksi!"
    echo ""
    echo "Silakan install Python terlebih dahulu:"
    echo "https://www.python.org/downloads/"
    echo ""
    echo "Atau gunakan cara lain di SETUP_LOCALHOST.md"
    echo ""
fi
