# ESPTest

A React Native app built with Expo Router.

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

### Run on iOS

```bash
npm run ios
```

### Run on Android

```bash
npm run android
```

## Building for TestFlight

### Prerequisites

1. Install EAS CLI globally:
```bash
npm install -g eas-cli
```

2. Login to your Expo account:
```bash
eas login
```

3. Configure your project:
```bash
eas build:configure
```

### Build for iOS (TestFlight)

1. Update `eas.json` with your Apple Developer credentials
2. Run the build command:
```bash
eas build --platform ios --profile production
```

3. Submit to TestFlight:
```bash
eas submit --platform ios --profile production
```

## Project Structure

```
app/
  _layout.tsx    # Root layout component
  index.tsx      # Home screen (displays "test")
assets/
  fonts/         # Custom fonts
  images/        # Images and icons
```
