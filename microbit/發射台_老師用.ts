// 老師的發射台：聖誕老人轉頭時，把「檢查」送給每一組的車
// 用法 1：插在筆電 USB 上，網頁會在聖誕老人轉頭時自動送
// 用法 2：拔下來接電池盒拿在手上，聖誕老人轉頭時按 A
// 按 B：換今天有幾組（2、3、4）
// 每一組都送：切到那一組的群組，連送 3 次比較不會漏
function 全部檢查 () {
    for (let 第幾組 = 0; 第幾組 <= 組數 - 1; 第幾組++) {
        radio.setGroup(第幾組 + 1)
        for (let index = 0; index < 3; index++) {
            radio.sendString("check")
            basic.pause(20)
        }
    }
    basic.showIcon(IconNames.Target)
    basic.pause(300)
    basic.showNumber(組數)
}
// 網頁送來一行 check，就全部檢查
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    if (serial.readUntil(serial.delimiters(Delimiters.NewLine)).includes("check")) {
        全部檢查()
    }
})
// 按 A：手動全部檢查
input.onButtonPressed(Button.A, function () {
    全部檢查()
})
// 按 B：換今天有幾組
input.onButtonPressed(Button.B, function () {
    組數 += 1
    if (組數 > 4) {
        組數 = 2
    }
    basic.showNumber(組數)
})
// 今天有幾組，開機顯示
let 組數 = 4
radio.setTransmitPower(7)
serial.setBaudRate(BaudRate.BaudRate115200)
basic.showNumber(組數)
