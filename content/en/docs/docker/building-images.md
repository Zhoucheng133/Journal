---
title: "Create Image"
order: 2
hash: a0fa1f35cda486abbb1457ae1909d54cc64538d2ae9900c6b40684353f19f92b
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