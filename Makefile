.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1793 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1793 demo
grafico:
	./bin/ara1793 grafico > assets/grafico.svg
serve:
	./bin/ara1793 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1793 grafico > /tmp/ara1793-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1793-grafico-check.svg
	./bin/ara1793 demo > /dev/null
	./bin/ara1793 plan exemplo/exemplo.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
