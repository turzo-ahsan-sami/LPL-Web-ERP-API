'use strict';

const gulp = require('gulp');
const compileSass = require('gulp-sass');
const minifyCSS = require('gulp-clean-css');
const compress = require('gulp-minify');


gulp.task('compileSass', function () {
    return gulp.src('src/assets/scss/*.scss')
        .pipe(compileSass.sync().on('error', compileSass.logError))
        .pipe(gulp.dest('src/assets/css'));
});

gulp.task('minifyCSS', () => {
    return gulp.src('src/assets/css/app.css')
        .pipe(minifyCSS())
        .pipe(gulp.dest('src/assets/css'));
});

gulp.task('sass', gulp.series('compileSass', 'minifyCSS'));

gulp.task('compress', function() {
    return gulp.src(['src/assets/js/chart.js', 'src/assets/js/custom.js', 'src/assets/js/library.js', 'src/assets/js/utility.js', 'src/assets/js/print.js'])
    .pipe(compress())
    .pipe(gulp.dest('src/assets/js'))
});


gulp.task('watch', function () {
    gulp.watch('src/assets/scss/*.scss', gulp.series('sass'));
});



//////////////////////////////////////////////////////////////////////////////////

// var gulp = require('gulp');
// var sass = require('gulp-sass');


// gulp.task('default',['watch']);

// gulp.task('sass',function(){
//     return gulp.src('src/assets/scss/*.scss')
//                 .pipe(sass())
//                 .pipe(gulp.dest('src/assets/css'));
// });


// gulp.task('watch',function(){
//     return gulp.watch('src/assets/scss/*.scss',['sass']);
// })


////////////////////////////////////////////////////////////////////////////////


// 'use strict';

// var gulp = require('gulp');
// var sass = require('gulp-sass');

// var cleanCSS = require('gulp-clean-css');
// var minify = require('gulp-minify');

// gulp.task('sass', function () {
//     return gulp.src('src/assets/scss/*.scss')
//         .pipe(sass.sync().on('error', sass.logError))
//         .pipe(gulp.dest('src/assets/css'));
// });


// gulp.task('watch', function () {
//     gulp.watch('src/assets/scss/*.scss', gulp.series('sass'));
// });



// gulp.task('minify-css', () => {
//     return gulp.src('src/assets/css/app.css')
//         .pipe(cleanCSS())
//         .pipe(gulp.dest('src/assets/css'));
// });


// gulp.task('minify-js', function() {
//     return gulp.src(['src/assets/js/custom.js', 'src/assets/js/library.js', 'src/assets/js/utility.js', 'src/assets/js/print.js'])
//       .pipe(minify())
//       .pipe(gulp.dest('src/assets/js'))
// });