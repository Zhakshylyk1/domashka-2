// Homework 1- проверка gmail через регулярное выражение

var gmailInput = document.getElementById('gmail_input');
var gmailButton = document.getElementById('gmail_button');
var gmailResult = document.getElementById('gmail_result');

gmailButton.onclick = function () {
    var email = gmailInput.value;
    var regex = /^[a-zA-Z0-9._-]+@gmail\.com$/;

    if (regex.test(email)) {
        gmailResult.innerHTML = 'Почта верная';
        gmailResult.style.color = 'green';
    } else {
        gmailResult.innerHTML = 'Почта неверная';
        gmailResult.style.color = 'red';
    }
};

// Homework 1 - блок двигается по всему периметру родительского блока

var parentBlock = document.querySelector('.parent_block');
var childBlock = document.querySelector('.child_block');

var posX = 0;
var posY = 0;
var step = 5;
var direction = 'right';

function moveBlock() {
    var maxX = parentBlock.offsetWidth - childBlock.offsetWidth;
    var maxY = parentBlock.offsetHeight - childBlock.offsetHeight;

    if (direction === 'right') {
        posX = posX + step;
        if (posX >= maxX) {
            posX = maxX;
            direction = 'down';
        }
    } else if (direction === 'down') {
        posY = posY + step;
        if (posY >= maxY) {
            posY = maxY;
            direction = 'left';
        }
    } else if (direction === 'left') {
        posX = posX - step;
        if (posX <= 0) {
            posX = 0;
            direction = 'up';
        }
    } else if (direction === 'up') {
        posY = posY - step;
        if (posY <= 0) {
            posY = 0;
            direction = 'right';
        }
    }

    childBlock.style.left = posX + 'px';
    childBlock.style.top = posY + 'px';

    setTimeout(function () {
        moveBlock();
    }, 30);
}

moveBlock();
// Homework 2- секундомер (requestAnimationFrame + рекурсия)

var seconds = 0;
var isRunning = false;
var lastTimestamp = 0;
var animationId;

var secondsBlock = document.getElementById('seconds');
var startButton = document.getElementById('start');
var stopButton = document.getElementById('stop');
var resetButton = document.getElementById('reset');

function updateTimer(timestamp) {
    if (!lastTimestamp) {
        lastTimestamp = timestamp;
    }

    var delta = timestamp - lastTimestamp;

    if (delta >= 1000) {
        seconds = seconds + 1;
        secondsBlock.innerHTML = seconds;
        lastTimestamp = timestamp;
    }

    if (isRunning) {
        animationId = requestAnimationFrame(updateTimer);
    }
}

startButton.onclick = function () {
    if (isRunning) {
        return;
    }
    isRunning = true;
    lastTimestamp = 0;
    animationId = requestAnimationFrame(updateTimer);
};

stopButton.onclick = function () {
    isRunning = false;
    cancelAnimationFrame(animationId);
};

resetButton.onclick = function () {
    isRunning = false;
    cancelAnimationFrame(animationId);
    seconds = 0;
    secondsBlock.innerHTML = seconds;
};
// Homework 3 - промис с двумя .then (успех/провал для каждого)

var promise1 = new Promise(function (resolve, reject) {
    var random1 = Math.random();

    if (random1 > 0.5) {
        resolve('Первый промис выполнен успешно');
    } else {
        reject('Первый промис провалился');
    }
});

promise1.then(function (result) {
    console.log(result);

    var promise2 = new Promise(function (resolve, reject) {
        var random2 = Math.random();

        if (random2 > 0.5) {
            resolve('Второй промис выполнен успешно');
        } else {
            reject('Второй промис провалился');
        }
    });

    promise2.then(function (result2) {
        console.log(result2);
    }, function (error2) {
        console.log(error2);
    });

}, function (error) {
    console.log(error);
});