---
title: "Communicating with the host"
titleEn: "Communicating with the host"
order: 4
legacy: "/dev/docker/4_Communicating with the host"
hash: 0edd737dc1a1325f343a616c4283becf51b38193a93cd885ecc4dbf01c94b023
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