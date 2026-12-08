---
title: macOS commands
order: 2
legacy: /dev/other/2_mac命令
sourceHash: 1a6fc47c35f934be3821c47b197daa045efe8b93ba3209ed10820c4a18708fef
---

## Set Terminal Proxy

```shell
export http_proxy=http://127.0.0.1:1080
export https_proxy=$http_proxy
```

Check if you're in proxy mode

```shell
curl cip.cc
```

### Proxy Script
```zsh
# 注意替换端口
function proxy() {
    if [[ "$1" == "on" ]]; then
        export http_proxy="http://127.0.0.1:7890"
        export https_proxy="http://127.0.0.1:7890"
        export no_proxy="localhost,127.0.0.1"
        echo "代理已打开"
    elif [[ "$1" == "off" ]]; then
        unset http_proxy
        unset https_proxy
        unset no_proxy
        echo "代理已关闭"
    else
        echo "Usage: proxy {on|off}"
    fi
}

alias proxy='proxy'
```

## View IP Address

- IPv4 Address

  ```bash
  curl 4.ipw.cn
  ```

- IPv6 Address

  ```bash
  curl 6.ipw.cn
  ```

## Set Environmental Variables
 
 Set the file for the environment variable: `/Users/{用户名}/.zshrc`

 Add an environment variable:

 ```bash
 export PATH="path/to/your/sdk/bin:$PATH"
 ```
