let boxes = document.querySelectorAll(".box");
let resetbtn = document.getElementById("resetbtn");
let show = document.querySelector(".show");
let newbtn = document.getElementById("newbtn");
let turn0 = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn0) {
      box.innerText = "X";
      turn0 = false;
      box.style.color = "red";
    } else {
      box.innerText = "0";
      turn0 = true;
      box.style.color = "green";
    }
    box.disabled = true;
    checkwinner();
  });
});
const checkwinner = () => {
  for (pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    let player1 = "X";
    let player2 = "0";
    if ((pos1 != "") & (pos2 != "") & (pos3 != "")) {
      if (pos1 == pos2 && pos2 == pos3) {
        show.classList.remove("hide");
        if (pos1 == player1) {
          show.innerText = `congratulation Player 1(X) is Winner`;
          console.log(`Congratulation Player 1(X) is Winner`);
          // boxes.disabled = true;
          boxes.forEach((b) => {
            b.disabled = true;
            return;
          });
        }
        if (pos1 == player2) {
          show.innerText = `Congratulation  Player 2(0) is Winner`;
          // console.log(`congratulation Player 2(0) is Winner`);
          // boxes.disabled = true;
          boxes.forEach((b) => {
            b.disabled = true;
          });
          // return;
        } else {
          show.innerText = "DRAW";
        }
      }
    }
  }
};
resetbtn.addEventListener("click", () => {
  boxes.forEach((b) => {
    b.innerText = "";
    b.disabled = false;
    show.classList.add("hide");
  });
});

newbtn.addEventListener("click", () => {
  boxes.forEach((b) => {
    b.innerText = "";
    b.disabled = false;
    show.classList.add("hide");
  });
});
