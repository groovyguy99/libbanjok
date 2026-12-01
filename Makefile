# Native runtime convenience targets; generated assets remain intact on clean.
CMAKE ?= cmake
CTEST ?= ctest
BUILD_DIR ?= build-cmake
CMAKE_FLAGS ?= -DCMAKE_BUILD_TYPE=Release
.PHONY: all configure test clean
all: configure
	$(CMAKE) --build $(BUILD_DIR) --parallel
configure:
	$(CMAKE) -S . -B $(BUILD_DIR) $(CMAKE_FLAGS)
test: all
	$(CTEST) --test-dir $(BUILD_DIR) --output-on-failure
clean:
	$(CMAKE) --build $(BUILD_DIR) --target clean
