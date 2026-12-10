---
title: "Host Communication"
order: 4
hash: 3cdb0c7068589714c937a128a436a3ca83c00427073530bf5d45e96210252370
---

## Copying Files from a Container to the Host

```bash
sudo docker cp <容器id>:<容器目录或者文件> <主机的目录>
```

## Copying Files from the Host Machine to
```bash
sudo docker cp <主机的目录> <容器id>:<容器目录或者文件>
```

## Accessing the Container's Command Line
```bash
sudo docker exec -it <容器id> /bin/sh
```