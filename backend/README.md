# 后端 API

后端使用 Node.js 22 内置 HTTP 和 SQLite，不需要安装第三方 npm 包。服务同时提供 `frontend/` 静态页面和 `/api/v1` 接口，本机只需要启动一个进程。

## 启动

在项目根目录执行：

```powershell
npm --prefix backend start
```

默认监听 `http://127.0.0.1:5000`。
启动后浏览器访问 `http://127.0.0.1:5000/`，登录后页面会从本机 API 读取订单、费用和账单数据。

## 测试

```powershell
npm --prefix backend test
```

## 数据库备份

运行下面的命令会在 `backend/backups/` 生成一致性 SQLite 备份文件，运行数据库不会被修改。

```powershell
npm --prefix backend run backup
```

可通过 `DATABASE_FILE` 和 `BACKUP_DIR` 环境变量指定源数据库和备份目录。

## 初始登录

```json
{
  "username": "demo",
  "密码": "demo123"
}
```

数据库默认写入 `backend/data/freight.db`。运行时数据库被 `.gitignore` 排除，不会提交到仓库。

首次启动会创建工作空间和管理员账户，业务订单、费用、账单和基础资料保持为空。需要演示数据时，可在启动前设置 `SEED_DEMO_DATA=1`。

## 内网访问建议

- 保持 `HOST=127.0.0.1`，只让内网穿透客户端连接本机服务，不直接把 Node 端口绑定到公网网卡。
- 内网穿透通道启用访问控制和 HTTPS，账户使用强口令，并尽量使用 VPN、Tailscale 或 ZeroTier 这类带身份认证的组网方式。
- 定期备份 `backend/data/freight.db`，不要把数据库文件或登录口令放进 Git。
