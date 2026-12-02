# Flowchart Loop Segitiga Sama Kaki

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