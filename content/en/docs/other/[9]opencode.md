---
title: "opencode"
order: 9
hash: d5c08d70d0da310b0dbf44a42c6d17f5fadb0299b343ef0b3f44f59b698b214b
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