const API_KEY = process.env.AINATIVE_API_KEY || "";
const PROJECT_ID = process.env.AINATIVE_PROJECT_ID || "";

const PLACEHOLDER_VALUES = new Set([
    "",
    "your-api-key",
    "your-project-id",
    "REPLACE_ME",
    "placeholder",
    "xxx",
]);

export function isApiConfigured(): boolean {
    return (
        !PLACEHOLDER_VALUES.has(API_KEY) &&
        !PLACEHOLDER_VALUES.has(PROJECT_ID) &&
        API_KEY.length > 8 &&
        PROJECT_ID.length > 4
    );
}

export function getApiMode(): "full" | "demo" {
    return isApiConfigured() ? "full" : "demo";
}
