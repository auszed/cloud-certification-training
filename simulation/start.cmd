@echo off
rem Start the simulator on Windows with the prebuilt server, then open http://localhost:8000
cd /d "%~dp0"
bin\windows\sim.exe serve %*
