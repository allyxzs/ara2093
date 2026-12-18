.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara2093 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara2093 demo

grafico:
	./bin/ara2093 grafico > assets/grafico.svg

serve:
	./bin/ara2093 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara2093 grafico > /tmp/ara2093-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2093-grafico-check.svg
	./bin/ara2093 demo > /dev/null
	./bin/ara2093 league exemplo/robos.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
