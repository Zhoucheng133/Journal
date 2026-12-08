---
title: "创建镜像"
titleEn: "Building images"
order: 2
legacy: "/dev/docker/2_创建镜像"
---

## 使用命令创建Docker镜像

```bash
# 可能需要使用sudo权限
docker build -t <镜像名称> <本地目录>
```

- <镜像名称>: 自定义即可
- <本地目录>: 一般为`.`(如果已经处在项目根目录中)

你可以通过命令来查看当前创建的镜像信息
```bash
# 可能需要sudo权限
docker image ls
```
