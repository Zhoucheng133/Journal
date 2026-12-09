---
title: "Length Parameters"
titleEn: "Sizing and constraints"
order: 21
hash: 3274450a1d18bef3cff906af040ae28e130f05c431badfb608a77de6d425581b
---

Note:  
The safe distance refers to the unobstructed distance, **including** the height of the device's notch and bottom navigation bar.  
A constrained distance means that an outer Widget restricts the internal space's width or height—for example, using `Expanded` or `SizedBox`. Unconstrained examples include `ListView`.

- Screen height (without safe distance): `MediaQuery.of(context).size.height`. If the outer layout is **constrained**, you can also use `double.infinity`.
- Screen width (without safe distance): `MediaQuery.of(context).size.width`. If the outer layout is **constrained**, you can also use `double.infinity`.
- Top safe area height (notch or punch-hole height): `MediaQuery.of(context).padding.top`. This will be 0 if no such area exists.
- Bottom safe area height (navigation bar height): `MediaQuery.of(context).padding.bottom`. This will be 0 if no such area exists.