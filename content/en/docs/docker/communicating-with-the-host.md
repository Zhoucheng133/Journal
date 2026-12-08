---
title: Communicating with the host
order: 4
legacy: /dev/docker/4_与主机通信
sourceHash: 0edd737dc1a1325f343a616c4283becf51b38193a93cd885ecc4dbf01c94b023
---

## Copy container files to host

```bash
sudo docker cp <容器id>:<容器目录或者文件> <主机的目录>
```

## Copy Host Files to
```bash
sudo docker cp <主机的目录> <容器id>:<容器目录或者文件>
```

## Command Line for Entering the Container
```bash
sudo docker exec -it <容器id> /bin/sh
```
