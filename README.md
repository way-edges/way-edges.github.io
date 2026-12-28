# way-edges.github.io

Builds <https://way-edges.github.io> with [mdBook](https://rust-lang.github.io/mdBook/).

The content lives in [`doc/`](https://github.com/way-edges/way-edges/tree/master/doc) of the main repo; edit it there.

- `/` is the latest release
- `/master/` is the master branch

The site is rebuilt daily, on push to this repo, or by running the workflow manually.

`fallback/` supplies `README.md` and `SUMMARY.md` for releases whose `doc/` doesn't have them yet (1.3.0 and older).

## Build locally

```shell
git clone https://github.com/way-edges/way-edges.git /tmp/way-edges
./build.sh /tmp/way-edges <release tag>   # output in ./out
```
