---
title: "Quantum Advantage: When Quantum Computers Will Actually Outperform Classical"
excerpt: "Quantum supremacy was claimed in 2019. But supremacy on a contrived benchmark is not the same as advantage on a useful problem. The gap between where we are and quantum advantage on practical tasks is larger than the headlines suggest — and also narrowing faster than critics admit."
category: Quantum
date: 2024-06-17T09:00:00.000Z
readingTime: 9
author: Rio Yamamoto
coverGradient: "linear-gradient(135deg, #050a0a 0%, #071015 50%, #050a0a 100%)"
---

## The Supremacy Confusion

In October 2019, Google announced that its 53-qubit Sycamore processor had performed a specific computation in 200 seconds that would take the world's fastest classical supercomputer 10,000 years.

IBM promptly disputed the claim, arguing the classical time was overstated and the computation could be done classically in two and a half days. Google later revised the classical comparison down to 47 years. The specific numbers don't matter much; the broader point does.

What Sycamore demonstrated was "quantum supremacy" or "quantum advantage" on a specific problem: sampling from the output distribution of a random quantum circuit. This problem was chosen precisely because quantum computers are expected to be good at it and classical computers are expected to be bad at it. It is a genuine computational task, but not one that anyone would want to perform for any practical purpose.

The demonstration was significant as a proof of concept. It was not evidence that quantum computers can solve useful problems better than classical ones. That remains an open research question.

## What Quantum Computers Are Actually Good At

Quantum computers exploit quantum mechanical phenomena — superposition, entanglement, and interference — to perform certain computations more efficiently than classical machines. The theoretical advantage is well-established for specific problem classes.

**Shor's algorithm** can factor large integers exponentially faster than the best known classical algorithms. The practical implication: a sufficiently powerful quantum computer could break RSA encryption, which secures much of the world's communications and commerce. This is the most consequential potential quantum capability, and the one most motivating both government investment and post-quantum cryptography efforts.

**Grover's algorithm** can search an unsorted database of N items in roughly √N steps rather than the N steps required classically. This is a quadratic rather than exponential speedup, and applies broadly rather than narrowly.

**Quantum simulation** — using quantum computers to simulate quantum mechanical systems — could accelerate drug discovery, materials science, and chemistry research. The information structure of quantum systems maps naturally onto quantum hardware in a way it cannot onto classical hardware. This is widely considered the most likely near-term area of genuine quantum advantage.

**Optimization problems** — finding optimal solutions across large solution spaces — are candidates for quantum speedup, though the evidence is more contested here than for the above.

## The Engineering Gap

The gap between theoretical quantum advantage and practical quantum advantage is a hardware engineering problem.

Current quantum computers are "noisy intermediate-scale quantum" (NISQ) devices. The "noisy" refers to qubit error rates — qubits decohere rapidly, and operations on them introduce errors. The "intermediate-scale" refers to the qubit count — current devices have hundreds to a few thousand qubits.

To run Shor's algorithm on encryption keys large enough to be relevant (2048-bit RSA), you'd need millions of logical qubits. "Logical" qubits are different from physical qubits: quantum error correction requires many physical qubits to represent one reliable logical qubit. Current error rates imply error correction overhead of roughly 1000:1 — meaning millions of physical qubits to achieve thousands of logical qubits.

Current hardware: hundreds to a few thousand physical qubits. Required: millions of physical qubits. The gap is roughly three orders of magnitude.

This gap is not a fundamental obstacle — it's an engineering challenge. But engineering challenges at this scale take time, and the timelines are genuinely uncertain. Optimistic projections put fault-tolerant quantum computers with millions of qubits a decade away. More conservative projections put them twenty or more years out.

## What Is Actually Happening

Despite the gap to fault-tolerant computing, progress in the NISQ era has been fast.

Qubit coherence times have improved substantially. Gate fidelities have improved. Qubit counts have grown from single digits to thousands. The field has attracted serious industrial investment from IBM, Google, Microsoft, Amazon, and national programs in the US, EU, China, and others.

Algorithmic research has identified variational quantum algorithms that might provide advantage on NISQ devices for certain optimization and chemistry problems — by using classical computers to optimize quantum circuit parameters, accepting approximate rather than exact solutions.

Evidence for practical NISQ advantage is still largely absent. Independent researchers have repeatedly shown that leading classical algorithms, running on state-of-the-art hardware, consistently match or outperform NISQ devices on the optimization and chemistry benchmarks proposed. This is not failure; NISQ devices are early, imperfect hardware. But it is a calibration of expectations.

## The Post-Quantum Cryptography Race

Whatever the timeline for practical quantum advantage, the threat to RSA and related encryption systems is taken seriously enough that the transition to post-quantum cryptography (PQC) is already underway.

The US National Institute of Standards and Technology (NIST) standardized its first post-quantum cryptographic algorithms in 2024, after several years of competition and review. These algorithms — based on mathematical problems believed to be hard for quantum computers (such as lattice problems) — are being implemented in internet infrastructure.

This transition will take years or decades, given the breadth of cryptographic infrastructure that needs to be updated. The timeline creates a strategic risk even before quantum computers capable of breaking encryption exist: "harvest now, decrypt later" attacks, in which adversaries record encrypted data today to decrypt once they have capable quantum machines.

## The Honest Assessment

Quantum computing is neither the transformative technology that some marketing implies nor the perpetually-approaching-but-never-arriving horizon that skeptics claim.

The theoretical foundations are solid. The engineering challenges are real but being actively addressed. The most consequential near-term practical development is post-quantum cryptography — not quantum advantage itself, but its implications for securing existing systems.

Meaningful quantum advantage on useful problems — drug discovery, materials simulation, optimization — is more likely a decade away than imminent. Fault-tolerant quantum computing capable of breaking current encryption is likely further.

The responsible policy stance: invest in post-quantum cryptography transition now, maintain research programs in quantum hardware and algorithms, maintain calibrated expectations about timelines.

The technology is real. The timeline is long. Both facts deserve honest acknowledgment.
