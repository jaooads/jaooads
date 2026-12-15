import { mkdirSync, writeFileSync } from 'node:fs';

import { cellsToGrid } from '../../snk/packages/generate-snake-animation/cellsToGrid';
import { parseOutputsOption } from '../../snk/packages/generate-snake-animation/outputsOptions';
import { fetchGithubUserContributionHtml } from '../../snk/packages/github-user-contribution/fetchContributionHtml';
import { getBestRoute } from '../../snk/packages/solver/getBestRoute';
import { getPathToPose } from '../../snk/packages/solver/getPathToPose';
import { createSvg } from '../../snk/packages/svg-creator';
import { snake4 } from '../../snk/packages/types/__fixtures__/snake';

const [username] = process.argv.slice(2);

const outputs = parseOutputsOption([
  'dist/github-contribution-grid-snake.svg',
  'dist/github-contribution-grid-snake-dark.svg?palette=github-dark',
]);

const cells = await fetchGithubUserContributionHtml(username);
const grid = cellsToGrid(cells);
const chain = getBestRoute(grid, snake4)!;
chain.push(...getPathToPose(chain.at(-1)!, snake4)!);

mkdirSync('dist', { recursive: true });

for (const output of outputs) {
  const { filename, drawOptions, animationOptions } = output!;
  writeFileSync(filename, createSvg(grid, cells, chain, drawOptions, animationOptions));
}

console.log(`${cells.filter((cell) => cell.level > 0).length} active days`);
