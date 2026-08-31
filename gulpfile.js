var gulp       = require('gulp')
  , $          = require('gulp-load-plugins')()

gulp.task('test:js', function () {
  return gulp.src('tests/loader.spec.js')
    .pipe($.mocha())
})

gulp.task('test', gulp.series([ 'test:js' ]), function (done) {
  done()
})

gulp.task('default', gulp.series([ 'test' ]), function (done) {
  done()
})
