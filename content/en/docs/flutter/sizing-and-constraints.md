---
title: "Length Parameters"
titleEn: "Length Parameters"
order: 21
legacy: "/dev/flutter/20_长度参数"
hash: 297a47501692723f1ab8729694b2ffd8e71e5ccdf0c82a373bef3a21cc337648
---

Note:  
The safe distance refers to the unobstructed distance, **including** the height of the device's notch and bottom navigation bar.  
A constrained distance means that an outer Widget restricts the internal space's width or height—for example, using `Expanded` or `SizedBox`. Unconstrained examples include `ListView`.

- Screen height (without safe distance): `MediaQuery.of(context).size.height`. If the outer layout is **constrained**, you can also use `double.infinity`.
- Screen width (without safe distance): `MediaQuery.of(context).size.width`. If the outer layout is **constrained**, you can also use `double.infinity`.
- Top safe area height (notch or punch-hole height): `MediaQuery.of(context).padding.top`. This value will be 0 if no such area exists.
- Bottom safe area height (navigation bar height): `MediaQuery.of(context).padding.bottom`. This value will be 0 if no such area exists.