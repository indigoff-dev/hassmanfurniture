// Carga o actualiza el catálogo de db/productos.json (se puede correr varias veces).
// Uso: node --env-file=.env.local scripts/import-products.js
// - Productos nuevos: se publican con sus fotos de public/img/productos.
// - Productos que ya existen: se actualizan textos, modelos y ficha; precio, estado, fotos
//   (si el producto las conserva) y destacado no se tocan.
import { readFile } from 'node:fs/promises'
import { db } from '../api/_lib/db.js'
import { validate } from '../api/_lib/products.js'

const list = JSON.parse(await readFile(new URL('../db/productos.json', import.meta.url), 'utf8'))
const pool = db()
await pool.query(await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8'))

const { rows } = await pool.query('SELECT id, imgs FROM products')
const existing = new Map(rows.map((r) => [r.id, r]))
let created = 0
let updated = 0
const failed = []

for (const [i, p] of list.entries()) {
  const prev = existing.get(p.id)
  const imgs = p.keepImgs && prev?.imgs?.length ? prev.imgs : p.imgs
  const { data, errors } = validate({ ...p, imgs, status: 'publish' }, { isNew: true })
  if (errors) {
    failed.push(`${p.id}: ${JSON.stringify(errors)}`)
    continue
  }
  const fields = [data.name, data.cat, data.descEs, data.descEn, data.frames, data.uphs, data.imgs, JSON.stringify(data.variants), JSON.stringify(data.specs)]
  if (prev) {
    await pool.query(
      `UPDATE products SET name=$2, cat=$3, desc_es=$4, desc_en=$5, frames=$6, uphs=$7, imgs=$8, variants=$9, specs=$10, updated_at=now() WHERE id=$1`,
      [data.id, ...fields],
    )
    updated++
  } else {
    await pool.query(
      `INSERT INTO products (id, name, cat, desc_es, desc_en, frames, uphs, imgs, variants, specs, status, sort)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'publish', $11)`,
      [data.id, ...fields, 100 + i],
    )
    created++
  }
}

console.log(`${created} creados, ${updated} actualizados.`)
if (failed.length) console.log(`Sin cargar (${failed.length}):\n  ${failed.join('\n  ')}`)
await pool.end()
