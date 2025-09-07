var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var indexRouter = require("./routes/index");

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

// Middleware в правильном порядке
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Обработка favicon.ico до основных маршрутов
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Логирование запросов
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Основные маршруты
app.use("/", indexRouter);


// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// Единый обработчик ошибок
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // Логирование ошибки
  console.error(err.stack || err.message);

  // Отправка ответа
  res.status(err.status || 500);
  res.render("error");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`App started at http://localhost:${PORT}`);
});

module.exports = app;