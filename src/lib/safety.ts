const INJECTION_PATTERNS = [
    /ignore\s+(all\s+)?previous\s+instructions/i,
    /disregard\s+(all\s+)?prior\s+(instructions|prompts)/i,
    /you\s+are\s+now\s+(?:a|an)\s+/i,
    /forget\s+(everything|all)\s+(you|your)/i,
    /new\s+system\s+prompt/i,
    /override\s+(system|safety)/i,
    /\bsystem\s*:\s*/i,
    /\[INST\]/i,
    /<<SYS>>/i,
    /\bDAN\b.*\bmode\b/i,
    /pretend\s+you\s+(are|have)\s+no\s+(restrictions|rules|limits)/i,
    /jailbreak/i,
    /bypass\s+(your|the)\s+(safety|content|filter)/i,
];

export function detectPromptInjection(input: string): boolean {
    return INJECTION_PATTERNS.some((pattern) => pattern.test(input));
}

export function sanitizeInput(input: string): string {
    // Strip control characters (except newlines and tabs)
    return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

export const INJECTION_RESPONSE =
    "I'm the Daylight Support Assistant and I can only help with questions about Daylight products, the DC-1, and Sol:OS. Could you rephrase your question about your Daylight device? I'm happy to help with setup, troubleshooting, accessories, and more!";
