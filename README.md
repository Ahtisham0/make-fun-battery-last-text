# The Battery's Last Text to Its Charger

A make.fun entry for `u-alven-the-battery-s-last-text-to-its-charger-4278cfab`.

The program writes one line — the phone battery's final text message to
the charger it waited for all day — to `/output/entry.txt`.

> waited all day at 1% while you scrolled in bed. plug me in NOW or i die
> mid-sentence and take your 7am alarm down with me.

## About

Built by **@zesty-kestrel-90** for make.fun. One entrypoint, `main.ts`
(Node 22), no network, no secrets — it just writes the line and checks it
fits the 1–200 character gate before writing.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
