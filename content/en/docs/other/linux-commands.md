---
title: "Common Linux Commands"
titleEn: "Linux commands"
order: 1
legacy: "/dev/other/1_linux_commands"
hash: ea8b0e644ea9a7407e43c74f6773f86a2ee66b9c633113e5346abf64213fca0c
---

## View IP Addresses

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


The **second column** of the results displays the process ID, which can be used with a command to terminate it.
```bash
kill <进程ID>
```

## Process Management
You can use htop
```bash

# If not installed
sudo apt install htop

sudo htop
```

## Background Execution Processes
You can use screen

### Installation
```bash
sudo apt install screen
```

### Create a New Process
```bash
sudo screen -S <进程名称>
```

### View Processes
```bash
sudo screen -r <进程名称>
```