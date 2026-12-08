---
title: "SSH and SFTP"
titleEn: "SSH and SFTP"
order: 8
legacy: "/dev/other/8_ssh"
hash: 2561e94439270d27c354395dd1743eaed78778109422a5840df8d6ca5c189169
---

## Change the SSH Password

```bash
passwd
```


If it is the password for a specific username

```bash
sudo passwd 用户名
```

## Create an SFTP

You can use Docker to create one.

> **Important**
> Pay attention to the username and directory mapping relationship.

```bash

# You can first generate a random password using this command:
openssl rand -base64 16

docker run \
-v <local_address_to_map>/<some_directory>:/home/<username>/<some_directory> \
--name ssh \
-p <port_number>:22 \
-d atmoz/sftp \
<username>:<password>
```