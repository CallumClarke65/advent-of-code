export function parseForest(rawInput: string): string[][] {
    return rawInput.split('\n').map(r => r.split(''))
}