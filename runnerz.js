function recapitalize(str) {
  return str
    .split('-')
    .map(d => d.slice(0, 1).toUpperCase() + d.slice(1))
    .join(' ')
    .replaceAll('State ', '')
    .replaceAll('Us ', 'U.S. ')
    .replaceAll(' Of ', ' of ');
}

function selectizeify(dropdown) {
  $(`select.${dropdown}`).selectize({
    create: false,
    items: null,
    persist: false,
    sortField: {
      field: 'text',
      direction: 'asc'
    },
    onChange: function (selected) {
      var sel = selected.toLowerCase().replaceAll(' ', '-').replaceAll('.', '');

      // if (!!selected) {
      //   svg
      //     .selectAll('rect.state, path.state, .citycircle')
      //     .classed('inactive', true)
      //     .style('display', 'none');

      //   svg
      //     .selectAll('.state-' + sel)
      //     .classed('inactive', false)
      //     .style('display', 'block')
      //     .raise();
      // } else {
      //   svg
      //     .selectAll('rect.state, path.state, .citycircle')
      //     .classed('inactive', false)
      //     .style('display', 'block');
      // }

      // svg.selectAll('text.clicked').classed('clicked', false);

      populateMap(json, sel);
      populateDataTable(json);

      if (!!sel) {
        d3.selectAll(`.state.state-${sel}`).style('stroke-width', function (d) {
          var coeff = window.innerWidth > 640 ? 1 : window.innerWidth / 640;
          var $selVal = $('select.state').selectize()[0].value;

          var keyV = !!d.length ? Object.keys(d[1])[0] : 'v';
          var stateName = !!d.length ? d[1][keyV] : d.id;
          return Array.from(this.classList).includes('inactive')
            ? 0.1
            : this.attributes.fill.value.toUpperCase() === '#EFF3F3' &&
                (!$selVal || recapitalize($selVal) !== stateName)
              ? 0.1
              : 1.5 * coeff;
        });
      }
    }
  });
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
    .then(json => {
      // var domainCounts = countify(json, false);

      // domainCounts.sort((a, b) => {
      //   return b.count - a.count;
      // });

      // var domainMax = domainCounts[0].count;
      // mapScale.domain([0, domainMax / 3]);

      populateDistricts(json);

      return json;
    })
    .then(data => {
      selectizeify('state');
      return data;
    })
    .then(data => {
      var $sel = $('select.state').selectize()[0];
      populateMap(data, $sel.value);
      populateDataTable(data);
      return data;
    })
    .then(json => {
      // d3.selectAll('.states-mesh')
      //   .on('click', function() {
      //     var $sel = $('select.district').selectize()[0]
      //     $sel.selectize.setValue('')
      //   })

      // d3.select('.chart svg:not(*)')
      //   .on('click', function() {
      //     var $sel = $('select.district').selectize()[0]
      //     if ($sel.value !== '') {
      //       $sel.selectize.setValue('')
      //     }
      //   })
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
    });

  // d3.select('.buttons-radio').on('change', function () {
  //   let searchVal = document.querySelector(
  //     '#realpage-table_filter input'
  //   ).value;

  //   if (!!searchVal) {
  //     $('#realpage-table').DataTable().search('').draw();
  //   }

  //   var $selFirmOld = $('select.firm').selectize()[0].selectize;
  //   var clickedFirm = $selFirmOld.getValue();

  //   caseNums = [];
  //   populateDistricts(json);
  //   populateFirms(json);

  //   var clickedDist = document.querySelector('.clicked');
  //   var $selDist = $('select.district').selectize()[0].selectize;

  //   if (!!clickedDist) {
  //     var distOptions = Object.keys($selDist.options);
  //     if (distOptions.includes(clickedDist.classList[1])) {
  //       $selDist.setValue(clickedDist.classList[1]);
  //     } else {
  //       d3.selectAll('.clicked').classed('clicked', false);
  //     }
  //   }

  //   if (!!clickedFirm) {
  //     var $selFirm = $('select.firm').selectize()[0].selectize;
  //     var firmOptions = Object.keys($selFirm.options);

  //     if (firmOptions.includes(clickedFirm)) {
  //       $selFirm.setValue(clickedFirm);
  //     }
  //   }

  //   d3.select('#reset-btn').on('click', reset);

  //   $('#realpage-table').DataTable().search(searchVal).draw();
  // });

  // d3.select('.select-wrapper')
  //   .on('change', function() {
  //

  //   })

  // jQuery.extend(jQuery.fn.dataTableExt.oSort, {
  //   'date-eu-pre': function (date) {
  //     date = date.replace(' ', '');
  //     debugger;

  //     if (!date) {
  //       return 0;
  //     }

  //     var year;
  //     var eu_date = date.split(/[\.\-\/]/);

  //     /*year (optional)*/
  //     if (eu_date[2]) {
  //       year = eu_date[2];
  //     } else {
  //       year = 0;
  //     }

  //     /*month*/
  //     var month = eu_date[0];
  //     if (month.length == 1) {
  //       month = 0 + month;
  //     }

  //     /*day*/
  //     var day = eu_date[1];
  //     if (day.length == 1) {
  //       day = 0 + day;
  //     }

  //     return (year + month + day) * 1;
  //   },

  //   'date-eu-asc': function (a, b) {
  //     return a < b ? -1 : a > b ? 1 : 0;
  //   },

  //   'date-eu-desc': function (a, b) {
  //     return a < b ? 1 : a > b ? -1 : 0;
  //   }
  // });

  $.fn.dataTable.ext.search.push(
    function (settings, searchData, dataIndex, rowData, counter) {
      if (counter == settings.aiDisplay.length - 1) {
        var $sel = $('select.state').selectize()[0];
        populateMap(json, $sel.value);
      }
      return rowData;
    }
  );

  $('.table').dataTable({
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
    order: [2, 'desc'],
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
    columnDefs: [
      { width: '27%', targets: [2, 3] },
      { width: '30%', targets: [1] },
      { width: '16%', targets: [0] },
      {
        className: 'desktop',
        targets: [3]
      },
      {
        className: 'screen-xs',
        targets: [4, 5]
      }
      // {
      //   targets: [3],
      //   render: function (data, type, full, meta) {
      //     if (type === 'sort') {
      //       var year = full[3].split(' ')[1];
      //       var rawMonth = (
      //         months.indexOf(full[3].split(' ')[0]) + 1
      //       ).toString();
      //       var month =
      //         rawMonth.toString().length > 1
      //           ? rawMonth.toString()
      //           : '0' + rawMonth.toString();

      //       return `<td data-order='${year + month}'>${full[3]}</td>`;
      //     }
      //     return data;
      //   }
      // }
    ],
    createdRow: function (row, data, dataIndex) {
      // if (data[0] === 'Washington, D.C.' || !data[0].includes(',')) {
      //   for (let i = 0; i < 4; i++) {

      //   }
      // }
      if (
        data[2].trim().toLowerCase().includes('proposed') ||
        data[2].trim().toLowerCase().includes('pending')
      ) {
        $(row).addClass('proposed');
      }
      if (!data[4]) {
        $(row).addClass('no-propose');
      }

      if (!data[5]) {
        $(row).addClass('no-pass');
      }

      if (!data[6]) {
        $(row).addClass('no-expire');
      }

      if (!data[7]) {
        $(row).addClass('no-link');
      }

      if (!data[7]) {
        $(row).addClass('no-desc');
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
});
