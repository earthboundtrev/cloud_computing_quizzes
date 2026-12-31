/**
 * Cloud Cram – simple offline-first service worker.
 * Precaches all pages and scripts; serves from cache when available (offline or on).
 */
'use strict';

const CACHE_NAME = 'cloudcram-v109';

const PRECACHE_PATHS = [
  '/index.html',
  '/manifest.json',
  '/oci_foundations_quiz.html',
  '/gcp_cloud_digital_leader_quiz.html',
  '/gcp_professional_cloud_architect_quiz.html',
  '/gcp_associate_cloud_engineer_quiz.html',
  '/az900_azure_fundamentals_quiz.html',
  '/az104_azure_administrator_quiz.html',
  '/az305_azure_solutions_architect_quiz.html',
  '/ai901_azure_ai_fundamentals_quiz.html',
  '/aws_mlea_quiz.html',
  '/aws_data_engineering_quiz.html',
  '/aws_genai_quiz.html',
  '/aws_aif_quiz.html',
  '/terraform_associate_quiz.html',
  '/cissp_quiz.html',
  '/secai_quiz.html',
  '/rhcsa10_quiz.html',
  '/rhce_quiz.html',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-512-maskable.png',
  '/icons/apple-touch-icon.png',
  '/icons/favicon-32.png',
  '/favicon.ico',
  '/css/quiz-common.css',
  '/rich-text.js',
  '/quiz-engine.js',
  '/app-reset.js',
  '/storage-keys.js',
  '/storage-write-guard.js',
  '/storage-tab-merge.js',
  '/reminder-server.js',
  '/data-export.js',
  '/data-import.js',
  '/data/oci-questions.js',
  '/data/gcp-questions.js',
  '/data/gcp-pca-questions.js',
  '/data/gcp-pca-case-studies.js',
  '/data/gcp-pca-scenario-questions.js',
  '/data/gcp-ace-questions.js',
  '/data/az900-questions.js',
  '/data/ai901-questions.js',
  '/data/az104-questions.js',
  '/data/az104-extra-questions.js',
  '/data/az104-boost-questions.js',
  '/data/az104-case-studies.js',
  '/data/az104-scenario-questions.js',
  '/data/az305-questions.js',
  '/data/az305-extra-questions.js',
  '/data/az305-boost-questions.js',
  '/data/az305-case-studies.js',
  '/data/az305-scenario-questions.js',
  '/data/gcp-ace-extra-questions.js',
  '/data/aws-mlea-extra-questions.js',
  '/data/aws-dea-extra-questions.js',
  '/data/aws-mlea-questions.js',
  '/data/aws-data-engineering-questions.js',
  '/data/aws-genai-questions.js',
  '/data/cissp-objectives.js',
  '/data/cissp-questions.js',
  '/data/cissp-ramp-questions.js',
  '/data/cissp-case-studies.js',
  '/data/cissp-scenario-questions.js',
  '/data/aws-mlea-case-studies.js',
  '/data/aws-mlea-scenario-questions.js',
  '/data/aws-dea-case-studies.js',
  '/data/aws-dea-scenario-questions.js',
  '/data/aws-genai-case-studies.js',
  '/data/aws-genai-scenario-questions.js',
  '/data/aws-genai-objectives.js',
  '/data/aws-genai-task-topics.js',
  '/data/aws-genai-ramp-questions.js',
  '/data/aws-aif-objectives.js',
  '/data/aws-aif-task-topics.js',
  '/data/aws-aif-questions.js',
  '/aws-genai-topic-migration.js',
  '/data/secai-case-studies.js',
  '/data/secai-scenario-questions.js',
  '/data/secai-questions.js',
  '/data/terraform-objectives.js',
  '/data/terraform-questions.js',
  '/data/terraform-extra-questions.js',
  '/data/terraform-ramp-questions.js',
  '/data/rhcsa10-objectives.js',
  '/data/rhcsa10-questions.js',
  '/data/rhcsa10-extra-questions.js',
  '/data/rhcsa10-gap-questions.js',
  '/data/rhcsa10-question-id-map.js',
  '/data/rhce-questions.js',
  '/data/rhce-ramp-questions.js',
  '/data/rhce-lab-tasks.js',
  '/data/rhce-objectives.js',
  '/rhce-lab-ui.js',
  '/data/retired-ids.json',
  '/quiz-init-oci.js',
  '/quiz-init-gcp.js',
  '/quiz-init-gcp-pca.js',
  '/quiz-init-gcp-ace.js',
  '/quiz-init-az900.js',
  '/quiz-init-ai901.js',
  '/quiz-init-az104.js',
  '/quiz-init-az305.js',
  '/quiz-init-aws-mlea.js',
  '/quiz-init-aws-data-engineering.js',
  '/quiz-init-aws-genai.js',
  '/quiz-init-aws-aif.js',
  '/quiz-init-terraform.js',
  '/quiz-init-cissp.js',
  '/quiz-init-secai.js',
  '/quiz-init-rhcsa10.js',
  '/quiz-init-rhce.js',
  '/reserved-key-names.js',
  '/rhcsa-migration.js',
  '/ai901-migration.js',
  '/rhcsa10-question-id-utils.js',
  '/rhcsa10-question-id-migration.js',
  '/quiz-config.js',
  '/quiz-nav.js',
  '/brain-dump.js',
  '/motivation.js',
  '/session-streak.js',
  '/xp-levels.js',
  '/learning-badges.js',
  '/gamification.js',
  '/srs.js',
  '/readiness-engine.js',
  '/readiness-persist.js',
  '/readiness-ui.js',
  '/readiness-hub.js',
  '/readiness-catalog.js',
  '/exams-pass-defaults.js',
  '/exams-persist.js',
  '/exams-ui.js',
  '/daily-plan-engine.js',
  '/daily-plan-hub.js',
  '/daily-plan-launch.js',
  '/daily-plan-session.js',
  '/daily-plan-track.js',
  '/daily-plan-ui.js',
  '/post-exam.js',
  '/push-local-settings.js',
  '/reminder-copy.js',
  '/reminder-schedule.js',
  '/reminder-native.js',
  '/sw-register.js',
  '/index-init.js',
  '/vendor/sortablejs/Sortable.min.js',
  '/vendor/sortablejs/LICENSE',
  '/capacitor-env.js',
  '/native-app.js',
  '/build-meta.js'
];

function fullUrl(path) {
  return self.location.origin + path;
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_PATHS.map(fullUrl));
    })
  );
});

self.addEventListener('message', function (event) {
  if (!event.data || event.data.type !== 'SKIP_WAITING') return;
  if (event.origin && event.origin !== self.location.origin) return;
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.filter(function (name) {
          return name !== CACHE_NAME && name.indexOf('cloudcram-') === 0;
        }).map(function (name) {
          return caches.delete(name);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      var fetchPromise = fetch(event.request).then(function (response) {
        if (!response || response.status !== 200 || response.type !== 'basic') return response;
        var clone = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, clone);
        });
        return response;
      }).catch(function (err) {
        if (cached) return cached;
        return caches.match('/index.html', { ignoreSearch: true }).then(function (fallback) {
          return fallback || new Response('Offline', { status: 503, statusText: 'Offline' });
        });
      });

      return cached || fetchPromise;
    })
  );
});
