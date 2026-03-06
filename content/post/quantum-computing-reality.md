---
title: "Quantum Supremacy Was a Marketing Term. Here's What Quantum Computers Actually Do."
excerpt: "Google claimed quantum supremacy in 2019. IBM disputed it immediately. Both sides are still technically correct. Beneath the PR war lies a genuinely fascinating, genuinely weird, and genuinely useful technology — just not the one the headlines promised."
category: Quantum
date: 2024-02-12T09:00:00.000Z
readingTime: 11
author: Aleksei Volkov
coverGradient: "linear-gradient(135deg, #0a0a0a 0%, #141414 50%, #0a0a0a 100%)"
---

## The Race That Wasn't

In October 2019, Google published a paper in *Nature* claiming its quantum processor, Sycamore, had performed a specific calculation in 200 seconds that would take the world's best classical supercomputer 10,000 years.

IBM responded within 24 hours, arguing that their classical supercomputer — Summit at Oak Ridge National Laboratory — could actually solve the same problem in 2.5 days with the right algorithm, not 10,000 years.

Both claims contain truth. Both contain strategic exaggeration. The actual gap between Sycamore and Summit was real and significant — but the specific numbers were carefully chosen to maximize the appearance of advantage.

This episode encapsulates the current state of quantum computing: genuine breakthroughs, massive exaggeration, and a technology that's simultaneously less impressive than advertised and more interesting than most people realize.

## What a Qubit Actually Does

Classical computers work in bits: discrete units that are either 0 or 1. Quantum computers work in qubits: units that exploit quantum mechanical superposition to exist in combinations of 0 and 1 simultaneously.

This is real. It is not metaphor. A qubit is physically in multiple states at once — an electron can spin up and down simultaneously, a photon can be horizontally and vertically polarized simultaneously, a superconducting circuit can carry current in two directions simultaneously.

When you have multiple qubits, the combinations are multiplicative. Two qubits can represent four states simultaneously. Three qubits, eight states. Fifty qubits, over a quadrillion states.

The trick is extracting information from this superposition. When you measure a qubit, it collapses to a definite value — 0 or 1 — destroying the quantum information. Quantum algorithms are structured to make the right answers "interfere constructively" and wrong answers "interfere destructively" before measurement, so measurement yields correct results with high probability.

## The Noise Problem

Here's what the press releases don't emphasize: quantum computers are extraordinarily fragile.

Quantum states are disturbed by the slightest environmental interaction — a stray photon, a vibration, thermal noise. This "decoherence" collapses quantum superpositions before computation completes. Current quantum hardware operates at near absolute zero (0.015 Kelvin — colder than deep space) precisely to minimize thermal disturbance.

Even then, current qubits have error rates of around 0.1-1% per operation. For context, classical computers have error rates of essentially zero. An algorithm that requires thousands of operations won't just have some errors — it will produce completely wrong results.

This is the central unsolved problem in quantum computing: **error correction**.

In principle, you can encode a single "logical qubit" in many physical qubits and use quantum error correction codes to detect and correct errors. Current implementations of error correction require roughly 1,000 physical qubits per logical qubit. Google's best chip has 70 physical qubits. IBM's best has 1,121. A practical fault-tolerant quantum computer with hundreds of logical qubits would need hundreds of thousands to millions of physical qubits.

We are years — possibly a decade or more — from that.

## What Quantum Computers Are Actually Good For

The hype says quantum computers will break all encryption, simulate all chemistry, and optimize all logistics. The reality is more precise.

**Cryptography**: The concern is real but overstated. Shor's algorithm — a quantum algorithm for integer factorization — would break RSA encryption, which protects most internet traffic. But running Shor's algorithm on a practically relevant key size requires thousands of logical qubits — millions of physical qubits with error correction. No such hardware exists. We have decades of warning, and the transition to quantum-resistant cryptography is underway.

**Chemistry simulation**: This is where quantum computing is genuinely exciting. Simulating molecular quantum mechanics on classical computers is exponentially hard. Quantum computers, being themselves quantum mechanical, could simulate molecules naturally. Applications include drug discovery, materials design, and fertilizer synthesis (nitrogen fixation requires enormous energy; a better catalyst could transform agriculture).

**Optimization**: Quantum annealing — a hybrid quantum-classical approach — may offer advantages for certain optimization problems. The evidence is mixed, experiments ongoing.

**Machine learning**: Unclear. Most proposed "quantum speedups" for ML either don't provide exponential advantage or require data in quantum form, which creates bottlenecks for real-world data.

## The Current Era: NISQ

Researchers call the present moment the NISQ era — Noisy Intermediate-Scale Quantum. We have quantum computers large enough to do interesting things, but too noisy to run fault-tolerant algorithms.

The NISQ era may last another five to fifteen years. During this period, the most useful applications will be "quantum-classical hybrid" algorithms — parts run on quantum hardware, parts on classical, carefully orchestrated to leverage quantum advantages while managing quantum noise.

Some researchers believe NISQ algorithms will find practical advantages before fault-tolerance is achieved. Others think NISQ is a local optimum — useful for research, not transformative for industry — and the real payoff requires fault tolerance.

The honest answer is: we don't know.

## Why This Is Still Remarkable

Strip away the exaggeration, and what remains is still extraordinary.

Humans have built machines that physically exploit quantum mechanical superposition at scales we can control. We are manipulating individual atoms, individual electrons, correlating their quantum states across dozens of systems simultaneously. We are running computations on phenomena that weren't even understood 100 years ago.

Whatever their practical limits today, quantum computers represent an expansion of what humanity can build — a category of tool that operates by entirely different physical principles than everything that came before.

The hype will die down. The interesting work continues.
