
function clochettes(n: number): string {
    const lines: string[] = [];
    let previous = 0;

    for(let i = 1; i <= n; i++) {
        const sound: string[] = [];
        if (i > previous) {
            sound.push("DING");
        }
        if (i % 2 === 0) {
            sound.push("DONG");
        }
        if (i % 4 === 1) {
            sound.push("CLANG");
        }

        lines.push(sound.join("-"));
        previous = i;
    }
    return lines.join("\n");
} 

console.log(clochettes(10));