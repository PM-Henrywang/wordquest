Unicode true
Name "WordQuest 1604"
OutFile "..\dist\WordQuest-1604-Setup.exe"
InstallDir "$LOCALAPPDATA\WordQuest"
RequestExecutionLevel user
SetCompressor /SOLID lzma
ShowInstDetails show
ShowUninstDetails show

!include "MUI2.nsh"
!include "LogicLib.nsh"

!define UNINST_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\WordQuest1604"
!define UNINST_EXE "卸载 WordQuest 1604.exe"

!define MUI_ABORTWARNING
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "SimpChinese"

Var OldDir

; Chromium holds <profile>\lockfile open without delete sharing while it runs,
; so a lockfile that survives Delete means the app is still using the profile.
!macro RequireProfileClosed PROFILE
  ${Do}
    Delete "${PROFILE}\lockfile"
    ${IfNot} ${FileExists} "${PROFILE}\lockfile"
      ${ExitDo}
    ${EndIf}
    MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "WordQuest 1604 还在运行。$\r$\n$\r$\n请先关掉它的窗口，再点「重试」。如果窗口已经关掉，请重启电脑后再运行一次。" /SD IDCANCEL IDRETRY +2
    Abort "WordQuest 1604 还在运行，已停止。没有删除任何文件。"
  ${Loop}
!macroend

; $INSTDIR is pinned here and in un.onInit because /D= and a moved uninstaller
; can otherwise point it at a folder that holds the user's own files.
Function .onInit
  StrCpy $INSTDIR "$LOCALAPPDATA\WordQuest"
FunctionEnd

Function un.onInit
  StrCpy $INSTDIR "$LOCALAPPDATA\WordQuest"
FunctionEnd

; The first build (aef833e) let the buyer pick any folder, and its uninstaller
; deletes that whole folder. Never run it: copy the progress out, then remove
; only that one exe so nobody can start it later.
Function RetireOldCustomInstall
  ReadRegStr $OldDir HKCU "${UNINST_KEY}" "InstallLocation"
  StrCpy $0 $OldDir "" -1
  ${If} $0 == "\"
    StrCpy $OldDir $OldDir -1
  ${EndIf}
  ${If} $OldDir == ""
  ${OrIf} $OldDir == $INSTDIR
    Return
  ${EndIf}
  ${IfNot} ${FileExists} "$OldDir\launch.vbs"
  ${AndIfNot} ${FileExists} "$OldDir\${UNINST_EXE}"
    Return
  ${EndIf}

  StrCpy $1 "旧版没有留下学习进度。"
  ${If} ${FileExists} "$OldDir\profile\Local State"
    ${If} ${FileExists} "$INSTDIR\profile\*.*"
      StrCpy $1 "新位置已经有一份学习进度，所以没有用旧版的进度覆盖它。旧版的进度还在旧文件夹的 profile 里。"
    ${Else}
      !insertmacro RequireProfileClosed "$OldDir\profile"
      CreateDirectory "$INSTDIR"
      ClearErrors
      CopyFiles /SILENT "$OldDir\profile" "$INSTDIR"
      ${If} ${Errors}
      ${OrIfNot} ${FileExists} "$INSTDIR\profile\Local State"
        RMDir /r "$INSTDIR\profile"
        RMDir "$INSTDIR"
        MessageBox MB_OK|MB_ICONSTOP "没能把学习进度从旧版复制过来，安装已停止。旧版和进度都没有改动：$\r$\n$OldDir$\r$\n$\r$\n请不要运行旧版的卸载程序，它会删除整个文件夹。" /SD IDOK
        Abort "没能复制旧版的学习进度，已停止。"
      ${EndIf}
      StrCpy $1 "学习进度已经复制到新位置。"
    ${EndIf}
  ${EndIf}

  Delete "$OldDir\${UNINST_EXE}"
  ${If} ${FileExists} "$OldDir\${UNINST_EXE}"
    StrCpy $2 "请不要运行这个文件夹里的「${UNINST_EXE}」，它会删除整个文件夹。"
  ${Else}
    StrCpy $2 "旧版的卸载程序会删除整个文件夹，已经把它移除。文件夹里的其他文件都没有动。"
  ${EndIf}
  DetailPrint "旧版位置：$OldDir"
  MessageBox MB_OK|MB_ICONINFORMATION "发现装在别处的旧版：$\r$\n$OldDir$\r$\n$\r$\n$1$\r$\n$\r$\n$2$\r$\n$\r$\n确认新版的进度正常后，可以自己删除旧文件夹里的 app.html、launch.vbs、launch.bat、使用说明.txt 和 profile。" /SD IDOK
FunctionEnd

Section "Install"
  Call RetireOldCustomInstall

  SetOutPath "$INSTDIR"
  File "stage\app.html"
  File "stage\launch.vbs"
  File "stage\launch.bat"
  File "stage\使用说明.txt"
  WriteUninstaller "$INSTDIR\${UNINST_EXE}"

  CreateDirectory "$SMPROGRAMS\WordQuest 1604"
  CreateShortCut "$SMPROGRAMS\WordQuest 1604\WordQuest 1604.lnk" "$SYSDIR\wscript.exe" '"$INSTDIR\launch.vbs"'
  CreateShortCut "$DESKTOP\WordQuest 1604.lnk" "$SYSDIR\wscript.exe" '"$INSTDIR\launch.vbs"'
  ; Windows hides uninstaller shortcuts from the Start menu, and the one left by
  ; the first build may point at its folder-deleting uninstaller.
  Delete "$SMPROGRAMS\WordQuest 1604\卸载 WordQuest 1604.lnk"

  WriteRegStr HKCU "${UNINST_KEY}" "DisplayName" "WordQuest 1604"
  WriteRegStr HKCU "${UNINST_KEY}" "UninstallString" '"$INSTDIR\${UNINST_EXE}"'
  WriteRegStr HKCU "${UNINST_KEY}" "QuietUninstallString" '"$INSTDIR\${UNINST_EXE}" /S'
  WriteRegStr HKCU "${UNINST_KEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayVersion" "1.3"
  WriteRegStr HKCU "${UNINST_KEY}" "Publisher" "WordQuest 1604"
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  StrCpy $0 "keep"
  ${If} ${FileExists} "$INSTDIR\profile\*.*"
    MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "要同时删除学习进度吗？$\r$\n$\r$\n选「否」会保留进度，重新安装后可以接着用。$\r$\n选「是」会永久删除单词进度、星星、奖励券和家长设置，不能恢复。" /SD IDNO IDNO +2
    StrCpy $0 "delete"
  ${EndIf}
  ${If} $0 == "delete"
    !insertmacro RequireProfileClosed "$INSTDIR\profile"
  ${EndIf}

  ; Leave the folder so its removal is not blocked by our own working directory.
  SetOutPath "$TEMP"
  Delete "$DESKTOP\WordQuest 1604.lnk"
  Delete "$SMPROGRAMS\WordQuest 1604\WordQuest 1604.lnk"
  Delete "$SMPROGRAMS\WordQuest 1604\卸载 WordQuest 1604.lnk"
  RMDir "$SMPROGRAMS\WordQuest 1604"

  Delete "$INSTDIR\app.html"
  Delete "$INSTDIR\launch.vbs"
  Delete "$INSTDIR\launch.bat"
  Delete "$INSTDIR\使用说明.txt"
  Delete "$INSTDIR\${UNINST_EXE}"
  ${If} $0 == "delete"
    RMDir /r "$INSTDIR\profile"
  ${EndIf}
  ; No /r: the folder goes only if nothing else is left in it.
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "${UNINST_KEY}"

  ${If} ${FileExists} "$INSTDIR\profile\*.*"
    ${If} $0 == "delete"
      MessageBox MB_OK|MB_ICONEXCLAMATION "有些进度文件没能删除。请重启电脑，再删除这个文件夹：$\r$\n$INSTDIR\profile" /SD IDOK
    ${Else}
      DetailPrint "学习进度已保留：$INSTDIR\profile"
    ${EndIf}
  ${EndIf}
SectionEnd
