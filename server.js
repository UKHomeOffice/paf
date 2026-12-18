'use strict';
/* eslint-disable consistent-return, max-len */

const hof = require('hof');
let settings = require('./hof.settings');
const config = require('./config.js');
const fileUploadConfig = require('./apps/paf/models/file-upload-config');
const busboy = require('busboy');
const { buffer } = require('node:stream/consumers');
const _ = require('lodash');

settings = Object.assign({}, settings, {
  routes: settings.routes.map(require),
  behaviours: settings.behaviours.map(require)
});

const app = hof(settings);


app.use((req, res, next) => {
  // Set HTML Language
  res.locals.htmlLang = 'en';
  next();
});

if (config.env === 'development' || config.env === 'test') {
  app.use('/test/bootstrap-session', (req, res) => {
    const appName = req.body.appName;

    if (!_.get(req, 'session[`hof-wizard-${appName}`]')) {
      if (!req.session) {
        throw new Error('Redis is not running!');
      }

      req.session[`hof-wizard-${appName}`] = {};
    }

    Object.keys(req.body.sessionProperties || {}).forEach(key => {
      req.session[`hof-wizard-${appName}`][key] = req.body.sessionProperties[key];
    });

    res.send('Session populate complete');
  });
}

app.use((req, res, next) => {
  if (req.is('multipart/form-data')) {
    let bb;
    try {
      bb = busboy({
        headers: req.headers,
        limits: {
          fileSize: fileUploadConfig.maxFileSizeInBytes
        }
      });
    } catch (err) {
      return next(err);
    }

    bb.on('field', function (key, value) {
      req.body[key] = value;
    });

    let completed = false;
    const complete = err => {
      if (completed) {
        return;
      }
      completed = true;
      next(err);
    };

    const pendingFiles = [];
    let fileError;

    bb.on('file', function (key, file, fileInfo) {
      pendingFiles.push(buffer(file).then(data => {
        if (!(data.length || fileInfo.filename)) {
          return;
        }
        const fileData = {
          data: file.truncated ? null : data,
          name: fileInfo.filename || null,
          encoding: fileInfo.encoding,
          mimetype: fileInfo.mimeType,
          truncated: file.truncated,
          size: file.truncated ? null : data.length
        };

        if (settings.multi) {
          req.files[key] = req.files[key] || [];
          req.files[key].push(fileData);
        } else {
          req.files[key] = fileData;
        }
      }, err => {
        fileError = fileError || err;
      }));
    });

    bb.on('error', complete);
    // buffer() resolves asynchronously, so wait for every file before continuing
    bb.on('finish', () => Promise.all(pendingFiles).then(() => complete(fileError)));
    req.files = req.files || {};
    req.body = req.body || {};
    req.pipe(bb);
  } else {
    next();
  }
});

module.exports = app;
