let boxes = document.querySelectorAll(".box")
let msg = document.querySelector(".msg-box")
const audio = new Audio('mouse-click-sound-233951.mp3')
let newGame = document.getElementById("reset");
let turnX = true;




document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "reset") {
    newGameFunction();
  }
});

function newGameFunction() {
  boxes.forEach(box => {
    box.innerText = "";
    box.disabled = false;
  });
  msg.classList.add("hide");
  turnX = true;
}





boxes.forEach(element => {
  element.addEventListener("click", () => {
    audio.play()
    if (turnX === true) {
      element.innerText = "X"
      element.disabled = true;
      turnX = false;
    }
    else {
      element.innerText = "O"
      element.disabled = true;
      turnX = true;
    }


    checkWinner();
  })

});
const winningPattern = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left to bottom-right
  [2, 4, 6]
]


const checkWinner = () => {
  for (const pattern of winningPattern) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if (val1 !== "" && val1 === val2 && val2 === val3) {
      msg.classList.remove("hide")
      boxes.forEach(dis => {
        dis.disabled = true;
        
      });
      msg.innerHTML = `<div class="msg-box">
        <h2>Winner is "${val1} "</h2>
        <button id="reset">New Game</button>
    </div>`
      return val1; // Return '✔️' or '❌'
    }
    
  }
  let isDraw = true;
    boxes.forEach(box => {
        if (box.innerText === "") {
            isDraw = false;
        }
    });

    if (isDraw) {
        msg.classList.remove("hide");
        msg.innerHTML = `<div class="msg-box">
            <h2>It's a Draw!</h2>
            <button id="reset">New Game</button>
        </div>`;
    }
  return null; // No winner
};