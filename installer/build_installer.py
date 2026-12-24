# -*- coding: utf-8 -*-
"""构建 Windows 安装包：dist/WordQuest-1604-Setup.exe

需要本机已安装 NSIS，命令为 makensis。
买家安装后不需要 Python。请在 Windows 上再做双击安装和卸载验收。
"""
import pathlib
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = pathlib.Path(__file__).resolve().parent.parent
HERE = pathlib.Path(__file__).resolve().parent
STAGE = HERE / "stage"
HTML = ROOT / "dist" / "WordQuest-1604.html"
OUT = ROOT / "dist" / "WordQuest-1604-Setup.exe"


def main():
    subprocess.check_call([sys.executable, str(ROOT / "build.py")], cwd=ROOT)
    if not HTML.exists():
        raise SystemExit("找不到成品页面：dist/WordQuest-1604.html")
    if STAGE.exists():
        shutil.rmtree(STAGE)
    STAGE.mkdir()
    shutil.copyfile(HTML, STAGE / "app.html")
    for name in ("launch.vbs", "launch.bat", "使用说明.txt"):
        shutil.copyfile(HERE / name, STAGE / name)
    makensis = shutil.which("makensis")
    if not makensis:
        raise SystemExit("找不到 makensis。请先安装 NSIS，再运行本脚本。")
    subprocess.check_call([makensis, str(HERE / "WordQuest-1604.nsi")], cwd=HERE)
    if not OUT.exists():
        raise SystemExit("安装包没有生成")
    print(f"built: {OUT}")
    print(f"size : {OUT.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
