input.onGesture(Gesture.Shake, function () {
    SCORE += 1
    basic.showNumber(SCORE, 50)
})
let SCORE = 0
