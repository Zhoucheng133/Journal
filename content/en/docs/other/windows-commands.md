---
title: "Common Windows Commands"
titleEn: "Windows commands"
order: 3
legacy: "/dev/other/3_windowscommands"
hash: c6d490e3b43d3c744fbac0d9d1a2148d0636f8ed1002e3a9aa179453b4f787fd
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