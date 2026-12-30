export function toKobo(naira: number): number {
  return Math.round(naira * 100)
}

export function toNaira(kobo: number): number {
  return kobo / 100
}

export function formatNaira(kobo: number): string {
const newnaira = kobo / 100 ;
const settings ={
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}

const format = newnaira.toLocaleString("en-NG", settings)
return `₦${format}`

}