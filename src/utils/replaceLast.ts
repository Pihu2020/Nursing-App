export const replaceLast = function (initialString: string, what: string, replacement: string) {
  var pcs = initialString.split(what)
  var lastPc = pcs.pop()
  return pcs.join(what) + replacement + lastPc
}
