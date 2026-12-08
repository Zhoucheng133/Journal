---
title: "Frp"
titleEn: "FRP"
order: 7
legacy: "/dev/other/7_frp"
hash: 9610ac388240bedd380e4969f701d77aa8b28992283bb743adc5e7933187aec4
---

`frp` is a tool for internal network traversal, consisting of two components:
- Client (the device providing the service, which does not require a public IP address)
- Server (the device being accessed through traversal, which requires a public IP address)

## Usage

### Server-Side

1. Generate a `token` key, which can be randomly created using `openssl`:
   ```bash
   openssl rand -hex 32
   ```

2. Create a configuration file in any location, such as `/opt/frp/frps.toml`.
   ```bash
   sudo mkdir -p /opt/frp
   cd /opt/frp
   sudo nano /opt/frp/frps.toml
   ```

   The configuration details are as follows:
   ```toml
   # 转发端口，可以任意，但是注意要在服务器端开放这个端口供访问
   bindPort = 7000
   proxyBindAddr = "127.0.0.1"

   auth.method = "token"
   auth.token = "替换成openssl生成的密钥"
   ```

   Save and exit with `Ctrl`/`control` + `O`, then press `Ctrl`/`control` + `X`.
3. Run the frp server-side container.
   ```bash
   sudo docker pull ghcr.io/fatedier/frps:v0.71.0
   sudo docker run -d \
   --name frps \
   --restart unless-stopped \
   --network host \
   -v /opt/frp/frps.toml:/etc/frp/frps.toml:ro \
   ghcr.io/fatedier/frps:v0.71.0 \
   -c /etc/frp/frps.toml
   ```

4. Check the running status of the frp server.
   ```bash
   sudo docker logs frps
   ```

### Client
1. Create a configuration file in any location, such as `~/frp/frpc.toml`
   ```bash
   nano ~/frp/frpc.toml
   ```

   The configuration is as follows:
   ```toml
   serverAddr = "你的云服务器公网IPv4"
   # 转发端口，和服务器端匹配
   serverPort = 7000

   auth.method = "token"
   auth.token = "与云服务器完全相同的密钥"

   [[proxies]]
   # 名字，任意
   name = "frp-service"
   type = "tcp"
   localIP = "127.0.0.1"
   # 这是客户端需要穿透的端口号
   localPort = 8123
   # 这是挂载到服务器的端口号，任意
   remotePort = 18123

   #如果还有其他的配置，可以从[[proxy]]开始再写一个
   ```

2. Run the frp client container
   ```bash
   sudo docker pull ghcr.io/fatedier/frpc:v0.71.0
   sudo docker run -d \
   --name frpc \
   --restart unless-stopped \
   --network host \
   -v "$HOME/frp/frpc.toml:/etc/frp/frpc.toml:ro" \
   ghcr.io/fatedier/frpc:v0.71.0 \
   -c /etc/frp/frpc.toml
   ```

3. Check the logs
   ```bash
   sudo docker logs frpc
   ```

### Anti-Proxy

See the [Caddy](/zh/docs/other/caddy/) article.