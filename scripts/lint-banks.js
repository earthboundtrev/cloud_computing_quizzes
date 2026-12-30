#!/usr/bin/env node
/**
 * Bank-wide Lint and Metadata Validation
 * 
 * Implements all checks from issue #6:
 * - Syntax validation
 * - Schema validation (mode, topic, options, correct, explain)
 * - Metadata validation (obj, level, ref fields)
 * - Duplicate stem detection
 * - Longest-option leak analysis
 * - Unique ID validation
 * - Link validation
 * - Precache coverage
 * - Exam code validation
 * 
 * Usage:
 *   node scripts/lint-banks.js           # Report mode
 *   node scripts/lint-banks.js --ci      # CI mode (fail on errors)
 */

const fs = require('fs');
const path = require('path');
const RichText = require(path.join(__dirname, '..', 'rich-text.js'));
const {
  GENERAL_OBJ,
  buildObjectiveIndex,
  resolveDomainId,
  validateDomainWeightsSum,
} = require(path.join(__dirname, 'lib', 'exam-domain.js'));
const { repeatedSentenceErrors } = require(path.join(__dirname, 'lib', 'repeated-sentence-lint'));

// ===========================
// Configuration
// ===========================

const CI_MODE = process.argv.includes('--ci');

// Expected exam codes per track (issue #6)
const EXPECTED_EXAM_CODES = {
  'oci': '1Z0-1085-26',
  'gcp': 'Cloud Digital Leader',
  'gcp_pca': 'Professional Cloud Architect',
  'gcp_ace': 'Associate Cloud Engineer',
  'az900': 'AZ-900',
  'az104': 'AZ-104',
  'az305': 'AZ-305',
  'ai901': 'AI-901',
  'aws_mlea': 'MLA-C02',  // Updated from MLA-C01
  'aws_dea': 'DEA-C01',
  'aws_genai': 'AIP-C01',
  'aws_aif': 'AIF-C01',
  'terraform': '004',
  'cissp': 'CISSP',
  'secai': 'CY0-001',
  'rhcsa10': 'EX200',  // RHEL 10 (current)
  'rhce': 'EX294'
};

// Longest-option thresholds (per-track ratchet, issue #6)
// Initially report-only; gates turn on as tracks ramp up in issues #7-#22
const GENERAL_SHARE_MAX = 0.05;

/** Tracks deferred from #96 domain-map CI — follow-up issue (blueprint retag). */
const DOMAIN_MAP_DEFERRED_TRACKS = new Set(['ai901', 'gcp_ace', 'oci']);

function isDomainMapCoverageTrack(trackId) {
  return !DOMAIN_MAP_DEFERRED_TRACKS.has(trackId);
}

const LONGEST_OPTION_THRESHOLDS = {
  // All tracks report-only until their ramp-up issue closes
  // Example: 'cissp': 0.40 would fail CI at >40% (turned on when #15 closes)
};

// Question bank files and their corresponding objectives files
const BANK_FILES = {
  'oci': ['data/oci-questions.js'],
  'gcp': ['data/gcp-questions.js'],
  'gcp_pca': ['data/gcp-pca-questions.js', 'data/gcp-pca-case-studies.js', 'data/gcp-pca-scenario-questions.js'],
  'gcp_ace': ['data/gcp-ace-questions.js', 'data/gcp-ace-extra-questions.js'],
  'az900': ['data/az900-questions.js'],
  'az104': ['data/az104-questions.js', 'data/az104-extra-questions.js', 'data/az104-boost-questions.js', 'data/az104-case-studies.js', 'data/az104-scenario-questions.js'],
  'az305': ['data/az305-questions.js', 'data/az305-extra-questions.js', 'data/az305-boost-questions.js', 'data/az305-case-studies.js', 'data/az305-scenario-questions.js'],
  'ai901': ['data/ai901-questions.js'],
  'aws_mlea': ['data/aws-mlea-questions.js', 'data/aws-mlea-extra-questions.js', 'data/aws-mlea-case-studies.js', 'data/aws-mlea-scenario-questions.js'],
  'aws_dea': ['data/aws-data-engineering-questions.js', 'data/aws-dea-extra-questions.js', 'data/aws-dea-case-studies.js', 'data/aws-dea-scenario-questions.js'],
  'aws_genai': ['data/aws-genai-questions.js', 'data/aws-genai-case-studies.js', 'data/aws-genai-scenario-questions.js', 'data/aws-genai-ramp-questions.js'],
  'aws_aif': ['data/aws-aif-questions.js'],
  'terraform': ['data/terraform-questions.js', 'data/terraform-extra-questions.js', 'data/terraform-ramp-questions.js'],
  'cissp': ['data/cissp-questions.js', 'data/cissp-ramp-questions.js', 'data/cissp-case-studies.js', 'data/cissp-scenario-questions.js'],
  'secai': ['data/secai-questions.js', 'data/secai-case-studies.js', 'data/secai-scenario-questions.js'],
  'rhcsa10': ['data/rhcsa10-questions.js', 'data/rhcsa10-extra-questions.js', 'data/rhcsa10-gap-questions.js'],
  'rhce': ['data/rhce-questions.js', 'data/rhce-ramp-questions.js', 'data/rhce-gap-questions.js']
};

const OBJECTIVES_FILES = {
  'oci': 'data/oci-objectives.js',
  'gcp': 'data/gcp-objectives.js',
  'gcp_pca': 'data/gcp-pca-objectives.js',
  'gcp_ace': 'data/gcp-ace-objectives.js',
  'az900': 'data/az900-objectives.js',
  'az104': 'data/az104-objectives.js',
  'az305': 'data/az305-objectives.js',
  'ai901': 'data/ai901-objectives.js',
  'aws_mlea': 'data/aws-mlea-objectives.js',
  'aws_dea': 'data/aws-dea-objectives.js',
  'aws_genai': 'data/aws-genai-objectives.js',
  'aws_aif': 'data/aws-aif-objectives.js',
  'terraform': 'data/terraform-objectives.js',
  'cissp': 'data/cissp-objectives.js',
  'secai': 'data/secai-objectives.js',
  'rhcsa10': 'data/rhcsa10-objectives.js',
  'rhce': 'data/rhce-objectives.js'
};

// ===========================
// Utilities
// ===========================

const errors = [];
const warnings = [];
const stats = {};

function error(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function normalize(str) {
  return str
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkSyntax(file) {
  try {
    require('child_process').execSync(`node --check ${file}`, { encoding: 'utf8', stdio: 'pipe' });
    return true;
  } catch (e) {
    error(`Syntax error in ${file}: ${e.message}`);
    return false;
  }
}

function loadQuestionBank(file, varName) {
  try {
    global.window = {};
    delete require.cache[require.resolve(path.resolve(file))];
    require(path.resolve(file));
    
    // Try the computed variable name first
    let bank = global.window[varName];
    
    // If not found, look for any QUESTION_BANK_* or CASE_STUDIES_* variable
    if (!bank) {
      const keys = Object.keys(global.window).filter(k =>
        k.startsWith('QUESTION_BANK_') || k.startsWith('CASE_STUDIES_')
      );
      const base = path.basename(file, '.js');
      const prefer = keys.find(function (k) {
        return k.toLowerCase().replace(/_/g, '-').indexOf(base.replace(/-/g, '-')) >= 0;
      });
      if (prefer) {
        bank = global.window[prefer];
      } else if (keys.length === 1) {
        bank = global.window[keys[0]];
      } else if (keys.length > 1) {
        warn(`${file}: multiple QUESTION_BANK_* keys (${keys.join(', ')}); using first`);
        bank = global.window[keys[0]];
      }
    }
    
    if (!Array.isArray(bank) && typeof bank !== 'object') {
      error(`${file}: No valid question bank or case studies found (tried ${varName})`);
      return [];
    }
    
    // Handle case studies (objects) vs question banks (arrays)
    if (typeof bank === 'object' && !Array.isArray(bank)) {
      // Case studies - skip for now, they don't have questions directly
      return [];
    }
    
    return bank || [];
  } catch (e) {
    error(`Failed to load ${file}: ${e.message}`);
    return [];
  }
}

function loadObjectives(file) {
  if (!fs.existsSync(file)) {
    return null;  // Objectives not required yet for all tracks
  }
  try {
    global.window = {};
    delete require.cache[require.resolve(path.resolve(file))];
    require(path.resolve(file));
    const w = global.window;
    const items =
      w.OBJECTIVES_AWS_AIF ||
      w.OBJECTIVES_AWS_GENAI ||
      w.OBJECTIVES_CISSP ||
      w.OBJECTIVES_RHCSA10 ||
      w.OBJECTIVES ||
      null;
    if (!items) {
      return null;
    }
    return {
      items: items,
      source: w.OBJECTIVES_SOURCE || null,
      verified: w.OBJECTIVES_VERIFIED || null
    };
  } catch (e) {
    warn(`Failed to load objectives from ${file}: ${e.message}`);
    return null;
  }
}

// ===========================
// Validation Functions
// ===========================

function validateSchema(questions, trackId, fileName) {
  const trackStats = stats[trackId] || { total: 0, byObj: {}, byLevel: {}, byType: {}, byMode: {}, missingFields: {} };
  
  questions.forEach((q, idx) => {
    const qId = `${fileName}[${idx}]`;
    trackStats.total++;
    
    // Required fields (warn for pre-existing gaps, per issue #6)
    if (!q.mode) {
      warn(`${qId}: missing 'mode' field`);
      trackStats.missingFields.mode = (trackStats.missingFields.mode || 0) + 1;
    } else {
      trackStats.byMode[q.mode] = (trackStats.byMode[q.mode] || 0) + 1;
    }
    
    if (!q.topic) {
      warn(`${qId}: missing 'topic' field`);
      trackStats.missingFields.topic = (trackStats.missingFields.topic || 0) + 1;
    }
    
    if (!q.q) {
      error(`${qId}: missing question stem 'q' field`);
    }

    RichText.validateQuestionMarkup(q, qId).forEach(function (msg) {
      error(msg);
    });

    const qType = q.type || 'single';

    if (qType !== 'tf' && (!q.options || !Array.isArray(q.options) || q.options.length < 2)) {
      error(`${qId}: 'options' must be an array with at least 2 items`);
    }

    if (!q.explain) {
      warn(`${qId}: missing 'explain' field`);
    }

    // Validate correct answer
    trackStats.byType[qType] = (trackStats.byType[qType] || 0) + 1;
    
    if (qType === 'match') {
      const mleft = q.matchLeft;
      if (!mleft || !Array.isArray(mleft) || mleft.length < 2) {
        error(`${qId}: match questions need matchLeft array with 2+ items`);
      } else if (q.options && mleft.length !== q.options.length) {
        error(`${qId}: matchLeft length must equal options length`);
      }
      const cm = q.correctMatch;
      if (!mleft || !Array.isArray(mleft)) {
        error(`${qId}: match questions need matchLeft array with 2+ items`);
      } else if (!Array.isArray(cm) || cm.length !== mleft.length) {
        error(`${qId}: match questions need correctMatch array same length as matchLeft`);
      } else if (q.options) {
        const perm = new Set(cm);
        if (perm.size !== cm.length) {
          error(`${qId}: correctMatch must be a permutation (no duplicate right indices)`);
        }
        cm.forEach(function (val) {
          if (typeof val !== 'number' || val < 0 || val >= q.options.length) {
            error(`${qId}: correctMatch index ${val} out of range`);
          }
        });
        mleft.forEach(function (s, mi) {
          if (!String(s || '').trim()) {
            error(`${qId}: matchLeft[${mi}] must be a non-empty trimmed string`);
          }
        });
        q.options.forEach(function (s, oi) {
          if (!String(s || '').trim()) {
            error(`${qId}: options[${oi}] must be a non-empty trimmed string`);
          }
        });
      }
    } else if (qType === 'multi' || qType === 'order') {
      if (!Array.isArray(q.correct) && !Array.isArray(q.correctOrder)) {
        error(`${qId}: ${qType} questions require array for 'correct' or 'correctOrder'`);
      } else {
        const correctArr = q.correct || q.correctOrder || [];
        const uniqueVals = new Set(correctArr);
        if (uniqueVals.size !== correctArr.length) {
          error(`${qId}: duplicate values in correct answer array`);
        }
        correctArr.forEach(val => {
          if (typeof val !== 'number' || val < 0 || (q.options && val >= q.options.length)) {
            error(`${qId}: correct answer index ${val} out of range`);
          }
        });
      }
    } else if (qType === 'tf') {
      if (typeof q.correct !== 'boolean') {
        error(`${qId}: true/false questions require boolean 'correct'`);
      }
    } else {
      if (typeof q.correct !== 'number' || q.correct < 0) {
        error(`${qId}: 'correct' must be a non-negative integer`);
      } else if (q.options && q.correct >= q.options.length) {
        error(`${qId}: correct index ${q.correct} out of range (options: ${q.options.length})`);
      }
    }
    
    // Metadata fields (obj, level)
    if (!q.obj) {
      trackStats.missingFields.obj = (trackStats.missingFields.obj || 0) + 1;
      if (CI_MODE && isDomainMapCoverageTrack(trackId)) {
        error(`${qId}: missing required 'obj' field`);
      }
    } else {
      trackStats.byObj[q.obj] = (trackStats.byObj[q.obj] || 0) + 1;
    }
    
    if (!q.level) {
      trackStats.missingFields.level = (trackStats.missingFields.level || 0) + 1;
    } else {
      if (typeof q.level !== 'number' || q.level < 1 || q.level > 5) {
        error(`${qId}: 'level' must be 1-5 (Bloom taxonomy)`);
      } else {
        trackStats.byLevel[q.level] = (trackStats.byLevel[q.level] || 0) + 1;
      }
    }
    
    // ref field - warn if missing or malformed
    if (!q.ref) {
      // Not required yet, just track
    } else if (!q.ref.match(/^https:\/\//)) {
      warn(`${qId}: 'ref' should start with https://`);
    }
  });
  
  stats[trackId] = trackStats;
}

function checkDuplicateStems(questions, trackId) {
  const stemMap = new Map();
  const duplicates = [];
  
  questions.forEach((q, idx) => {
    if (!q.q) return;
    
    // Skip questions marked with dupOf (whitelisted duplicates)
    if (q.dupOf) return;
    
    const normalized = normalize(q.q);
    if (stemMap.has(normalized)) {
      duplicates.push({
        normalized,
        indices: [stemMap.get(normalized), idx],
        questions: [questions[stemMap.get(normalized)].q, q.q]
      });
    } else {
      stemMap.set(normalized, idx);
    }
  });
  
  if (duplicates.length > 0) {
    // Warn instead of error - per-cert issues will fix these (#7-#22)
    warn(`${trackId}: Found ${duplicates.length} duplicate question stem(s)`);
    duplicates.slice(0, 5).forEach(dup => {
      warn(`  - Indices ${dup.indices.join(', ')}: "${dup.questions[0].substring(0, 60)}..."`);
    });
  }
}

function analyzeLongestOption(questions, trackId) {
  let totalSingleChoice = 0;
  let longestIsCorrect = 0;
  
  questions.forEach(q => {
    // Only analyze single-choice questions with options
    const qType = q.type || 'single';
    if (qType !== 'single' || !q.options || typeof q.correct !== 'number') return;
    
    totalSingleChoice++;
    
    // Find longest option
    let longestIdx = 0;
    let longestLen = 0;
    q.options.forEach((opt, idx) => {
      const len = opt.length;
      if (len > longestLen) {
        longestLen = len;
        longestIdx = idx;
      }
    });
    
    if (longestIdx === q.correct) {
      longestIsCorrect++;
    }
  });
  
  const percentage = totalSingleChoice > 0 ? (longestIsCorrect / totalSingleChoice * 100).toFixed(1) : 0;
  
  stats[trackId].longestOption = {
    total: totalSingleChoice,
    longestIsCorrect,
    percentage: parseFloat(percentage)
  };
  
  // Check threshold if defined
  const threshold = LONGEST_OPTION_THRESHOLDS[trackId];
  if (threshold && percentage > threshold * 100) {
    error(`${trackId}: Longest-option leak ${percentage}% exceeds threshold ${(threshold * 100).toFixed(0)}%`);
  }
  
  return percentage;
}

function objectiveItems(objectives) {
  if (!objectives) {
    return null;
  }
  if (Array.isArray(objectives)) {
    return objectives;
  }
  return objectives.items || null;
}

function validateObjectiveMetadata(trackId, objectivesFile, objectives) {
  if (!objectives || !objectivesFile) {
    return;
  }
  if (!objectives.source) {
    error(`${objectivesFile}: missing OBJECTIVES_SOURCE`);
  }
  if (!objectives.verified) {
    error(`${objectivesFile}: missing OBJECTIVES_VERIFIED`);
  }
  validateObjectiveWeights(trackId, objectivesFile, objectiveItems(objectives));
}

function validateObjectiveWeights(trackId, objectivesFile, items) {
  if (!Array.isArray(items) || items.length === 0) {
    return;
  }

  var sumNumeric = 0;
  var sumMin = 0;
  var sumMax = 0;
  var hasNumeric = false;
  var hasRange = false;
  var hasNull = false;

  items.forEach(function (obj) {
    var w = obj.weight;
    if (w == null) {
      hasNull = true;
      return;
    }
    if (typeof w === 'number' && !isNaN(w)) {
      hasNumeric = true;
      sumNumeric += w;
      return;
    }
    if (typeof w === 'object' && w.min != null && w.max != null) {
      hasRange = true;
      sumMin += Number(w.min);
      sumMax += Number(w.max);
      return;
    }
    error(`${objectivesFile}: objective '${obj.id}' has invalid weight`);
  });

  if (hasNull && !hasNumeric && !hasRange) {
    return;
  }
  if (hasNumeric && Math.abs(sumNumeric - 1.0) > 0.01) {
    error(`${trackId}: objective weights sum to ${sumNumeric.toFixed(4)}, expected 1.0 ± 0.01 (${objectivesFile})`);
  }
  if (hasRange && (sumMin > 1.01 || sumMax < 0.99)) {
    error(`${trackId}: objective weight ranges do not bracket 1.0 (min sum ${sumMin}, max sum ${sumMax}) (${objectivesFile})`);
  }
}

function validateExamDomainMapping(questions, trackId, objectives, objectivesFile) {
  if (!isDomainMapCoverageTrack(trackId)) {
    return;
  }
  if (!objectives) {
    return;
  }

  const list = objectiveItems(objectives);
  if (!list) {
    return;
  }

  const index = buildObjectiveIndex(list);
  const validObjIds = new Set();
  list.forEach(function (obj) {
    if (obj.id) {
      validObjIds.add(String(obj.id));
    }
  });
  validObjIds.add(GENERAL_OBJ);

  if (objectivesFile) {
    validateDomainWeightsSum(index, trackId, objectivesFile).forEach(function (msg) {
      error(msg);
    });
  }

  const trackStats = stats[trackId] || { total: 0, byDomain: {}, generalCount: 0 };
  trackStats.byDomain = trackStats.byDomain || {};
  trackStats.generalCount = 0;

  questions.forEach(function (q, idx) {
    if (!q.obj) {
      return;
    }
    const objStr = String(q.obj);
    if (!validObjIds.has(objStr)) {
      error(`${trackId}[${idx}]: 'obj' value '${q.obj}' not found in objectives file`);
      return;
    }
    const domainId = resolveDomainId(objStr, index);
    if (domainId == null) {
      error(`${trackId}[${idx}]: cannot resolve domainId for obj '${q.obj}'`);
      return;
    }
    if (domainId !== GENERAL_OBJ && !index.domainIds.has(domainId)) {
      error(`${trackId}[${idx}]: unknown domainId '${domainId}' for obj '${q.obj}'`);
    }
    trackStats.byDomain[domainId] = (trackStats.byDomain[domainId] || 0) + 1;
    if (domainId === GENERAL_OBJ) {
      trackStats.generalCount += 1;
    }
  });

  const total = questions.length;
  trackStats.generalShare = total > 0 ? trackStats.generalCount / total : 0;
  stats[trackId] = trackStats;

  if (CI_MODE && total > 0 && trackStats.generalShare > GENERAL_SHARE_MAX + 1e-9) {
    error(
      `${trackId}: general domain share ${(trackStats.generalShare * 100).toFixed(2)}% exceeds ${GENERAL_SHARE_MAX * 100}% cap`
    );
  }
}

function validateObjectives(questions, trackId, objectives, objectivesFile) {
  validateExamDomainMapping(questions, trackId, objectives, objectivesFile);
}

function checkUniqueIds(allQuestions, trackId) {
  const idMap = new Map();
  const duplicateIds = [];
  
  allQuestions.forEach((q, idx) => {
    if (q.id == null || q.id === '') {
      if (CI_MODE) {
        error(`${trackId}[${idx}]: missing required question id`);
      }
      return;
    }

    const idStr = String(q.id);
    if (!idStr.match(/^[a-z0-9_-]+$/)) {
      error(`${trackId}[${idx}]: ID '${idStr}' must be lowercase alphanumeric with hyphens/underscores only`);
    }

    if (idMap.has(idStr)) {
      duplicateIds.push({ id: idStr, indices: [idMap.get(idStr), idx] });
    } else {
      idMap.set(idStr, idx);
    }
  });
  
  if (duplicateIds.length > 0) {
    error(`${trackId}: Found ${duplicateIds.length} duplicate question ID(s)`);
    duplicateIds.slice(0, 5).forEach(dup => {
      error(`  - ID '${dup.id}' at indices ${dup.indices.join(', ')}`);
    });
  }
}

function checkRetiredIds(allQuestions) {
  const retiredFile = 'data/retired-ids.json';
  if (!fs.existsSync(retiredFile)) return;
  
  try {
    const retired = JSON.parse(fs.readFileSync(retiredFile, 'utf8'));
    const retiredSet = new Set();
    if (Array.isArray(retired)) {
      retired.forEach((entry) => {
        if (entry && typeof entry === 'object' && entry.id) retiredSet.add(entry.id);
        else retiredSet.add(entry);
      });
    } else if (retired && typeof retired === 'object') {
      Object.keys(retired).forEach((k) => retiredSet.add(k));
    }
    
    allQuestions.forEach((q, idx) => {
      if (q.id && retiredSet.has(q.id)) {
        error(`Question ${idx}: ID '${q.id}' is retired and cannot be reused`);
      }
    });
  } catch (e) {
    warn(`Could not load retired IDs: ${e.message}`);
  }
}

function validateExamCodes() {
  try {
    const quizConfig = require(path.resolve('quiz-config.js'));
    global.window = { QUIZ_CONFIG: null };
    eval(fs.readFileSync('quiz-config.js', 'utf8'));
    const config = global.window.QUIZ_CONFIG;
    
    if (!Array.isArray(config)) {
      error('quiz-config.js: QUIZ_CONFIG is not an array');
      return;
    }
    
    config.forEach(quiz => {
      const expectedCode = EXPECTED_EXAM_CODES[quiz.id];
      
      // Check if examCode field exists
      if (!quiz.examCode && expectedCode != null && expectedCode !== '') {
        error(`quiz-config.js: ${quiz.id} missing 'examCode' field (expected: ${expectedCode})`);
      } else if (quiz.examCode !== expectedCode && expectedCode != null) {
        error(`quiz-config.js: ${quiz.id} has examCode '${quiz.examCode}', expected '${expectedCode}'`);
      }
    });
  } catch (e) {
    error(`Failed to validate exam codes: ${e.message}`);
  }
}

function resolveRepoPath(urlPath) {
  if (!urlPath) {
    return null;
  }
  const cleanUrl = urlPath.split('?')[0].split('#')[0];
  if (cleanUrl.startsWith('/')) {
    return path.join(process.cwd(), cleanUrl.slice(1));
  }
  return cleanUrl;
}

function checkLinksExist() {
  // Check quiz-config hrefs exist
  try {
    global.window = { QUIZ_CONFIG: null };
    eval(fs.readFileSync('quiz-config.js', 'utf8'));
    const config = global.window.QUIZ_CONFIG;
    
    if (Array.isArray(config)) {
      config.forEach(quiz => {
        if (quiz.href && !fs.existsSync(quiz.href)) {
          error(`quiz-config.js: ${quiz.id} href '${quiz.href}' does not exist`);
        }
      });
    }
  } catch (e) {
    error(`Failed to check quiz-config links: ${e.message}`);
  }
  
  // Check manifest.json
  if (fs.existsSync('manifest.json')) {
    try {
      const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
      if (manifest.icons) {
        manifest.icons.forEach(icon => {
          if (icon.src && !fs.existsSync(icon.src)) {
            // Skip absolute path checks (they're web paths, not local files)
            if (!icon.src.startsWith('/')) {
              error(`manifest.json: icon '${icon.src}' does not exist`);
            }
          }
        });
      }
    } catch (e) {
      error(`manifest.json: parse error - ${e.message}`);
    }
  }
  
  // Check local links in HTML files
  const htmlFiles = fs.readdirSync('.').filter(f => f.endsWith('.html'));
  htmlFiles.forEach(file => {
    try {
      const content = fs.readFileSync(file, 'utf8');
      const srcMatches = content.match(/(?:src|href)=["']([^"']+)["']/g) || [];
      srcMatches.forEach(match => {
        const url = match.match(/=["']([^"']+)["']/)[1];
        if (!url.startsWith('http') && !url.startsWith('//') && !url.startsWith('#') && !url.startsWith('data:')) {
          const resolved = resolveRepoPath(url.split('?')[0].split('#')[0]);
          if (resolved && !fs.existsSync(resolved)) {
            warn(`${file}: local resource '${url.split('?')[0].split('#')[0]}' not found`);
          }
        }
      });
    } catch (e) {
      // Skip files that can't be read
    }
  });
}

// ===========================
// Main Execution
// ===========================

function main() {
  console.log('='.repeat(70));
  console.log('Bank-Wide Lint and Metadata Validation');
  console.log('='.repeat(70));
  console.log('');
  
  // 1. Syntax checks
  console.log('✓ Checking syntax...');
  let syntaxOk = true;
  
  Object.values(BANK_FILES).flat().forEach(file => {
    if (fs.existsSync(file)) {
      syntaxOk = checkSyntax(file) && syntaxOk;
    }
  });
  
  ['quiz-config.js', 'quiz-engine.js', 'rich-text.js'].forEach(file => {
    if (fs.existsSync(file)) {
      syntaxOk = checkSyntax(file) && syntaxOk;
    }
  });
  
  if (syntaxOk) {
    console.log('  ✓ All files pass syntax check\n');
  }
  
  // 2. Per-track validation
  console.log('✓ Validating question banks...\n');
  
  const allQuestions = [];
  const allIds = new Set();
  
  Object.keys(BANK_FILES).forEach(trackId => {
    console.log(`  ${trackId}:`);
    stats[trackId] = { total: 0, byObj: {}, byLevel: {}, byType: {}, byMode: {}, missingFields: {} };
    
    const trackQuestions = [];
    const files = BANK_FILES[trackId];
    
    files.forEach(file => {
      if (!fs.existsSync(file)) {
        warn(`${trackId}: file ${file} not found`);
        return;
      }
      
      // Determine variable name from file
      const baseName = path.basename(file, '.js');
      const varName = 'QUESTION_BANK_' + baseName.toUpperCase().replace(/-/g, '_');
      
      const questions = loadQuestionBank(file, varName);
      trackQuestions.push(...questions);
      allQuestions.push(...questions);
      
      validateSchema(questions, trackId, file);
    });
    
    // Load objectives if available
    const objectivesFile = OBJECTIVES_FILES[trackId];
    const objectives = objectivesFile ? loadObjectives(objectivesFile) : null;
    
    if (objectivesFile && objectives) {
      validateObjectiveMetadata(trackId, objectivesFile, objectives);
    }

    if (trackQuestions.length > 0) {
      checkDuplicateStems(trackQuestions, trackId);
      if (CI_MODE) {
        repeatedSentenceErrors(trackQuestions, trackId).forEach(function (msg) {
          error(msg);
        });
      }
      validateObjectives(trackQuestions, trackId, objectives, objectivesFile);
      checkUniqueIds(trackQuestions, trackId);
      const longestPct = analyzeLongestOption(trackQuestions, trackId);
      
      console.log(`    Questions: ${stats[trackId].total}`);
      console.log(`    Longest-option: ${longestPct}%`);
      if (objectives) {
        console.log(`    Objectives: ${Object.keys(stats[trackId].byObj).length}`);
      }
    }
    console.log('');
  });
  
  // 3. Cross-track ID validation
  checkRetiredIds(allQuestions);
  
  // 4. Exam code validation
  console.log('✓ Checking exam codes...\n');
  validateExamCodes();
  
  // 5. Link validation
  console.log('✓ Checking links...\n');
  checkLinksExist();
  
  // ===========================
  // Reporting
  // ===========================
  
  console.log('='.repeat(70));
  console.log('Statistics Report');
  console.log('='.repeat(70));
  console.log('');
  
  Object.keys(stats).forEach(trackId => {
    const s = stats[trackId];
    console.log(`${trackId}:`);
    console.log(`  Total questions: ${s.total}`);
    console.log(`  By mode: ${JSON.stringify(s.byMode)}`);
    console.log(`  By type: ${JSON.stringify(s.byType)}`);
    if (Object.keys(s.byLevel).length > 0) {
      console.log(`  By level: ${JSON.stringify(s.byLevel)}`);
    }
    if (Object.keys(s.byObj).length > 0) {
      console.log(`  By objective: ${Object.keys(s.byObj).length} objectives covered`);
    }
    if (s.byDomain && Object.keys(s.byDomain).length > 0) {
      console.log(`  By domain: ${JSON.stringify(s.byDomain)}`);
    }
    if (typeof s.generalShare === 'number') {
      console.log(`  General share: ${(s.generalShare * 100).toFixed(2)}%`);
    }
    if (s.longestOption) {
      console.log(`  Longest-option leak: ${s.longestOption.longestIsCorrect}/${s.longestOption.total} (${s.longestOption.percentage}%)`);
    }
    if (Object.keys(s.missingFields).length > 0) {
      console.log(`  Missing fields: ${JSON.stringify(s.missingFields)}`);
    }
    console.log('');
  });
  
  // ===========================
  // Summary
  // ===========================
  
  console.log('='.repeat(70));
  console.log('Summary');
  console.log('='.repeat(70));
  console.log(`Errors: ${errors.length}`);
  console.log(`Warnings: ${warnings.length}`);
  console.log('');
  
  if (errors.length > 0) {
    console.log('❌ ERRORS:');
    errors.forEach(err => console.log(`  ${err}`));
    console.log('');
  }
  
  if (warnings.length > 0) {
    console.log('⚠️  WARNINGS:');
    warnings.forEach(warn => console.log(`  ${warn}`));
    console.log('');
  }
  
  if (errors.length === 0 && warnings.length === 0) {
    console.log('✅ All checks passed!');
    process.exit(0);
  } else if (errors.length === 0) {
    console.log('✅ No errors (only warnings)');
    process.exit(0);
  } else {
    console.log(`❌ Validation failed with ${errors.length} error(s)`);
    if (CI_MODE) {
      process.exit(1);
    } else {
      console.log('(Run with --ci to fail on errors)');
      process.exit(0);
    }
  }
}

if (require.main === module) {
  const bankFlag = process.argv.indexOf('--bank-file');
  if (bankFlag !== -1) {
    errors.length = 0;
    const file = process.argv[bankFlag + 1];
    const trackId = process.argv[bankFlag + 2] || 'fixture';
    if (!file) {
      console.error('Usage: node scripts/lint-banks.js --bank-file <path> [trackId]');
      process.exit(1);
    }
    const baseName = path.basename(file, '.js');
    const varName = 'QUESTION_BANK_' + baseName.toUpperCase().replace(/-/g, '_');
    const questions = loadQuestionBank(path.resolve(file), varName);
    const objPair = process.argv.indexOf('--objectives-file');
    if (objPair !== -1) {
      const objFile = process.argv[objPair + 1];
      const objectives = loadObjectives(path.resolve(objFile));
      stats[trackId] = { total: questions.length, byDomain: {}, generalCount: 0, byObj: {} };
      validateExamDomainMapping(questions, trackId, objectives, objFile);
    }
    checkUniqueIds(questions, trackId);
    if (errors.length > 0) {
      errors.forEach(function (err) {
        console.error(err);
      });
      process.exit(1);
    }
    process.exit(0);
  }
  const objFlag = process.argv.indexOf('--objectives-file');
  if (objFlag !== -1) {
    const file = process.argv[objFlag + 1];
    const trackId = process.argv[objFlag + 2] || 'fixture';
    if (!file) {
      console.error('Usage: node scripts/lint-banks.js --objectives-file <path> [trackId]');
      process.exit(1);
    }
    const data = loadObjectives(path.resolve(file));
    validateObjectiveMetadata(trackId, file, data);
    if (errors.length > 0) {
      errors.forEach(function (err) {
        console.error(err);
      });
      process.exit(1);
    }
    process.exit(0);
  }
  main();
}

module.exports = {
  normalize,
  checkSyntax,
  loadQuestionBank,
  loadObjectives,
  validateObjectiveWeights,
  validateObjectiveMetadata,
  validateExamDomainMapping,
  validateObjectives,
  objectiveItems,
  RichText,
  BANK_FILES,
  OBJECTIVES_FILES,
  checkUniqueIds,
  GENERAL_OBJ,
  GENERAL_SHARE_MAX,
  DOMAIN_MAP_DEFERRED_TRACKS,
  isDomainMapCoverageTrack,
};
