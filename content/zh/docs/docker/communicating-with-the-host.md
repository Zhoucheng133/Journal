---
title: "与主机通信"
titleEn: "Communicating with the host"
order: 4
legacy: "/dev/docker/4_与主机通信"
---

## 将容器中的文件拷贝到主机

```bash
sudo docker cp <容器id>:<容器目录或者文件> <主机的目录>
```

## 将主机的文件拷贝到
```bash
sudo docker cp <主机的目录> <容器id>:<容器目录或者文件>
```

## 进入容器的命令行
```bash
sudo docker exec -it <容器id> /bin/sh
```
