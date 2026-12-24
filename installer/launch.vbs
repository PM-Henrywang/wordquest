Option Explicit

Dim sh, fso, dir, page, profile, browser, uri
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

dir = fso.GetParentFolderName(WScript.ScriptFullName)
page = dir & "\app.html"
profile = dir & "\profile"

If Not fso.FileExists(page) Then
  MsgBox "找不到 WordQuest 1604 的页面文件。请重新安装。", 16, "WordQuest 1604"
  WScript.Quit 1
End If

browser = FindBrowser()
uri = "file:///" & Replace(Replace(page, "\", "/"), " ", "%20")

If browser <> "" Then
  sh.Run """" & browser & """ --app=""" & uri & """ --user-data-dir=""" & profile & """ --window-size=1280,860 --no-first-run --no-default-browser-check", 1, False
Else
  sh.Run """" & page & """", 1, False
End If

Function FindBrowser()
  Dim candidates, i, localApp
  localApp = sh.ExpandEnvironmentStrings("%LOCALAPPDATA%")
  candidates = Array( _
    sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\Microsoft\Edge\Application\msedge.exe", _
    sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\Microsoft\Edge\Application\msedge.exe", _
    sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\Google\Chrome\Application\chrome.exe", _
    sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\Google\Chrome\Application\chrome.exe", _
    localApp & "\Google\Chrome\Application\chrome.exe" _
  )
  FindBrowser = ""
  For i = 0 To UBound(candidates)
    If fso.FileExists(candidates(i)) Then
      FindBrowser = candidates(i)
      Exit Function
    End If
  Next
End Function
