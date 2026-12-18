# Survey Campaign Builder

A simplified survey campaign builder. Configure a survey from the **Content** and **Styling** tabs and watch a **live mobile preview** update on every change. There is no Save button and no refresh.

**Live demo:** (https://survey-compaign-builder-xxaj.vercel.app/)

## Features

- **Content tab**
  - Introduction page: set the number of survey pages. Question sections are created or removed automatically, and existing answers are kept.
  - Question pages: title, subtitle, dynamic options (add, delete, minimum 2, no upper limit), additional-comments toggle, mock conditional logic ("if answer is X, go to Y"), and submit button text.
  - Thank You page (optional toggle): media upload (PNG, JPG, JPEG, GIF, Lottie `.json`), title, subtitle, CTA text, and a redirect dropdown (close, restart, open URL).
- **Styling tab**: appearance (colors, four corner radii, delay, backdrop), title and subtitle, option list (radio, checkbox, filled, alternative layouts, height, spacing, radius), selected, unselected and comment box styling, CTA button, cross button (5 presets, custom icon upload), and the full Thank You page (title, subtitle, image, button).
- **Live preview**: interactive phone mockup. Pick options, submit, follow logic rules, reach the Thank You page, and use the **Replay** button to see the display delay.
- Settings persist in `localStorage`, and **Reset** restores the defaults.

## Tech stack

React 18, JavaScript (JSX), Vite 5, plain CSS, `lottie-react` for Lottie playback.

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Folder structure

```
src/
├── main.jsx                  # entry, wraps the app in StoreProvider
├── App.jsx                   # layout: tabs on the left, preview on the right
├── store.jsx                 # single source of truth (context + path-based setters)
├── index.css
├── data/defaults.js          # default content and style, question factory
├── utils/
│   ├── path.js               # immutable getPath / setPath
│   └── css.js                # style objects -> inline CSS
└── components/
    ├── ui/
    │   ├── fields.jsx        # reusable inputs bound to a store path
    │   └── controls.jsx      # TextStyle / BoxState / Button control groups
    ├── content/              # Intro, QuestionCard, OptionsEditor, LogicEditor, ThankYouContent
    ├── styling/              # StylingPanel, CrossControls
    └── preview/              # PhonePreview, OptionItem, CrossIcon
```

## How it works

All state lives in one object, `{ content, style }`, held in a React context. Every input is a small reusable field bound to a dotted path such as `style.title.margin.top`, and the preview reads the same state, so any edit re-renders it instantly. The same `TextStyleControls`, `BoxStateControls` and `ButtonControls` groups are reused for the title, subtitle, option states, comment box, CTA and Thank You button.

## Deployment

Import the repo into Vercel or Netlify. The framework is detected as Vite, the build command is `npm run build`, and the output directory is `dist`.

**Deployment link:** https://survey-compaign-builder-xxaj.vercel.app/
