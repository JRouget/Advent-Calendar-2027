export class ChildTest {
    public static goodOrBad(childBehavior: string | null | undefined): boolean {
        if (childBehavior === null || childBehavior === undefined || childBehavior.length === 0)
            return false;

        let good = 0;
        let bad = 0;

        for (let i = 0; i < childBehavior.length; i++) {
            const point = childBehavior.charAt(i);
            if (point === '+') good++;
            else if (point === '-') bad++;
            else return false;
        }

        return good > bad;
    }
}