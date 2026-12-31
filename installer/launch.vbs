Option Explicit

Dim sh, fso, dir, page, profile, browser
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

If browser <> "" Then
  sh.Run """" & browser & """ --app=""" & FileUri(page) & """ --user-data-dir=""" & profile & """ --window-size=1280,860 --no-first-run --no-default-browser-check --disable-features=Translate", 1, False
Else
  sh.Run """" & page & """", 1, False
End If

' Chromium reads --app as ASCII and drops the value if it contains anything else,
' so a Chinese user name in the path has to be percent-encoded as UTF-8.
Function FileUri(path)
  Dim i, c, code, low, out
  out = "file:///"
  i = 1
  Do While i <= Len(path)
    c = Mid(path, i, 1)
    code = CodeUnit(c)
    If c = "\" Then
      out = out & "/"
    ElseIf code < 128 Then
      If InStr("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~:/", c) > 0 Then
        out = out & c
      Else
        out = out & Pct(code)
      End If
    ElseIf code < 2048 Then
      out = out & Pct(192 + code \ 64) & Pct(128 + code Mod 64)
    ElseIf code >= 55296 And code <= 56319 And i < Len(path) Then
      i = i + 1
      low = CodeUnit(Mid(path, i, 1))
      code = 65536 + (code - 55296) * 1024 + (low - 56320)
      out = out & Pct(240 + code \ 262144) & Pct(128 + (code \ 4096) Mod 64) & Pct(128 + (code \ 64) Mod 64) & Pct(128 + code Mod 64)
    Else
      out = out & Pct(224 + code \ 4096) & Pct(128 + (code \ 64) Mod 64) & Pct(128 + code Mod 64)
    End If
    i = i + 1
  Loop
  FileUri = out
End Function

' AscW returns a signed 16-bit value.
Function CodeUnit(c)
  CodeUnit = AscW(c)
  If CodeUnit < 0 Then CodeUnit = CodeUnit + 65536
End Function

Function Pct(b)
  Pct = "%" & Right("0" & Hex(b), 2)
End Function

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
