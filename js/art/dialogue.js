'use strict';
// The lead sheet has one row per lead and one column per scene.
// Supporting cast members occupy tiles 0?12 in cast order, followed by alternate poses.
function portraitTile(id, pose = 0) {
  return id < 2
    ? ['leads', 3, id * 3 + pose]
    : ['cast', 4, pose === 0 ? id - 2 : ({ 4: 13, 5: 14, 10: 15 }[id] ?? id - 2)];
}
function speakerPortrait(id, x, y, w, h, pose = 0) {
  const [sheetId, columns, index] = portraitTile(id, pose);
  const image = document.getElementById(sheetId);
  rect(x, y, w, h, ink);
  if (!image?.naturalWidth) {
    avatar(id, x + w / 2, y + 3, Math.min(w, h) / 21);
    return;
  }
  const size = image.naturalWidth / columns;
  const side = Math.min(w, h);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(
    image,
    (index % columns) * size + 2,
    Math.floor(index / columns) * size + 2,
    size - 4,
    size - 4,
    round(x + (w - side) / 2),
    round(y + (h - side) / 2),
    side,
    side,
  );
  ctx.restore();
}
