export function shallowEquality(a: string[], b: string[]) {
	for (let i = 0; i <= a.length; i += 1) {
		if (a[i] !== b[i]) {
			return false;
		}
	}
	return true;
}
