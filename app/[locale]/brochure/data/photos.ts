// Catalogue SKU IDs with visually checked FIROSE listing photos. See docs/catalogue-photos.md.
const photographedPacks = new Set(['n01', 'n03', 'n04', 'n07', 'n12', 'n13', 'n14', 'n18', 'n21', 'n22', 'f04', 'f05', 'f06', 'f07', 'f08', 'f10', 'f12', 'f14', 'f15', 'f16', 'f18', 'f19', 'f21', 'f22', 'f23', 'f24', 'f27']);

export function packPhoto(id: string) {
  return photographedPacks.has(id) ? `/images/catalogue/${id}.webp` : undefined;
}
