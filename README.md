# ChatGPT Export to Markdown

Convert a ChatGPT conversations.json export to readable Markdown without uploading your chats.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Convert to Markdown** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Use the extracted conversations.json file. The converter follows each conversation’s selected branch, exports user and assistant text, and skips non-text attachments. The converter targets exports with current_node and mapping fields.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

## License

MIT. See [LICENSE](LICENSE).
