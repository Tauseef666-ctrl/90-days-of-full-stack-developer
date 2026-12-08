# Terminal Cheatsheet

The commands you use to navigate a project, inspect processes, and automate small tasks on Linux, macOS, or WSL.

## Navigation

```bash
pwd                     # where am I?
ls -la                  # all files, long format
cd -                    # previous directory
cd ~/git/web            # absolute
cd ../../resources      # relative
```

| Shortcut | Action |
|---|---|
| `Ctrl+R` | reverse-search history |
| `Ctrl+A` / `Ctrl+E` | start / end of line |
| `Ctrl+U` / `Ctrl+K` | delete to start / end |
| `Ctrl+W` | delete previous word |
| `!!` / `!$` | last command / its last argument |
| `Tab` | complete paths and commands |

## Files

```bash
mkdir -p src/components/ui      # nested dirs, no error if present
cp -r src backup/src
mv old.ts new.ts
rm -i draft.md                  # prompt before deleting
ln -s ../../shared/types types  # symlink
```

`rm -rf` has no undo and no trash. Run `pwd` and `ls` in the target directory first.

## Finding things

```bash
rg "useActionState" src            # ripgrep: content search
rg -l "TODO" --glob '!node_modules'
find . -name "*.log" -mtime -7     # modified in the last week
find . -name node_modules -prune -o -name "*.ts" -print
```

## Reading files

```bash
head -n 20 package.json
tail -f logs/app.log          # follow a growing log
less README.md                # q to quit, / to search
jq '.scripts' package.json    # query JSON
```

## Pipes and redirection

```bash
command > out.txt        # stdout to file (truncates)
command >> out.txt       # append
command 2> err.txt       # stderr only
command > out.txt 2>&1   # both streams
command 2>/dev/null      # discard errors
cmd1 | cmd2              # stdout of cmd1 into stdin of cmd2
cmd1 && cmd2             # cmd2 only if cmd1 succeeds
cmd1 || cmd2             # cmd2 only if cmd1 fails
```

```bash
# Top 10 most frequent error lines
rg "ERROR" logs/app.log | sort | uniq -c | sort -rn | head -10
# What is listening on 3000?
lsof -i :3000            # Linux alternative: ss -tulpn | grep 3000
```

## Processes and jobs

```bash
ps aux | rg node          # matching processes
kill -15 <pid>            # graceful SIGTERM
kill -9 <pid>             # force kill (last resort)
pkill -f "next dev"       # kill by command line
jobs                      # background jobs in this shell
bg %1 / fg %1             # resume in background / foreground
Ctrl+Z                    # suspend the foreground job
nohup npm start > app.log 2>&1 &   # survive the shell closing
```

## Permissions

```bash
ls -l deploy.sh           # -rwxr-xr-x  owner group other
chmod +x deploy.sh
chmod 644 notes.md        # rw-r--r--
chmod 755 scripts/        # rwxr-xr-x
chown -R "$USER":"$USER" .   # fix sudo ownership
```

| Number | Meaning |
|---:|---|
| `4` | read |
| `2` | write |
| `1` | execute |
| `644` | owner writes, everyone reads |
| `755` | owner writes/executes, everyone reads/executes |

## Environment

```bash
export DATABASE_URL="postgresql://user:pass@localhost:5432/app"
node --env-file=.env server.js     # Node loads the file itself
```

Never commit `.env`; commit `.env.example` with placeholders.

## SSH and archives

```bash
ssh-keygen -t ed25519 -C "you@example.com"
ssh-copy-id user@host
rsync -avz --delete dist/ user@host:/var/www/app/

tar -czf backup.tar.gz src/        # create
tar -xzf backup.tar.gz -C /tmp/    # extract
df -h                              # free space
du -sh * | sort -h                 # biggest items here
```

## Shell scripting basics

```bash
#!/usr/bin/env bash
set -euo pipefail        # exit on error, unset var, or failed pipe
: "${DATABASE_URL:?DATABASE_URL is required}"

for file in src/*.ts; do
  [ -e "$file" ] && echo "checking $file"   # skip unmatched globs
done
command -v pnpm >/dev/null 2>&1 || { echo "pnpm required" >&2; exit 1; }
```

Always quote variables (`"$file"`) to prevent word splitting and glob expansion.

## Common mistakes

- **`sudo npm install`.** It creates root-owned files and breaks later installs. Fix with `chown -R`, then use nvm/mise for global tools.
- **`rm -rf "$DIR"/` with an empty `DIR`.** Guard scripts with `: "${DIR:?}"` before destructive commands.
- **`>` when you meant `>>`.** It silently truncates the file you were appending to.
- **Unquoted variables.** `$file` containing a space splits into two arguments; `"$file"` does not.
- **Piping a remote script into `bash`.** Download, read, then run it.
- **Long jobs in the foreground.** Use `&`, `nohup`, or `tmux` so closing the terminal does not kill the process.
- **Assuming `lsof` exists everywhere.** Minimal Linux images use `ss -tulpn`; Windows uses `netstat -ano`.

## Interview one-liners

- **What is a shebang?** → The `#!/usr/bin/env bash` first line that selects the interpreter.
- **What does `$?` hold?** → The exit status of the last command: `0` success, non-zero failure.
- **`>` vs `>>`?** → `>` truncates and writes; `>>` appends.
- **Pipe vs redirect?** → A pipe connects stdout to another process's stdin; a redirect connects a stream to a file.
- **Why `set -euo pipefail`?** → Fail fast on errors, undefined variables, and failed pipelines.

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
