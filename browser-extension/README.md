# ConfDetect Browser Extension

Это минимальное, но рабочее расширение для браузера, которое использует
ядро ConfDetect (Rust + WebAssembly), чтобы проверять строки на наличие
секретов прямо в popup-окне.

## Структура

- `manifest.json` – манифест расширения (Manifest V3)
- `popup.html` – разметка всплывающего окна
- `popup.css` – стили popup-а
- `popup.js` – логика инициализации wasm и проверки строк
- `conf-rules.json` – тот же набор правил, что и у основного проекта
- `pkg/` – сюда попадает сборка WebAssembly из `confdetect-wasm`

## Сборка wasm для расширения

1. Установите `wasm-pack`, если его ещё нет:

```powershell
cargo install wasm-pack
```

2. Соберите WebAssembly-обёртку специально для расширения:

```powershell
cd ..\confdetect-wasm
wasm-pack build --target web --out-dir ../browser-extension/pkg
```

В папке `browser-extension/pkg` появятся файлы `confdetect_wasm.js` и
`confdetect_wasm_bg.wasm`. `popup.js` импортирует именно
`./pkg/confdetect_wasm.js`.

## Установка расширения в Chrome / Edge

1. Откройте `chrome://extensions` (или `edge://extensions`).
2. Включите «Режим разработчика».
3. Нажмите «Загрузить распакованное расширение».
4. Выберите папку `browser-extension` из корня репозитория.

Если сборка wasm прошла успешно, расширение загрузится без ошибок.

## Как пользоваться

1. Нажмите на иконку ConfDetect в панели расширений.
2. Дождитесь текста «Готово к проверке.» внизу popup-а.
3. Вставьте строку (пароль, токен, номер карты и т.п.) в поле ввода.
4. Нажмите «Проверить».

Если строка выглядит как секрет (по правилам `conf-rules.json`), вы
увидите жёлтое предупреждение. Если нет — зелёное сообщение о том, что
секретов не обнаружено.

