---
title: "创建容器"
titleEn: "Creating containers"
order: 3
legacy: "/dev/docker/3_创建容器"
---

```bash
sudo docker run -d --restart always -p <主机端口>:<容器端口> -v <主机路径>:<容器路径*> --name <容器名称> <镜像id>
```

\*容器路径包含工作目录路径（即`WORKDIR`），比如设定了`WORKDIR`为`/app`，那么容器路径必须为`/app/<路径>`
