PORT ?= 8080

.PHONY: site-build site-serve site

site-build:
	rm -rf _site
	mkdir -p _site
	cp -R site/. _site/

site-serve: site-build
	python3 -m http.server $(PORT) --directory _site

site: site-serve
