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
      document.querySelector('.dropdown-wrapper').innerHTML = '';
      document.querySelector('.dropdown-wrapper').innerHTML =
        "<select placeholder='Select a state' class='state' name='state'></select><span class='reset' id='reset-btn'>Reset</span>";

      document.querySelector('.table360-wrap').innerHTML = '';
      document.querySelector('.table360-wrap').innerHTML =
        "<table id='crown-table' class='table row-border'><thead><tr><th>State/Territory</th><th>Bill</th><th>Status</th><th>Effect</th><th>At a glance</th><th>Highlights</th></tr></thead><tbody></tbody></table>";
      return json;
    })
    .then(json => {
      dtify();

      populateDistricts(json);

      return json;
    })
    // .then(data => {
    //   // selectizeify('state');
    //   return data;
    // })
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

  // $.fn.dataTable.ext.search.push(
  //   function (settings, searchData, dataIndex, rowData, counter) {
  //     if (counter == settings.aiDisplay.length - 1) {
  //       var $sel = $('select.state').selectize()[0];
  //       populateMap(json, $sel.value);
  //     }
  //     return rowData;
  //   }
  // );

  function dtify() {
    $('#crown-table').dataTable({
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
        { width: '25%', targets: [2, 3] },
        { width: '35%', targets: [1] },
        { width: '15%', targets: [0] },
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
  }
});
