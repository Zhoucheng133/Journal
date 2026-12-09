---
title: "Common Windows Commands"
titleEn: "Essential Windows Commands"
order: 3
hash: fe9290df4a0dfe0747fee93b4923415819781ba3cb6f61b1200e556c903761a8
---

## Configure Terminal Proxy

Open the PowerShell configuration file

```bash
code $PROFILE
```


```zsh
function proxy {
    param(
        [Parameter(Mandatory=$true)]
        [ValidateSet("on", "off")]
        [string]$action
    )

    switch ($action) {
        "on" {
            $env:HTTP_PROXY  = "http://127.0.0.1:7890"
            $env:HTTPS_PROXY = "http://127.0.0.1:7890"
            Write-Host "Use proxy: $env:HTTP_PROXY"
        }
        "off" {
            Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
            Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
            Write-Host "Clear proxy"
        }
    }
}
```