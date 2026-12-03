# Flowchart Segitiga Sama Kaki

```mermaid

flowchart TD

start@{ shape: sm-circ, label: "Start" }
ini@{ shape: rect, label: "i = 0" }
inj@{ shape: rect, label: "j = 0" }
inik@{ shape: rect, label: "k = 0" }
i@{ shape: diam, label: "i < 5" }
j@{ shape: diam, label: "j < 5 - i" }
k@{ shape: diam, label: "k <= i" }
it@{ shape: rect, label: "i++" }
jt@{ shape: rect, label: "j++" }
kt@{ shape: rect, label: "k++" }
star@{ shape: rect, label: "star = \"\"" }
starp@{ shape: rect, label: "star = star + \"* \"" }
space@{ shape: rect, label: "space = \"\"" }
spacet@{ shape: rect, label: "space = space + \" \"" }
print@{ shape: lean-r, label: "space + star" }
stop@{ shape: fr-circ, label: "Stop" }

start --> ini --> i
i -- ya --> star --> space --> inj --> j
i -- tidak --> stop

j -- ya --> spacet --> jt --> j
j -- tidak --> inik --> k 

k -- ya --> starp --> kt --> k
k -- tidak --> print --> it --> i
```

# Flowchart Persegi

```mermaid
flowchart TD

start@{ shape: sm-circ, label: "Start" }
ini@{ shape: rect, label: "i = 0" }
inj@{ shape: rect, label: "j = 0" }
i@{ shape: diam, label: "i < 5" }
j@{ shape: diam, label: "j < 5" }
if@{ shape: diam, label: "i == 0 || i == 4 || j == 0 || j == 4" }
star@{ shape: rect, label: "star = \"\"" }
starp@{ shape: rect, label: "star = star + \"* \"" }
space@{ shape: rect, label: "star = star + \"  \"" }
jt@{ shape: rect, label: "j++" }
it@{ shape: rect, label: "i++" }
print@{ shape: lean-r, label: "star" }
stop@{ shape: fr-circ, label: "Stop" }

start --> ini --> i
i -- ya --> star --> inj --> j
i -- tidak --> stop

j -- ya --> if
j -- tidak --> print --> it --> i

if -- ya --> starp --> jt --> j
if -- tidak --> space --> jt
```

# Flowchart Persegi X
```mermaid

flowchart TD

start@{ shape: sm-circ, label: "Start" }
ini@{ shape: rect, label: "i = 0" }
inj@{ shape: rect, label: "j = 0" }
i@{ shape: diam, label: "i < 5" }
j@{ shape: diam, label: "j < 9" }
if@{ shape: diam, label: "(i == 0 || i == 4) && j % 2 == 0 || j == 0 || j == 8 || i == j - 2 || i + j == 6" }
star@{ shape: rect, label: "star = \"\"" }
starp@{ shape: rect, label: "star = star + \"*\"" }
space@{ shape: rect, label: "star = star + \" \"" }
jt@{ shape: rect, label: "j++" }
it@{ shape: rect, label: "i++" }
print@{ shape: lean-r, label: "star" }
stop@{ shape: fr-circ, label: "Stop" }

start --> ini --> i
i -- ya --> star --> inj --> j
i -- tidak --> stop

j -- ya --> if
j -- tidak --> print --> it --> i

if -- ya --> starp --> jt --> j
if -- tidak --> space --> jt
```

# Flowchart Segitiga Terbalik
```mermaid

flowchart TD

start@{ shape: sm-circ, label: "Start" }
ini@{ shape: rect, label: "i = 0" }
inj@{ shape: rect, label: "j = 0" }
i@{ shape: diam, label: "i < 5" }
j@{ shape: diam, label: "j < 5 - i" }
star@{ shape: rect, label: "star = \"\"" }
starp@{ shape: rect, label: "star = star + \"*\"" }
jt@{ shape: rect, label: "j++" }
it@{ shape: rect, label: "i++" }
print@{ shape: lean-r, label: "star" }
stop@{ shape: fr-circ, label: "Stop" }

start --> ini --> i 
i -- ya --> star --> inj --> j 
j -- ya --> starp --> jt --> j
j -- tidak --> print --> it --> i
i -- tidak --> stop

```