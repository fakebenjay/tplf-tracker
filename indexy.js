const spreadsheetId = '1MmpC7yWpaiFsKyxZFYvxeQ7_DYI1KKwk4gvfXEHeUj0';
var json;

// set the dimensions and margins of the graph
var margin = {
  top: 10,
  right: 15,
  bottom: 30,
  left: 140
};

var lineMargin = {
  top: 10,
  right: 70,
  bottom: 30,
  left: 70
};

var winWidth = window.innerWidth;
var rawWidth = document.getElementById('article-body').offsetWidth;
var w = rawWidth;
var h = rawWidth * (2.5 / 5);
var width = rawWidth;
var height = 300;

var states = {
  Alabama: 'Ala.',
  Alaska: 'Alaska',
  Arizona: 'Ariz.',
  Arkansas: 'Ark.',
  California: 'Calif.',
  Colorado: 'Colo.',
  Connecticut: 'Conn.',
  Delaware: 'Del.',
  'District of Columbia': 'D.C.',
  Florida: 'Fla.',
  Georgia: 'Ga.',
  Hawaii: 'Hawaii',
  Idaho: 'Idaho',
  Illinois: 'Ill.',
  Illinois: 'Ind.',
  Iowa: 'Iowa',
  Kansas: 'Kan.',
  Kentucky: 'Ky.',
  Louisiana: 'La.',
  Maine: 'Maine',
  Maryland: 'Md.',
  Mass: 'Mass.',
  Michigan: 'Mich.',
  Minnesota: 'Minn.',
  Mississippi: 'Miss.',
  Missouri: 'Mo.',
  Montana: 'Mont.',
  Nebraska: 'Neb.',
  Nevada: 'Nev.',
  'New Hampshire': 'N.H.',
  'New Jersey': 'N.J.',
  'New Mexico': 'N.M.',
  'New York': 'N.Y.',
  'North Carolina': 'N.C.',
  'North Dakota': 'N.D.',
  Ohio: 'Ohio',
  Oklahoma: 'Okla.',
  Oregon: 'Ore.',
  Pennsylvania: 'Pa.',
  'Rhode Island': 'R.I.',
  'South Carolina': 'S.C.',
  'South Dakota': 'S.D.',
  Tennessee: 'Tenn.',
  Texas: 'Texas',
  Utah: 'Utah',
  Vermont: 'Vt.',
  Virginia: 'Va.',
  Washington: 'Wash.',
  'West Virginia': 'W.Va.',
  Wisconsin: 'Wis.',
  Wyoming: 'Wyo.',
  Guam: 'Guam',
  'Northern Mariana Islands': 'Northern Mariana Islands',
  'Puerto Rico': 'Puerto Rico',
  'U.S. Virgin Islands': 'U.S. Virgin Islands'
};
var months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

//Define map projection
var projection = d3
  .geoAlbersUsaTerritories()
  .translate([w / 2.15, h / 2.11])
  .scale([rawWidth * 1.05]);

//Define path generator
var path = d3.geoPath().projection(projection);

var svg = d3
  .select('#chart-1 .chart')
  .append('svg')
  // .attr("width", w)
  // .attr("height", h)
  .attr('viewBox', `0 0 ${w} ${h}`)
  .attr('preserveAspectRatio', 'xMaxYMid meet');

d3.select('#reset-btn').on('click', reset);

//textures
var substantialTexture = textures
  .lines()
  .orientation('diagonal')
  .size(12)
  .strokeWidth(4)
  .stroke('#d66853')
  .background('#eff3f3');

var mixedTexture = textures
  .lines()
  .orientation('diagonal')
  .size(12)
  .strokeWidth(4)
  .stroke('#e1ce7a')
  .background('#eff3f3');

var minorTexture = textures
  .lines()
  .orientation('diagonal')
  .size(12)
  .strokeWidth(4)
  .stroke('#1b7365')
  .background('#eff3f3');

svg.call(substantialTexture);
svg.call(mixedTexture);
svg.call(minorTexture);

// var tooltip = d3.select("#chart-1")
//   .append('div')
//   .style('visibility', 'hidden')
//   .attr('class', 'my-tooltip')
//   .attr('id', 'tooltip-1')

var mapG = svg.append('g').attr('class', 'map-g');
var rectG = svg.append('g').attr('class', 'rect-g');
var textG = svg.append('g').attr('class', 'text-g');

var mapScale = d3.scaleLinear().domain([0, 5]).range(['#EFF3F3', '#364559']);

// var todayRaw = new Date('January 1, 2023');
// var todayMM = String(todayRaw.getMonth()).padStart(2, '0'); //January is 0!
// var todayYYYY = todayRaw.getFullYear();

// var startDate = new Date(2019, 0);
// var startMM = String(startDate.getMonth()).padStart(2, '0'); //January is 0!
// var startYYYY = startDate.getFullYear();

// var monthsPassed = (todayYYYY - startYYYY) * 12 + (todayMM - startMM);

// function reset() {
//   var $select = $('select.firms').selectize();
//   var control = $select[0].selectize;
//   control.clear();
//
//   quit()
// }

function mouseover() {
  d3.selectAll('.' + event.target.classList[1])
    .style('stroke-width', function () {
      var coeff = window.innerWidth > 640 ? 1 : window.innerWidth / 640;
      return 3 * coeff;
    })
    .style('opacity', 1)
    .raise();

  // d3.selectAll(
  //   '.' + event.target.classList[1].replaceAll('state-', 'small-label.')
  // )
  //   .attr('fill', function () {
  //     var rectFill = d3
  //       .select('rect.' + event.target.classList[1])
  //       .attr('fill')
  //       .toUpperCase();
  //     return rectFill === '#1B7365' || rectFill === '#D66853'
  //       ? '#EFF3F3'
  //       : '#292121';
  //   })
  //   .style('opacity', 1)
  //   .raise();

  d3.selectAll('text.state').raise();
}

function mouseout() {
  var $sel = $('select.state').selectize()[0];
  var $selVal = $sel.value;
  var $selClass = $selVal
    .toLowerCase()
    .replaceAll(' ', '-')
    .replaceAll('.', '');

  d3.selectAll('.state.' + event.target.classList[1])
    .style('stroke-width', function () {
      var coeff = window.innerWidth > 640 ? 1 : window.innerWidth / 640;
      return recapitalize(this.classList[1]) !== $sel.value &&
        this.attributes.fill.value.toUpperCase() === '#EFF3F3'
        ? 0.1
        : !!$selVal && recapitalize(this.classList[1]) === $selVal
          ? coeff * 3
          : coeff * 1.5;
    })
    .each(function (d) {
      if (this.style['stroke-width'] == '0.1px') {
        d3.select(this).lower();
      }
    });

  d3.selectAll('svg .state.' + event.target.classList[1])
    .style('stroke-width', function () {
      var width =
        this.attributes.fill.value.toUpperCase() === '#EFF3F3' &&
        (!$selVal || !this.classList[1].includes($selClass))
          ? 0.1
          : 1.5;
      var coeff = window.innerWidth > 640 ? 1 : window.innerWidth / 640;
      return width * coeff;
    })
    .style('opacity', function () {
      var opacity = !$selVal || this.classList[1].includes($selClass) ? 1 : 0.2;

      return opacity;
    });

  // if (!!$selVal) {
  //   d3.selectAll('.small-label').attr('fill', function () {
  //     var rectClass = 'rect.state-' + this.classList[1];
  //     return d3.select(rectClass).style('opacity') < 1 ||
  //       d3.select(rectClass).attr('fill').toUpperCase() == '#E1CE7A'
  //       ? '#292121'
  //       : '#292121';
  //   });

  //   if (
  //     !event.target.classList[1].includes($selClass) ||
  //     event.target.attributes.fill.value.toUpperCase() === '#E1CE7A'
  //   ) {
  //     d3.selectAll(
  //       `.small-label.${event.target.classList[1].replaceAll('state-', '')}`
  //     ).attr('fill', '#292121');
  //   } else {
  //     d3.selectAll(
  //       `.small-label.${event.target.classList[1].replaceAll('state-', '')}`
  //     ).attr('fill', '#EFF3F3');
  //   }
  // }
}

function click() {
  var targetClass = event.target.classList[1];

  var $sel = $('select.state').selectize()[0];

  if ($sel.value === '' || $sel.value !== recapitalize(targetClass)) {
    $sel.selectize.setValue(recapitalize(targetClass));
  } else {
    $sel.selectize.setValue('');
  }
}

function colorifyTable(d) {
  let status = d[3];

  if (status.toLowerCase().includes('substantial')) {
    return '#d66853';
  } else if (status.toLowerCase().includes('mixed')) {
    return '#e1c37a';
  } else if (status.toLowerCase().includes('minor')) {
    return '#1b7365';
  }
}

function colorify(d) {
  let keyV = Object.keys(d[4])[0];
  let keyF = Object.keys(d[4])[1];

  let status = d[4][keyV];

  if (d[3][keyV].toLowerCase().includes('enacted')) {
    if (status.toLowerCase().includes('substantial')) {
      return '#d66853';
    } else if (status.toLowerCase().includes('mixed')) {
      return '#e1c37a';
    } else if (status.toLowerCase().includes('minor')) {
      return '#1b7365';
    }
  } else {
    if (status.toLowerCase().includes('substantial')) {
      return substantialTexture.url();
    } else if (status.toLowerCase().includes('mixed')) {
      return mixedTexture.url();
    } else if (status.toLowerCase().includes('minor')) {
      return minorTexture.url();
    }
  }
}

function reset() {
  $('#crown-table').DataTable().search('').draw();
  $('select.state').selectize()[0].selectize.clear();
}

function filterFunction(d) {
  var keyC = Object.keys(d)[0];
  var keyV = Object.keys(d[keyC][1])[0];
  var keyF = Object.keys(d[keyC][4])[1];

  // let typeSelected = document.querySelector(
  //   "input[name='type']:checked"
  // ).value;
  let stateSelected = $('select.state').selectize()[0].value;

  let state = d[keyC][0][keyV];

  let stateBool = state === stateSelected || !stateSelected;

  // if (!dateBool) {
  //   debugger;
  // }

  // console.log(typeBool && courtBool && firmsBool && caseNumBool)
  if (stateBool) {
    return d;
  }
}

function populateDistricts(data) {
  var selectWrapper = document.querySelector('.select-wrapper');
  if (selectWrapper.innerHTML.includes('selectize-control district')) {
    selectWrapper.innerHTML = selectWrapper.innerHTML.replaceAll('&nbsp;', '');
    selectWrapper.removeChild(document.querySelector('select.state'));
    selectWrapper.removeChild(
      document.querySelector('.selectize-control.state')
    );

    var newSelect = document.createElement('select');
    newSelect.setAttribute('class', 'district');
    newSelect.setAttribute('name', 'district');
    newSelect.setAttribute('placeholder', 'Select a district');

    selectWrapper.insertBefore(newSelect, document.getElementById('reset-btn'));
    selectWrapper.insertBefore(
      document.createTextNode('\u00A0'),
      document.getElementById('reset-btn')
    );
  }

  var dataset = data.table.rows;

  dataset.forEach(function (d) {
    var keyC = Object.keys(d)[0];
    var keyV = Object.keys(d[keyC][1])[0];
    var keyF = Object.keys(d[keyC][4])[1];

    let state = d[keyC][0][keyV];
    var x = document.querySelector('select.state');
    var existingStates = Array.from(x).map(d => d.innerText);
    var option = document.createElement('option');
    option.text = state;
    if (!existingStates.includes(state)) {
      x.add(option);
    }
    // }
  });
  selectizeify('state');
}

function populateMap(data, $selVal) {
  d3.selectAll('path.state, rect.state').classed('inactive', true);
  var selClass = !!$selVal
    ? $selVal.toLowerCase().replaceAll(' ', '-').replaceAll('.', '')
    : '';

  d3.selectAll('.chart path.state, .chart rect.state')
    .attr('fill', '#EFF3F3')
    .style('stroke-width', 0.1);

  svg
    .selectAll('text.small-label')
    .attr('fill', function (d) {
      if (
        !!$selVal &&
        this.classList[1] !==
          $selVal.toLowerCase().replaceAll(' ', '-').replaceAll('.', '')
      ) {
        return '#292121';
      }

      // if (d.id === 'District of Columbia') {
      //   return '#EFF3F3';
      // }
      var keyC = Object.keys(json.table.rows[0])[0];
      var keyV = Object.keys(json.table.rows[0][keyC][4])[0];
      var keyF = Object.keys(json.table.rows[0][keyC][4])[1];

      var dataObj = json.table.rows.find(function (i) {
        return i[keyC][1][keyV] === d.id && !i[keyC][0];
      });

      if (!dataObj) {
        return '#292121';
      } else if (
        document
          .querySelector(
            `.state-${dataObj[keyC][0][keyV]
              .toLowerCase()
              .replaceAll(' ', '-')
              .replaceAll('.', '')}`
          )
          .attributes.fill.value.toUpperCase() === '#1B7365'
      ) {
        return '#EFF3F3';
      } else if (
        document
          .querySelector(
            `.state-${dataObj[keyC][0][keyV]
              .toLowerCase()
              .replaceAll(' ', '-')
              .replaceAll('.', '')}`
          )
          .attributes.fill.value.toUpperCase() === '#D66853'
      ) {
        return dataObj[keyC][3][keyV].includes('order') ? '#292121' : '#EFF3F3';
      } else {
        return '#EFF3F3';
      }
    })
    .style('opacity', 1);

  if (!!data) {
    var keyC = Object.keys(data.table.rows[0])[0];
    var keyV = Object.keys(data.table.rows[0][keyC][4])[0];
    var keyF = Object.keys(data.table.rows[0][keyC][4])[1];

    var stateData = data.table.rows;
    // .filter(function (d) {
    //   if (!!$selVal) {
    //     return d[keyC][1][keyV] === recapitalize($selVal) ? true : false;
    //   } else {
    //     return true;
    //   }
    // });

    // .filter(function (d) {
    //   if (!!$selVal) {
    //     return d[keyC][1][keyV] === recapitalize($selVal) ? true : false;
    //   } else {
    //     return true;
    //   }
    // });

    stateData.forEach(c => {
      var state = c[keyC][0][keyV];

      d3.selectAll(
        `path.state.state-${state
          .toLowerCase()
          .replaceAll(' ', '-')
          .replaceAll('.', '')}, rect.state.state-${state
          .toLowerCase()
          .replaceAll(' ', '-')
          .replaceAll('.', '')}`
      )
        .datum(c[keyC])
        .attr('fill', colorify)
        .style('opacity', function (d) {
          if (!$selVal) {
            return 1;
          } else if (recapitalize($selVal) === d[1][keyV]) {
            return 1;
          } else {
            return 0.2;
          }
        })
        .classed('inactive', function (d) {
          return false;
        })
        .style('stroke-width', function (d) {
          var coeff = window.innerWidth > 640 ? 1 : window.innerWidth / 640;

          return Array.from(this.classList).includes('inactive')
            ? 0.1
            : this.attributes.fill.value.toUpperCase() === '#EFF3F3' &&
                (!$selVal || recapitalize($selVal) !== d[1][keyV])
              ? 0.1
              : 1.5 * coeff;
        });

      if (!!$selVal) {
        svg
          .selectAll(
            `.state.state-${$selVal
              .toLowerCase()
              .replaceAll(' ', '-')
              .replaceAll('.', '')}`
          )
          .style('opacity', 1)
          .style('stroke-width', 1.5)
          .classed('inactive', false)
          .lower();

        svg
          .selectAll(
            `.small-label.${$selVal
              .toLowerCase()
              .replaceAll(' ', '-')
              .replaceAll('.', '')}`
          )
          .style('opacity', 1)
          .classed('inactive', false)
          .raise();

        svg.selectAll('.state').raise();

        d3.selectAll(`.small-label`).style('opacity', '1');
      } else {
        d3.selectAll(`.state, .small-label`).style('opacity', '1');
      }
    });
  }

  svg.selectAll('.invisible').remove();
  svg.selectAll('rect.inactive, path.inactive').lower();
}

// populate the data table with JSON data
function populateDataTable(data) {
  // clear the table before populating it with more data
  var table = $('#crown-table').DataTable().clear().draw();

  var dataset = data.table.rows;

  var keyC = Object.keys(data.table.rows[0])[0];
  var keyV = Object.keys(data.table.rows[0][keyC][1])[0];
  var keyF = Object.keys(data.table.rows[0][keyC][4])[1];

  dataset = dataset.filter(filterFunction);
  var length = dataset.length;

  for (var i = 0; i < dataset.length; i++) {
    let state = dataset[i][keyC][0][keyV];

    let billNum = !!dataset[i][keyC][1] ? dataset[i][keyC][1][keyV] : '';
    let billName = !!dataset[i][keyC][2] ? dataset[i][keyC][2][keyV] : '';
    let billLink = !!dataset[i][keyC][7] ? dataset[i][keyC][7][keyV] : '';
    let bill;

    if (!!billName) {
      bill = !!billLink
        ? `<a href='${billLink}' target='_blank'>${billNum}</a><br/><small>${billName}</small>`
        : `${billNum}<br/><small>${billName}</small>`;
    } else {
      bill = !!billLink
        ? `<a href='${billLink}' target='_blank'>${billNum}</a>`
        : billNum;
    }

    let status = dataset[i][keyC][3][keyV];
    let effect = dataset[i][keyC][4][keyV];
    let glance = dataset[i][keyC][5][keyV];

    let highlightsArr = dataset[i][keyC][6][keyV]
      .split('•')
      .map(d => d.trim().split('◦'))
      .filter(d => d != '');
    let highlights = '';

    for (let i = 0; i < highlightsArr.length; i++) {
      if (highlightsArr[i].length == 1) {
        highlights = highlights.concat('<li>' + highlightsArr[i][0] + '</li>');
      } else {
        let light = '<li>' + highlightsArr[i][0] + '<ul>';
        let sublights = highlightsArr[i]
          .slice(1)
          .map(d => '<li>' + d.trim() + '</li>')
          .join('');
        highlights = highlights.concat(light + sublights + '</ul></li>');
      }
    }

    var dataParam = [
      state,
      bill,
      status,
      effect,
      glance,
      '<ul>' + highlights + '</ul>'
    ];
    $('#crown-table').dataTable().fnAddData(dataParam);
  }
}

d3.json('district-courts.json').then(function (json) {
  var sortData = topojson
    .feature(json, json.objects.states)
    .features.sort((a, b) => {
      // var order = [
      //   'VT',
      //   'NH',
      //   'MA',
      //   'RI',
      //   'CT',
      //   'NJ',
      //   'DE',
      //   'MD',
      //   'DC',
      //   'PR',
      //   'VI',
      //   'GU',
      //   'MP'
      // ];
      var aComp = a.geometry.coordinates[0][0]
        .map(d => d[1])
        .sort((a, b) => b - a)[0];

      var bComp = b.geometry.coordinates[0][0]
        .map(d => d[1])
        .sort((a, b) => b - a)[0];
      return bComp - aComp;
    });

  mapG
    .selectAll('.state')
    .data(sortData)
    .enter()
    .append('path')
    .attr('d', path)
    .attr('class', d => {
      return `state state-${d.properties.STATE.toLowerCase()
        .replaceAll(' ', '-')
        .replaceAll('.', '')}`;
    })
    .style('stroke-width', 0.1)
    .attr('stroke', '#292121')
    .attr('stroke-opacity', 1)
    .attr('fill', '#eff3f3');

  var labelW = w / 15;
  var labelH = h / 15;
  var rectCounterState = 0;
  var labelCounterState = 0;
  var rectCounterTerr = 0;
  var labelCounterTerr = 0;

  var smallStates = ['VT', 'NH', 'MA', 'RI', 'CT', 'NJ', 'DE', 'MD', 'DC'];
  var smallTerr = ['PR', 'VI', 'GU', 'MP'];

  rectG
    .selectAll('rect')
    .data(sortData)
    .enter()
    .append('rect')
    .attr('class', function (d) {
      return smallStates.includes(d.properties.ABBR) ||
        smallTerr.includes(d.properties.ABBR)
        ? `state state-${d.properties.STATE.toLowerCase()
            .replaceAll(' ', '-')
            .replaceAll('.', '')}`
        : 'invisible';
    })
    .attr('fill', 'none')
    .attr('y', d => {
      var distAbbr =
        d.properties.ABBR.length == 2
          ? d.properties.ABBR
          : d.properties.ABBR.slice(0, 2) + '-' + d.properties.ABBR.slice(2);

      if (smallStates.includes(distAbbr)) {
        rectCounterState += 1;
        return h / 4 + rectCounterState * labelH;
      } else if (smallTerr.includes(distAbbr)) {
        rectCounterTerr += 1;
        return h / 4 + rectCounterTerr * labelH;
      }
    })
    .attr('x', d => {
      var distAbbr =
        d.properties.ABBR.length == 2
          ? d.properties.ABBR
          : d.properties.ABBR.slice(0, 2) + '-' + d.properties.ABBR.slice(2);

      var rectOffset = smallTerr.includes(distAbbr) ? 1 : 0;
      return w - labelW * 1.5 - labelW * rectOffset;
    })
    .attr('pointer-events', 'all')
    .attr('width', labelW)
    .attr('height', labelH)
    .style('stroke-width', '0.1')
    .attr('stroke', '#000');
  // .on('mouseover', function (d) {
  //   debugger;
  // })
  // .on('mouseout', function (d) {
  //   debugger;
  // })
  // .on('click', function (d) {
  //   debugger;
  // });
  // .on('click', click)
  // .on('mouseover', mouseover)
  // .on('mouseout', mouseout)
  // .on('mousemove', mousemove)
  // .on('mouseout', mouseout)

  textG
    .selectAll('text.small-label')
    .data(sortData)
    .enter()
    .append('text')
    .text(d => {
      var distAbbr =
        d.properties.ABBR.length == 2
          ? d.properties.ABBR
          : d.properties.ABBR.slice(0, 2) + '-' + d.properties.ABBR.slice(2);

      if (smallStates.includes(distAbbr) || smallTerr.includes(distAbbr)) {
        return distAbbr;
      } else {
        return '';
      }
    })
    .attr('text-anchor', 'middle')
    .attr('class', function (d) {
      return typeof d === 'string'
        ? 'invisible'
        : smallStates.includes(d.properties.ABBR) ||
            smallTerr.includes(d.properties.ABBR)
          ? `state ${d.properties.STATE.toLowerCase()
              .replaceAll(' ', '-')
              .replaceAll('.', '')} small-label`
          : 'invisible';
    })
    .style('pointer-events', 'none')
    .attr('font-weight', '500')
    .attr('stroke', 'white')
    .attr('stroke-width', () => {
      return window.innerWidth < 768 ? '2' : '3';
    })
    .style('paint-order', 'stroke fill')
    .attr('font-size', () => {
      return window.innerWidth < 768 ? '7pt' : '14pt';
    })
    .attr('x', d => {
      var distAbbr =
        d.properties.ABBR.length == 2
          ? d.properties.ABBR
          : d.properties.ABBR.slice(0, 2) + '-' + d.properties.ABBR.slice(2);

      var labelOffset = smallTerr.includes(distAbbr) ? 1 : 0;
      return w - labelW - labelW * labelOffset;
    })
    .attr('y', d => {
      var distAbbr =
        d.properties.ABBR.length == 2
          ? d.properties.ABBR
          : d.properties.ABBR.slice(0, 2) + '-' + d.properties.ABBR.slice(2);

      if (smallStates.includes(distAbbr)) {
        labelCounterState += 1;
        return h / 4 + labelH / 1.5 + labelCounterState * labelH;
      } else if (smallTerr.includes(distAbbr)) {
        labelCounterTerr += 1;
        return h / 4 + labelH / 1.5 + labelCounterTerr * labelH;
      }
    })
    .attr('width', labelW)
    .attr('height', labelH)
    .attr('font-family', 'sans-serif')
    .attr('fill', '#292121');

  mapG
    .append('path')
    .datum(topojson.mesh(json, json.objects.states))
    .attr('d', path)
    .attr('class', 'states-mesh')
    .attr('stroke-width', '.3')
    .attr('stroke', '#292121')
    // .attr('background-color', '#eff3f3')

    .attr('stroke-opacity', 1)
    .attr('fill', 'none');
});
