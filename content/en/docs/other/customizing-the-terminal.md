---
title: "Customizing the Terminal"
titleEn: "Customizing the terminal"
order: 4
legacy: "/dev/other/4_Customizing the Terminal"
hash: ee85b4ada71f896340f8ac87a24ad46e23354410f8ac3a1b2fd562eb879ecb47
---

## Windows (oh-my-posh)

1. Find oh-my-posh in the Microsoft Store on Windows  
2. Use a command to open the configuration file for `powershell`:  
   ```bash
   # 如果已经设置了Visual Studio Code的环境变量
   code $PROFILE
   # 如果没有设置这个环境变量，可以直接输入
   $PROFILE
   # 找到配置文件目录打开
   ```
  
3. Enter the configuration file:  
   ```ps1
   oh-my-posh init pwsh --config $env:POSH_THEMES_PATH\montys.omp.json | Invoke-Expression
   cls
   ```
  

Note: If your username is not in English, you need to modify the `PROFILE` file as follows:  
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
  

Note: Here, `montys` is the name of the theme. All available themes can be found on the [oh-my-posh official website](https://ohmyposh.dev/docs/themes).

For example, replace it with `robbyrussell.omp.json`.

## macOS (oh-my-zsh)

Themes can be modified in the `.zshrc` file.

```zsh
ZSH_THEME="robbyrussell"
```


All themes are located at `/Users/zhoucheng/.oh-my-zsh/themes`.