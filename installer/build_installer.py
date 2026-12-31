# -*- coding: utf-8 -*-
"""构建 Windows 安装包：dist/WordQuest-1604-Setup.exe

需要本机已安装 NSIS，命令为 makensis。
买家安装后不需要 Python。请在 Windows 上再做双击安装和卸载验收。
"""
import pathlib
import re
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = pathlib.Path(__file__).resolve().parent.parent
HERE = pathlib.Path(__file__).resolve().parent
STAGE = HERE / "stage"
HTML = ROOT / "dist" / "WordQuest-1604.html"
OUT = ROOT / "dist" / "WordQuest-1604-Setup.exe"

# 仓库里的源文件是 UTF-8，方便审阅；装到买家电脑上的文件用下面的编码和 CRLF 换行。
# Windows Script Host 按系统代码页读脚本，所以 launch.vbs 装出去时必须是纯 ASCII，见 vbs_ascii。
STAGED_TEXT = {
    "launch.vbs": "ascii",
    "launch.bat": "ascii",
    "使用说明.txt": "utf-8-sig",
}


def vbs_ascii(text):
    """把字符串里的中文换成 ChrW()，这样在任何语言的 Windows 上读出来都一样。"""
    return re.sub(r"[^\x00-\x7f]", lambda m: f'" & ChrW({ord(m.group())}) & "', text)


def main():
    subprocess.check_call([sys.executable, str(ROOT / "build.py")], cwd=ROOT)
    if not HTML.exists():
        raise SystemExit("找不到成品页面：dist/WordQuest-1604.html")
    if STAGE.exists():
        shutil.rmtree(STAGE)
    STAGE.mkdir()
    shutil.copyfile(HTML, STAGE / "app.html")
    for name, encoding in STAGED_TEXT.items():
        text = (HERE / name).read_text(encoding="utf-8")
        if name.endswith(".vbs"):
            text = vbs_ascii(text)
        (STAGE / name).write_bytes(text.replace("\n", "\r\n").encode(encoding))
    makensis = shutil.which("makensis")
    if not makensis:
        raise SystemExit("找不到 makensis。请先安装 NSIS，再运行本脚本。")
    subprocess.check_call([makensis, "-INPUTCHARSET", "UTF8", "-WX", str(HERE / "WordQuest-1604.nsi")], cwd=HERE)
    if not OUT.exists():
        raise SystemExit("安装包没有生成")
    print(f"built: {OUT}")
    print(f"size : {OUT.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
