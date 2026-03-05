# 手机 PWA 版（独立目录）

这个目录是单独新增的手机网页版，不影响你现有桌面程序。

## 本地预览

在本目录启动一个静态服务器：

```bash
cd /Users/fuyongyong/Desktop/FB/pwa-mobile
python3 -m http.server 8080
```

浏览器打开：

- `http://localhost:8080`

## 发布到 GitHub Pages

1. 新建一个 GitHub 仓库（例如 `fib-pwa`）
2. 把本目录所有文件上传到仓库根目录
3. 在仓库 `Settings -> Pages`：
   - `Source` 选 `Deploy from a branch`
   - `Branch` 选 `main`，目录选 `/ (root)`
4. 等待 1~2 分钟，拿到 HTTPS 地址

## 手机使用

1. 手机打开 GitHub Pages 地址
2. iPhone：Safari 分享 -> 添加到主屏幕
3. Android：Chrome 菜单 -> 安装应用/添加到主屏幕

首次联网打开后，会缓存离线资源，后续可离线使用。
