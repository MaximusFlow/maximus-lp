#!/usr/bin/env bash
# Points the production branch at one image: copies deploy/production there with the image written in, and commits only when something changed.
# Doco-CD on the server watches that branch. CI never reaches the server.
# Usage: PRODUCTION_DEPLOY_KEY=<private key> deploy/promote.sh ghcr.io/maximusflow/maximus-lp@sha256:<digest> "<commit message>"
set -euo pipefail

image="$1"
message="$2"
repository="MaximusFlow/maximus-lp"
template="$(cd "$(dirname "$0")/production" && pwd)"

if [[ ! "$image" =~ ^ghcr\.io/maximusflow/maximus-lp@sha256:[0-9a-f]{64}$ ]]; then
  echo "Not an image of this landing page by digest: $image" >&2
  exit 1
fi

keys="$(mktemp -d)"
trap 'rm -rf "$keys"' EXIT
printf '%s\n' "$PRODUCTION_DEPLOY_KEY" > "$keys/key"
chmod 600 "$keys/key"
# GitHub's published host key (docs.github.com, "GitHub's SSH key fingerprints"). Written here so the run asks nothing of the API.
echo 'github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl' > "$keys/known_hosts"
export GIT_SSH_COMMAND="ssh -i $keys/key -o IdentitiesOnly=yes -o UserKnownHostsFile=$keys/known_hosts -o StrictHostKeyChecking=yes"

work="$(mktemp -d)"
cd "$work"
git init -q
git remote add origin "git@github.com:$repository.git"
if git ls-remote --exit-code --heads origin production > /dev/null; then
  git fetch -q --depth 1 origin production
  git checkout -q -B production FETCH_HEAD
else
  # First run: the branch starts with no history and none of the page's source.
  git checkout -q --orphan production
fi

find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R "$template/." .
sed -i "s|__IMAGE__|$image|" deploy/compose.yml
git add -A

if git diff --cached --quiet; then
  echo "production is already on $image"
  exit 0
fi
git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit -qm "$message"
git push -q origin production
echo "production now on $image"
