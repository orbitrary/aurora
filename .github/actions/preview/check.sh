#!/usr/bin/env bash
# Run from the Aurora checkout in a fresh CI job.
set -euo pipefail

case "$GRAV_RELEASE" in
  2.2.43) sha=20b08d55e5a7065574d48f77a0a58d9c482e314f13ca5c1ef49631e374f67556 ;;
  2.2.48) sha=f1816004b65bef8d293615c7d1414721b1efc69d5a03121e26e5a02a54c083a0 ;;
  *) echo "Unsupported test release $GRAV_RELEASE" >&2; exit 1 ;;
esac
work=$(mktemp -d "${RUNNER_TEMP:?}/grav-test.XXXXXXXX")
packages="$RUNNER_TEMP/packages"
mkdir "$packages"
grav="$work/grav"
curl --fail --location --silent --show-error --retry 2 \
  "https://getgrav.org/download/core/grav/$GRAV_RELEASE" -o "$work/core.zip"
printf '%s  %s\n' "$sha" "$work/core.zip" | shasum -a 256 -c
unzip -q "$work/core.zip" -d "$work"

npm ci --no-fund --no-audit
npm run vendor
npm run build
npm run check
node tools/tests/exports.cjs
php tools/tests/motion.php
php tools/tests/inline-svg.php
python3 tools/release.py "$packages"
unzip -q "$packages/aurora.zip" -d "$grav/user/themes"
unzip -q "$packages/aurora-demo.zip" -d "$work"

php_sources=(aurora.php src tools/preflight.php tools/preflight)
js_sources=('aurora/admin-next/fields/*.js' 'aurora/js/*.js' 'aurora/tools/**/*.cjs')
themes=(aurora)
if [[ "$CHILD" == true ]]; then
  npm run build:child
  node tools/system/check.cjs --child
  node tools/tests/exports.cjs --child
  php tools/tests/motion.php --child
  python3 tools/release.py --child "$packages"
  unzip -q "$packages/comet.zip" -d "$grav/user/themes"
  php_sources+=(../comet/comet.php ../comet/src)
  js_sources+=('comet/tools/**/*.cjs' comet/tools/atlas/atlas.js)
  themes+=(comet)
fi

# Build a second time from the same revisions and compare the complete delivery.
python3 tools/release.py "$work/recheck"
if [[ "$CHILD" == true ]]; then
  python3 tools/release.py --child "$work/recheck"
fi
diff -qr "$packages" "$work/recheck"

# The stock pages provide a clean preflight target before optional demo integrations.
for theme in "${themes[@]}"; do
  php "$grav/user/themes/aurora/tools/preflight.php" "$grav" "--theme=$theme"
done
mv "$grav/user/pages" "$work/default-pages"
mv "$work/aurora-demo/pages" "$grav/user/pages"
cp "$work/aurora-demo/config/system.yaml" "$grav/user/config/system.yaml"

# All analysers and caches live outside the checkouts.
phpcs --standard=PSR12 --extensions=php "${php_sources[@]}" tools/tests
phpstan analyse --level=8 --no-progress --memory-limit=768M \
  --autoload-file="$grav/vendor/autoload.php" "${php_sources[@]}"
npm install --prefix "$work" --ignore-scripts --no-fund --no-audit eslint@10.17.0 @eslint/js@10.0.1 globals@17.15.1
cat > "$work/eslint.config.mjs" <<'JS'
import js from '@eslint/js'
import globals from 'globals'
export default [
  js.configs.recommended,
  {files:['**/*.cjs'], languageOptions:{globals:globals.node}},
  {files:['**/*.js'], languageOptions:{globals:globals.browser}}
]
JS
(
  cd ..
  "$work/node_modules/.bin/eslint" --config "$work/eslint.config.mjs" "${js_sources[@]}"
)

php tools/tests/plugins.php . "$grav"
for test in discovery versions components metadata preflight reference status; do
  php "tools/tests/$test.php" "$grav"
done
for theme in "${themes[@]}"; do
  args=("$grav")
  if [[ "$theme" != aurora ]]; then args+=(--child); fi
  for test in artwork artwork-picker blueprints presentation publishing navigation courses layouts projects chapter-end; do
    php "tools/tests/$test.php" "${args[@]}"
  done
done
