---
title: "Common Windows Commands"
order: 3
hash: 96bea432c8e3a87ec8830dae0e681f59e982cc06b877f9554da937c3a473b8e2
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