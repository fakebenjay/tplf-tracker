window.addEventListener('pageshow', function (event) {
  if (event.persisted) {
    window.location.reload();
  }
});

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

var parsedData = [];
var dtTable;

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

var svg;
var projection;
var path;
var substantialTexture;
var mixedTexture;
var minorTexture;
var mapG;
var rectG;
var textG;
var mapScale;
var selState = '';

projection = d3
  .geoAlbersUsaTerritories()
  .translate([w / 2.15, h / 2.11])
  .scale([rawWidth * 1.05]);

//Define path generator
path = d3.geoPath().projection(projection);

svg = d3
  .select('#chart-1 .chart')
  .append('svg')
  .attr('viewBox', `0 0 ${w} ${h}`)
  .attr('preserveAspectRatio', 'xMaxYMid meet');

//textures
substantialTexture = textures
  .lines()
  .orientation('diagonal')
  .size(12)
  .strokeWidth(4)
  .stroke('#d66853')
  .background('#eff3f3');

mixedTexture = textures
  .lines()
  .orientation('diagonal')
  .size(12)
  .strokeWidth(4)
  .stroke('#e1ce7a')
  .background('#eff3f3');

minorTexture = textures
  .lines()
  .orientation('diagonal')
  .size(12)
  .strokeWidth(4)
  .stroke('#1b7365')
  .background('#eff3f3');

svg.call(substantialTexture);
svg.call(mixedTexture);
svg.call(minorTexture);

mapG = svg.append('g').attr('class', 'map-g');
rectG = svg.append('g').attr('class', 'rect-g');
textG = svg.append('g').attr('class', 'text-g');

mapScale = d3.scaleLinear().domain([0, 5]).range(['#EFF3F3', '#364559']);

d3.json('district-courts.json').then(function (json) {
  var sortData = topojson
    .feature(json, json.objects.states)
    .features.sort((a, b) => {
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
        .replaceAll(',', '')
        .replaceAll('.', '')} inactive`;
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
            .replaceAll(',', '')
            .replaceAll('.', '')} inactive`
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
        return h / 15 + rectCounterState * labelH;
      } else if (smallTerr.includes(distAbbr)) {
        rectCounterTerr += 1;
        return h / 15 + rectCounterTerr * labelH;
      }
    })
    .attr('x', d => {
      var distAbbr =
        d.properties.ABBR.length == 2
          ? d.properties.ABBR
          : d.properties.ABBR.slice(0, 2) + '-' + d.properties.ABBR.slice(2);

      var rectOffset = smallTerr.includes(distAbbr) ? 0 : 1;
      return w * 1.03 - labelW * 1.5 - labelW * rectOffset;
    })
    .attr('pointer-events', 'all')
    .attr('width', labelW)
    .attr('height', labelH)
    .style('stroke-width', '0.1')
    .attr('stroke', '#000');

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
              .replaceAll(',', '')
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

      var labelOffset = smallTerr.includes(distAbbr) ? 0 : 1;
      return w * 1.03 - labelW - labelW * labelOffset;
    })
    .attr('y', d => {
      var distAbbr =
        d.properties.ABBR.length == 2
          ? d.properties.ABBR
          : d.properties.ABBR.slice(0, 2) + '-' + d.properties.ABBR.slice(2);

      if (smallStates.includes(distAbbr)) {
        labelCounterState += 1;
        return h / 15 + labelH / 1.5 + labelCounterState * labelH;
      } else if (smallTerr.includes(distAbbr)) {
        labelCounterTerr += 1;
        return h / 15 + labelH / 1.5 + labelCounterTerr * labelH;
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

svg.selectAll('.invisible').remove();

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
  d3.selectAll('.state.' + event.target.classList[1])
    .style('stroke-width', function () {
      var coeff = window.innerWidth > 640 ? 1 : window.innerWidth / 640;
      return this.classList[1] !== selState &&
        this.attributes.fill.value.toUpperCase() === '#EFF3F3'
        ? 0.1
        : !!selState && this.classList[1] === selState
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
        (!selState || !this.classList[1].includes(selState))
          ? 0.1
          : 1.5;
      var coeff = window.innerWidth > 640 ? 1 : window.innerWidth / 640;
      return width * coeff;
    })
    .style('opacity', function () {
      var opacity = !selState || this.classList[1].includes(selState) ? 1 : 0.2;

      return opacity;
    });
}

function click() {
  var targetClass = event.target.classList[1].replaceAll('state-', '');

  if (!selState || targetClass != selState) {
    selState = targetClass;

    svg
      .selectAll('rect.state:not(.inactive), path.state:not(.inactive)')
      .style('opacity', 0.2);

    svg
      .selectAll('.state-' + selState)
      .style('opacity', 1)
      .raise();
  } else {
    selState = '';
    svg
      .selectAll('rect.state:not(.inactive), path.state:not(.inactive)')
      .style('opacity', 1)
      .style('display', 'block');
  }
  dtTable.clear();
  populateDataTable(selState);
  dtTable.rows.add(parsedData).draw();
}

function colorifyTable(d) {
  let status = d.effect;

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
  dtTable.clear();
  selState = '';
  populateDataTable(selState);
  dtTable.rows.add(parsedData).draw();
  populateMap(json, selState);
}

function filterEval(input) {
  return function filter(row) {
    var keyC = Object.keys(row)[0];
    var keyV = Object.keys(row[keyC][0])[0];

    if (!input) {
      return true;
    } else {
      return row[keyC][0][keyV]
        .toLowerCase()
        .replaceAll(' ', '-')
        .replaceAll(',', '')
        .replaceAll('.', '') == input
        ? true
        : false;
    }
  };
}

function populateMap(data, sel) {
  svg.selectAll('.invisible').remove();

  d3.selectAll('path.state, rect.state').classed('inactive', true);
  var selClass = sel;

  d3.selectAll('.chart path.state, .chart rect.state')
    .attr('fill', '#EFF3F3')
    .style('stroke-width', 0.1);

  svg
    .selectAll('text.small-label')
    .attr('fill', function (d) {
      if (sel && this.classList[1] !== sel) {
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
              .replaceAll(',', '')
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
              .replaceAll(',', '')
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

    stateData.forEach(c => {
      var state = c[keyC][0][keyV];
      d3.selectAll(
        `path.state.state-${state
          .toLowerCase()
          .replaceAll(' ', '-')
          .replaceAll(',', '')
          .replaceAll('.', '')}, rect.state.state-${state
          .toLowerCase()
          .replaceAll(' ', '-')
          .replaceAll(',', '')
          .replaceAll('.', '')}`
      )
        .datum(c[keyC])
        .attr('fill', colorify)
        .style('opacity', function (d) {
          if (!selState) {
            return 1;
          } else if (recapitalize(selState) === d[1][keyV]) {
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

      if (!!sel) {
        svg
          .selectAll(`.state.state-${sel}`)
          .style('opacity', 1)
          .style('stroke-width', 1.5)
          .classed('inactive', false)
          .lower();

        svg
          .selectAll(`.small-label.state-${sel}`)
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

  svg.selectAll('rect.inactive, path.inactive').lower();
  return data;
}

// populate the data table with JSON data
function populateDataTable(input) {
  // clear the table before populating it with more data
  parsedData = [];
  var datasetRaw = json.table.rows;

  var keyC = Object.keys(json.table.rows[0])[0];
  var keyV = Object.keys(json.table.rows[0][keyC][1])[0];
  var keyF = Object.keys(json.table.rows[0][keyC][4])[1];

  var dataset = datasetRaw.filter(filterEval(input));

  var length = dataset.length;

  for (var i = 0; i < dataset.length; i++) {
    let state = dataset[i][keyC][0][keyV];

    let billNum = !!dataset[i][keyC][1] ? dataset[i][keyC][1][keyV] : '';
    let billName = !!dataset[i][keyC][2] ? dataset[i][keyC][2][keyV] : '';
    let billLink = !!dataset[i][keyC][7] ? dataset[i][keyC][7][keyV] : '';
    let bill;

    if (!!billName) {
      bill = `${billNum}<br/><small>${billName}</small>`;
    } else {
      bill = billNum;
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

    var billLink1 = !!dataset[i][keyC][7]
      ? `<a href='${dataset[i][keyC][7][keyV]}' target='_blank'>${dataset[i][keyC][1][keyV]}</a>`
      : '';
    var billLink2 = !!dataset[i][keyC][9]
      ? `<a href='${dataset[i][keyC][9][keyV]}' target='_blank'>${dataset[i][keyC][8][keyV]}</a>`
      : '';
    var billLink3 = !!dataset[i][keyC][11]
      ? `<a href='${dataset[i][keyC][11][keyV]}' target='_blank'>${dataset[i][keyC][10][keyV]}</a>`
      : '';
    var billLink4 = !!dataset[i][keyC][13]
      ? `<a href='${dataset[i][keyC][13][keyV]}' target='_blank'>${dataset[i][keyC][12][keyV]}</a>`
      : '';

    var billLinks = [billLink1, billLink2, billLink3, billLink4]
      .filter(d => !!d)
      .join('; ');

    parsedData.push({
      state: state,
      bill: bill,
      status: status,
      effect: effect,
      glance: glance,
      highlights: '<ul>' + highlights + '</ul>',
      billLinks: billLinks
    });
    // $('#crown-table').dataTable().fnAddData(dataParam);
  }
}

function recapitalize(str) {
  return str
    .split('-')
    .map(d => d.slice(0, 1).toUpperCase() + d.slice(1))
    .join(' ')
    .replaceAll('State ', '')
    .replaceAll('Us ', 'U.S. ')
    .replaceAll(' Of ', ' of ');
}

$(document).ready(function () {
  fetch(
    `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:json`
  )
    .then(res => res.text())
    .then(text => {
      json = JSON.parse(text.substr(47).slice(0, -2));
      var rows = json.table.rows.slice(1);
      var keyC = Object.keys(json.table.rows[0])[0];
      var keyV = Object.keys(json.table.rows[0][keyC][0])[0];

      if (json.table.rows[0]['c'][0]['v'].trim() === 'state') {
        json.table.rows = rows;
      }

      return json;
    })
    .then(data => {
      //   document.querySelector('.d3-container .chart').innerHTML = '';

      document.querySelector('.table360-wrap').innerHTML = '';
      document.querySelector('.table360-wrap').innerHTML =
        "<table id='crown-table' class='table row-border'><thead><tr><th></th><th>State/Territory</th><th>Bill</th><th>Status</th><th>Effect</th><th>At a glance</th><th>Highlights</th><th>Bill links</th></tr></thead><tbody></tbody></table>";

      return data;
    })
    .then(data => {
      return populateDataTable();
      return data;
    })
    .then(data => {
      dtTable = $('#crown-table').DataTable({
        dom: 'frtip',
        pageLength: 5,
        searching: false,
        // "scrollY": "500px",
        // "scrollCollapse": true,
        // "paging": false,
        // fixedHeader: {
        //   header: true,
        //   footer: true
        // },
        order: [3, 'desc'],
        responsive: {
          breakpoints: [
            {
              name: 'desktop',
              width: 768
            },
            {
              name: 'screen-xs',
              width: 767
            }
          ]
        },
        data: parsedData,
        columns: [
          {
            className: 'dt-control',
            orderable: false,
            data: null,
            defaultContent: ''
          },
          { data: 'state' },
          { data: 'bill' },
          { data: 'status' },
          { data: 'effect' },
          { data: 'glance' },
          { data: 'highlights' },
          { data: 'billLinks' }
        ],
        columnDefs: [
          { width: '24%', targets: [3, 4] },
          { width: '35%', targets: [2] },
          { width: '15%', targets: [1] },
          { width: '2%', targets: [0] },
          {
            className: 'desktop',
            targets: [4]
          },
          {
            className: 'screen-xs',
            targets: [5, 6, 7]
          }
        ],
        createdRow: function (row, data, dataIndex) {
          if (
            data.status.trim().toLowerCase().includes('proposed') ||
            data.status.trim().toLowerCase().includes('pending')
          ) {
            $(row).addClass('proposed');
          }

          var tableColor = colorifyTable(data);

          if (tableColor.toUpperCase() === '#1B7365') {
            $(row).addClass('minor');
          } else if (tableColor.toUpperCase() === '#D66853') {
            $(row).addClass('substantial');
          } else {
            $(row).addClass('mixed');
          }
        }
      });
      return data;
    })
    .then(data => {
      return populateMap(json, selState);
    })
    .then(json => {
      mapG
        .selectAll('path.state')
        .on('mouseover', mouseover)
        .on('mouseout', mouseout)
        .on('click', click);

      rectG
        .selectAll('rect.state, text.state')
        .on('mouseover', mouseover)
        .on('mouseout', mouseout)
        .on('click', click);

      d3.select('#reset-btn').on('click', reset);
    });
});
