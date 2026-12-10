---
title: "SSH and SFTP"
order: 8
hash: ced0c30e442f3a3e03f0d2954df090cf0322c1c1e7ac1e448a271d53c30677a7
---

## Change the SSH Password

```bash
passwd
```


If it is a password for a specific username

```bash
sudo passwd 用户名
```

## Create an SFTP

You can create one using Docker

> [!IMPORTANT]
> Note the username and directory mapping relationship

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