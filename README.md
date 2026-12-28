# Yooper

**Loop any section of a YouTube video at your own speed.**

Yooper is a small practice tool for musicians, dancers, language learners, or anyone trying to learn something one short section at a time. Pick a start and end time, slow it down, and it loops that section until you've got it.

👉 **Try it at [yooper.studio](https://yooper.studio)**

## Features

- 🔁 **Tight loops.** Set start and end times by typing (`90`, `1:30`, `1:02:03.5`) or by pinning the current playback position.
- 🐢 **Any speed YouTube supports.** Slow a passage to 0.25× or speed it up.
- ⏸️ **A pause between loops.** Take up to 2 seconds to get ready for the next pass.
- 🔗 **Every loop is a link.** The address bar always holds the current video, times, speed and pause, so you can bookmark or share a loop.
- ⭐ **Saved Yoops.** Save loops with an optional note (for example, "watch the slide into the 7th fret") and click one to start looping it right away. Saved Yoops stay in your browser's local storage, with no account or server.
- ⌨️ **Keyboard friendly.** Press <kbd>Space</kbd> to play or pause, and <kbd>,</kbd> / <kbd>.</kbd> to step back or forward a frame. Press <kbd>?</kbd> or the help button for a quick guide. Dialogs confirm with <kbd>Enter</kbd> and cancel with <kbd>Esc</kbd>.
- 📱 **Works on phones.** The layout adapts from phone to wide desktop.

The whole app is a single `index.html` with no build step and no dependencies.

## Run it locally

YouTube refuses to play embedded videos on pages opened straight from disk (`file://`), so Yooper comes with a tiny local server.

**Requirements:** [Node.js](https://nodejs.org) 18 or newer. There's nothing to install.

```sh
git clone https://github.com/eagsalazar/yooper.git
cd yooper
npm start
```

Then open <http://localhost:8000>. On macOS it opens in your default browser automatically.

### Options

| Variable  | Default | What it does                                   |
| --------- | ------- | ---------------------------------------------- |
| `PORT`    | `8000`  | Port to serve on                               |
| `NO_OPEN` | unset   | Set to anything to skip opening the browser    |

```sh
PORT=8001 NO_OPEN=1 npm start
```

The server sends `Cache-Control: no-store`, so you can edit `index.html` and refresh to see your changes.

## Contributing

Ideas, bug reports and pull requests are all welcome.

### 💡 Ideas and feature requests

Have an idea that would help your practice? [Open a feature request](https://github.com/eagsalazar/yooper/issues/new?template=feature.yml). Explaining *what you're trying to do* helps more than a specific solution does.

### 🐛 Bug reports

Something not working? [Open a bug report](https://github.com/eagsalazar/yooper/issues/new?template=bug.yml). Please include:

- **The link to the loop**, copied from your address bar. It includes the video, times and speed, so the exact problem can be reproduced.
- **Your browser and device**, for example Safari on an iPhone.

You can also use the **Feedback** link in the app's header.

### 🔧 Pull requests

1. Fork the repo and create a branch.
2. Make your change in `index.html` and test it with `npm start` on both desktop and phone-sized windows.
3. Open a pull request describing what changed and why.

A few guidelines:

- **Keep it simple.** No build step, frameworks or runtime dependencies. Plain HTML, CSS and JavaScript only.
- **Match the existing style.** That means no semicolons and comments that explain *why*, not *what*.
- **Keep it small.** One focused change per pull request is much easier to review. For anything big, open an issue first so we can talk it through.

## License

[MIT](LICENSE), with one added condition: the code may not be used to train, fine-tune or evaluate AI or machine learning models, or be included in datasets for those purposes, without written permission. By contributing, you agree that your contributions are licensed under the same terms.
