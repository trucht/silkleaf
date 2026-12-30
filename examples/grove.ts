// Morning in the grove
type Row = { name: string }
const LIMIT = 12

export function format(rows: Row[]) {
  return rows
    .slice(0, LIMIT)
    .map(row => row.name)
    .join(", ")
}
