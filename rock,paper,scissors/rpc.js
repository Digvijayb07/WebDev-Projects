let buttons = document.querySelectorAll(".opt")
let userchoice = ""
let comp
buttons.forEach((opt) => {
    opt.addEventListener("click", () => {
        userchoice = opt.getAttribute("data-choice")
        comp = getComputerChoice()
        checkwin()
    })
});

const getComputerChoice = () => {
    const x = Math.floor(Math.random() * 3);
    const opts = ["rock", "paper", "scissor"]
    return opts[x]
    // if (x <= 0.33) return "rock";
    // else if (x <= 0.66 && x>=0.33) return "paper";
    // else return "scissor";
};
const checkwin = () => {
    if (comp == "paper" && userchoice == "paper") {
        draw()
    }
    else if (comp == "rock" && userchoice == "rock") {
        draw()
    }
    else if (comp == "scissor" && userchoice == "scissor") {
        draw()
    }
    else if (comp == "paper" && userchoice == "rock") {
        lose()
    }
    else if (comp == "paper" && userchoice == "scissor") {
        win()
    }
    else if (comp == "rock" && userchoice == "paper") {
        win()
    }
    else if (comp == "rock" && userchoice == "scissor") {
        lose()
    }
    else if (comp == "scissor" && userchoice == "rock") {
        win()
    }
    else if (comp == "scissor" && userchoice == "paper") {
        lose()
    }
}

let myscore = 0
let compscore = 0

const win = () => {
    myscore++
    let w = document.querySelector(".pickbtn")
    w.innerText = `You won!${userchoice} beats ${comp}`
    w.style.backgroundColor = "green"
    document.querySelector(".you-no").innerText = `${myscore}`

}

const lose = () => {
    compscore++
    let p = document.querySelector(".pickbtn")
    p.innerText = `You lost!${comp} beats ${userchoice}`
    p.style.backgroundColor = "red"
    document.querySelector(".player-no").innerText = `${compscore}`

}
const draw = () => {

    let w = document.querySelector(".pickbtn")
    w.innerText = "It was Draw"
    w.style.backgroundColor = "black"
    document.querySelector(".player-no").innerText = `${compscore}`

}






