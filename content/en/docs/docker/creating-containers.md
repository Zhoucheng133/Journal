---
title: "Creating containers"
titleEn: "Creating containers"
order: 3
legacy: "/dev/docker/3_Creating containers"
hash: 47ea12d9895154d177c72882dc21bad6c396a2f490073779685418e968afab46
---

```bash
sudo docker run -d --restart always -p <主机端口>:<容器端口> -v <主机路径>:<容器路径*> --name <容器名称> <镜像id>
```


*The container path must include the working directory path (i.e., `WORKDIR`). For example, if `WORKDIR` is set to `/app`, then the container path must be `/app/<path>`.