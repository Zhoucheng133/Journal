---
title: "Communicating with the host"
titleEn: "Communicating with the host"
order: 4
hash: e1061e403f75137ad7bbd9457773a5b89d2c6e0ac1aee15fae59065953319d33
---

## Copying Files from the Container to the Host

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