# -*- coding: utf-8 -*-
"""WordQuest 1604 —— 开发用桌面外壳，不是买家交付物

双击后：把页面复制到一个固定的本地路径（保证进度存档的"来源"稳定），
优先用 Edge / Chrome 的应用模式打开（没有地址栏和标签页，像个客户端）；
如果这台机器上应用模式没起来，就退回用默认浏览器打开同一个文件。
不联网、不装东西，数据存在本机。
"""
import os
import subprocess
import sys
import tempfile
import time

TITLE = "WordQuest 1604"
FROZEN = getattr(sys, "frozen", False)

if sys.stdout is None or sys.stderr is None:
    _null = open(os.devnull, "w", encoding="utf-8")
    if sys.stdout is None:
        sys.stdout = _null
    if sys.stderr is None:
        sys.stderr = _null


def _log_dirs():
    out = []
    la = os.environ.get("LocalAppData")
    if la:
        out.append(os.path.join(la, "WordQuest"))
    out.append(os.path.dirname(os.path.abspath(sys.executable)) if FROZEN else os.path.dirname(os.path.abspath(__file__)))
    out.append(tempfile.gettempdir())
    return out


def _log(msg):
    line = time.strftime("%H:%M:%S ") + msg + "\n"
    for d in _log_dirs():
        try:
            os.makedirs(d, exist_ok=True)
            with open(os.path.join(d, "launch.log"), "a", encoding="utf-8") as f:
                f.write(line)
            return
        except Exception:
            continue


def base_dir():
    if FROZEN:
        return getattr(sys, "_MEIPASS", os.path.dirname(sys.executable))
    return os.path.dirname(os.path.abspath(__file__))


def find_html():
    here = base_dir()
    for name in ("app.html", "WordQuest-1604.html", "王悦背单词.html"):
        p = os.path.join(here, name)
        if os.path.exists(p):
            return p
    return os.path.join(here, "dist", "WordQuest-1604.html")


def store_candidates():
    """候选目录，按优先级排好；带中文的路径排在 ASCII 后面（Edge 的 --app 打不开中文 URI）。"""
    out = []
    la = os.environ.get("LocalAppData")
    if la:
        out.append(os.path.join(la, "WordQuest"))
    pd = os.environ.get("ProgramData")
    if pd:
        out.append(os.path.join(pd, "WordQuest"))
    out.append(os.path.join(tempfile.gettempdir(), "WordQuest"))
    if FROZEN:
        here = os.path.dirname(os.path.abspath(sys.executable))
        out.append(os.path.join(here, "data"))
        out.append(os.path.join(here, "WordQuest"))
    out = [d for d in out if d]
    ascii_first = [d for d in out if d.isascii()]
    rest = [d for d in out if not d.isascii()]
    return ascii_first + rest


def _writable(d):
    try:
        os.makedirs(d, exist_ok=True)
        probe = os.path.join(d, ".wq-write-test")
        with open(probe, "wb") as f:
            f.write(b"1")
        os.remove(probe)
        return True
    except Exception:
        return False


def store_dir():
    for d in store_candidates():
        if _writable(d):
            return d
    return tempfile.mkdtemp(prefix="wordquest-")


def page_path(src):
    """把页面放到固定位置：打包版的 _MEIPASS 会被删，而且来源固定存档才稳定。"""
    try:
        with open(src, "rb") as f:
            data = f.read()
    except Exception as exc:
        _log("read page failed: %r" % (exc,))
        return src
    for d in store_candidates():
        try:
            if not _writable(d):
                continue
            dst = os.path.join(d, "app.html")
            if not os.path.exists(dst) or os.path.getsize(dst) != len(data):
                with open(dst, "wb") as f:
                    f.write(data)
            return dst
        except Exception as exc:
            _log("page copy to %s failed: %r" % (d, exc))
    try:
        dst = os.path.join(tempfile.mkdtemp(prefix="wordquest-"), "app.html")
        with open(dst, "wb") as f:
            f.write(data)
        return dst
    except Exception as exc:
        _log("page copy everywhere failed: %r" % (exc,))
        return src


def browsers():
    pf = os.environ.get("ProgramFiles", r"C:\Program Files")
    pf86 = os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)")
    local = os.environ.get("LocalAppData", os.path.expanduser(r"~\AppData\Local"))
    return [
        os.path.join(pf86, r"Microsoft\Edge\Application\msedge.exe"),
        os.path.join(pf, r"Microsoft\Edge\Application\msedge.exe"),
        os.path.join(pf, r"Google\Chrome\Application\chrome.exe"),
        os.path.join(pf86, r"Google\Chrome\Application\chrome.exe"),
        os.path.join(local, r"Google\Chrome\Application\chrome.exe"),
    ]



def _alert(msg):
    """没有控制台，出错时至少弹一个框，别让双击后什么都没发生。"""
    try:
        import ctypes
        ctypes.windll.user32.MessageBoxW(None, msg, TITLE, 0x00000010)
    except Exception:
        pass


def window_title_of(pid):
    """用 Win32 找这个进程的顶层窗口标题（打包后没有第三方库，只用 ctypes）。"""
    import ctypes
    from ctypes import wintypes

    user32 = ctypes.WinDLL("user32", use_last_error=True)
    titles = []

    @ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    def cb(hwnd, _):
        owner = wintypes.DWORD()
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(owner))
        if owner.value == pid:
            n = user32.GetWindowTextLengthW(hwnd)
            if n:
                buf = ctypes.create_unicode_buffer(n + 1)
                user32.GetWindowTextW(hwnd, buf, n + 1)
                if buf.value:
                    titles.append(buf.value)
        return True

    user32.EnumWindows(cb, 0)
    return titles[0] if titles else ""

def all_titles():
    """所有带标题的顶层窗口标题（用于判断"我们新开了一扇窗"）。"""
    import ctypes
    from ctypes import wintypes

    user32 = ctypes.WinDLL("user32", use_last_error=True)
    out = []

    @ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    def cb(hwnd, _):
        if not user32.IsWindowVisible(hwnd):
            return True
        n = user32.GetWindowTextLengthW(hwnd)
        if n:
            buf = ctypes.create_unicode_buffer(n + 1)
            user32.GetWindowTextW(hwnd, buf, n + 1)
            if buf.value:
                out.append(buf.value)
        return True

    user32.EnumWindows(cb, 0)
    return out


def _wait_new_window(before, needle, timeout):
    """等一个新出现、且标题里带 needle 的窗口。Edge 常把窗口交给子进程，所以不能只看自己的 pid。"""
    deadline = time.time() + timeout
    while time.time() < deadline:
        for t in all_titles():
            if needle in t and t not in before:
                return t
        time.sleep(0.4)
    return ""


def _launch_app(exe, page, profile, width, height, wait):
    """起一个应用模式窗口；标题变成页面标题才算成功。返回 proc 或 None。"""
    import pathlib

    try:
        os.makedirs(profile, exist_ok=True)
    except Exception:
        profile = tempfile.mkdtemp(prefix="wq-profile-")
    for lock in ("SingletonLock", "SingletonCookie", "SingletonSocket", "lockfile"):
        try:
            os.remove(os.path.join(profile, lock))
        except Exception:
            pass
    before = set(all_titles())
    try:
        proc = subprocess.Popen(
            [
                exe,
                "--app=" + pathlib.Path(page).as_uri(),
                "--user-data-dir=" + profile,
                "--window-size=%d,%d" % (width, height),
                "--no-first-run",
                "--no-default-browser-check",
            ],
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            close_fds=True,
        )
    except Exception as exc:
        _log("app window failed: %r" % (exc,))
        return None, profile
    title = _wait_new_window(before, "WordQuest 1604", wait)
    if title:
        _log("app window ok pid=%s title=%s profile=%s" % (proc.pid, title, profile))
        return proc, profile
    if proc.poll() is not None:
        _log("app window exited early code=%s profile=%s" % (proc.returncode, profile))
        return None, profile
    cur = window_title_of(proc.pid)
    _log("app window title stuck at %r (profile=%s)" % (cur, profile))
    try:
        proc.terminate()
        proc.wait(timeout=3)
    except Exception:
        pass
    return None, profile


def try_app_window(page, width=1280, height=860):
    exe = next((p for p in browsers() if os.path.exists(p)), None)
    if not exe:
        _log("no edge/chrome")
        return None
    if not os.path.exists(page):
        _log("page missing: %s" % (page,))
        return None
    if not page.isascii():
        # Edge 的 --app= 对中文 URI 会停在路径上不渲染，中文路径直接交给默认浏览器
        _log("non-ascii page path, skip app mode: %s" % (page,))
        return None
    base = store_dir()
    # 第一次用旧 profile；失败就换一个全新的（历史里强杀会留下坏 profile，表现是标题停在文件路径）
    for idx, name in enumerate(("profile", "profile-2")):
        profile = os.path.join(base, name)
        proc, profile = _launch_app(exe, page, profile, width, height, 4)
        if proc is not None:
            return proc
        if idx == 0:
            try:
                import shutil

                shutil.rmtree(profile, ignore_errors=True)
            except Exception:
                pass
    return None


def main():
    _log("boot FROZEN=%s exe=%s" % (FROZEN, sys.executable))
    src = find_html()
    _log("src=%s exists=%s" % (src, os.path.exists(src)))
    if not os.path.exists(src):
        raise SystemExit("找不到页面文件：%s" % src)
    page = page_path(src)
    proc = try_app_window(page)
    if proc is None:
        _log("fallback to default browser: %s" % page)
        try:
            os.startfile(page)  # noqa: S606 - 本机应用的正常打开方式
        except Exception as exc:
            _log("startfile failed: %r" % (exc,))
            _alert("页面打不开：\n%s\n\n可以右键 → 打开方式 → 浏览器。" % page)
            time.sleep(2)
            return
        time.sleep(2)
        return
    try:
        proc.wait()
    except Exception:
        pass


if __name__ == "__main__":
    try:
        main()
    except Exception:
        import traceback

        _log("CRASH\n" + traceback.format_exc())
        raise
