window.addEventListener('pageshow', function (event) {
  if (event.persisted) {
    window.location.reload();
  }
});

function loadScript(url, callback) {
  var script = document.createElement('script');
  script.type = 'text/javascript';

  if (script.readyState) {
    //IE
    script.onreadystatechange = function () {
      if (script.readyState == 'loaded' || script.readyState == 'complete') {
        script.onreadystatechange = null;
        callback();
      }
    };
  } else {
    //Others
    script.onload = function () {
      callback();
    };
  }

  script.src = url;
  document.getElementsByTagName('body')[0].appendChild(script);
}

$(window).load(function () {
  loadScript(
    'https://assets.law360news.com/2501000/2501351/index7.js',
    // 'index7.js',

    function () {
      loadScript(
        'https://assets.law360news.com/2501000/2501351/runner7.js',
        // 'runner7.js',

        function () {
          return null;
        }
      );
    }
  );
});
