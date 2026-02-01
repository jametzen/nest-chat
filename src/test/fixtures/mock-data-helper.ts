/**
 * Deep clone utility for test fixtures to prevent test pollution
 */
export function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
}
