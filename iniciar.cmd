@echo off
title Estudio MONO
cd /d "%~dp0"
node server.js --abrir
if errorlevel 1 pause
