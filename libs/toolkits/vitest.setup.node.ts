// Node defines some browser globals (`navigator` since Node 21, Web Storage since Node 25).
// Remove them so the node project runs the way a server or worker runtime without them does.
for (const name of ['navigator', 'localStorage', 'sessionStorage'] as const) {
	Object.defineProperty(globalThis, name, { value: undefined, configurable: true, writable: true })
}
