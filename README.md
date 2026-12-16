<p align="center"><img src="docs/readme-banner.svg" alt="Stemit Studio waveform banner" width="100%"></p>

# Stemit Studio PWA

A mobile-first, installable browser audio workspace. Choose a track, explore its stereo centre and side as two independent mono layers, adjust each layer, and export a mix or individual WAVs. Audio stays in the browser: no account or upload is required.

## Working features

- Installable PWA with offline app-shell caching.
- Import local audio or drag and drop.
- Extract stereo centre/side into two independent mono layers.
- Adjust volume and pan per layer; mute or solo; preview the mix.
- Export the mix and each extracted layer as WAV.

## Separation status — read before trying

**The enabled mode is stereo centre/side extraction.** It can help explore a stereo mix but is not AI source separation and cannot reliably isolate vocals, drums, bass, guitar, or piano. Four-stem and six-stem modes shown in the interface are planned, disabled capabilities until a compatible, license-reviewed model and browser inference pipeline are integrated and tested on real Android devices.

The ONNX adapter is an integration seam, not a shipped separator: it is not connected to the studio UI, and no real model or bundled ONNX Runtime Web package is included. It currently handles fixed-shape, batch-1 mono waveform models and validates manifests, tensor names, sample rates, outputs, and session cleanup. Resampling, chunking, overlap reconstruction, spectrogram preprocessing, dynamic shapes, and long-track memory management are not implemented. See [the engine contract](docs/ENGINE_CONTRACT.md) before evaluating a model.

## Run locally

Serve this folder from localhost or deploy it to GitHub Pages, Netlify, or another static host. Opening the page directly as a `file:` URL may prevent PWA features.

## Engine tests

Node.js 20 or newer is required. Install no dependencies; run `npm test`. Tests use a mocked ONNX Runtime session to validate the adapter contract and resource lifecycle. They do not claim real model quality or performance.

## Privacy

Audio is decoded and processed in the browser. The app does not upload the selected track to a server.

## Project

Stemit is independent product work by [Kastine Augak](https://augak.github.io/kastineaugak.github.io/).
