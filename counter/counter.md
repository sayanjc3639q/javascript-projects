# Important Point to remember:
1. Local Storage only stores text value.

``` JavaScript
const raw = localStorage.getItem("counter-value");
    if (raw === null) return 0;
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? 0 : parsed;
```
2. Notice there are two checks in this code, if the key "counter-value" is missing it will through null and return 0. Fine! but local storage store data as text so if a dev store any text data which is NaN will be invalid in this case. so this second check ``` Number.isNan(parsed)``` is important.
