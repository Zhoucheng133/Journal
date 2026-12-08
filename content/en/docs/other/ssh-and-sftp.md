---
title: SSH and SFTP
order: 8
legacy: /dev/other/8_ssh
sourceHash: 2561e94439270d27c354395dd1743eaed78778109422a5840df8d6ca5c189169
---

## Change ssh password

```bash
passwd
```

If a password for the username is created

```bash
sudo passwd 用户名
```

## Create a sftp

You can use the docker to create

> **Important**
> Note username and directory map relationships

```bash
# 可以通过这个命令先随机生成一个密码
openssl rand -base64 16

docker run \
-v <映射本地的地址>/<某个目录>:/home/<用户名>/<某个目录> \
--name ssh \
-p <端口号>:22 \
-d atmoz/sftp \
<用户名>:<密码>
```
