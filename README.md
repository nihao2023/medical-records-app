# 医疗记录 Android App

这是一个原生 Android WebView 项目，打开后加载本地 `assets/medical-records-app.html`，数据保存在手机本机 WebView 存储中。

## 打包 APK

1. 安装 Android Studio。
2. 用 Android Studio 打开本文件夹。
3. 等待 Gradle 同步完成。
4. 选择 `Build > Build Bundle(s) / APK(s) > Build APK(s)`。
5. 生成文件通常位于 `app/build/outputs/apk/debug/app-debug.apk`。

也可以在项目目录运行：

```powershell
gradle assembleDebug
```

当前 Codex 环境没有检测到 Android SDK 和 Gradle，所以这里生成的是 Android 工程源码包，不是已编译 APK。

## 电脑没有 APK 打包环境时

可以用 GitHub Actions 云端打包，电脑不用安装 Android Studio：

1. 在 GitHub 新建一个仓库。
2. 上传本项目解压后的全部文件。
3. 打开仓库的 `Actions` 页面。
4. 运行 `Build Android APK` 工作流。
5. 完成后在工作流页面下载 `medical-records-debug-apk`，里面就是 `app-debug.apk`。

如果 GitHub 提示需要启用 Actions，按页面提示启用即可。
