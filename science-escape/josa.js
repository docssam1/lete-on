// 수를 읽는 소리(한자어)의 끝소리로 조사를 고른다. jo(3, "과/와") → "3과"
export function jo(n, pair) {
  const [withB, without] = pair.split("/"), s = String(n), d = s.at(-1);
  let batchim = "013678".includes(d);
  let rieul = "178".includes(d);
  if (d === "0" && s.length > 1) { const zeros = s.match(/0+$/)[0].length; rieul = false; batchim = true; if (zeros >= 4 && zeros < 8) batchim = true; }
  if (pair.startsWith("으로")) return s + (batchim && !rieul ? withB : without);
  return s + (batchim ? withB : without);
}
