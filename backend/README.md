# 后端 API

后端使用 Node.js 22 内置 HTTP 和 SQLite，不需要安装第三方 npm 包。

## 启动

在项目根目录执行：

```powershell
npm --prefix backend start
```

默认监听 `http://127.0.0.1:5000`。

## 测试

```powershell
npm --prefix backend test
```

## 演示登录

```json
{
  "username": "demo",
  "登录口令": "demo123"
}
```

数据库默认写入 `backend/data/freight.db`。运行时数据库被 `.gitignore` 排除，不会提交到仓库。
