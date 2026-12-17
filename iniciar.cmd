@echo off
title Estudio MONO
cd /d "%~dp0"
node servidor.js --abrir
if errorlevel 1 pause
