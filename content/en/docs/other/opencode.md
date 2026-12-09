---
title: "Open Source Code"
titleEn: "OpenCode"
order: 9
hash: e6799428e4e6c6bcd24f699e8ce70acdaddb144783e56fca3f786e9cc6e9268d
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

Note: This is only effective for `v2`; `v1` will not run in the background permanently.  

```bash
opencode service set disabled true
```