for (let i = 0; i < 5; i++) {
    let star = ""
    let space = ""

    for (let j = 0; j < 5 - i; j++) {
        space = space + " "
    }

    for (let k = 0; k <= i; k++) {
        star = star + "* "
    }

    console.log(space + star)
}

for (let i = 0; i < 5; i++) {
    let star = ""

    for (let j = 0; j < 5; j++) {
        if (i == 0 || i == 4 || j == 0 || j == 4) {
            star = star + "* "
        } else {
            star = star + "  "
        }
    }

    console.log(star)
}

for (let i = 0; i < 5; i++) {
    let star = ""

    for (let j = 0; j < 9; j++) {
        if (
            (i == 0 || i == 4) && j % 2 == 0 ||
            j == 0 || j == 8 ||
            (i == j - 2) ||
            (i + j == 6)
        ) {
            star = star + "*"
        } else {
            star = star + " "
        }
    }

    console.log(star)
}

for (let i = 0; i < 5; i++) {
    let star = ""

    for (let j = 0; j < 5 - i; j++) {
        star = star + "*"
    }

    console.log(star)
}