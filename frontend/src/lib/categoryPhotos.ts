const imageIds: Record<string, string> = {
  concert: 'photo-1459749411175-04bf5292ceea',
  music: 'photo-1459749411175-04bf5292ceea',
  nightlife: 'photo-1506157786151-b8491531f063',
  sports: 'photo-1522778119026-d647f0596c20',
  theatre: 'photo-1558970439-add78fc68990',
  performances: 'photo-1558970439-add78fc68990',
  fests: 'photo-1492684223066-81342ee5ff30',
  food: 'photo-1774127421460-9c5dc5708f8c',
  social: 'photo-1492684223066-81342ee5ff30',
  movie: 'photo-1517604931442-7e0c8ed2963c',
  movies: 'photo-1517604931442-7e0c8ed2963c',
  screenings: 'photo-1517604931442-7e0c8ed2963c',
  fitness: 'photo-1522778119026-d647f0596c20',
  conference: 'photo-1558970439-add78fc68990',
  conferences: 'photo-1558970439-add78fc68990',
  other: 'photo-1492684223066-81342ee5ff30',
};

export function categoryPhotoUrl(category: string, width = 1200): string {
  const imageId = imageIds[category.toLowerCase()] ?? imageIds.other;
  return `https://images.unsplash.com/${imageId}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=${width}`;
}
