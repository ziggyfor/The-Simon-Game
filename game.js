var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started = false;
var level = 0;

function nextSequence() {
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  $("#" + randomChosenColour)
    .fadeOut(100)
    .fadeIn(100);

  playSound(randomChosenColour);
  level++;
  $("#level-title").html("Level " + level);
}

$("div.btn").click(function () {
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);
  playSound(userChosenColour);
  animatePress(userChosenColour);
  checkAnswer(userClickedPattern.length - 1);
});

function playSound(name) {
  switch (name) {
    case "green":
      var audio = new Audio("./sounds/" + name + ".mp3");
      audio.play();
      break;
    case "red":
      var audio = new Audio("./sounds/" + name + ".mp3");
      audio.play();
      break;
    case "yellow":
      var audio = new Audio("./sounds/" + name + ".mp3");
      audio.play();
      break;
    case "blue":
      var audio = new Audio("./sounds/" + name + ".mp3");
      audio.play();
      break;
    default:
      console.log("Hello");
  }
}

function animatePress(currentColour) {
  $("div#" + currentColour).addClass("pressed");
  setTimeout(function () {
    $("div#" + currentColour).removeClass("pressed");
  }, 100);
}

$(document).on("keydown", function () {
  if (!started) {
    nextSequence();
    started = true;
  }
});

function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    if (gamePattern.length === userClickedPattern.length) {
      setTimeout(function () {
        nextSequence();
        userClickedPattern = [];
      }, 1000);
    }
  } else {
    var audio = new Audio("./sounds/wrong.mp3");
    audio.play();
    $("body").addClass("game-over");
    $("#level-title").html("Game Over, Press Any Key to Restart");
    setTimeout(function () {
      $("body").removeClass("game-over");
    }, 200);
    startOver();
  }
}

function startOver() {
  level = 0;
  userClickedPattern = [];
  gamePattern = [];
  started = false;
}
