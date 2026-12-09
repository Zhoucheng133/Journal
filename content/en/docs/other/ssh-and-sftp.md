---
title: "SSH and SFTP"
titleEn: "SSH and SFTP"
order: 8
hash: 60ab0fdd21cedb06ff3cfbf47dc566145877b7cf2b2c9d31a802536ae9cebc3c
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