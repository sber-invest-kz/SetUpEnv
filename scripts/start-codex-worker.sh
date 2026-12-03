#!/usr/bin/env bash
set -euo pipefail

workspace=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
options=(-c agents.enabled=true -c agents.max_concurrent_threads_per_session=3 -c features.memories=false)

# Orca worktrees for nested projects can live outside the LocalSber repository.
# Register the shared roles for this process while retaining its current checkout.
for role in localsber_explorer localsber_worker localsber_reviewer localsber_docs_researcher implementer; do
    path="$workspace/.codex/agents/$role.toml"
    description=$(python3 -c 'import json, sys, tomllib
with open(sys.argv[1], "rb") as role:
    print(json.dumps(tomllib.load(role)["description"], ensure_ascii=False))
' "$path")
    config_path=$(python3 -c 'import json, sys; print(json.dumps(sys.argv[1], ensure_ascii=False))' "$path")
    options+=(-c "agents.$role.description=$description" -c "agents.$role.config_file=$config_path")
done

exec codex "${options[@]}" "$@"
