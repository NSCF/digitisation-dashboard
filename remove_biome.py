from pathlib import Path

p = Path('src/App.jsx')
text = p.read_text(encoding='utf-8')
start1 = '// ─── Biome map centres & zoom (matched to biomes2006.jpg reference) ──────────'
end1 = '// ─── Main App ─────────────────────────────────────────────────────────────────'
start2 = '// ─── Shapefile loader — loads biome .zip shapefile into window._biomesGeoJson ──'
end2 = 'function App() {'

idx1 = text.find(start1)
idx1_end = text.find(end1)
idx2 = text.find(start2)
idx2_end = text.find(end2, idx2)

if idx1 == -1 or idx1_end == -1:
    raise SystemExit('Missing first biome section markers')
if idx2 == -1 or idx2_end == -1:
    raise SystemExit('Missing shapefile loader section markers')

# Remove the first biome helper section including the comment block up to Main App marker
text = text[:idx1] + text[idx1_end:]

# Remove the shapefile loader section before the App function
idx2 = text.find(start2)
idx2_end = text.find(end2, idx2)
text = text[:idx2] + text[idx2_end:]

for name in ['BIOME_MAP_VIEW', 'BIOMES_GEOJSON', 'BIOME_GEOJSON_NAME', 'BiomeMiniMap', 'BiomeFlipCard', 'BiomeShapefileLoader']:
    if name in text:
        raise SystemExit(f'Still found {name}')

p.write_text(text, encoding='utf-8')
print('Removed biome helpers and shapefile loader successfully.')
