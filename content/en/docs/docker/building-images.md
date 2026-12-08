---
title: "Building Images"
titleEn: "Building images"
order: 2
legacy: "/dev/docker/2_Building Images"
hash: 29db1e1729e379e609bb51cf4037f32df04cb57de16f34238041fa1e460f05a4
---

## Using Commands to Create Docker Images

```bash

# May require sudo privileges
docker build -t <image-name> <local-directory>
```

- <镜像名称>: 自定义即可
- <本地目录>: 一般为`.`(如果已经处在项目根目录中)

你可以通过命令来查看当前创建的镜像信息
```bash

# May require sudo privileges
docker image ls
```