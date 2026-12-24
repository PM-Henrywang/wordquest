# -*- coding: utf-8 -*-
"""构建单文件 HTML：src/* + 1604 词数据 -> dist/王悦背单词.html"""
import json
import pathlib
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"
DIST = ROOT / "dist"
# 词库默认用仓库里的 data/design_words.json；没有的话退回同级的 english1604 项目
WORDS_SRC = ROOT / "data" / "design_words.json"
if not WORDS_SRC.exists():
    WORDS_SRC = ROOT.parent / "english1604" / "design_words.json"


def build():
    words = json.loads(WORDS_SRC.read_text(encoding="utf-8"))
    assert len(words) == 1604, f"expect 1604 words, got {len(words)}"

    compact = []
    for x in words:
        ex = x.get("ex") or []
        e0 = ex[0] if ex else None
        compact.append([
            x["no"], x["w"], x.get("ph", ""), x.get("g", []),
            x.get("tip", []), e0["en"] if e0 else "", e0["zh"] if e0 else "",
        ])

    shell = (SRC / "shell.html").read_text(encoding="utf-8")
    css = (SRC / "app.css").read_text(encoding="utf-8")
    js = (SRC / "app.js").read_text(encoding="utf-8")
    arcade = (SRC / "arcade.js").read_text(encoding="utf-8")
    if "/*__ARCADE__*/" not in js:
        raise SystemExit("app.js 缺少 /*__ARCADE__*/ 占位")
    js = js.replace("/*__ARCADE__*/", arcade)

    out = shell.replace("/*__CSS__*/", css)
    out = out.replace("/*__JS__*/", js)
    out = out.replace(
        "__WORDS_JSON__",
        json.dumps(compact, ensure_ascii=False, separators=(",", ":")),
    )

    DIST.mkdir(exist_ok=True)
    target = DIST / "王悦背单词.html"
    target.write_text(out, encoding="utf-8")

    # 同步一份到客户端启动目录（桌面快捷方式打开的就是这份）
    live = pathlib.Path.home() / "AppData" / "Local" / "WordQuest"
    if live.is_dir():
        (live / "app.html").write_text(out, encoding="utf-8")
        print(f"synced: {live / 'app.html'}")

    print(f"built: {target}")
    print(f"size : {target.stat().st_size/1024:.1f} KB")
    return target


if __name__ == "__main__":
    build()
