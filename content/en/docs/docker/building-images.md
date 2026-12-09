---
title: "Building images"
titleEn: "Building images"
order: 2
hash: e1dae00dcbbb8690fe37cb2e81befae9c2df2e74bb8e1076d03732b51a674329
---

## Creating Docker Images with Commands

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