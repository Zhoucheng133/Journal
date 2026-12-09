---
title: "Creating containers"
titleEn: "Creating containers"
order: 3
hash: 77e4559741660c295d1c338969fcddc10bac30a05e7ae4bba73e7d8648ece562
---

```bash
sudo docker run -d --restart always -p <主机端口>:<容器端口> -v <主机路径>:<容器路径*> --name <容器名称> <镜像id>
```


*The container path must include the working directory path (i.e., `WORKDIR`). For example, if `WORKDIR` is set to `/app`, then the container path must be `/app/<path>`.