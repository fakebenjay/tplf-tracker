function tooltipText(values) {
  var keyC = Object.keys(values)[0];
  var keyV = Object.keys(values[keyC][0])[0];
  var keyF = Object.keys(values[keyC][13])[1];

  var caseName = values[keyC][0][keyV];
  var caseNum = values[keyC][1][keyV];
  var dist = values[keyC][2][keyV];
  var city = values[keyC][3][keyV];
  var status = values[keyC][16][keyV];
  var date = values[keyC][12][keyF];

  var dateClosed = !!values[keyC][14] ? values[keyC][14][keyF] : '';
  var closedText = !!dateClosed
    ? `<br/><div style="background-color:#D66853;color:white;padding:1px 3px;">Dismissed on ${dateClosed}</div>`
    : '';
  var refiledText = '';

  if (status.toLowerCase().includes('dismissed')) {
  } else if (status.toLowerCase().includes('refiled')) {
    var caseNameNew = values[keyC][8][keyV];
    var caseNumNew = values[keyC][9][keyV];
    var distNew = values[keyC][10][keyV];
    var cityNew = values[keyC][11][keyV];
    refiledText = `<div style="background-color:#1B7365;color:white;padding:1px 3px;">
    Refiled in ${distNew} (${cityNew}) as<br/><strong>${caseNameNew}</strong><br/>(${caseNumNew})
    </div>`;
  } else {
    var caseNameOld = !!values[keyC][4] ? values[keyC][4][keyV] : '';
    if (!!caseNameOld) {
      var caseNumOld = values[keyC][5][keyV];
      var distOld = values[keyC][6][keyV];
      var cityOld = values[keyC][7][keyV];
      refiledText = `<br/><div style="background-color:#E1CE7A;color:#292121;padding:1px 3px;">
        Previously filed and later dismissed in ${distOld} (${cityOld}) as<br/><strong>${caseNameOld}</strong><br/>(${caseNumOld})
        </div>`;
    }
  }
  return `<div style="text-align:center;">
  <h2 style="font-size:16pt;">${caseName}</h2>
  <div style="font-size:12pt;">${caseNum}<br/>filed on ${date}<br/>in ${dist} (${city})</div>
  ${closedText}
  ${refiledText}
  </div>`;
}

function topTT() {
  var offsetParent = document.querySelector('.chart').offsetParent;
  var offY = offsetParent.offsetTop;
  var cursorY = 15;

  var windowWidth = window.innerWidth;
  var ch = document.querySelector('.my-tooltip').clientHeight;
  var cy = d3.event.pageY - offY;
  var windowHeight = window.innerHeight;
  if (windowWidth > 767) {
    if (ch + cy >= windowHeight) {
      return cy - ch / 2 + 'px';
    } else {
      return cy - 28 + 'px';
    }
  }
}

function leftTT() {
  var offsetParent = document.querySelector('.chart').offsetParent;
  var offX = offsetParent.offsetLeft;
  var cursorX = 15;

  var windowWidth = window.innerWidth;
  var cw = document.querySelector('.my-tooltip').clientWidth;
  var cx = d3.event.pageX - offX;
  var bodyWidth = document.querySelector('.chart').clientWidth;

  if (windowWidth > 767) {
    if (cw + cx >= bodyWidth) {
      document
        .querySelector('.my-tooltip')
        .classList.remove('box-shadow-right');
      document.querySelector('.my-tooltip').classList.add('box-shadow-left');
      return cx - cw - cursorX + 'px';
    } else {
      document.querySelector('.my-tooltip').classList.remove('box-shadow-left');
      document.querySelector('.my-tooltip').classList.add('box-shadow-right');
      return cx + cursorX + 'px';
    }
  }
}
