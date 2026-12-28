# Checks

- Python: run with Hermes's own Python and `--basetemp` outside the Hermes home, else the Kanban tests are skipped.
- Browser: `node tests/ui/<script>.mjs`. `TOWER_PLAYWRIGHT=0` keeps the browser on this machine.
- Real volumes without touching a live install: build a throwaway home in `$TMPDIR` with symlinks to `state.db`, `kanban.db`, `kanban/` and `projects.db` (read-only for the plugin) and a **copy** of each `events.db` made with SQLite's backup (the plugin writes to it). Point `--home` at it (`dashboard/hm_quota.py`), then feed the JSON to the page through `makePage({server:{quota, edit}})`. Those captures hold real figures: never commit them.
