# 本机部署说明

## 启动

在项目根目录运行 `npm --prefix backend start`，默认只监听 `127.0.0.1:5000`。后端进程同时提供前端页面和 `/api/v1` 接口。

## 内网访问

优先使用 Tailscale、ZeroTier 或 WireGuard 建立带身份认证的私有网络。保持 `HOST=127.0.0.1`，由隧道客户端代理到本机端口，不把 Node 端口直接暴露到公网。若必须使用反向代理，代理只转发到 `127.0.0.1:5000`，并在代理层启用 HTTPS、访问控制和请求大小限制。

## 运行配置

- `HOST` 默认 `127.0.0.1`
- `PORT` 默认 `5000`
- `DATABASE_FILE` 默认 `backend/data/freight.db`
- `TOKEN_TTL_MS` 默认 8 小时
- `WORKSPACE_CODE` 默认 `HYJ`

生产环境应修改演示账户口令，使用强口令，并将数据库目录设置为只有运行账户可读写。

## 备份与恢复

使用 `npm --prefix backend run backup` 创建一致性数据库备份。恢复时先停止服务，再将备份文件复制为 `DATABASE_FILE` 指向的数据库文件，然后重新启动服务。备份文件和数据库文件都不应提交到 Git。

## 上线前检查

运行 `npm --prefix backend test`，确认健康检查、登录、资料、询价、托单、节点、费用、账单、对账和利润流程均通过，再使用脱敏数据试运行。
