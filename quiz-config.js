/**
 * Single source of truth for quiz order and closed/completed state.
 * Order in this array = default order. User can reorder on index (saved to localStorage.quizOrder).
 * Set closed: true to show a quiz as completed (badge on index).
 *
 * Deploy: To force clients to load new JS/CSS after a deploy, bump the cache version in all HTML
 * files: change ?v=2 to ?v=3 (or next number) on script and link hrefs.
 */
window.QUIZ_CONFIG = [
  { id: 'oci', navLabel: 'OCI', name: 'OCI Foundations Associate', href: 'oci_foundations_quiz.html', desc: '1Z0-1085-26 • OCI ↔ AWS comparison &amp; exam-style', cardClass: 'oci', closed: false, examCode: '1Z0-1085-26' },
  { id: 'gcp', navLabel: 'GCP', name: 'GCP Cloud Digital Leader', href: 'gcp_cloud_digital_leader_quiz.html', desc: 'GCP ↔ AWS comparison &amp; exam-style', cardClass: 'gcp', closed: false, examCode: 'Cloud Digital Leader' },
  { id: 'gcp_pca', navLabel: 'GCP PCA', name: 'GCP Professional Cloud Architect', href: 'gcp_professional_cloud_architect_quiz.html', desc: 'Architect scenarios • case-study mini-exams • GCP ↔ AWS', cardClass: 'gcp', closed: false, examCode: 'Professional Cloud Architect' },
  { id: 'gcp_ace', navLabel: 'GCP ACE', name: 'GCP Associate Cloud Engineer', href: 'gcp_associate_cloud_engineer_quiz.html', desc: '200+ Q • gcloud, GCE, GKE, VPC, IAM, monitoring &amp; security', cardClass: 'gcp', closed: false, examCode: 'Associate Cloud Engineer' },
  { id: 'az900', navLabel: 'Azure', name: 'AZ-900 Azure Fundamentals', href: 'az900_azure_fundamentals_quiz.html', desc: 'Microsoft Certified: Azure Fundamentals • Azure ↔ AWS &amp; exam-style', cardClass: 'azure', closed: false, examCode: 'AZ-900' },
  { id: 'az104', navLabel: 'AZ-104', name: 'AZ-104 Azure Administrator Associate', href: 'az104_azure_administrator_quiz.html', desc: '210+ Q • case-study mini-exams • admin ops • Azure ↔ AWS', cardClass: 'azure', closed: false, examCode: 'AZ-104' },
  { id: 'az305', navLabel: 'AZ-305', name: 'AZ-305 Azure Solutions Architect Expert', href: 'az305_azure_solutions_architect_quiz.html', desc: '255+ Q • case-study blocks • closest to AWS SAA • Azure ↔ AWS', cardClass: 'azure', closed: false, examCode: 'AZ-305' },
  { id: 'ai901', navLabel: 'AI-901', name: 'AI-901 Microsoft Azure AI Fundamentals', href: 'ai901_azure_ai_fundamentals_quiz.html', desc: 'Microsoft Certified: Azure AI Fundamentals • OpenAI, ML, Document Intelligence, Speech, etc.', cardClass: 'azure', closed: false, examCode: 'AI-901' },
  { id: 'aws_mlea', navLabel: 'AWS MLA', name: 'AWS ML Engineer Associate', href: 'aws_mlea_quiz.html', desc: '210+ Q • case-study mini-exams • SageMaker &amp; ML ops', cardClass: 'aws', closed: false, examCode: 'MLA-C02' },
  { id: 'aws_dea', navLabel: 'AWS DEA', name: 'AWS Data Engineer Associate', href: 'aws_data_engineering_quiz.html', desc: '215+ Q • case-study blocks • Glue, Kinesis, Redshift, Lake Formation', cardClass: 'aws', closed: false, examCode: 'DEA-C01' },
  { id: 'terraform', navLabel: 'Terraform', name: 'HashiCorp Certified: Terraform Associate (004)', href: 'terraform_associate_quiz.html', desc: '004 • 500+ Q • labs in terraform-labs/ • lifecycle, validation, ephemeral, HCP', cardClass: 'terraform', closed: false, examCode: '004' },
  { id: 'aws_genai', navLabel: 'AWS GenAI', name: 'AWS Certified Generative AI Developer – Professional', href: 'aws_genai_quiz.html', desc: '315 Q • AIP-C01 • multi-select + scenarios', cardClass: 'aws', closed: false, examCode: 'AIP-C01' },
  {
    id: 'aws_aif',
    navLabel: 'AWS AIF',
    name: 'AWS Certified AI Practitioner (AIF-C01)',
    href: 'aws_aif_quiz.html',
    desc: '0 Q • AIF-C01 • fundamentals + GenAI',
    hubBankVar: 'QUESTION_BANK_AWS_AIF',
    descTail: 'AIF-C01 • fundamentals + GenAI',
    cardClass: 'aws',
    closed: false,
    examCode: 'AIF-C01'
  },
  { id: 'cissp', navLabel: 'CISSP', name: 'CISSP', href: 'cissp_quiz.html', desc: '8 domains • scenario blocks • CAT-style judgment questions', cardClass: 'cissp', closed: false, examCode: 'CISSP' },
  { id: 'secai', navLabel: 'SecAI+', name: 'CompTIA SecAI+', href: 'secai_quiz.html', desc: 'CY0-001 • scenario mini-exams • securing AI &amp; GRC', cardClass: 'secai', closed: false, examCode: 'CY0-001' },
  { id: 'rhcsa10', navLabel: 'RHCSA (RHEL 10)', name: 'RHCSA (EX200, RHEL 10)', href: 'rhcsa10_quiz.html', desc: 'EX200 • 295 Q • RHEL 10 • GPT, Flatpak, tuned, systemd timers', cardClass: 'redhat', closed: false, examCode: 'EX200' },
  { id: 'rhce', navLabel: 'RHCE', name: 'RHCE (EX294)', href: 'rhce_quiz.html', desc: 'EX294 • 231 MCQ + 28 podman labs • AU294 course baseline (Navigator)', cardClass: 'redhat', closed: false, examCode: 'EX294' },
];

var QUIZ_COMPLETED_KEY = 'quizCompleted';

/** Returns set of quiz ids the user has marked complete (from index checkbox). */
window.getQuizCompletedIds = function () {
  try {
    var raw = localStorage.getItem(QUIZ_COMPLETED_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
};

/** Set one quiz as complete or not; updates localStorage. */
window.setQuizCompleted = function (id, completed) {
  var ids = window.getQuizCompletedIds();
  var i = ids.indexOf(id);
  if (completed && i === -1) ids.push(id);
  else if (!completed && i !== -1) ids.splice(i, 1);
  if (window.cloudCramStorageWritesBlocked && window.cloudCramStorageWritesBlocked()) return;
  try { localStorage.setItem(QUIZ_COMPLETED_KEY, JSON.stringify(ids)); } catch (e) {}
};

/** Returns QUIZ_CONFIG in display order (saved order from localStorage, or default). */
window.getQuizOrderedConfig = function () {
  var config = window.QUIZ_CONFIG;
  if (!config || !config.length) return config;
  try {
    var raw = localStorage.getItem('quizOrder');
    var order = raw ? JSON.parse(raw) : null;
    if (!Array.isArray(order) || !order.length) return config.slice();
    var byId = {};
    for (var i = 0; i < config.length; i++) byId[config[i].id] = config[i];
    var out = [];
    for (var j = 0; j < order.length; j++) {
      if (byId[order[j]]) out.push(byId[order[j]]);
    }
    for (var k = 0; k < config.length; k++) {
      if (out.indexOf(config[k]) === -1) out.push(config[k]);
    }
    return out;
  } catch (e) {}
  return config.slice();
};
