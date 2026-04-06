(function () {
  "use strict";
  try {
    if (!sessionStorage.getItem("cms_user_session_v1")) {
      window.location.replace("index.html");
    }
  } catch (e) {
    /* ignore */
  }
})();
