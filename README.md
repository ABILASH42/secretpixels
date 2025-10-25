# Steganography Studio 🔐

A modern web application for hiding secret messages within images using steganography. Built with Next.js and TypeScript.

## What is Steganography?

Steganography is the practice of concealing messages or information within other non-secret data. In this case, we hide text messages within image files by subtly modifying the least significant bits of pixel data – changes that are imperceptible to the human eye.

## Features

- 🖼️ **Image Encoding**: Hide text messages within any image
- 🔍 **Message Decoding**: Extract hidden messages from encoded images
- 💫 **Modern UI**: Clean, responsive interface with subtle animations
- 🔒 **Client-side Only**: All processing happens in your browser for privacy
- 📱 **Mobile-friendly**: Works great on all devices

## How It Works

1. **Encoding**

   - The app converts your secret message into binary
   - Each bit of the message is stored in the least significant bit of image pixels
   - The result is a visually identical image that contains your hidden message

2. **Decoding**
   - The app reads the least significant bits from the image pixels
   - These bits are converted back into text
   - The hidden message is revealed without damaging the image

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Hiding a Message

1. Click the "Encode" tab
2. Click "Choose image" to upload your carrier image
3. Type your secret message in the text area
4. Click "Encode" and wait for processing
5. Download the encoded image using the "Download" button

### Revealing a Message

1. Click the "Decode" tab
2. Click "Choose image" to upload an encoded image
3. Click "Decode" to reveal the hidden message
4. The secret message will appear below

## Technical Details

- Built with Next.js 16 and React 19
- Uses TypeScript for type safety
- Implements LSB (Least Significant Bit) steganography
- Processes images using HTML5 Canvas
- Styled with Tailwind CSS and custom utilities

## Privacy & Security

- All processing happens client-side in your browser
- No images or messages are ever uploaded to any server
- The app works offline once loaded
- Use HTTPS for secure access to the web app

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


## Acknowledgments

- Built with Next.js and TypeScript
- UI components inspired by modern design principles
- Uses the LSB steganography technique for message hiding
