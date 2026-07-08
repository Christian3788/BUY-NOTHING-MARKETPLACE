export function fuzzLocationForPublicMap(latitude: number, longitude: number, radiusMeters = 500) {
  const earthRadiusMeters = 6378137;
  const angle = Math.random() * Math.PI * 2;
  const distance = Math.random() * radiusMeters;

  const deltaLat = (distance / earthRadiusMeters) * (180 / Math.PI);
  const deltaLng =
    (distance / (earthRadiusMeters * Math.cos((latitude * Math.PI) / 180))) * (180 / Math.PI);

  return {
    latitude: latitude + deltaLat * Math.cos(angle),
    longitude: longitude + deltaLng * Math.sin(angle),
  };
}
