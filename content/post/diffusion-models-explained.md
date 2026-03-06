---
title: "Diffusion Models: The Algorithm Behind the Image Revolution"
excerpt: "Stable Diffusion, Midjourney, DALL-E — they all use the same core mathematical trick. Understanding diffusion models means understanding what's actually happening when an AI 'imagines' something."
category: AI
date: 2024-03-04T09:00:00.000Z
readingTime: 7
author: Yara Singh
coverGradient: "linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 40%, #0d1f3c 100%)"
---

## The Backwards Destructor

The elegance of diffusion models is that they learn by learning to destroy, then play the process backwards.

Here's the setup: take a photograph. Add a small amount of Gaussian noise — random static. Add a little more. Keep adding until the image is pure noise: total static with no recognizable structure. This forward process (image → noise) is straightforward mathematics. You can describe it exactly.

The model's job is to learn the reverse process: given a noisy image, predict what it would look like with a little less noise. Given total static, hallucinate an image.

If the model learns this well, you can generate images from nothing but random noise — iteratively removing "noise" to reveal an image that was never there.

## Why This Works

The forward process (image → noise) has a nice mathematical property: it can be computed in a single step for any "time" in the process. You don't have to apply noise iteratively; you can ask "what does this image look like after 500 steps of noising?" and compute it directly.

This matters for training. During training, you take an image, pick a random "time," compute exactly what the noisy image looks like at that time, then ask the model: "predict the noise that was added." The model learns, across millions of training examples, to be a noise predictor.

Crucially, the model is not learning individual images. It's learning the statistical structure of all images — what patterns of pixels are plausible, what combinations of features make sense, what rules govern how light falls and how textures relate.

## The Architecture

The model doing the heavy lifting is typically a U-Net — an architecture with a compressive "encoder" that reduces images to a compressed representation, and an expanding "decoder" that reconstructs them. Skip connections between encoder and decoder layers allow detail from early processing to bypass the compression bottleneck.

More recently, Transformers have entered the picture. Models like DiT (Diffusion Transformer) replace the convolutional U-Net with transformer blocks, allowing better modeling of long-range relationships in images.

Both architectures are conditioned on text using CLIP embeddings — a separate model that maps text and images into the same representational space. When you tell the model "a cat wearing a space helmet," it encodes that text into a vector that guides the denoising toward relevant imagery.

## Latent Diffusion

The computational cost of running diffusion in pixel space is high — a 512x512 image has 786,432 pixel values, and you need to run the denoiser 50-100 times to generate one image.

The key innovation in Stable Diffusion (and similar models) is working in "latent" space. A separate Variational Autoencoder compresses images by a factor of 8 — a 512x512 image becomes a 64x64 latent representation. The diffusion happens in this compressed space, then the VAE decoder expands it back to full resolution.

This reduces computational cost dramatically while preserving quality, because most of an image's structure exists at the semantic level (shapes, objects, relationships) rather than the pixel level (exact intensity values).

## What the Model "Knows"

Diffusion models trained on billions of images have learned something remarkable: the structure of visual culture.

They know that windows have rectangular shapes. That shadows fall away from light sources. That clouds have certain textures. That human faces have particular proportions. That "cyberpunk" implies neon, rain, grime, and certain color palettes. That "impressionist" implies loose brushwork and particular color relationships.

This structural knowledge isn't stored as facts. It's encoded in the weights — the billions of parameters that define how the denoising function works. The model can produce a plausible image of anything that has enough training examples to have learned a recognizable pattern.

This is why diffusion models fail with text: text in images is underrepresented in training data and has a rule-based structure that doesn't learn well from diffusion alone. It's also why they struggle with counting and precise spatial relationships — these require symbolic reasoning the models don't have.

## The Rapid Trajectory

In November 2022, DALL-E 2 produced impressive but clearly AI-looking images. By late 2023, Midjourney v6 was producing images that fooled significant fractions of human observers in controlled tests. By 2024, video generation had crossed similar thresholds.

The trajectory is vertiginous. We went from "AI can't draw hands" to "AI can generate photorealistic video" in approximately 24 months.

The underlying mathematics isn't magic. It's statistics — learning to model the distribution of visual data so well that sampling from that distribution produces convincing images. But the emergent result looks a lot like imagination.

Whether it is imagination — whether there's something it's like to be these models "seeing" an image being formed — is a question for another dispatch.
