const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const sourcemaps = require('gulp-sourcemaps');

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

function funcaoPadrao(callback) {
    console.log("Executando via gulp");
    callback();
}

function dizOi(callback) {
    callback();
}

exports.default = gulp.parallel(funcaoPadrao, dizOi);
exports.sass = compilaSass; 
exports.watch = watch;