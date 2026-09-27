# E-tracker

E-tracker is an Android application designed for physical disabilities, with limited hand mobility to have gaze-assisted interaction with their devices. It harnesses the front camera, MediaPipe face landmarks, TensorFlow Lite gaze models, and Android Accessibility APIs to show floating controls, track the user's gaze, snap to clickable targets, and trigger actions after a configurable dwell time.

## Features

- Accessibility-service-based interaction with clickable screen content.
- Floating directional page-turn controls.
- Front-camera gaze tracking with a visible red cursor.
- Gaze calibration flow with saved correction data.
- Configurable overlay opacity, cursor size, cursor opacity, smoothing, dwell time, and target mode.
- English and Traditional Chinese UI resources.

## Quick Start

1. Install Android Studio with Android SDK 34 and JDK 17.
2. Open this repository in Android Studio.
3. Add the required model assets under `AccessibilityTools/src/main/assets/`:
   - `face_landmarker.task`
   - One gaze model: `MobileNetGaze_large.tflite`, `MobileNetGaze_small.tflite`, `MobileNetGaze.tflite`, or `TinyTrackerS.tflite`
4. Build and install the debug APK:

   ```powershell
   .\gradlew.bat :AccessibilityTools:assembleDebug
   ```

   On macOS/Linux:

   ```sh
   ./gradlew :AccessibilityTools:assembleDebug
   ```

5. Install the APK from `AccessibilityTools/build/outputs/apk/debug/`.
6. On the device, grant camera permission, overlay permission, and enable the `E-tracker` accessibility service.
7. Open the app, run gaze calibration, then enable the page-turn/gaze overlay feature.

## User Guide

1. Launch `E-tracker`.
2. Tap `Go to Accessibility`, select `E-tracker`, and enable the service.
3. Tap `Go to App Details` if Android requires additional app-level permissions.
4. Tap `Calibrate Gaze` and follow the red dot through the calibration sequence.
5. Tap the page-turn button to show floating controls and start gaze tracking.
6. Use `Settings` to tune:
   - Floating window opacity.
   - Gaze confirmation/dwell time.
   - Red cursor size and opacity.
   - Cursor smoothing.
   - Whether gaze snapping targets only this app's floating windows or all clickable screen items.
7. Use the language button to switch between English and Traditional Chinese.

## Project Contents

- `AccessibilityTools/src/main/java/` - Android Java source for activities, accessibility service, floating windows, permissions, utilities, and custom views.
- `AccessibilityTools/src/main/kotlin/` - Kotlin gaze engine and calibration data manager.
- `AccessibilityTools/src/main/res/` - layouts, drawables, XML service configuration, themes, and localized strings.
- `AccessibilityTools/src/main/AndroidManifest.xml` - permissions, app metadata, activities, and accessibility service declaration.
- `build.gradle`, `settings.gradle`, `gradle/`, `gradlew`, `gradlew.bat` - Gradle build configuration and wrapper.

No CAD files or BOM are required for this software-only Android project. If hardware mounts, camera fixtures, or other physical accessories are added later, place CAD/BOM files in a documented folder and update this README.

## Required Assets and Datasets

The code expects runtime model files in `AccessibilityTools/src/main/assets/`, but this repository currently does not include those assets.

- `face_landmarker.task` is required by MediaPipe Face Landmarker.
- A gaze model is required by TensorFlow Lite. The app checks for `MobileNetGaze_large.tflite`, `MobileNetGaze_small.tflite`, `MobileNetGaze.tflite`, then falls back to `TinyTrackerS.tflite`.
- Calibration data is generated on device and stored in the app's external files area under `calibration/`. It may include CSV samples and eye-crop images from the user's camera. This generated data is not bundled with the source tree.

Document the origin, license, and model card for any `.task` or `.tflite` files before distributing a build.

## Installation Notes

- Minimum SDK: Android 7.0 / API 24.
- Target SDK: API 34.
- Java/Kotlin target: JVM 17.
- Required device capabilities:
  - Front camera recommended.
  - Accessibility service support.
  - Overlay/floating-window permission support.
- Required Android permissions:
  - `CAMERA`
  - `SYSTEM_ALERT_WINDOW`
  - `POST_NOTIFICATIONS`
  - `VIBRATE`
  - Accessibility service binding through Android settings.

Gaze tracking quality depends on lighting, face position, camera quality, and calibration. The app displays tracking states such as no face, face off-center, move closer, and low light.

## Build Configuration

The app module is `:AccessibilityTools`.

Key dependencies:

- Android Gradle Plugin `8.6.0`
- Kotlin Android plugin `1.9.24`
- AndroidX AppCompat `1.7.0`
- Material Components `1.10.0`
- MediaPipe Tasks Vision `0.10.21`
- CameraX `1.3.0`
- TensorFlow Lite `2.14.0`

## Licences and Credits

Project-level license: no project license file is currently included. Add a `LICENSE` file before public release or redistribution.

Third-party dependencies used by the app:

- Android Open Source Project / AndroidX / CameraX - Android libraries, generally Apache License 2.0.
- Google Material Components for Android - Apache License 2.0.
- Google MediaPipe Tasks Vision - Apache License 2.0.
- TensorFlow Lite - Apache License 2.0.
- Kotlin and Android Gradle Plugin tooling - follow JetBrains and Google licensing terms.
- Gradle wrapper and Gradle distribution - follow Gradle's published license terms.

Third-party model assets and datasets:

- `face_landmarker.task` and any `.tflite` gaze models are not included here. If added, list their source, authors, model card, dataset credits, and license terms in this section.
- No third-party datasets are bundled in the current repository.

## Privacy Notes

The app uses the front camera for gaze estimation. Calibration can save camera-derived samples and eye-crop images locally in app-specific storage. Review this behavior before distributing the app, and add an in-app privacy notice if this prototype is used outside local development.
