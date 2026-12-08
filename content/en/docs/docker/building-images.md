---
title: Building images
order: 2
legacy: /dev/docker/2_创建镜像
sourceHash: 29db1e1729e379e609bb51cf4037f32df04cb57de16f34238041fa1e460f05a4
---

## Build a Docker image from the command line

```bash
# 可能需要使用sudo权限
docker build -t <镜像名称> <本地目录>
```

- Replace `<镜像名称>` with the name you want to give the image.
- Replace `<本地目录>` with the build context. Use `.` when you are in the project root.

List the images you have built with the following command.
```bash
# 可能需要sudo权限
docker image ls
```
