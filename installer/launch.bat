@echo off
setlocal
set "APPDIR=%~dp0"
set "PAGE=%APPDIR%app.html"
if not exist "%PAGE%" (
  echo 找不到 WordQuest 1604 的页面文件。请重新安装。
  pause
  exit /b 1
)
wscript.exe "%APPDIR%launch.vbs"
