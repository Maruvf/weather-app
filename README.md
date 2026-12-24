# Weather App（天気アプリ）

HTML / CSS / JavaScript（Vanilla JS）のみで作った、多言語対応の天気アプリです。
A multilingual weather app built with HTML, CSS and vanilla JavaScript.

## 機能 / Features

- 都市名で検索 / Search by city name
- 現在の気温・天気・湿度・風速を表示 / Current temperature, condition, humidity and wind
- 体感温度・気圧・降水量・UV指数・大気質（AQI）を表示
- 7日間予報 / 7-day forecast
- 4言語対応：英語・日本語・ロシア語・ウズベク語 / EN・JP・RU・UZ
- ライト / ダークテーマ切り替え / Light and dark theme

## 使用技術 / Technologies

- HTML
- CSS
- JavaScript（Vanilla JS）
- Open-Meteo API（天気・ジオコーディング・大気質）

## 工夫した点

- フレームワークを使わず、素のJavaScriptでAPI連携と画面更新を実装しました。
- 言語を切り替えると、都市名・国名・曜日もその言語で表示されます。
- 選択した言語と最後に検索した都市を `localStorage` に保存します。

## 使い方 / How to use

`index.html` をブラウザで開き、都市名を入力して検索してください。
Open `index.html` in a browser and search for a city.

## ファイル構成 / Structure

- `index.html` — 画面の構造
- `css/style.css` — デザイン
- `js/app.js` — 天気データの取得と言語切り替え