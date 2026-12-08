---
title: OpenCode
order: 9
legacy: /dev/other/9.opencode
sourceHash: 45ae913a4137fec958390a69f1034c53ed269ac9dada7add68f7d627f255f214
---

## Install

```bash
# 对于macOS
# v2
curl -fsSL https://opencode.ai/v2/install | bash
# v1
curl -fsSL https://opencode.ai/install | bash

# 对于Windows
npm install -g @opencode/cli
```

## Configure

### Set non-resident mode
Use to enable proxy mode to prevent non-applicability

You're right.`v2`It's effective.`v1`I won't stay backstage.

```bash
opencode service set disabled true
```
