'use strict';

const path = require('path');
const fs = require('fs');
const { GENERAL_OBJ } = require('./lib/exam-domain.js');

const REPO_ROOT = path.join(__dirname, '..');

function loadOverrides() {
  const file = path.join(REPO_ROOT, 'data', 'obj-overrides.js');
  if (!fs.existsSync(file)) {
    return {};
  }
  global.window = {};
  delete require.cache[require.resolve(file)];
  require(file);
  const raw = global.window.OBJ_OVERRIDES || {};
  const out = {};
  Object.keys(raw).forEach(function (k) {
    out[k] = raw[k];
  });
  return out;
}

const OVERRIDES = loadOverrides();

const TRACK_TOPIC_TO_OBJ = {
  az900: {
    'Cloud Concepts': '1a',
    Architecture: '2a',
    Compute: '2a',
    Storage: '2a',
    Networking: '2a',
    Identity: '3a',
    Security: '3a',
    Governance: '3a',
    Monitoring: '3a',
  },
  oci: {
    Architecture: '2b',
    Compute: '3a',
    Storage: '3b',
    Networking: '3c',
    Security: '4a',
    Governance: '5',
    Database: '3b',
    '(none)': '2a',
  },
  gcp: {
    'Digital Transformation': '1a',
    Infrastructure: '3a',
    Data: '2a',
    AI: '2a',
    Security: '3b',
    Operations: '4a',
    Database: '2a',
    Compute: '3a',
    Storage: '3a',
    Hybrid: '3a',
    Networking: '3b',
  },
  gcp_pca: {
    Design: '1a',
    Architecture: '1a',
    Migration: '1a',
    Cost: '4a',
    Analytics: '4a',
    'Analytics platform': '4a',
    Compute: '2a',
    Storage: '2a',
    Networking: '2a',
    Containers: '2a',
    Serverless: '2a',
    Databases: '2a',
    Database: '2a',
    Disks: '2a',
    IaC: '5a',
    K8s: '2a',
    Data: '2a',
    'Data processing': '4a',
    'Data transfer': '2a',
    'Data governance': '5a',
    Batch: '2a',
    Scheduling: '2a',
    Search: '2a',
    Security: '3a',
    IAM: '3a',
    Identity: '3a',
    Compliance: '3a',
    'Edge security': '3a',
    Certificates: '3a',
    Operations: '4a',
    Observability: '4a',
    Reliability: '4a',
    Availability: '4a',
    DR: '4a',
    ML: '4a',
    'AI Ops': '4a',
    DevOps: '5a',
    Integration: '5a',
    Messaging: '2a',
    Events: '2a',
    API: '2a',
    Governance: '5a',
    Hybrid: '2a',
    'Hybrid connectivity': '2a',
    Backup: '2a',
    Edge: '2a',
    'Mobile / App data': '2a',
    Orchestration: '5a',
    Recommendations: '1a',
    Testing: '5a',
  },
  gcp_ace: {
    Setup: '1a',
    Operations: '4a',
    Networking: '3a',
    Compute: '3a',
    Security: '5a',
    Storage: '3a',
    IAM: '5a',
    GKE: '3a',
    Serverless: '3a',
    Database: '3a',
    DevOps: '4a',
    Messaging: '3a',
    Identity: '5a',
    'Load Balancing': '3a',
    IaC: '2a',
    Billing: '1a',
    Exam: '1a',
  },
  az104: {
    Identity: '1a',
    Governance: '1a',
    Storage: '2a',
    Compute: '3a',
    Networking: '4a',
    Monitoring: '5a',
    Backup: '2a',
  },
  az305: {
    Architecture: '1a',
    Identity: '1a',
    Governance: '1a',
    Monitoring: '1a',
    Cost: '1a',
    Data: '2a',
    Storage: '2a',
    BCDR: '3a',
    Compute: '4a',
    Networking: '4a',
    Security: '4a',
    Integration: '4a',
    Messaging: '4a',
  },
  ai901: {
    'ML Concepts': '2a',
    AI: '1a',
  },
  aws_mlea: {
    'Data Preparation': '1a',
    Data: '1a',
    'Feature engineering': '1a',
    'Model Development': '2a',
    'Model training': '2a',
    Explainability: '2a',
    Deployment: '3a',
    'Model deployment': '3a',
    'CI/CD': '3a',
    Monitoring: '4a',
    Security: '4a',
    Governance: '4a',
  },
  aws_dea: {
    Ingestion: '1a',
    Transformation: '1a',
    Processing: '1a',
    'Data Stores': '2a',
    Storage: '2a',
    Warehouse: '2a',
    Lake: '2a',
    Operations: '3a',
    Orchestration: '3a',
    Catalog: '3a',
    'Data quality': '3a',
    Security: '4a',
    Governance: '4a',
    Cost: '3a',
  },
  secai: {
    'Basic AI Concepts': '1a',
    'Securing AI Systems': '2a',
    'AI-Assisted Security': '3a',
    'AI Governance and GRC': '4a',
    'AI Governance': '4a',
  },
  rhce: {
    Modules: '10',
    Playbooks: '8',
    Roles: '9',
    Variables: '2',
    Configuration: '3',
    Inventories: '3',
    Templates: '11',
    Vault: '11',
    Handlers: '8',
    Navigator: '5',
    Git: '6',
    'VS Code': '7',
    Documentation: '2',
    'Shell scripts': '1',
    'Managed nodes': '4',
    'RHCSA automation': '10',
    Archiving: '10',
    'ansible-doc': '2',
    'Playbook vs navigator': '5',
  },
};

const RHCSA_TOPIC_TO_OBJECTIVE = {
  Shell: '1.1',
  'I/O': '1.2',
  grep: '1.3',
  SSH: '1.4',
  'Users/Groups': '9.1',
  Storage: '5.1',
  LVM: '5.2',
  Filesystems: '6.1',
  NFS: '6.2',
  autofs: '6.3',
  Boot: '4.1',
  systemd: '4.9',
  Scheduling: '7.1',
  Networking: '8.1',
  Firewall: '10.1',
  SELinux: '10.4',
  Permissions: '1.10',
  Packages: '2.1',
};

function completeAwsMleaTopic(topic) {
  const t = topic || '';
  if (/deploy|orchestr|pipeline|ci\/?cd|sagemaker endpoint/i.test(t)) {
    return '3a';
  }
  if (/monitor|maintain|security|governance/i.test(t)) {
    return '4a';
  }
  return null;
}

function proposeAi901Obj(question) {
  const text = ((question.topic || '') + ' ' + (question.q || '')).toLowerCase();
  if (question.topic === 'ML Concepts') {
    return '2a';
  }
  if (/generative|azure openai|openai|copilot|content safety|prompt/i.test(text)) {
    return '5a';
  }
  if (/computer vision|form recognizer|custom vision|face api/i.test(text)) {
    return '3a';
  }
  if (/language|translator|speech|nlp|text analytics|luis|qna/i.test(text)) {
    return '4a';
  }
  if (/machine learning|training|regression|classification|ml workspace|automated ml/i.test(text)) {
    return '2a';
  }
  if (/responsible|fairness|privacy|transparency|workload|consideration/i.test(text)) {
    return '1a';
  }
  return '1a';
}

function proposeOciObj(question) {
  const topic = question.topic || '(none)';
  if (TRACK_TOPIC_TO_OBJ.oci[topic]) {
    return TRACK_TOPIC_TO_OBJ.oci[topic];
  }
  const text = (question.q || '').toLowerCase();
  if (/identity|iam|policy|compartment security/i.test(text)) {
    return '4a';
  }
  if (/billing|cost|budget|governance|tagging/i.test(text)) {
    return '5';
  }
  if (/cloud concept|shared responsibility|pricing model/i.test(text)) {
    return '1';
  }
  return '2b';
}

const LOW_CONFIDENCE_TOPICS = new Set([
  'Users/Groups',
  'Storage',
  'LVM',
  'Filesystems',
  'Boot',
  'systemd',
  'Permissions',
  'Packages',
  'AI',
]);

/**
 * @returns {{ obj: string, source: string, reason: string, lowConfidence: boolean }}
 */
function proposeObjective(trackId, question) {
  const key = trackId + ':' + (question.id || '');
  if (question.id && OVERRIDES[key]) {
    const o = OVERRIDES[key];
    return {
      obj: o.obj,
      source: 'override',
      reason: o.reason || 'manual override',
      lowConfidence: !!o.lowConfidence,
    };
  }

  if (question.obj) {
    return {
      obj: String(question.obj),
      source: 'bank',
      reason: 'existing bank obj',
      lowConfidence: false,
    };
  }

  const topic = question.topic || '';

  if (trackId === 'rhcsa10') {
    const obj = RHCSA_TOPIC_TO_OBJECTIVE[topic];
    if (obj) {
      return {
        obj: obj,
        source: 'topic',
        reason: 'RHCSA topic map',
        lowConfidence: LOW_CONFIDENCE_TOPICS.has(topic),
      };
    }
  }

  if (trackId === 'ai901') {
    return {
      obj: proposeAi901Obj(question),
      source: 'heuristic',
      reason: 'AI-901 content heuristic',
      lowConfidence: question.topic === 'AI',
    };
  }

  if (trackId === 'oci') {
    return {
      obj: proposeOciObj(question),
      source: 'heuristic',
      reason: 'OCI topic or stem heuristic',
      lowConfidence: topic === '(none)',
    };
  }

  if (trackId === 'aws_mlea') {
    const fromTopic = TRACK_TOPIC_TO_OBJ.aws_mlea[topic] || completeAwsMleaTopic(topic);
    if (fromTopic) {
      return {
        obj: fromTopic,
        source: 'topic',
        reason: 'MLA topic map',
        lowConfidence: false,
      };
    }
    const text = (question.q || '').toLowerCase();
    if (/deploy|endpoint|batch transform|pipeline/i.test(text)) {
      return { obj: '3a', source: 'heuristic', reason: 'deployment stem', lowConfidence: true };
    }
    if (/monitor|drift|bias|explain|lineage/i.test(text)) {
      return { obj: '4a', source: 'heuristic', reason: 'monitoring stem', lowConfidence: true };
    }
    if (/feature|prepare|clean|transform data|sagemaker data/i.test(text)) {
      return { obj: '1a', source: 'heuristic', reason: 'data prep stem', lowConfidence: true };
    }
    return { obj: '2a', source: 'heuristic', reason: 'default MLA model development', lowConfidence: true };
  }

  const map = TRACK_TOPIC_TO_OBJ[trackId];
  if (map && map[topic]) {
    return {
      obj: map[topic],
      source: 'topic',
      reason: 'track topic map',
      lowConfidence: false,
    };
  }

  if (topic) {
    return {
      obj: GENERAL_OBJ,
      source: 'general',
      reason: 'unmapped topic "' + topic + '"',
      lowConfidence: true,
    };
  }

  return {
    obj: GENERAL_OBJ,
    source: 'general',
    reason: 'missing topic',
    lowConfidence: true,
  };
}

function refreshOverrides() {
  const next = loadOverrides();
  Object.keys(OVERRIDES).forEach(function (k) {
    delete OVERRIDES[k];
  });
  Object.assign(OVERRIDES, next);
}

function isFallbackProposal(proposal) {
  if (!proposal) {
    return false;
  }
  if (proposal.source === 'general') {
    return true;
  }
  if (proposal.source === 'heuristic') {
    return /default |unmapped|missing topic|stem heuristic/i.test(proposal.reason || '');
  }
  return false;
}

function countFallbackTags(trackId, questions) {
  let n = 0;
  questions.forEach(function (q) {
    if (!q.obj) {
      return;
    }
    if (String(q.obj) === GENERAL_OBJ) {
      n += 1;
      return;
    }
    const stripped = Object.assign({}, q);
    delete stripped.obj;
    const proposal = proposeObjective(trackId, stripped);
    if (isFallbackProposal(proposal) && String(proposal.obj) === String(q.obj)) {
      n += 1;
    }
  });
  return n;
}

module.exports = {
  GENERAL_OBJ,
  TRACK_TOPIC_TO_OBJ,
  RHCSA_TOPIC_TO_OBJECTIVE,
  OVERRIDES,
  proposeObjective,
  refreshOverrides,
  loadOverrides,
  isFallbackProposal,
  countFallbackTags,
};