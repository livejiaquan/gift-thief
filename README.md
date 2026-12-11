# 聖誕禮物大盜

核果資訊學苑高雄校 Micro:bit 小車班的課堂遊戲網頁。投影在教室前面當聖誕老人：唱歌時大家去偷禮物，叮叮叮之後聖誕老人轉頭，還在動或停在禮物堆上的車，禮物會被沒收。

網址：https://livejiaquan.github.io/gift-thief/

## 怎麼用

1. 用 Chrome 開網址（要 Chrome 或 Edge，才有 Web Serial）。
2. 把燒好發射台程式的 micro:bit 插在電腦 USB，按「連接發射台」選它。
3. 空白鍵開始／暫停，K 手動送一次檢查。

聖誕老人轉頭 0.5 秒後，網頁會從序列埠送 `check`，發射台輪流切到每一組的廣播群組送出。網頁連不上時，把發射台拔下來接電池，聖誕老人轉頭時按 A。

## 發射台程式

`microbit/發射台_老師用.ts`，MakeCode 分享連結：https://makecode.microbit.org/_fjYgs3D44ar8

按 B 換今天有幾組（2、3、4）。
