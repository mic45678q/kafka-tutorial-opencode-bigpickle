# Kafka Tutorial

A hands-on guide to Apache Kafka with Python examples.

## Usage

Open `index.html` in any browser. No server or build step required.

```bash
# macOS / Linux
open index.html

# or just double-click index.html in your file manager
```

## Project Structure

```
├── index.html              # Landing page
├── assets/
│   ├── css/style.css       # Styles
│   └── js/main.js          # Navigation logic
├── pages/                  # Tutorial pages
│   ├── 01-introduction.html
│   ├── 02-setup.html
│   ├── 03-topics.html
│   ├── 04-producers.html
│   ├── 05-consumers.html
│   └── 06-advanced.html
└── template.html           # Template for new pages
```

## Adding a New Page

1. Copy `template.html` to `pages/XX-your-page.html`
2. Replace `TITLE_HERE`, `SUBTITLE_HERE`, and the content body
3. Set the page number in `buildPageNav('XX')` at the bottom of the file
4. Register the page in `assets/js/main.js` by adding an entry to the `pages` array:

```js
{ num: '07', title: 'Your Title', file: '07-your-page.html', subtitle: 'Short description' }
```

The sidebar and prev/next navigation update automatically.

## Prerequisites

To run the code examples you'll need:

- Python 3.7+
- `pip install confluent-kafka`
- A running Kafka broker (see [Setup](pages/02-setup.html))

## License

MIT
