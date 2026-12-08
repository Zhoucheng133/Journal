---
title: "Mac Common Commands"
titleEn: "macOS commands"
order: 2
legacy: "/dev/other/2_mac命令"
hash: 1a6fc47c35f934be3821c47b197daa045efe8b93ba3209ed10820c4a18708fef
---

## Configure Terminal Proxy

```shell
export http_proxy=http://127.0.0.1:1080
export https_proxy=$http_proxy
```


Check if in proxy mode

```shell
curl cip.cc
```

### Proxy Script
```zsh

# Note to Replace the Port
function proxy() {
    if [[ "$1" == "on" ]]; then
        export http_proxy="http://127.0.0.1:7890"
        export https_proxy="http://127.0.0.1:7890"
        export no_proxy="localhost,127.0.0.1"
        echo "Proxy enabled"
    elif [[ "$1" == "off" ]]; then
        unset http_proxy
        unset https_proxy
        unset no_proxy
        echo "Proxy disabled"
    else
        echo "Usage: proxy {on|off}"
    fi
}

alias proxy='proxy'
```

## View IP Addresses

- IPv4 Address

  ```bash
  curl 4.ipw.cn
  ```


- IPv6 Address

  ```bash
  curl 6.ipw.cn
  ```

## Set Environment Variables

The file for setting environment variables is: `/Users/{username}/.zshrc`

To add an environment variable:

 ```bash
 export PATH="path/to/your/sdk/bin:$PATH"
 ```