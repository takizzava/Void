# Android Example

This directory will hold a simple Android project that loads the Rust core
library via JNI.

## Overview

1. Build `confdetect-core` as a shared library (`.so`) for Android targets
   (`arm64-v8a`, `armeabi-v7a`, `x86_64`).
2. Write a small JNI wrapper exposing `Java_com_example_confdetect_check`
   functions that call into the Rust API.
3. In the Android `MainActivity`, include an `EditText` and `Button`.
   When tapped, the text is sent through the JNI bridge to the Rust code;
   if a secret is detected, display an `AlertDialog`.

## Build

Rust build commands:

```sh
cd confdetect-core
rustup target add aarch64-linux-android armv7-linux-androideabi x86_64-linux-android
# Use cargo-ndk or the NDK directly
cargo ndk -t armeabi-v7a -t arm64-v8a -t x86_64 build --release
```

The resulting libraries can be copied into the Android project's
`jniLibs` folders.

> A full Android project is not included in this prototype; the README
> simply outlines the steps.
