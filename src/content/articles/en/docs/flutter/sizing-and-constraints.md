---
title: Sizing and constraints
order: 21
legacy: /dev/flutter/20_长度参数
sourceHash: 297a47501692723f1ab8729694b2ffd8e71e5ccdf0c82a373bef3a21cc337648
---

Note:   
Safe distance is the distance that is not hidden.**Including**The height of the device, Liu Hai and the bottom navigator.  
Limited distance means that the outer Widget has a limit on the width or height of internal space, for example.`Expanded`Or...`SizedBox`There's no limit, for example.`ListView`

- Screen height (no safe distance): `MediaQuery.of(context).size.height`, if the outer layer**Limited**, can also be used`double.infinity`
- Screen width (no safe distance): `MediaQuery.of(context).size.width`, if the outer layer**Limited**, can also be used`double.infinity`
- Top security area height (Lao Hai or excavator altitude): `MediaQuery.of(context).padding.top`0 if not
- Altitude of safety area at bottom (highness of navigational console): `MediaQuery.of(context).padding.bottom`0 if not
