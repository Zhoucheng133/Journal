---
title: "Caddy"
titleEn: "Caddy"
order: 6
legacy: "/dev/other/6_caddy"
hash: 5c7cb17e69ec0ce490f17df2c79b5797cea9cf4e9316d0437ca0e06e2916e201
---

Compared to `nginx`, Caddy is simpler to configure and supports automatic SSL.

## Installation

See the [Caddy documentation](https://caddyserver.com/docs/install).

## Usage

The Caddy configuration file is located at `/etc/caddy/Caddyfile`.

### Reverse Proxy

```conf
example.com {
    # 反向代理5000端口
    reverse_proxy localhost:5000
}
```

### Static Web Pages

```conf
example.com {
    # 这里的/var/www/example替换为静态网页目录
    root * /var/www/example
    file_server
}
```

### Combination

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
> If the backend path does not include an /api segment, use `handle_path` instead of `handle`.

||Request URL|Forwarding URL|
|-|-|-|
handle|example.com/api/test|localhost:3000/api/test
handle_path|example.com/api/test|localhost:3000/test

## Adding Plugins

All Caddy plugins can be found [here](https://caddyserver.com/download)

```bash
sudo caddy add-package <链接地址>
```


For example:

```bash
sudo caddy add-package github.com/caddy-dns/alidns
```

## Restart Caddy

```bash
caddy reload

# Alternatively
sudo systemctl reload caddy
```