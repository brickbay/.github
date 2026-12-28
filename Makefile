PORT ?= 8080

.PHONY: site-deps site-build site-serve site

site-deps:
	cd ../bricks-js && npm install --no-audit --no-fund && npm run build
	cd ../bricks-html && npm install --no-audit --no-fund && npm run build

site-build:
	node scripts/build-site.mjs

site-serve: site-build
	python3 -m http.server $(PORT) --directory _site

site: site-serve
