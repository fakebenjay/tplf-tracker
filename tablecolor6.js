var changeScale = d3
  .scaleLinear()
  .range(['#DB4325', '#EFF3F3', '#006164'])
  .domain([-23.9, 0, 23.9]);

var vacancyScale = d3
  .scaleLinear()
  .range(['#EFF3F3', '#364559'])
  .domain([0, 26.2]);

d3.selectAll('.citywrapper .increase strong.pct')
  .style('background-color', function () {
    var val = this.innerText.replaceAll('&nbsp;', '').replaceAll('%', '');
    return this.parentElement.innerText.includes('increased')
      ? changeScale(-1 * val)
      : changeScale(val);
  })
  .style('color', function () {
    var val = this.innerText.replaceAll('&nbsp;', '').replaceAll('%', '');
    return val > 11 ? '#eff3e3' : '#292121';
  });

d3.selectAll('.citywrapper .quarter span.pct')
  .style('background-color', function () {
    var val = this.innerText.replaceAll('&nbsp;', '').replaceAll('%', '');
    return vacancyScale(val);
  })
  .style('color', function () {
    var val = this.innerText.replaceAll('&nbsp;', '').replaceAll('%', '');
    return val > 13 ? '#eff3e3' : '#292121';
  });
