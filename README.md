# way-edges.github.io

The content comes from [`doc/`](https://github.com/way-edges/way-edges/tree/master/doc) of the main repo; edit it there.
Only the "What is this" page lives here, in `content/description.md`.

- `/` is the latest release, `/master/` is the master branch
- `content/nav.json` defines the sidebar: titles, URLs and which file each page comes from. Add new pages there.
- The site is rebuilt daily, on push to `main`, or by running the workflow manually

## Develop

```shell
bun i
node content/sync.mjs <way-edges checkout> origin/master   # fills data/
bun dev
```

`./build.sh <way-edges checkout> <release tag>` builds the whole site into `out/`.

## TODO
- add gif/video showcase
