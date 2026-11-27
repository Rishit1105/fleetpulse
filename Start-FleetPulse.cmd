@echo off
setlocal
cd /d "%~dp0"
echo FleetPulse local preview at http://localhost:5173/
echo Keep this window open while using the preview. Press Ctrl+C to stop.
python -m http.server 5173 --bind 127.0.0.1 --directory web
if errorlevel 1 pause
