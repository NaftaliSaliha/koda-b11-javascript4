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