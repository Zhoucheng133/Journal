---
title: "Git常用命令"
order: 10
---

## 基本配置

安装后先设置用户名和邮箱，提交记录会使用这些信息：

```bash
git config --global user.name "你的用户名"
git config --global user.email "你的邮箱"
```

查看当前配置：

```bash
git config --list
```

> [!TIP]
> 如果只想对某个仓库生效，去掉 `--global` 并在仓库目录中执行即可。

## 初始化仓库与克隆

### 初始化本地仓库

```bash
git init
```

### 克隆远程仓库

```bash
git clone <仓库地址>

# 指定目录名
git clone <仓库地址> <目录名>

# 克隆指定分支
git clone -b <分支名> <仓库地址>
```

## 查看状态与历史

```bash
# 查看工作区、暂存区状态
git status

# 简洁显示状态
git status -s

# 查看提交历史
git log

# 单行显示，并带分支/合并图形
git log --oneline --graph --all

# 只查看最近 5 条提交
git log -n 5
```

查看文件改动：

```bash
# 查看工作区与暂存区的差异
git diff

# 查看已暂存（即将提交）的差异
git diff --cached

# 查看某次提交的具体内容
git show <提交ID>
```

## 添加与提交

```bash
# 添加指定文件
git add <文件名>

# 添加所有改动（包括删除）
git add -A

# 添加当前目录及子目录下的改动
git add .

# 交互式选择要暂存的改动
git add -p
```

提交暂存区的内容：

```bash
git commit -m "提交说明"

# 跳过 add，直接提交已跟踪文件的修改（不含新增文件）
git commit -am "提交说明"

# 修改最近一次提交（可用于补交文件或改写提交信息）
git commit --amend -m "新的提交说明"
```

## 分支管理

```bash
# 查看本地分支（* 表示当前分支）
git branch

# 查看所有分支（含远程分支）
git branch -a

# 创建分支
git branch <分支名>

# 切换分支
git switch <分支名>
# 旧版写法：git checkout <分支名>

# 创建并切换到新分支
git switch -c <分支名>
# 旧版写法：git checkout -b <分支名>

# 删除已合并的分支
git branch -d <分支名>

# 强制删除未合并的分支
git branch -D <分支名>
```

合并分支：将 `<分支名>` 合并到当前分支

```bash
git merge <分支名>
```

变基：把当前分支的提交接到 `<分支名>` 之后，历史更线性

```bash
git rebase <分支名>
```

> [!WARNING]
> 不要对已经推送到远程、且他人正在使用的分支执行 `rebase`，会改写提交历史导致冲突。

## 远程仓库

```bash
# 查看远程仓库
git remote -v

# 添加远程仓库（通常命名为 origin）
git remote add origin <仓库地址>

# 修改远程仓库地址
git remote set-url origin <仓库地址>
```

获取与同步：

```bash
# 获取远程更新，但不合并到本地分支
git fetch

# 获取并合并远程分支（相当于 fetch + merge）
git pull

# 获取并以 rebase 方式合并，保持提交历史线性
git pull --rebase

# 推送当前分支到远程，并建立追踪关系（首次推送）
git push -u origin <分支名>

# 后续直接推送
git push

# 删除远程分支
git push origin --delete <分支名>
```

> [!NOTE]
> 本地已有项目想关联到新建的远程仓库时，可以在项目目录执行：
>
> ```bash
> git init
> git add -A
> git commit -m "Initial commit"
> git branch -M main
> git remote add origin <仓库地址>
> git push -u origin main
> ```

## 撤销与回退

```bash
# 丢弃工作区中某个文件的修改（回到最近一次提交或暂存状态）
git restore <文件名>

# 取消暂存，文件改动仍保留在工作区
git restore --staged <文件名>

# 撤销最近一次提交，改动保留在暂存区
git reset --soft HEAD~1

# 撤销最近一次提交，改动保留在工作区（取消暂存）
git reset HEAD~1

# 彻底回退到指定提交，丢弃之后的所有改动
git reset --hard <提交ID>

# 新建一个提交来抵消某次提交，适合已经推送的提交
git revert <提交ID>
```

> [!WARNING]
> `git reset --hard` 会不可恢复地丢弃未提交的改动，执行前请先确认或使用 `git stash` 暂存。

临时保存当前改动（例如需要切换分支处理紧急任务）：

```bash
# 暂存当前工作区和暂存区的改动
git stash

# 带说明暂存
git stash push -m "临时保存"

# 查看暂存列表
git stash list

# 恢复最近一次暂存（并删除该记录）
git stash pop

# 恢复指定暂存（保留记录）
git stash apply stash@{0}

# 删除暂存记录
git stash drop stash@{0}
```

## 标签

```bash
# 查看标签
git tag

# 创建轻量标签
git tag v1.0.0

# 创建附注标签（推荐用于发布版本）
git tag -a v1.0.0 -m "版本 1.0.0"

# 给历史提交补打标签
git tag -a v1.0.0 <提交ID> -m "版本 1.0.0"

# 推送单个标签
git push origin v1.0.0

# 推送所有本地标签
git push --tags

# 删除本地 / 远程标签
git tag -d v1.0.0
git push origin --delete v1.0.0
```

## 子模块

```bash
# 添加子模块
git submodule add <仓库URL> <目录>

# 克隆包含子模块的项目
git clone --recurse-submodules <仓库URL>

# 如果已经克隆了主仓库
git submodule update --init --recursive

# 更新子模块 (主仓库)
git submodule update --init --recursive

# 更新子模块 (子模块分支最新版本)
git submodule update --remote

# 删除子模块
git submodule deinit -f <目录>
git rm -f <目录>
rm -rf .git/modules/<目录>
git commit -m "remove submodule"

# 重命名/移动子模块
git mv <原始目录> <新目录>
git status
git commit -m "rename submodule common to shared"
git push
```