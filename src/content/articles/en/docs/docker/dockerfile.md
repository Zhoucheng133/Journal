---
title: Dockerfile
order: 1
legacy: /dev/docker/1_dockerfile
sourceHash: 0108cd7bd4676f6e97df15a89c313c8726501976548ad6cd64d2cf6dbdaef64a
---

## The role of Dockerfile

Dockerfile is responsible for the installation from`docker.io`Access virtual machines and execute instructions to run them

## Add Ignored Files

Because there are inevitable elements in the project that need to be ignored (for example,`node_moudles`, you can create a project root directory`.dockerignore`File for adding files that need to be ignored, writing and`gitignore`Same thing.

## Basic structure

```dockerfile
FROM <基础镜像>
WORKDIR <工作目录>
COPY <本地目录> <工作目录>
RUN <执行程序之前需要执行的操作>
EXPOSE <需要暴露的端口>
CMD <执行程序的命令>
```

- Basic mirrors: see[Docker Hub](https://hub.docker.com/)There's a lot of common developments in it.
- ♪ Work Directory ♪ ♪ Usually free ♪
- < Local directory>: usually`.`Means all files in the current directory (except`dockerignore`The file in it)
- Operations to be performed before execution:`pip install -r requirements`Or...`npm install`Wait.
- < Port to be exposed>: The contents needed for the server will be mapped directly to host port number
- Orders to execute the procedure:`python main.py`Wait.

> **Hint**
> If you need time, the default time for Docker Virtual Machine shows the time of UTF+0, you can customize the time zone through the following command:

```dockerfile
ENV TZ=Asia/Shanghai
```

## Example:

This is a dockerfile for the deployment of the Node.js server

```dockerfile
FROM node:18.20.4

WORKDIR /app

COPY . .

RUN npm config set registry https://registry.npmmirror.com
RUN npm install
RUN npm install pm2 -g

ENV TZ=Asia/Shanghai

EXPOSE 8811

CMD ["pm2-runtime", "main.js"]
```
