const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const sourcemaps = require('gulp-sourcemaps');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');

function comprimeJavaScript() {
    return gulp.src('./source/script/*.js')
        .pipe(uglify())
        .pipe(gulp.dest('./build/script'))
}

function comprimeImages() {
    return gulp.src('./source/images/*')
        .pipe(imagemin())
        .pipe(gulp.dest('./build/images'))
}

function compilaSass() {
   return gulp.src('./source/*.scss')
        .pipe(sourcemaps.init())
        .pipe(sass({
        outputStyle: 'compressed'
         }))
        .pipe(sourcemaps.write('./maps'))
        .pipe(gulp.dest('./build/styles'))
}

function watch(callback) {
    gulp.watch('./source//*.scss', gulp.series(compilaSass)); 
    callback();
}

exports.default = gulp.parallel(comprimeJavaScript, comprimeImages, compilaSass);
exports.sass = compilaSass; 
exports.watch = watch;
exports.images = comprimeImages;
exports.comprimeJavaScript = comprimeJavaScript;