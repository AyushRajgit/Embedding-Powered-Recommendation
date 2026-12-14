import { movies } from './movies';

// These coordinates are intentionally illustrative. The Spring API returns ranked
// neighbors and cosine scores, but it does not expose vectors or a 3D projection.
const positions = [
  [-1.2, .42, .12], [-.92, .66, -.25], [-.74, .23, .36], [-.54, .6, .18],
  [-.32, .25, -.16], [-.1, .72, -.1], [.08, .32, .28], [.22, .58, -.3],
  [.4, .12, -.24], [.58, .55, .21], [.78, .23, -.13], [1.02, .52, .08],
  [-1.04, -.43, -.1], [-.74, -.61, .22], [-.44, -.31, -.28], [-.1, -.68, .12],
  [.18, -.42, -.21], [.48, -.72, .05], [.82, -.42, .19], [1.12, -.24, -.28],
];

export const vectorUniverseDemo = movies.slice(0, positions.length).map((movie, index) => ({
  ...movie,
  projection: positions[index],
  cluster: movie.genres[0] || 'Story worlds',
}));

export const projectionClusters = [...new Set(vectorUniverseDemo.map((movie) => movie.cluster))];
