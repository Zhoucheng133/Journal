---
title: "OpenCode"
titleEn: "OpenCode"
order: 9
legacy: "/dev/other/9.opencode"
hash: 45ae913a4137fec958390a69f1034c53ed269ac9dada7add68f7d627f255f214
---

## Installation
```bash

# For macOS

# v2
curl -fsSL https://opencode.ai/v2/install | bash

# v1
curl -fsSL https://opencode.ai/install | bash

# For Windows
npm install -g @opencode/cli
```

## Configuration

### Enable Non-Resident Mode  
Use this to activate proxy mode and prevent situations where the proxy cannot be applied.  

Note: This applies only to `v2`; `v1` will not run in the background permanently.  

```bash
opencode service set disabled true
```