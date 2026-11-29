'use strict';

const GENERAL_OBJ = 'general';

function objectiveItems(objectives) {
  if (!objectives) return null;
  if (Array.isArray(objectives)) return objectives;
  return objectives.items || null;
}

function buildObjectiveIndex(items) {
  const byId = new Map();
  const domainIds = new Set();
  if (!Array.isArray(items)) {
    return { byId, domainIds, domainWeights: new Map(), hasRangeWeights: false };
  }
  const domainWeights = new Map();
  let hasRangeWeights = false;
  items.forEach(function (row) {
    if (row.id != null) {
      byId.set(String(row.id), row);
    }
    if (row.domain != null) {
      domainIds.add(row.domain);
      const d = row.domain;
      let w = 0;
      if (typeof row.weight === 'number' && !isNaN(row.weight)) {
        w = row.weight;
      } else if (row.weight && typeof row.weight === 'object' && row.weight.min != null && row.weight.max != null) {
        hasRangeWeights = true;
        w = (Number(row.weight.min) + Number(row.weight.max)) / 2;
      }
      domainWeights.set(d, (domainWeights.get(d) || 0) + w);
    }
  });
  return { byId, domainIds, domainWeights, hasRangeWeights };
}

function resolveDomainId(obj, index) {
  if (obj == null || obj === '') {
    return null;
  }
  if (String(obj) === GENERAL_OBJ) {
    return GENERAL_OBJ;
  }
  const row = index.byId.get(String(obj));
  if (!row || row.domain == null) {
    return null;
  }
  return row.domain;
}

function validateDomainWeightsSum(index, trackId, objectivesFile) {
  if (!index || index.hasRangeWeights) {
    return [];
  }
  const weights = [...index.domainWeights.values()].filter(function (w) {
    return w > 0;
  });
  if (weights.length === 0) {
    return [];
  }
  const sum = weights.reduce(function (a, b) {
    return a + b;
  }, 0);
  const errs = [];
  if (Math.abs(sum - 1.0) > 0.01) {
    errs.push(
      trackId + ': aggregated domain weights sum to ' + sum.toFixed(4) + ', expected 1.0 ± 0.01 (' + objectivesFile + ')'
    );
  }
  return errs;
}

module.exports = {
  GENERAL_OBJ,
  objectiveItems,
  buildObjectiveIndex,
  resolveDomainId,
  validateDomainWeightsSum,
};