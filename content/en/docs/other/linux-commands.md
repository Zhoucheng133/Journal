---
title: Linux commands
order: 1
legacy: /dev/other/1_linux命令
sourceHash: ea8b0e644ea9a7407e43c74f6773f86a2ee66b9c633113e5346abf64213fca0c
---

## View IP Address

- IPv4 Address

  ```bash
  curl 4.wsmdn.top
  ```

- IPv6 Address

  ```bash
  curl 6.wsmdn.top
  ```

## Search Process

```bash
ps aux | grep <进程名称>
```

Results obtained**Column 2**For process ID, you can use a command to destroy it.
```bash
kill <进程ID>
```

## Process management
You can use htop
```bash
# 如果没有安装的话
sudo apt install htop

sudo htop
```

## Backstage implementation process
You can use screen

### Install
```bash
sudo apt install screen
```

### New Process
```bash
sudo screen -S <进程名称>
```

### View Process
```bash
sudo screen -r <进程名称>
```
