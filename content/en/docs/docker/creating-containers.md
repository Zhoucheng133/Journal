---
title: "Create Container"
order: 3
hash: 8c9810070f3f6c0294650984df5fd3af0e225a6f77c61ae7e91e249a1164cd6f
---

```bash
sudo docker run -d --restart always -p <主机端口>:<容器端口> -v <主机路径>:<容器路径*> --name <容器名称> <镜像id>
```


*The container path must include the working directory path (i.e., `WORKDIR`). For example, if `WORKDIR` is set to `/app`, then the container path must be `/app/<path>`.