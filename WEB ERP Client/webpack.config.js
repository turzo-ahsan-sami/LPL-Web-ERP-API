const path = require('path');

module.exports = {
  entry: {
    'bundle.js': [
      // path.resolve(__dirname, 'src/assets/js/jquery.js'),
      // path.resolve(__dirname, 'src/assets/js/jquery-ui.js'),
      // path.resolve(__dirname, 'src/assets/js/popper.js'),
      // path.resolve(__dirname, 'src/assets/js/bootstrap.js'),
      // path.resolve(__dirname, 'src/assets/js/moment.js'),
      // path.resolve(__dirname, 'src/assets/js/daterangepicker.js'),
      // path.resolve(__dirname, 'src/assets/js/chartLoader.js'),

      path.resolve(__dirname, 'src/assets/js/custom.js'),
      path.resolve(__dirname, 'src/assets/js/library.js'),
      path.resolve(__dirname, 'src/assets/js/utility.js'),
      path.resolve(__dirname, 'src/assets/js/print.js'),
      path.resolve(__dirname, 'src/assets/js/table2xls.js'),
      path.resolve(__dirname, 'src/assets/js/chart.js'),
      path.resolve(__dirname, 'src/assets/js/salesReportChart.js')
    ]
  },
  output: {
    filename: '[name]',
    path: path.resolve(__dirname, 'src/assets/js'),
  },
  optimization:{
    minimize: false
  }
};