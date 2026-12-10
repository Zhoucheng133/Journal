---
title: "Common Mac Commands"
order: 2
hash: 77958eb8e4486f0be709f04cfe5a322234cfaed68ab72af09f7345356ac03c5c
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