import { mountLensLab } from "./lens-lab.js";
import { mountEvidenceLab } from "./evidence.js";
import { mountPlotArchitect } from "./plot-architect.js";
import { mountSorterLab } from "./sorter.js";
import { mountPoetryLab } from "./poetry-lab.js";
import { mountPaceLab } from "./pace-lab.js";
import { mountVennLab } from "./venn-lab.js";

const REGISTRY = {
  lens: mountLensLab,
  evidence: mountEvidenceLab,
  plot: mountPlotArchitect,
  sorter: mountSorterLab,
  poetry: mountPoetryLab,
  pace: mountPaceLab,
  venn: mountVennLab
};

export function mountToy(container, toy, onComplete = () => {}) {
  const fn = REGISTRY[toy.type];
  if (!fn) {
    container.innerHTML = `<p class="feedback bad">Unknown reading lab type: ${toy.type}</p>`;
    return;
  }
  fn(container, toy, onComplete);
}
