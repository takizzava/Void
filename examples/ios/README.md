# iOS Example

This folder will contain an Xcode project demonstrating the use of the
`confdetect-core` library from Swift via a C ABI.

## Overview

1. Build `confdetect-core` as a static library for the appropriate iOS
   architectures (arm64, x86_64 for simulator).
2. Use `cbindgen` to generate a C header exposing `is_confidential` and
   `detect_type` functions.
3. Create a simple SwiftUI or UIKit app with a `UITextField` and a button.
   When the user taps "Check", pass the string to the Rust library and
   display the result. If a secret is detected, show a native alert
   prompting the user to confirm before proceeding.

## Build

```sh
# from repo root
cd confdetect-core
# example cargo command, user needs Rust + cargo with target
cargo build --release --target aarch64-apple-ios
cargo build --release --target x86_64-apple-ios
# generate header
cbindgen --config ../cbindgen.toml --crate confdetect-core --output ../examples/ios/confdetect.h
```

The iOS project will link against the produced static library and include
`confdetect.h`.

> Note: full project files are omitted in this prototype, but the
> README documents the intended flow.
