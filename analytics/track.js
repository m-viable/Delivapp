/**
 * Delivapp — analytics wrapper.
 *
 * Everything the site tracks goes through this file. Two reasons: the event
 * spec stays enforceable, and swapping or adding a destination later touches
 * one function instead of every component.
 *
 * Load it after analytics/ga4-snippet.html. It has no dependencies and works
 * as a plain <script> or an ES module.
 *
 * Debug mode (localhost, or ?analytics_debug=1) fetches analytics/events.json
 * and warns about unknown events, missing required params, and stray params.
 * Production never fetches the spec and never validates — the checks are a
 * development aid, not a runtime cost.
 */
(function (global) {
  'use strict';

  var SPEC_URL = '/analytics/events.json';

  var debug =
    /(^|\.)localhost$/.test(global.location.hostname) ||
    global.location.hostname === '127.0.0.1' ||
    /[?&]analytics_debug=1(&|$)/.test(global.location.search);

  var spec = null;
  if (debug) {
    global
      .fetch(SPEC_URL)
      .then(function (res) {
        return res.ok ? res.json() : Promise.reject(new Error(res.status + ' fetching ' + SPEC_URL));
      })
      .then(function (json) {
        spec = json;
      })
      .catch(function (err) {
        console.warn('[analytics] spec unavailable, validation disabled:', err.message);
      });
  }

  function gtag() {
    global.dataLayer = global.dataLayer || [];
    global.dataLayer.push(arguments);
  }

  /**
   * Warn about anything that does not match events.json. Returns nothing and
   * never throws — a bad event should still reach GA4 so the discrepancy is
   * visible in reports too, not just the console.
   */
  function validate(name, params) {
    if (!spec) return;

    var definition = null;
    for (var i = 0; i < spec.events.length; i++) {
      if (spec.events[i].name === name) {
        definition = spec.events[i];
        break;
      }
    }
    if (!definition) {
      console.warn('[analytics] "' + name + '" is not in events.json. Add it to the spec before shipping.');
      return;
    }

    var declared = {};
    definition.params.forEach(function (param) {
      declared[param.name] = param;
      if (param.required && (params[param.name] === undefined || params[param.name] === '')) {
        console.warn('[analytics] "' + name + '" is missing required param "' + param.name + '".');
      }
    });

    Object.keys(params).forEach(function (key) {
      if (!declared[key]) {
        console.warn('[analytics] "' + name + '" has undeclared param "' + key + '".');
      }
    });
  }

  /**
   * Fire an event. Params are optional; undefined and null values are dropped
   * so GA4 does not record empty strings as a distinct dimension value.
   */
  function track(name, params) {
    var payload = {};
    var source = params || {};
    Object.keys(source).forEach(function (key) {
      if (source[key] !== undefined && source[key] !== null) {
        payload[key] = source[key];
      }
    });

    validate(name, payload);

    if (debug) {
      console.debug('[analytics]', name, payload);
    }

    gtag('event', name, payload);
  }

  /**
   * Send a page_view. Call once on load and again on every client-side route
   * change — the base snippet disables automatic pageviews so both paths look
   * identical in reporting.
   */
  function trackPageView(overrides) {
    var params = {
      page_location: global.location.href,
      page_title: global.document.title,
      page_referrer: global.document.referrer || undefined
    };
    var source = overrides || {};
    Object.keys(source).forEach(function (key) {
      params[key] = source[key];
    });
    track('page_view', params);
  }

  /**
   * Update consent after the visitor chooses. Pass true to grant.
   * Call this from the cookie banner, not on load — the defaults in
   * ga4-snippet.html already cover the pre-choice state.
   */
  function setConsent(granted) {
    var state = granted ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state
    });
  }

  var analytics = {
    track: track,
    trackPageView: trackPageView,
    setConsent: setConsent
  };

  global.analytics = analytics;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = analytics;
  }
})(typeof window !== 'undefined' ? window : globalThis);
