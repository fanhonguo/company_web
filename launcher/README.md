# CompanyWebLauncher

这是昊奕佳业务系统的 Windows 控制台。它管理项目中的 `backend/src/server.js`，网页文件仍然使用 `frontend` 目录。

## 功能

- 启动或关闭本机网站服务
- 打开 `http://127.0.0.1:5000`
- 设置登录 Windows 后自动启动控制面板
- 设置控制面板启动后自动启动网站
- 设置每日开始和关闭时间
- 保存配置到 `%LOCALAPPDATA%\CompanyWebLauncher\settings.json`

## 构建 EXE

在项目根目录运行：

```powershell
dotnet publish launcher/CompanyWebLauncher.csproj -c Release -r win-x64 --self-contained false /p:PublishSingleFile=true -o launcher/publish
```

把 `launcher/publish/CompanyWebLauncher.exe` 放在项目根目录的 `dist` 文件夹，或直接放在项目最外层运行。控制台会自动向上查找 `backend` 和 `frontend`。程序图标使用项目内的 `company-web.ico`。

构建完成后，可以保留 `launcher/publish/CompanyWebLauncher.exe`，并在项目根目录放置一个指向它的快捷方式。当前工作区根目录中的 `CompanyWebLauncher.lnk` 已经指向该发布目录中的 EXE。

运行电脑需要安装 Node.js 22.5 或更高版本。也可以把 `node.exe` 放在 EXE 同目录，控制台会优先使用该文件。

## 定时任务

点击“保存设置”后，控制台会使用当前 Windows 用户权限创建或更新两个每日任务。任务名称是 `CompanyWebLauncher - Start Website` 和 `CompanyWebLauncher - Stop Website`。关闭定时选项会删除这两个任务。
