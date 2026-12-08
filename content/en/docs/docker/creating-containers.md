---
title: Creating containers
order: 3
legacy: /dev/docker/3_创建容器
sourceHash: 47ea12d9895154d177c72882dc21bad6c396a2f490073779685418e968afab46
---

```bash
sudo docker run -d --restart always -p <主机端口>:<容器端口> -v <主机路径>:<容器路径*> --name <容器名称> <镜像id>
```

\\*Container path contains the working directory path (i.e.`WORKDIR`For example, it's set.`WORKDIR`Yes.`/app`, then the container path must be`/app/<路径>`
