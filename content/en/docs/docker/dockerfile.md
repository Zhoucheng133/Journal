---
title: "Dockerfile"
titleEn: "Dockerfile"
order: 1
hash: 4106a0142debfefa3233db142bb20050af5b66b63a67a60a9d58416f78477a7d
---

## Purpose of the Dockerfile

The Dockerfile acts as an installer responsible for retrieving the virtual machine from `docker.io` and executing related instructions to run it.

## Add Files to Ignore

Since projects inevitably contain content that needs to be ignored (such as `node_modules`), you can create a `.dockerignore` file in the project root directory to specify files to ignore. The syntax is the same as for `.gitignore`.

## Basic Structure

```dockerfile
FROM <基础镜像>
WORKDIR <工作目录>
COPY <本地目录> <工作目录>
RUN <执行程序之前需要执行的操作>
EXPOSE <需要暴露的端口>
CMD <执行程序的命令>
```


- <Base Image>: See [Docker Hub](https://hub.docker.com/), which contains many common development environments.
- <Working Directory>: Typically arbitrary.
- <Local Directory>: Usually `.` to represent all files in the current directory (excluding files listed in `.dockerignore`).
- <Operations to Perform Before Running the Program>: For example, `pip install -r requirements` or `npm install`, etc.
- <Ports to Expose>: Required for setting up a server; these ports will be directly mapped to the host machine's port numbers.
- <Command to Execute the Program>: For example, `python main.py`, etc.

> [!NOTE]
> If you need to use time-related functionality, note that Docker virtual machines default to displaying UTC+0 time. You can customize the timezone using the command below:

```dockerfile
ENV TZ=Asia/Shanghai
```

## Example:

This is a Dockerfile for deploying a Node.js server.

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