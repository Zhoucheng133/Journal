---
title: "Common Git Commands"
order: 10
hash: f6345e7ecec9d1904bb975d46f9f88bb17438236a6174aded9f6e5e57534ff9b
---

## Basic Configuration

After installation, first set your username and email address. These details will be used in commit history:

```bash
git config --global user.name "你的用户名"
git config --global user.email "你的邮箱"
```


To view the current configuration:

```bash
git config --list
```


> [!TIP]
> If you want this to apply only to a specific repository, remove `--global` and run the command within that repository's directory.

## Initialize the Repository and Clone

### Initialize the Local Repository

```bash
git init
```

### Clone Remote Repository

```bash
git clone <仓库地址>

# Specify Directory Name  
`git clone <repository-url> <directory-name>`

# Clone a Specific Branch
git clone -b <branch-name> <repository-url>
```

## View Status and History

```bash

# View Workspace and Staging Area Status  
`git status`

# Concise Status Display
`git status -s`

# View Commit History  
`git log`

# Single-line display with branch/merge visualization  
`git log --oneline --graph --all`

# View Only the Last 5 Commits
git log -n 5
```

查看文件改动：

```bash

# View Differences Between the Working Directory and Staging Area
git diff

# View Staged (About-to-be-Committed) Differences  
`git diff --cached`

# View the specific content of a commit  
`git show <commit-ID>`  
```

## Add and Submit

```bash

# Add Specific Files  
`git add <filename>`

# Add All Changes (Including Deletions)
git add -A

# Add changes in the current directory and subdirectories  
git add .

# Interactively Select Changes to Stage
git add -p
```

提交暂存区的内容：

```bash
git commit -m "提交说明"

Skip adding files and directly commit changes to tracked files (excluding new files)  
`git commit -am "Commit message"`

# Amend the Most Recent Commit (Useful for Adding Files or Rewriting Commit Messages)
git commit --amend -m "New commit message"
```

## Branch Management

```bash

# View Local Branches (* indicates the current branch)
git branch

# View All Branches (Including Remote Branches)
git branch -a

# Create a Branch  
`git branch <branch-name>`

# Switch Branches  
`git switch <branch-name>`

Old Method: `git checkout <branch-name>`

# Create and Switch to a New Branch  
`git switch -c <branch-name>`

Old method: `git checkout -b <branch-name>`

# Delete Merged Branches
`git branch -d <branch-name>`

# Force Delete Unmerged Branches
git branch -D <branch-name>
```

合并分支：将 `<分支名>` 合并到当前分支

```bash
git merge <分支名>
```


Rebase: Reparent the commits of the current branch to `<branch-name>`, resulting in a more linear history.

```bash
git rebase <分支名>
```


> [!WARNING]
> Do not perform a `rebase` on branches that have already been pushed to a remote repository and are being used by others, as this will rewrite their commit history and cause conflicts.

## Remote Repository

```bash

# View Remote Repositories
git remote -v

# Add a Remote Repository (Typically Named `origin`)
`git remote add origin <repository address>`

# Modify the Remote Repository Address
git remote set-url origin <repository address>
```

获取与同步：

```bash

# Fetch remote updates without merging into the local branch  
git fetch

# Fetch and Merge a Remote Branch (Equivalent to `fetch` + `merge`)
`git pull`

# Fetch and merge using rebase to maintain a linear commit history
git pull --rebase

# Push the current branch to the remote repository and establish a tracking relationship (first-time push)
git push -u origin <branch-name>

# Subsequent Direct Pushes
git push

# Delete a Remote Branch
git push origin --delete <branch-name>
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

## Undo and Rollback

```bash

# Discard changes to a file in the working directory (revert to the last commit or staged state)  
`git restore <filename>`

# Unstage changes, but keep them in the working directory
git restore --staged <filename>

# Undo the last commit, keeping changes in the staging area  
`git reset --soft HEAD~1`

# Undo the last commit, keeping changes in the working directory (unstage)
git reset HEAD~1

# Completely revert to a specified commit, discarding all subsequent changes  
`git reset --hard <commit-ID>`

# Create a new commit to undo another commit, suitable for commits that have already been pushed  
`git revert <commit-ID>`  
```

> [!WARNING]
> `git reset --hard` 会不可恢复地丢弃未提交的改动，执行前请先确认或使用 `git stash` 暂存。

临时保存当前改动（例如需要切换分支处理紧急任务）：

```bash

# Stash Changes in the Current Working Directory and Staging Area  
`git stash`

# Stash with Description
`git stash push -m "Temporary Save"`

# View the Stash List
git stash list

# Restore the Most Recent Stash (and Remove It)
git stash pop

# Restore a Specific Stash (With History)
git stash apply stash@{0}

# Delete Stash Commit
git stash drop stash@{0}
```

## Tags

```bash

# View Tags
git tag

# Create a Lightweight Tag
git tag v1.0.0

# Create an annotated tag (recommended for release versions)
git tag -a v1.0.0 -m "Version 1.0.0"

# Tagging Historical Commits

`git tag -a v1.0.0 <commit-ID> -m "Version 1.0.0"`

# Push a Single Tag  
`git push origin v1.0.0`

# Push All Local Tags
git push --tags

# Delete Local/Remote Tags
git tag -d v1.0.0
git push origin --delete v1.0.0
```

## Submodules

```bash

# Add a Submodule
`git submodule add <repository-URL> <directory>`

# Clone a Project with Submodules

`git clone --recurse-submodules <repository-URL>`

If you have already cloned the main repository:
```bash
git submodule update --init --recursive
```

# Update Submodules (Main Repository)
git submodule update --init --recursive

# Update Submodules (Latest Version of Submodule Branch)
git submodule update --remote

# Remove Submodules
git submodule deinit -f <directory>
git rm -f <directory>
rm -rf .git/modules/<directory>
git commit -m "remove submodule"

# Rename/Move Submodule
git mv <original-directory> <new-directory>
git status
git commit -m "rename submodule common to shared"
git push
```