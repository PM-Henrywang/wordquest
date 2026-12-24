Unicode true
Name "WordQuest 1604"
OutFile "..\dist\WordQuest-1604-Setup.exe"
InstallDir "$LOCALAPPDATA\WordQuest"
RequestExecutionLevel user
SetCompressor /SOLID lzma
ShowInstDetails show
ShowUninstDetails show

!include "MUI2.nsh"
!define MUI_ABORTWARNING
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "SimpChinese"

Section "Install"
  SetOutPath "$INSTDIR"
  File "stage\app.html"
  File "stage\launch.vbs"
  File "stage\launch.bat"
  File "stage\使用说明.txt"
  WriteUninstaller "$INSTDIR\卸载 WordQuest 1604.exe"

  CreateDirectory "$SMPROGRAMS\WordQuest 1604"
  CreateShortCut "$SMPROGRAMS\WordQuest 1604\WordQuest 1604.lnk" "$SYSDIR\wscript.exe" '"$INSTDIR\launch.vbs"'
  CreateShortCut "$SMPROGRAMS\WordQuest 1604\卸载 WordQuest 1604.lnk" "$INSTDIR\卸载 WordQuest 1604.exe"
  CreateShortCut "$DESKTOP\WordQuest 1604.lnk" "$SYSDIR\wscript.exe" '"$INSTDIR\launch.vbs"'

  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604" "DisplayName" "WordQuest 1604"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604" "UninstallString" '"$INSTDIR\卸载 WordQuest 1604.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604" "DisplayVersion" "1.2"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604" "Publisher" "WordQuest 1604"
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604" "NoModify" 1
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604" "NoRepair" 1
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\WordQuest 1604.lnk"
  Delete "$SMPROGRAMS\WordQuest 1604\WordQuest 1604.lnk"
  Delete "$SMPROGRAMS\WordQuest 1604\卸载 WordQuest 1604.lnk"
  RMDir "$SMPROGRAMS\WordQuest 1604"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604"
  RMDir /r "$INSTDIR"
SectionEnd
