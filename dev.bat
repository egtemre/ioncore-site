@echo off
if exist ".next\dev\lock" (
    echo Cleaning up lock file...
    del /f /q ".next\dev\lock" 2>nul
)
npx next dev
