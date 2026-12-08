---
title: Caddy
order: 6
legacy: /dev/other/6_caddy
sourceHash: 5c7cb17e69ec0ce490f17df2c79b5797cea9cf4e9316d0437ca0e06e2916e201
---

Compare`nginx`Caddy configuration is simpler and supports automatic SSL

## Install

See[Cady Document](https://caddyserver.com/docs/install)

## Use

Cady profile is located in`/etc/caddy/Caddyfile`

### Reverse Agent

```conf
example.com {
    # 反向代理5000端口
    reverse_proxy localhost:5000
}
```

### Static Web

```conf
example.com {
    # 这里的/var/www/example替换为静态网页目录
    root * /var/www/example
    file_server
}
```

### Group

```conf
example.com {
    # 这里的/var/www/example替换为静态网页目录
    root * /var/www/example
    file_server
    try_files {path} /index.html

    # /api 路由使用反向代理至3000端口
    handle /api/* {
        reverse_proxy localhost:3000
    }
}
```

> [!warning]
> If backend path does not have a self-banded/api path, use`handle_path`Not that.`handle`

||Request Address|Forward Address|
|-|-|-|
handle|example.com/api/test|localhost:3000/api/test
handle_path|example.com/api/test|localhost:3000/test

## Add Extension

All Cady's extensions can be made[Here.](https://caddyserver.com/download)Found it.

```bash
sudo caddy add-package <链接地址>
```

Like what?

```bash
sudo caddy add-package github.com/caddy-dns/alidns
```

## Restart Cady

```bash
caddy reload
# 或者
sudo systemctl reload caddy
```
