---
title: Customizing the terminal
order: 4
legacy: /dev/other/4_终端美化工具
sourceHash: ee85b4ada71f896340f8ac87a24ad46e23354410f8ac3a1b2fd562eb879ecb47
---

## Windows (oh-my-posh)

1. Find oh-my-posh at Windows Applied Shop
2. Use command to open`powershell`_Other Organiser
   ```bash
   # 如果已经设置了Visual Studio Code的环境变量
   code $PROFILE
   # 如果没有设置这个环境变量，可以直接输入
   $PROFILE
   # 找到配置文件目录打开
   ```
3. Enter Profile
   ```ps1
   oh-my-posh init pwsh --config $env:POSH_THEMES_PATH\montys.omp.json | Invoke-Expression
   cls
   ```
Attention, if your username is not English,`PROFILE`The document needs to be amended to read:
```ps1
$previousOutputEncoding = [Console]::OutputEncoding
[Console]::OutputEncoding = [Text.Encoding]::UTF8
try {
    oh-my-posh init pwsh --config $env:POSH_THEMES_PATH\montys.omp.json | Invoke-Expression
} finally {
    [Console]::OutputEncoding = $previousOutputEncoding
}

cls
```
Note:`montys`Here's the name of the subject. All the subjects are available.[Oh-my-posh network](https://ohmyposh.dev/docs/themes)

For example, replace it with`robbyrussell.omp.json`

## macOS (oh-my-zsh)

Yes.`.zshrc`File to modify the theme

```zsh
ZSH_THEME="robbyrussell"
```

All the themes are in`/Users/zhoucheng/.oh-my-zsh/themes`
