// Generated from src/ui/studio.jsx by npm run build.
"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/papaparse/papaparse.min.js
  var require_papaparse_min = __commonJS({
    "node_modules/papaparse/papaparse.min.js"(exports, module) {
      ((e, t) => {
        "function" == typeof define && define.amd ? define([], t) : "object" == typeof module && "undefined" != typeof exports ? module.exports = t() : e.Papa = t();
      })(exports, function r() {
        var n2 = "undefined" != typeof self ? self : "undefined" != typeof window ? window : void 0 !== n2 ? n2 : {};
        var d2, s = !n2.document && !!n2.postMessage, a = n2.IS_PAPA_WORKER || false, o = {}, h2 = 0, v2 = {};
        function u(e) {
          this._handle = null, this._finished = false, this._completed = false, this._halted = false, this._input = null, this._baseIndex = 0, this._partialLine = "", this._rowCount = 0, this._start = 0, this._nextChunk = null, this.isFirstChunk = true, this._completeResults = { data: [], errors: [], meta: {} }, function(e2) {
            var t = b2(e2);
            t.chunkSize = parseInt(t.chunkSize), e2.step || e2.chunk || (t.chunkSize = null);
            this._handle = new i(t), (this._handle.streamer = this)._config = t;
          }.call(this, e), this.parseChunk = function(t, e2) {
            var i2 = parseInt(this._config.skipFirstNLines) || 0;
            if (this.isFirstChunk && 0 < i2) {
              let e3 = this._config.newline;
              e3 || (r2 = this._config.quoteChar || '"', e3 = this._handle.guessLineEndings(t, r2)), t = [...t.split(e3).slice(i2)].join(e3);
            }
            this.isFirstChunk && U(this._config.beforeFirstChunk) && void 0 !== (r2 = this._config.beforeFirstChunk(t)) && (t = r2), this.isFirstChunk = false, this._halted = false;
            var i2 = this._partialLine + t, r2 = (this._partialLine = "", this._handle.parse(i2, this._baseIndex, !this._finished));
            if (!this._handle.paused() && !this._handle.aborted()) {
              t = r2.meta.cursor, i2 = (this._finished || (this._partialLine = i2.substring(t - this._baseIndex), this._baseIndex = t), r2 && r2.data && (this._rowCount += r2.data.length), this._finished || this._config.preview && this._rowCount >= this._config.preview);
              if (a) n2.postMessage({ results: r2, workerId: v2.WORKER_ID, finished: i2 });
              else if (U(this._config.chunk) && !e2) {
                if (this._config.chunk(r2, this._handle), this._handle.paused() || this._handle.aborted()) return void (this._halted = true);
                this._completeResults = r2 = void 0;
              }
              return this._config.step || this._config.chunk || (this._completeResults.data = this._completeResults.data.concat(r2.data), this._completeResults.errors = this._completeResults.errors.concat(r2.errors), this._completeResults.meta = r2.meta), this._completed || !i2 || !U(this._config.complete) || r2 && r2.meta.aborted || (this._config.complete(this._completeResults, this._input), this._completed = true), i2 || r2 && r2.meta.paused || this._nextChunk(), r2;
            }
            this._halted = true;
          }, this._sendError = function(e2) {
            U(this._config.error) ? this._config.error(e2) : a && this._config.error && n2.postMessage({ workerId: v2.WORKER_ID, error: e2, finished: false });
          };
        }
        function f2(e) {
          var r2;
          (e = e || {}).chunkSize || (e.chunkSize = v2.RemoteChunkSize), u.call(this, e), this._nextChunk = s ? function() {
            this._readChunk(), this._chunkLoaded();
          } : function() {
            this._readChunk();
          }, this.stream = function(e2) {
            this._input = e2, this._nextChunk();
          }, this._readChunk = function() {
            if (this._finished) this._chunkLoaded();
            else {
              if (r2 = new XMLHttpRequest(), this._config.withCredentials && (r2.withCredentials = this._config.withCredentials), s || (r2.onload = y2(this._chunkLoaded, this), r2.onerror = y2(this._chunkError, this)), r2.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !s), this._config.downloadRequestHeaders) {
                var e2, t = this._config.downloadRequestHeaders;
                for (e2 in t) r2.setRequestHeader(e2, t[e2]);
              }
              var i2;
              this._config.chunkSize && (i2 = this._start + this._config.chunkSize - 1, r2.setRequestHeader("Range", "bytes=" + this._start + "-" + i2));
              try {
                r2.send(this._config.downloadRequestBody);
              } catch (e3) {
                this._chunkError(e3.message);
              }
              s && 0 === r2.status && this._chunkError();
            }
          }, this._chunkLoaded = function() {
            4 === r2.readyState && (r2.status < 200 || 400 <= r2.status ? this._chunkError() : (this._start += this._config.chunkSize || r2.responseText.length, this._finished = !this._config.chunkSize || this._start >= ((e2) => null !== (e2 = e2.getResponseHeader("Content-Range")) ? parseInt(e2.substring(e2.lastIndexOf("/") + 1)) : -1)(r2), this.parseChunk(r2.responseText)));
          }, this._chunkError = function(e2) {
            e2 = r2.statusText || e2;
            this._sendError(new Error(e2));
          };
        }
        function l(e) {
          (e = e || {}).chunkSize || (e.chunkSize = v2.LocalChunkSize), u.call(this, e);
          var i2, r2, n3 = "undefined" != typeof FileReader;
          this.stream = function(e2) {
            this._input = e2, r2 = e2.slice || e2.webkitSlice || e2.mozSlice, n3 ? ((i2 = new FileReader()).onload = y2(this._chunkLoaded, this), i2.onerror = y2(this._chunkError, this)) : i2 = new FileReaderSync(), this._nextChunk();
          }, this._nextChunk = function() {
            this._finished || this._config.preview && !(this._rowCount < this._config.preview) || this._readChunk();
          }, this._readChunk = function() {
            var e2 = this._input, t = (this._config.chunkSize && (t = Math.min(this._start + this._config.chunkSize, this._input.size), e2 = r2.call(e2, this._start, t)), i2.readAsText(e2, this._config.encoding));
            n3 || this._chunkLoaded({ target: { result: t } });
          }, this._chunkLoaded = function(e2) {
            this._start += this._config.chunkSize, this._finished = !this._config.chunkSize || this._start >= this._input.size, this.parseChunk(e2.target.result);
          }, this._chunkError = function() {
            this._sendError(i2.error);
          };
        }
        function c(e) {
          var i2;
          u.call(this, e = e || {}), this.stream = function(e2) {
            return i2 = e2, this._nextChunk();
          }, this._nextChunk = function() {
            var e2, t;
            if (!this._finished) return e2 = this._config.chunkSize, i2 = e2 ? (t = i2.substring(0, e2), i2.substring(e2)) : (t = i2, ""), this._finished = !i2, this.parseChunk(t);
          };
        }
        function p2(e) {
          u.call(this, e = e || {});
          var t = [], i2 = true, r2 = false;
          this.pause = function() {
            u.prototype.pause.apply(this, arguments), this._input.pause();
          }, this.resume = function() {
            u.prototype.resume.apply(this, arguments), this._input.resume();
          }, this.stream = function(e2) {
            this._input = e2, this._input.on("data", this._streamData), this._input.on("end", this._streamEnd), this._input.on("error", this._streamError);
          }, this._checkIsFinished = function() {
            r2 && 1 === t.length && (this._finished = true);
          }, this._nextChunk = function() {
            this._checkIsFinished(), t.length ? this.parseChunk(t.shift()) : i2 = true;
          }, this._streamData = y2(function(e2) {
            try {
              t.push("string" == typeof e2 ? e2 : e2.toString(this._config.encoding)), i2 && (i2 = false, this._checkIsFinished(), this.parseChunk(t.shift()));
            } catch (e3) {
              this._streamError(e3);
            }
          }, this), this._streamError = y2(function(e2) {
            this._streamCleanUp(), this._sendError(e2);
          }, this), this._streamEnd = y2(function() {
            this._streamCleanUp(), r2 = true, this._streamData("");
          }, this), this._streamCleanUp = y2(function() {
            this._input.removeListener("data", this._streamData), this._input.removeListener("end", this._streamEnd), this._input.removeListener("error", this._streamError);
          }, this);
        }
        function i(m3) {
          var n3, s2, a2, t, o2 = Math.pow(2, 53), h3 = -o2, u2 = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/, d3 = /^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/, i2 = this, r2 = 0, f3 = 0, l2 = false, e = false, c2 = [], p3 = { data: [], errors: [], meta: {} };
          function y3(e2) {
            return "greedy" === m3.skipEmptyLines ? "" === e2.join("").trim() : 1 === e2.length && 0 === e2[0].length;
          }
          function g3() {
            if (p3 && a2 && (k2("Delimiter", "UndetectableDelimiter", "Unable to auto-detect delimiting character; defaulted to '" + v2.DefaultDelimiter + "'"), a2 = false), m3.skipEmptyLines && (p3.data = p3.data.filter(function(e3) {
              return !y3(e3);
            })), _3()) {
              let t3 = function(e3, t4) {
                U(m3.transformHeader) && (e3 = m3.transformHeader(e3, t4)), c2.push(e3);
              };
              var t2 = t3;
              if (p3) if (Array.isArray(p3.data[0])) {
                for (var e2 = 0; _3() && e2 < p3.data.length; e2++) p3.data[e2].forEach(t3);
                p3.data.splice(0, 1);
              } else p3.data.forEach(t3);
            }
            function i3(e3, t3) {
              for (var i4 = m3.header ? {} : [], r4 = 0; r4 < e3.length; r4++) {
                var n4 = r4, s3 = e3[r4], s3 = ((e4, t4) => ((e5) => (m3.dynamicTypingFunction && void 0 === m3.dynamicTyping[e5] && (m3.dynamicTyping[e5] = m3.dynamicTypingFunction(e5)), true === (m3.dynamicTyping[e5] || m3.dynamicTyping)))(e4) ? "true" === t4 || "TRUE" === t4 || "false" !== t4 && "FALSE" !== t4 && (((e5) => {
                  if (u2.test(e5)) {
                    e5 = parseFloat(e5);
                    if (h3 < e5 && e5 < o2) return 1;
                  }
                })(t4) ? parseFloat(t4) : d3.test(t4) ? new Date(t4) : "" === t4 ? null : t4) : t4)(n4 = m3.header ? r4 >= c2.length ? "__parsed_extra" : c2[r4] : n4, s3 = m3.transform ? m3.transform(s3, n4) : s3);
                "__parsed_extra" === n4 ? (i4[n4] = i4[n4] || [], i4[n4].push(s3)) : i4[n4] = s3;
              }
              return m3.header && (r4 > c2.length ? k2("FieldMismatch", "TooManyFields", "Too many fields: expected " + c2.length + " fields but parsed " + r4, f3 + t3) : r4 < c2.length && k2("FieldMismatch", "TooFewFields", "Too few fields: expected " + c2.length + " fields but parsed " + r4, f3 + t3)), i4;
            }
            var r3;
            p3 && (m3.header || m3.dynamicTyping || m3.transform) && (r3 = 1, !p3.data.length || Array.isArray(p3.data[0]) ? (p3.data = p3.data.map(i3), r3 = p3.data.length) : p3.data = i3(p3.data, 0), m3.header && p3.meta && (p3.meta.fields = c2), f3 += r3);
          }
          function _3() {
            return m3.header && 0 === c2.length;
          }
          function k2(e2, t2, i3, r3) {
            e2 = { type: e2, code: t2, message: i3 };
            void 0 !== r3 && (e2.row = r3), p3.errors.push(e2);
          }
          U(m3.step) && (t = m3.step, m3.step = function(e2) {
            p3 = e2, _3() ? g3() : (g3(), 0 !== p3.data.length && (r2 += e2.data.length, m3.preview && r2 > m3.preview ? s2.abort() : (p3.data = p3.data[0], t(p3, i2))));
          }), this.parse = function(e2, t2, i3) {
            var r3 = m3.quoteChar || '"', r3 = (m3.newline || (m3.newline = this.guessLineEndings(e2, r3)), a2 = false, m3.delimiter ? U(m3.delimiter) && (m3.delimiter = m3.delimiter(e2), p3.meta.delimiter = m3.delimiter) : ((r3 = ((e3, t3, i4, r4, n4) => {
              var s3, a3, o3, h4;
              n4 = n4 || [",", "	", "|", ";", v2.RECORD_SEP, v2.UNIT_SEP];
              for (var u3 = 0; u3 < n4.length; u3++) {
                for (var d4, f4 = n4[u3], l3 = 0, c3 = 0, p4 = 0, g4 = (o3 = void 0, new E({ comments: r4, delimiter: f4, newline: t3, preview: 10 }).parse(e3)), _4 = 0; _4 < g4.data.length; _4++) i4 && y3(g4.data[_4]) ? p4++ : (d4 = g4.data[_4].length, c3 += d4, void 0 === o3 ? o3 = d4 : 0 < d4 && (l3 += Math.abs(d4 - o3), o3 = d4));
                0 < g4.data.length && (c3 /= g4.data.length - p4), (void 0 === a3 || l3 <= a3) && (void 0 === h4 || h4 < c3) && 1.99 < c3 && (a3 = l3, s3 = f4, h4 = c3);
              }
              return { successful: !!(m3.delimiter = s3), bestDelimiter: s3 };
            })(e2, m3.newline, m3.skipEmptyLines, m3.comments, m3.delimitersToGuess)).successful ? m3.delimiter = r3.bestDelimiter : (a2 = true, m3.delimiter = v2.DefaultDelimiter), p3.meta.delimiter = m3.delimiter), b2(m3));
            return m3.preview && m3.header && r3.preview++, n3 = e2, s2 = new E(r3), p3 = s2.parse(n3, t2, i3), g3(), l2 ? { meta: { paused: true } } : p3 || { meta: { paused: false } };
          }, this.paused = function() {
            return l2;
          }, this.pause = function() {
            l2 = true, s2.abort(), n3 = U(m3.chunk) ? "" : n3.substring(s2.getCharIndex());
          }, this.resume = function() {
            i2.streamer._halted ? (l2 = false, i2.streamer.parseChunk(n3, true)) : setTimeout(i2.resume, 3);
          }, this.aborted = function() {
            return e;
          }, this.abort = function() {
            e = true, s2.abort(), p3.meta.aborted = true, U(m3.complete) && m3.complete(p3), n3 = "";
          }, this.guessLineEndings = function(e2, t2) {
            e2 = e2.substring(0, 1048576);
            var t2 = new RegExp(P2(t2) + "([^]*?)" + P2(t2), "gm"), i3 = (e2 = e2.replace(t2, "")).split("\r"), t2 = e2.split("\n"), e2 = 1 < t2.length && t2[0].length < i3[0].length;
            if (1 === i3.length || e2) return "\n";
            for (var r3 = 0, n4 = 0; n4 < i3.length; n4++) "\n" === i3[n4][0] && r3++;
            return r3 >= i3.length / 2 ? "\r\n" : "\r";
          };
        }
        function P2(e) {
          return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }
        function E(C) {
          var S2 = (C = C || {}).delimiter, O2 = C.newline, x = C.comments, I = C.step, A = C.preview, T = C.fastMode, D2 = null, L = false, F = null == C.quoteChar ? '"' : C.quoteChar, j = F;
          if (void 0 !== C.escapeChar && (j = C.escapeChar), ("string" != typeof S2 || -1 < v2.BAD_DELIMITERS.indexOf(S2)) && (S2 = ","), x === S2) throw new Error("Comment character same as delimiter");
          true === x ? x = "#" : ("string" != typeof x || -1 < v2.BAD_DELIMITERS.indexOf(x)) && (x = false), "\n" !== O2 && "\r" !== O2 && "\r\n" !== O2 && (O2 = "\n");
          var z = 0, M = false;
          this.parse = function(i2, t, r2) {
            if ("string" != typeof i2) throw new Error("Input must be a string");
            var n3 = i2.length, e = S2.length, s2 = O2.length, a2 = x.length, o2 = U(I), h3 = [], u2 = [], d3 = [], f3 = z = 0;
            if (!i2) return w();
            if (T || false !== T && -1 === i2.indexOf(F)) {
              for (var l2 = i2.split(O2), c2 = 0; c2 < l2.length; c2++) {
                if (d3 = l2[c2], z += d3.length, c2 !== l2.length - 1) z += O2.length;
                else if (r2) return w();
                if (!x || d3.substring(0, a2) !== x) {
                  if (o2) {
                    if (h3 = [], k2(d3.split(S2)), R2(), M) return w();
                  } else k2(d3.split(S2));
                  if (A && A <= c2) return h3 = h3.slice(0, A), w(true);
                }
              }
              return w();
            }
            for (var p3 = i2.indexOf(S2, z), g3 = i2.indexOf(O2, z), _3 = new RegExp(P2(j) + P2(F), "g"), m3 = i2.indexOf(F, z); ; ) if (i2[z] === F) for (m3 = z, z++; ; ) {
              if (-1 === (m3 = i2.indexOf(F, m3 + 1))) return r2 || u2.push({ type: "Quotes", code: "MissingQuotes", message: "Quoted field unterminated", row: h3.length, index: z }), E2();
              if (m3 === n3 - 1) return E2(i2.substring(z, m3).replace(_3, F));
              if (F === j && i2[m3 + 1] === j) m3++;
              else if (F === j || 0 === m3 || i2[m3 - 1] !== j) {
                -1 !== p3 && p3 < m3 + 1 && (p3 = i2.indexOf(S2, m3 + 1));
                var y3 = v3(-1 === (g3 = -1 !== g3 && g3 < m3 + 1 ? i2.indexOf(O2, m3 + 1) : g3) ? p3 : Math.min(p3, g3));
                if (i2.substr(m3 + 1 + y3, e) === S2) {
                  d3.push(i2.substring(z, m3).replace(_3, F)), i2[z = m3 + 1 + y3 + e] !== F && (m3 = i2.indexOf(F, z)), p3 = i2.indexOf(S2, z), g3 = i2.indexOf(O2, z);
                  break;
                }
                y3 = v3(g3);
                if (i2.substring(m3 + 1 + y3, m3 + 1 + y3 + s2) === O2) {
                  if (d3.push(i2.substring(z, m3).replace(_3, F)), b3(m3 + 1 + y3 + s2), p3 = i2.indexOf(S2, z), m3 = i2.indexOf(F, z), o2 && (R2(), M)) return w();
                  if (A && h3.length >= A) return w(true);
                  break;
                }
                u2.push({ type: "Quotes", code: "InvalidQuotes", message: "Trailing quote on quoted field is malformed", row: h3.length, index: z }), m3++;
              }
            }
            else if (x && 0 === d3.length && i2.substring(z, z + a2) === x) {
              if (-1 === g3) return w();
              z = g3 + s2, g3 = i2.indexOf(O2, z), p3 = i2.indexOf(S2, z);
            } else if (-1 !== p3 && (p3 < g3 || -1 === g3)) d3.push(i2.substring(z, p3)), z = p3 + e, p3 = i2.indexOf(S2, z);
            else {
              if (-1 === g3) break;
              if (d3.push(i2.substring(z, g3)), b3(g3 + s2), o2 && (R2(), M)) return w();
              if (A && h3.length >= A) return w(true);
            }
            return E2();
            function k2(e2) {
              h3.push(e2), f3 = z;
            }
            function v3(e2) {
              var t2 = 0;
              return t2 = -1 !== e2 && (e2 = i2.substring(m3 + 1, e2)) && "" === e2.trim() ? e2.length : t2;
            }
            function E2(e2) {
              return r2 || (void 0 === e2 && (e2 = i2.substring(z)), d3.push(e2), z = n3, k2(d3), o2 && R2()), w();
            }
            function b3(e2) {
              z = e2, k2(d3), d3 = [], g3 = i2.indexOf(O2, z);
            }
            function w(e2) {
              if (C.header && !t && h3.length && !L) {
                var s3 = h3[0], a3 = /* @__PURE__ */ Object.create(null), o3 = new Set(s3);
                let n4 = false;
                for (let r3 = 0; r3 < s3.length; r3++) {
                  let i3 = s3[r3];
                  if (a3[i3 = U(C.transformHeader) ? C.transformHeader(i3, r3) : i3]) {
                    let e3, t2 = a3[i3];
                    for (; e3 = i3 + "_" + t2, t2++, o3.has(e3); ) ;
                    o3.add(e3), s3[r3] = e3, a3[i3]++, n4 = true, (D2 = null === D2 ? {} : D2)[e3] = i3;
                  } else a3[i3] = 1, s3[r3] = i3;
                  o3.add(i3);
                }
                n4 && console.warn("Duplicate headers found and renamed."), L = true;
              }
              return { data: h3, errors: u2, meta: { delimiter: S2, linebreak: O2, aborted: M, truncated: !!e2, cursor: f3 + (t || 0), renamedHeaders: D2 } };
            }
            function R2() {
              I(w()), h3 = [], u2 = [];
            }
          }, this.abort = function() {
            M = true;
          }, this.getCharIndex = function() {
            return z;
          };
        }
        function g2(e) {
          var t = e.data, i2 = o[t.workerId], r2 = false;
          if (t.error) i2.userError(t.error, t.file);
          else if (t.results && t.results.data) {
            var n3 = { abort: function() {
              r2 = true, _2(t.workerId, { data: [], errors: [], meta: { aborted: true } });
            }, pause: m2, resume: m2 };
            if (U(i2.userStep)) {
              for (var s2 = 0; s2 < t.results.data.length && (i2.userStep({ data: t.results.data[s2], errors: t.results.errors, meta: t.results.meta }, n3), !r2); s2++) ;
              delete t.results;
            } else U(i2.userChunk) && (i2.userChunk(t.results, n3, t.file), delete t.results);
          }
          t.finished && !r2 && _2(t.workerId, t.results);
        }
        function _2(e, t) {
          var i2 = o[e];
          U(i2.userComplete) && i2.userComplete(t), i2.terminate(), delete o[e];
        }
        function m2() {
          throw new Error("Not implemented.");
        }
        function b2(e) {
          if ("object" != typeof e || null === e) return e;
          var t, i2 = Array.isArray(e) ? [] : {};
          for (t in e) i2[t] = b2(e[t]);
          return i2;
        }
        function y2(e, t) {
          return function() {
            e.apply(t, arguments);
          };
        }
        function U(e) {
          return "function" == typeof e;
        }
        return v2.parse = function(e, t) {
          var i2 = (t = t || {}).dynamicTyping || false;
          U(i2) && (t.dynamicTypingFunction = i2, i2 = {});
          if (t.dynamicTyping = i2, t.transform = !!U(t.transform) && t.transform, !t.worker || !v2.WORKERS_SUPPORTED) return i2 = null, v2.NODE_STREAM_INPUT, "string" == typeof e ? (e = ((e2) => 65279 !== e2.charCodeAt(0) ? e2 : e2.slice(1))(e), i2 = new (t.download ? f2 : c)(t)) : true === e.readable && U(e.read) && U(e.on) ? i2 = new p2(t) : (n2.File && e instanceof File || e instanceof Object) && (i2 = new l(t)), i2.stream(e);
          (i2 = (() => {
            var e2;
            return !!v2.WORKERS_SUPPORTED && (e2 = (() => {
              var e3 = n2.URL || n2.webkitURL || null, t2 = r.toString();
              return v2.BLOB_URL || (v2.BLOB_URL = e3.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ", "(", t2, ")();"], { type: "text/javascript" })));
            })(), (e2 = new n2.Worker(e2)).onmessage = g2, e2.id = h2++, o[e2.id] = e2);
          })()).userStep = t.step, i2.userChunk = t.chunk, i2.userComplete = t.complete, i2.userError = t.error, t.step = U(t.step), t.chunk = U(t.chunk), t.complete = U(t.complete), t.error = U(t.error), delete t.worker, i2.postMessage({ input: e, config: t, workerId: i2.id });
        }, v2.unparse = function(e, t) {
          var n3 = false, _3 = true, m3 = ",", y3 = "\r\n", s2 = '"', a2 = s2 + s2, i2 = false, r2 = null, o2 = false, h3 = ((() => {
            if ("object" == typeof t) {
              if ("string" != typeof t.delimiter || v2.BAD_DELIMITERS.filter(function(e2) {
                return -1 !== t.delimiter.indexOf(e2);
              }).length || (m3 = t.delimiter), "boolean" != typeof t.quotes && "function" != typeof t.quotes && !Array.isArray(t.quotes) || (n3 = t.quotes), "boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines || (i2 = t.skipEmptyLines), "string" == typeof t.newline && (y3 = t.newline), "string" == typeof t.quoteChar && (s2 = t.quoteChar), "boolean" == typeof t.header && (_3 = t.header), Array.isArray(t.columns)) {
                if (0 === t.columns.length) throw new Error("Option columns is empty");
                r2 = t.columns;
              }
              void 0 !== t.escapeChar && (a2 = t.escapeChar + s2), t.escapeFormulae instanceof RegExp ? o2 = t.escapeFormulae : "boolean" == typeof t.escapeFormulae && t.escapeFormulae && (o2 = /^[=+\-@\t\r].*$/);
            }
          })(), new RegExp(P2(s2), "g"));
          "string" == typeof e && (e = JSON.parse(e));
          if (Array.isArray(e)) {
            if (!e.length || Array.isArray(e[0])) return u2(null, e, i2);
            if ("object" == typeof e[0]) return u2(r2 || Object.keys(e[0]), e, i2);
          } else if ("object" == typeof e) return "string" == typeof e.data && (e.data = JSON.parse(e.data)), Array.isArray(e.data) && (e.fields || (e.fields = e.meta && e.meta.fields || r2), e.fields || (e.fields = Array.isArray(e.data[0]) ? e.fields : "object" == typeof e.data[0] ? Object.keys(e.data[0]) : []), Array.isArray(e.data[0]) || "object" == typeof e.data[0] || (e.data = [e.data])), u2(e.fields || [], e.data || [], i2);
          throw new Error("Unable to serialize unrecognized input");
          function u2(e2, t2, i3) {
            var r3 = "", n4 = ("string" == typeof e2 && (e2 = JSON.parse(e2)), "string" == typeof t2 && (t2 = JSON.parse(t2)), Array.isArray(e2) && 0 < e2.length), s3 = !Array.isArray(t2[0]);
            if (n4 && _3) {
              for (var a3 = 0; a3 < e2.length; a3++) 0 < a3 && (r3 += m3), r3 += k2(e2[a3], a3);
              0 < t2.length && (r3 += y3);
            }
            for (var o3 = 0; o3 < t2.length; o3++) {
              var h4 = (n4 ? e2 : t2[o3]).length, u3 = false, d3 = n4 ? 0 === Object.keys(t2[o3]).length : 0 === t2[o3].length;
              if (i3 && !n4 && (u3 = "greedy" === i3 ? "" === t2[o3].join("").trim() : 1 === t2[o3].length && 0 === t2[o3][0].length), "greedy" === i3 && n4) {
                for (var f3 = [], l2 = 0; l2 < h4; l2++) {
                  var c2 = s3 ? e2[l2] : l2;
                  f3.push(t2[o3][c2]);
                }
                u3 = "" === f3.join("").trim();
              }
              if (!u3) {
                for (var p3 = 0; p3 < h4; p3++) {
                  0 < p3 && !d3 && (r3 += m3);
                  var g3 = n4 && s3 ? e2[p3] : p3;
                  r3 += k2(t2[o3][g3], p3);
                }
                o3 < t2.length - 1 && (!i3 || 0 < h4 && !d3) && (r3 += y3);
              }
            }
            return r3;
          }
          function k2(e2, t2) {
            var i3, r3;
            return null == e2 ? "" : e2.constructor === Date ? JSON.stringify(e2).slice(1, 25) : (r3 = false, o2 && "string" == typeof e2 && o2.test(e2) && (e2 = "'" + e2, r3 = true), i3 = e2.toString().replace(h3, a2), (r3 = r3 || true === n3 || "function" == typeof n3 && n3(e2, t2) || Array.isArray(n3) && n3[t2] || ((e3, t3) => {
              for (var i4 = 0; i4 < t3.length; i4++) if (-1 < e3.indexOf(t3[i4])) return true;
              return false;
            })(i3, v2.BAD_DELIMITERS) || -1 < i3.indexOf(m3) || " " === i3.charAt(0) || " " === i3.charAt(i3.length - 1)) ? s2 + i3 + s2 : i3);
          }
        }, v2.RECORD_SEP = String.fromCharCode(30), v2.UNIT_SEP = String.fromCharCode(31), v2.BYTE_ORDER_MARK = "\uFEFF", v2.BAD_DELIMITERS = ["\r", "\n", '"', v2.BYTE_ORDER_MARK], v2.WORKERS_SUPPORTED = !s && !!n2.Worker, v2.NODE_STREAM_INPUT = 1, v2.LocalChunkSize = 10485760, v2.RemoteChunkSize = 5242880, v2.DefaultDelimiter = ",", v2.Parser = E, v2.ParserHandle = i, v2.NetworkStreamer = f2, v2.FileStreamer = l, v2.StringStreamer = c, v2.ReadableStreamStreamer = p2, n2.jQuery && ((d2 = n2.jQuery).fn.parse = function(o2) {
          var i2 = o2.config || {}, h3 = [];
          return this.each(function(e2) {
            if (!("INPUT" === d2(this).prop("tagName").toUpperCase() && "file" === d2(this).attr("type").toLowerCase() && n2.FileReader) || !this.files || 0 === this.files.length) return true;
            for (var t = 0; t < this.files.length; t++) h3.push({ file: this.files[t], inputElem: this, instanceConfig: d2.extend({}, i2) });
          }), e(), this;
          function e() {
            if (0 === h3.length) U(o2.complete) && o2.complete();
            else {
              var e2, t, i3, r2, n3 = h3[0];
              if (U(o2.before)) {
                var s2 = o2.before(n3.file, n3.inputElem);
                if ("object" == typeof s2) {
                  if ("abort" === s2.action) return e2 = "AbortError", t = n3.file, i3 = n3.inputElem, r2 = s2.reason, void (U(o2.error) && o2.error({ name: e2 }, t, i3, r2));
                  if ("skip" === s2.action) return void u2();
                  "object" == typeof s2.config && (n3.instanceConfig = d2.extend(n3.instanceConfig, s2.config));
                } else if ("skip" === s2) return void u2();
              }
              var a2 = n3.instanceConfig.complete;
              n3.instanceConfig.complete = function(e3) {
                U(a2) && a2(e3, n3.file, n3.inputElem), u2();
              }, v2.parse(n3.file, n3.instanceConfig);
            }
          }
          function u2() {
            h3.splice(0, 1), e();
          }
        }), a && (n2.onmessage = function(e) {
          e = e.data;
          void 0 === v2.WORKER_ID && e && (v2.WORKER_ID = e.workerId);
          "string" == typeof e.input ? n2.postMessage({ workerId: v2.WORKER_ID, results: v2.parse(e.input, e.config), finished: true }) : (n2.File && e.input instanceof File || e.input instanceof Object) && (e = v2.parse(e.input, e.config)) && n2.postMessage({ workerId: v2.WORKER_ID, results: e, finished: true });
        }), (f2.prototype = Object.create(u.prototype)).constructor = f2, (l.prototype = Object.create(u.prototype)).constructor = l, (c.prototype = Object.create(c.prototype)).constructor = c, (p2.prototype = Object.create(u.prototype)).constructor = p2, v2;
      });
    }
  });

  // src/ui/studio.css
  var studio_default = "/* 48px toolbar above a 228px rail, fluid workspace and 8px outer gutter. */\n.qb,\n.qb-confirm {\n  --surface: var(--dsw-alias-bg-base, Canvas);\n  --ink: var(--dsw-alias-label-primary, CanvasText);\n  --accent: color-mix(in srgb, #3a78ec 72%, var(--ink));\n  --solid: #2457be;\n  --muted: color-mix(in srgb, var(--ink) 74%, var(--surface));\n  --line: color-mix(in srgb, var(--ink) 16%, var(--surface));\n  --rule: color-mix(in srgb, var(--ink) 10%, var(--surface));\n  --soft: color-mix(in srgb, var(--ink) 6%, var(--surface));\n  --frame: color-mix(in srgb, #7185ad 10%, var(--surface));\n  --tint: color-mix(in srgb, var(--solid) 11%, var(--surface));\n  --danger: color-mix(in srgb, #db3737 82%, var(--ink));\n  --green: color-mix(in srgb, #138568 85%, var(--ink));\n  --amber: color-mix(in srgb, #c56a04 78%, var(--ink));\n  color: var(--ink);\n  font: inherit;\n  font-size: 14px;\n  line-height: 1.55;\n  text-align: start;\n  overflow-wrap: anywhere;\n  accent-color: var(--solid);\n  box-sizing: border-box;\n}\n.qb {\n  height: 100%;\n  width: 100%;\n  isolation: isolate;\n  container: studio / inline-size;\n  display: flex;\n  flex-direction: column;\n  background: var(--frame);\n  overflow: hidden;\n}\n.qb *,\n.qb *::before,\n.qb *::after,\n.qb-confirm * {\n  box-sizing: border-box;\n}\n.qb :where(h1, h2, h3, p, pre, ol, ul, fieldset) {\n  margin: 0;\n}\n.qb :where(h1, h2, h3, b, strong) {\n  font-weight: 600;\n  color: inherit;\n}\n.qb h2 {\n  font-size: 19px;\n  line-height: 1.4;\n  letter-spacing: -0.02em;\n}\n.qb h3 {\n  font-size: 14px;\n  line-height: 1.45;\n}\n.qb small,\n.qb .qb-muted {\n  color: var(--muted);\n  font-size: 12px;\n}\n.qb :is(pre, code, kbd) {\n  font-family: ui-monospace, monospace;\n}\n.qb svg {\n  flex: none;\n  display: inline-block;\n  vertical-align: middle;\n}\n.qb :where(button, select, input, textarea),\n.qb-confirm button,\n.qb .qb-attach,\n.qb .qb-link-btn {\n  font: inherit;\n  line-height: 1.45;\n  color: inherit;\n  font-size: 13px;\n  border-radius: 8px;\n  border: 1px solid var(--line);\n  background: var(--surface);\n  padding: 7px 10px;\n  min-width: 0;\n  max-width: 100%;\n}\n.qb input:not([type='checkbox'], [type='radio'], [type='file']),\n.qb select {\n  min-height: 35px;\n}\n.qb :is(input, textarea)::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n.qb textarea {\n  resize: vertical;\n  line-height: 1.65;\n}\n.qb input[type='checkbox'],\n.qb input[type='radio'] {\n  width: 16px;\n  height: 16px;\n  flex: none;\n  margin: 0;\n  cursor: pointer;\n}\n.qb button,\n.qb-select,\n.qb-confirm button,\n.qb .qb-attach,\n.qb .qb-link-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  font-weight: 500;\n  cursor: pointer;\n  min-height: 32px;\n  line-height: 1.4;\n  padding: 6px 10px;\n  white-space: normal;\n  text-align: center;\n}\n.qb button,\n.qb a,\n.qb-attach {\n  transition:\n    background-color 0.14s,\n    color 0.14s,\n    border-color 0.14s;\n}\n.qb button:disabled,\n.qb :is(input, textarea, select):disabled {\n  cursor: not-allowed;\n  opacity: 0.52;\n}\n.qb button:not(:disabled):hover,\n.qb .qb-attach:hover,\n.qb .qb-link-btn:not(.qb-primary):hover,\n.qb-confirm button:hover {\n  background: var(--soft);\n  border-color: color-mix(in srgb, var(--ink) 22%, var(--surface));\n}\n.qb a.qb-link-btn:hover {\n  text-decoration: none;\n}\n.qb .qb-token-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.qb .qb-token-row > input {\n  flex: 1;\n  min-width: 0;\n}\n.qb .qb-auth-steps {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: 9px;\n  background: var(--soft);\n  border: 1px solid var(--line);\n}\n.qb .qb-auth-steps > small {\n  line-height: 1.55;\n}\n.qb :is(button, input, select, textarea, summary, a, div, section):focus-visible,\n.qb .qb-attach:focus-within,\n.qb-confirm button:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: -2px;\n}\n.qb .qb-primary,\n.qb .qb-primary:hover:not(:disabled) {\n  color: white;\n  background: var(--solid);\n  border-color: transparent;\n}\n.qb .qb-primary:hover:not(:disabled) {\n  background: #204ba4;\n}\n.qb .qb-danger {\n  color: var(--danger);\n}\n.qb .qb-quiet,\n.qb .qb-icon {\n  border-color: transparent;\n  background: transparent;\n}\n.qb .qb-icon {\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  flex: none;\n  color: var(--muted);\n}\n.qb :is(.qb-quiet, .qb-icon):not(:disabled):hover {\n  background: var(--rule);\n  color: var(--ink);\n  border-color: transparent;\n}\n.qb .qb-row,\n.qb .qb-between {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.qb .qb-between {\n  justify-content: space-between;\n}\n.qb a {\n  color: var(--accent);\n  text-decoration: none;\n  cursor: pointer;\n}\n.qb a:hover {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.qb summary {\n  cursor: pointer;\n  padding: 5px 0;\n}\n.qb :is(.qb-search, .qb-quick) {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  border: 1px solid var(--line);\n  border-radius: 9px;\n  padding: 0 10px;\n  background: var(--surface);\n  color: var(--muted);\n  min-width: 0;\n  max-width: 100%;\n  font-size: 13px;\n}\n.qb .qb-search input[type='search'] {\n  min-width: 0;\n  width: 100%;\n  color: var(--ink);\n  background: transparent;\n  outline: none;\n  border: none;\n  padding: 6px 0;\n}\n.qb .qb-search:focus-within {\n  outline: 2px solid var(--accent);\n  outline-offset: -1px;\n}\n.qb .qb-notice {\n  margin: 8px 16px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--tint);\n  border-radius: 9px;\n  padding: 8px 12px;\n  font-size: 13px;\n  max-height: 28vh;\n  overflow: auto;\n  flex: none;\n}\n.qb .qb-notice > span {\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.qb .qb-error {\n  color: var(--danger);\n  background: color-mix(in srgb, #e86955 9%, var(--surface));\n}\n.qb .qb-blank {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 10px;\n  flex-direction: column;\n  margin: auto;\n  padding: 40px 20px;\n  max-width: 440px;\n}\n.qb .qb-blank > svg {\n  color: var(--muted);\n}\n.qb .qb-blank strong {\n  font-size: 16px;\n}\n.qb .qb-blank p {\n  font-size: 13px;\n  color: var(--muted);\n}\n.qb-toolbar {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  flex: 0 0 48px;\n  padding: 0 12px;\n  padding-inline-start: calc(12px + var(--dsh-frame-leading-clearance, 0px));\n}\n.qb-brand {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 15px;\n  font-weight: 650;\n  letter-spacing: -0.025em;\n}\n.qb-brand svg {\n  color: var(--accent);\n}\n.qb h1.qb-active {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  max-width: 25%;\n  min-width: 0;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  padding-left: 12px;\n  border-left: 1px solid var(--line);\n}\n.qb-state,\n.qb-dot {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--muted);\n  white-space: nowrap;\n}\n.qb-state::before,\n.qb-dot::before {\n  content: '';\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n  flex: none;\n}\n.qb [data-state='running'],\n.qb [data-state='active'],\n.qb [data-state='rescheduling'] {\n  color: var(--green);\n}\n.qb [data-state='needs_approval'],\n.qb [data-state='paused'] {\n  color: var(--amber);\n}\n.qb [data-state='failed'] {\n  color: var(--danger);\n}\n.qb [data-state='offline'] {\n  color: var(--muted);\n}\n.qb .qb-quick {\n  width: clamp(180px, 26%, 360px);\n  margin-inline: auto;\n  justify-content: flex-start;\n  font-size: 12px;\n  flex: none;\n  font-weight: 400;\n}\n.qb kbd {\n  font: inherit;\n  font-size: 11px;\n  white-space: nowrap;\n  margin-left: auto;\n}\n.qb .qb-computer-toggle {\n  flex: none;\n  min-height: 32px;\n  padding: 5px 11px;\n  white-space: nowrap;\n}\n.qb .qb-computer-toggle[aria-expanded='true'] {\n  color: var(--accent);\n  background: var(--tint);\n  border-color: color-mix(in srgb, var(--accent) 26%, var(--surface));\n}\n.qb .qb-computer-toggle[aria-expanded='true']:hover {\n  background: color-mix(in srgb, var(--solid) 13%, var(--surface));\n}\n.qb main[hidden] {\n  display: none;\n}\n.qb-body,\n.qb-content {\n  display: flex;\n  min-height: 0;\n  flex: 1;\n  min-width: 0;\n}\n.qb-body {\n  padding: 0 8px 8px;\n  gap: 8px;\n}\n.qb-sheet {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-width: 0;\n  border: 1px solid var(--line);\n  background: var(--surface);\n  border-radius: 16px;\n  overflow: hidden;\n}\n.qb main {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  flex: 1;\n  overflow: auto;\n  container: workspace / inline-size;\n}\n.qb .qb-nav,\n.qb .qb-nav > div,\n.qb .qb-tabs {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 20px;\n}\n.qb .qb-nav {\n  padding-inline: 22px 12px;\n  justify-content: space-between;\n  gap: 8px;\n  border-bottom: 1px solid var(--rule);\n}\n.qb .qb-nav-actions {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: none;\n}\n.qb .qb-nav > div,\n.qb .qb-tabs {\n  flex: 0 1 auto;\n  overflow-x: auto;\n  scrollbar-width: none;\n  min-width: 0;\n  max-width: 100%;\n}\n.qb .qb-nav > div button,\n.qb .qb-tabs button {\n  position: relative;\n  border: 0;\n  background: transparent;\n  padding: 0 2px;\n  min-height: 46px;\n  border-radius: 0;\n  flex: none;\n  color: var(--muted);\n  font-size: 13px;\n  white-space: nowrap;\n}\n.qb :is(.qb-nav > div, .qb-tabs) button:is([aria-current='page'], [aria-pressed='true']) {\n  color: var(--ink);\n  font-weight: 600;\n}\n.qb :is(.qb-nav > div, .qb-tabs) button:is([aria-current='page'], [aria-pressed='true'])::after {\n  content: '';\n  position: absolute;\n  inset: auto 0 0;\n  height: 2px;\n  background: var(--solid);\n}\n.qb :is(.qb-nav > div, .qb-tabs) button:not(:disabled):hover {\n  background: transparent;\n  color: var(--ink);\n}\n.qb .qb-count {\n  background: var(--rule);\n  color: var(--ink);\n  padding: 1px 5px;\n  border-radius: 6px;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n.qb-rail {\n  width: 220px;\n  flex: none;\n  min-height: 0;\n}\n.qb-roster {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  gap: 12px;\n  padding: 5px 4px 2px;\n}\n.qb-rail-scroll {\n  min-height: 0;\n  overflow: auto;\n  flex: 1;\n  scrollbar-width: thin;\n}\n.qb-roster-top,\n.qb-rail-title {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 2px;\n}\n.qb .qb-roster button {\n  border: none;\n  background: transparent;\n  min-height: 34px;\n  gap: 8px;\n  font-size: 13px;\n  text-align: left;\n  padding: 7px 9px;\n}\n.qb .qb-roster button:not(:disabled):hover,\n.qb .qb-roster button[aria-current='true'] {\n  background: var(--rule);\n}\n.qb .qb-roster-top button:last-child {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  gap: 4px;\n}\n.qb-rail-title {\n  padding: 0 3px 1px 9px;\n  margin-top: 14px;\n}\n.qb-rail-title:first-child {\n  margin-top: 0;\n}\n.qb .qb-rail-title h2,\n.qb .qb-rail-title button {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--muted);\n}\n.qb .qb-rail-row {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  min-width: 0;\n}\n.qb .qb-rail-row > .qb-rail-item {\n  flex: 1;\n  min-width: 0;\n}\n.qb .qb-rail-row > .qb-pin-bot {\n  width: 28px;\n  height: 28px;\n  min-height: 28px;\n  padding: 0;\n  flex: none;\n  opacity: 0.72;\n}\n.qb .qb-rail-row > .qb-pin-bot[aria-pressed='true'] {\n  color: var(--accent);\n  opacity: 1;\n}\n.qb .qb-paused-tag {\n  margin-left: auto;\n  font-size: 11px;\n  color: var(--amber);\n  white-space: nowrap;\n  flex: none;\n}\n.qb .qb-rail-item {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  justify-content: flex-start;\n  gap: 9px;\n  margin: 2px 0;\n}\n.qb .qb-rail-item svg,\n.qb .qb-env svg {\n  color: var(--muted);\n}\n.qb .qb-rail-item[aria-current='true'] {\n  font-weight: 600;\n}\n.qb .qb-rail-item[aria-current='true'] svg {\n  color: var(--accent);\n}\n.qb-rail-item span:first-of-type,\n.qb-env b,\n.qb .qb-shots > span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n}\n.qb .qb-running {\n  color: var(--green);\n  margin-left: auto;\n  font-size: 11px;\n  flex: none;\n}\n.qb .qb-rail-info {\n  display: block;\n  padding: 10px;\n}\n.qb .qb-all-tasks {\n  color: var(--muted);\n}\n.qb .qb-env {\n  justify-content: flex-start;\n  width: 100%;\n  min-width: 0;\n}\n.qb-env span {\n  display: grid;\n  flex: 1;\n  gap: 2px;\n  min-width: 0;\n}\n.qb .qb-env b {\n  font-weight: 500;\n}\n.qb.qb-portal {\n  display: contents;\n}\n.qb dialog,\n.qb-confirm {\n  -webkit-app-region: no-drag;\n  color: var(--ink);\n  background: var(--surface);\n  border-radius: 16px;\n  border: 1px solid var(--line);\n  margin: auto;\n  max-width: min(94vw, 880px);\n  max-height: 90dvh;\n  padding: 18px;\n  overscroll-behavior: contain;\n}\n.qb dialog::backdrop,\n.qb-confirm::backdrop {\n  background: rgb(12 21 38 / 36%);\n}\n.qb .qb-modal[open] {\n  width: min(560px, 94vw);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  padding: 0;\n}\n.qb-modal > header,\n.qb-modal footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 20px;\n  gap: 10px;\n  flex: none;\n}\n.qb-modal footer {\n  border-top: 1px solid var(--rule);\n  justify-content: flex-end;\n  flex-wrap: wrap;\n}\n.qb-modal form,\n.qb-modal-body {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n}\n.qb-modal-body {\n  gap: 16px;\n  overflow: auto;\n  padding: 4px 20px 22px;\n}\n.qb-modal-body > p,\n.qb-confirm p {\n  font-size: 13px;\n  color: var(--muted);\n}\n.qb-confirm {\n  width: 390px;\n  padding: 22px;\n}\n.qb-confirm strong {\n  font-size: 16px;\n}\n.qb-confirm p {\n  margin: 10px 0 22px;\n}\n.qb-confirm button {\n  margin-right: 8px;\n}\n.qb-confirm button:last-child {\n  background: #b42832;\n  color: white;\n}\n.qb .qb-drawer[open] {\n  height: 100dvh;\n  max-height: 100dvh;\n  width: min(320px, 92vw);\n  margin: 0 auto 0 0;\n  border-radius: 0;\n  background: var(--frame);\n}\n.qb-drawer .qb-roster {\n  padding: 0 14px 12px;\n}\n.qb .qb-palette[open] {\n  margin-top: 10dvh;\n  max-height: 75dvh;\n  padding-bottom: 10px;\n}\n.qb-palette > .qb-search {\n  margin: 0 18px 10px;\n  flex: none;\n}\n.qb-palette [role='listbox'],\n.qb-env-list {\n  overflow: auto;\n  padding: 0 10px;\n  max-height: 54dvh;\n}\n.qb-palette button[role='option'],\n.qb-env-list button {\n  width: 100%;\n  justify-content: flex-start;\n  gap: 10px;\n  padding: 10px;\n  border: 0;\n  text-align: left;\n}\n.qb-palette button[aria-selected='true'],\n.qb-env-list button[aria-pressed='true'] {\n  background: var(--tint);\n}\n.qb-palette small,\n.qb-env-list button > svg:last-child {\n  margin-left: auto;\n  flex: none;\n}\n.qb-env-list h3 {\n  padding: 12px 0 4px;\n}\n.qb-env-list small {\n  display: block;\n}\n@container studio (max-width:950px) {\n  .qb .qb-quick {\n    width: 32px;\n    padding: 0;\n    justify-content: center;\n    margin-inline: auto 0;\n  }\n  .qb-quick span,\n  .qb-quick kbd {\n    display: none;\n  }\n}\n@container studio (max-width:660px) {\n  .qb-body {\n    padding: 0;\n    gap: 0;\n  }\n  .qb-sheet {\n    border: 0;\n    border-radius: 0;\n  }\n  .qb .qb-nav {\n    padding-inline: 14px 10px;\n  }\n  .qb .qb-nav > div {\n    gap: 15px;\n  }\n  .qb-nav > div svg,\n  .qb-brand {\n    display: none;\n  }\n  .qb-toolbar {\n    gap: 6px;\n  }\n  .qb h1.qb-active {\n    font-size: 15px;\n    max-width: none;\n    border-left: 0;\n    padding-left: 0;\n  }\n  .qb .qb-computer-toggle {\n    padding-inline: 8px;\n    font-size: 12px;\n  }\n  .qb .qb-toolbar button {\n    min-height: 32px;\n  }\n}\n@container studio (max-width:390px) {\n  .qb .qb-nav > div {\n    gap: 10px;\n  }\n  .qb .qb-nav button {\n    font-size: 12px;\n  }\n  .qb-nav .qb-count,\n  .qb-state::before {\n    display: none;\n  }\n  .qb-state {\n    max-width: 65px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n}\n@media (pointer: coarse) {\n  .qb .qb-icon,\n  .qb .qb-toolbar .qb-quick {\n    min-width: 40px;\n    min-height: 40px;\n  }\n  .qb .qb-toolbar .qb-computer-toggle,\n  .qb .qb-rail-item,\n  .qb .qb-attach,\n  .qb .qb-tabs button,\n  .qb .qb-message-tools button {\n    min-height: 40px;\n  }\n  .qb .qb-task-actions .qb-icon {\n    min-width: 38px;\n  }\n  .qb .qb-modal :is(input:not([type='checkbox']), select, textarea),\n  .qb .qb-composer textarea {\n    font-size: 16px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .qb button,\n  .qb a,\n  .qb .qb-attach {\n    transition: none;\n  }\n}\n";

  // src/ui/chat.css
  var chat_default = ".qb .qb-sizer {\n  width: 8px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  background: var(--soft);\n  touch-action: none;\n  cursor: ew-resize;\n}\n.qb .qb-sizer::after {\n  content: '';\n  width: 4px;\n  height: 32px;\n  background: var(--line);\n  border-radius: 4px;\n}\n.qb .qb-sizer:hover {\n  background: var(--line);\n}\n.qb-usage {\n  display: flex;\n  align-items: center;\n  gap: 4px 10px;\n  flex-wrap: wrap;\n  padding: 10px 20px 4px;\n  color: var(--muted);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n.qb .qb-usage button:first-child {\n  padding: 3px 6px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--ink);\n  max-width: 52%;\n  min-height: 28px;\n}\n.qb-usage button span {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.qb .qb-usage .qb-home {\n  color: var(--accent);\n  font-size: 12px;\n  padding: 2px 4px;\n}\n.qb-permission {\n  margin-left: auto;\n}\n.qb-usage b {\n  color: var(--amber);\n}\n.qb-intro {\n  margin: auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 24px 8px;\n  gap: 10px;\n}\n.qb-intro > svg,\n.qb-byline > svg {\n  color: var(--accent);\n}\n.qb-intro h2 {\n  font-size: 23px;\n}\n.qb-intro p {\n  max-width: 36em;\n  color: var(--muted);\n}\n.qb-intro > div {\n  width: min(100%, 400px);\n  margin-top: 12px;\n}\n.qb .qb-intro button {\n  display: flex;\n  justify-content: flex-start;\n  width: 100%;\n  gap: 12px;\n  border: none;\n  border-radius: 8px;\n  padding: 13px 12px;\n  color: var(--ink);\n}\n.qb-intro button svg:last-child {\n  margin-left: auto;\n  color: var(--muted);\n}\n.qb-message:focus {\n  outline: 2px solid var(--accent);\n  outline-offset: 4px;\n  border-radius: 8px;\n}\n.qb-message {\n  scroll-margin-top: 16px;\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  gap: 6px;\n}\n.qb-message-body {\n  max-width: 100%;\n  min-width: 0;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.qb .qb-message-body .qb-notice {\n  margin: 0;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n.qb .qb-user {\n  align-items: flex-end;\n}\n.qb-user .qb-message-body {\n  width: fit-content;\n  max-width: 86%;\n}\n.qb-bubble {\n  padding: 11px 16px;\n  line-height: 1.7;\n  border-radius: 16px 16px 4px 16px;\n  background: var(--tint);\n  white-space: pre-wrap;\n}\n.qb-byline,\n.qb-message-tools {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.qb-message-tools {\n  gap: 2px;\n  min-height: 26px;\n}\n.qb-message-tools .qb-icon {\n  width: 27px;\n  min-height: 26px;\n  height: 26px;\n}\n.qb-message-tools svg {\n  width: 14px;\n  height: 14px;\n}\n.qb-byline strong {\n  font-size: 13px;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n.qb .qb-composer {\n  margin: 8px auto 18px;\n  width: min(calc(100% - 48px), 820px);\n  padding: 10px 12px 9px;\n  border: 1px solid color-mix(in srgb, var(--ink) 19%, var(--surface));\n  border-radius: 16px;\n  max-height: 48%;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  flex: none;\n}\n.qb-composer:focus-within,\n.qb .qb-composer[data-drag='true'] {\n  border-color: var(--accent);\n}\n.qb .qb-composer textarea {\n  background: transparent;\n  display: block;\n  field-sizing: content;\n  width: 100%;\n  min-height: 52px;\n  max-height: 145px;\n  resize: none;\n  border: none;\n  outline: none;\n  padding: 4px 5px;\n  font-size: 14px;\n}\n.qb-composer-tools {\n  display: flex;\n  gap: 4px;\n  align-items: center;\n  margin-top: 4px;\n}\n.qb-composer-tools small {\n  margin-left: auto;\n  padding-right: 8px;\n}\n.qb .qb-attach {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  border: 0;\n  background: transparent;\n  position: relative;\n  overflow: hidden;\n  color: var(--muted);\n  font-size: 13px;\n  cursor: pointer;\n  padding: 6px 8px;\n  border-radius: 7px;\n  min-height: 32px;\n  flex: none;\n}\n.qb-attach input {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  cursor: pointer;\n  width: 100%;\n  height: 100%;\n}\n.qb .qb-attachments {\n  min-height: 0;\n  overflow-y: auto;\n  max-height: 15dvh;\n}\n.qb .qb-mentions {\n  position: absolute;\n  z-index: 2;\n  left: 0;\n  bottom: calc(100% + 6px);\n  width: min(420px, 100%);\n  max-height: min(250px, 28dvh);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 5px;\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  background: var(--surface);\n  font-size: 13px;\n}\n.qb .qb-mentions[role='status'] {\n  padding: 12px;\n  color: var(--muted);\n}\n.qb-mentions [role='option'] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  cursor: pointer;\n  padding: 9px 10px;\n  min-height: 40px;\n  border-radius: 7px;\n}\n.qb-mentions [role='option'] span {\n  flex: 1;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.qb-mentions [role='option']:hover {\n  background: var(--soft);\n}\n.qb-mentions [aria-selected='true'] {\n  background: var(--tint);\n}\n.qb-mentions [aria-selected='true'] svg {\n  color: var(--accent);\n}\n.qb .qb-attachments button {\n  max-width: 100%;\n  font-size: 12px;\n  overflow-wrap: anywhere;\n  background: var(--soft);\n}\n.qb .qb-composer .qb-primary {\n  padding: 0;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n}\n.qb .qb-composer .qb-primary:disabled {\n  background: var(--rule);\n  color: var(--muted);\n  opacity: 1;\n}\n.qb-computer {\n  padding: 16px;\n  display: flex;\n  flex: none;\n  gap: 12px;\n  flex-direction: column;\n  min-height: 0;\n  min-width: 0;\n  overflow: auto;\n}\n.qb-content[data-layout='desktop'] .qb-computer {\n  padding-inline: max(18px, (100% - 1024px)/2);\n}\n.qb .qb-computer .qb-tabs {\n  gap: 15px;\n  border-bottom: 1px solid var(--line);\n}\n.qb .qb-computer .qb-tabs button {\n  min-height: 38px;\n}\n.qb .qb-sizer {\n  background: transparent;\n  width: 7px;\n  position: relative;\n}\n.qb .qb-sizer::before {\n  content: '';\n  position: absolute;\n  height: 100%;\n  width: 1px;\n  background: var(--line);\n}\n.qb .qb-sizer:hover::before {\n  background: var(--solid);\n}\n.qb-scroll-area {\n  position: relative;\n  flex: 1;\n  min-height: 0;\n}\n.qb-scroll {\n  /* Keep sticky table headers below the jump button. */\n  isolation: isolate;\n  height: 100%;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  overflow-anchor: none;\n}\n.qb-transcript {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-height: 100%;\n  padding: 20px 24px;\n}\n.qb-transcript > * {\n  width: min(100%, 800px);\n  align-self: center;\n  flex: none;\n  min-width: 0;\n}\n.qb .qb-jump {\n  position: absolute;\n  bottom: 12px;\n  left: 50%;\n  transform: translateX(-50%);\n  border-radius: 18px;\n  border-color: var(--line);\n  color: var(--surface);\n  background: var(--ink);\n  white-space: nowrap;\n}\n.qb .qb-jump:not(:disabled):hover {\n  color: var(--surface);\n  background: var(--muted);\n}\n.qb-steps {\n  color: var(--muted);\n  font-size: 12px;\n  min-width: 0;\n  max-width: 100%;\n}\n.qb-steps summary,\n.qb-steps li,\n.qb-steps strong {\n  min-width: 0;\n  max-width: 100%;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n.qb-steps ol {\n  padding-left: 20px;\n  line-height: 1.85;\n  min-width: 0;\n  max-width: 100%;\n}\n.qb-events {\n  font-size: 13px;\n  min-width: 0;\n}\n.qb-events > * {\n  padding: 6px 0;\n  border-top: 1px solid var(--line);\n}\n.qb-events > div {\n  padding: 10px 0 10px 18px;\n}\n.qb-event {\n  display: inline-flex;\n  width: calc(100% - 18px);\n  min-width: 0;\n  vertical-align: top;\n  justify-content: space-between;\n  gap: 6px;\n}\n.qb-event > span:first-child {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n.qb-events > div .qb-event {\n  width: 100%;\n}\n.qb-event small {\n  white-space: nowrap;\n  flex: none;\n}\n.qb-events details > :is(small, code) {\n  display: block;\n  margin: 4px 0 0 18px;\n}\n.qb-events code,\n.qb-steps code {\n  display: block;\n  white-space: pre-wrap;\n  word-break: break-word;\n  color: inherit;\n}\n.qb-progress {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  flex-wrap: wrap;\n  padding: 9px 20px;\n  font-size: 13px;\n  background: var(--soft);\n  font-variant-numeric: tabular-nums;\n}\n.qb-progress small {\n  width: 100%;\n}\n.qb .qb-table-wrap {\n  max-width: 100%;\n  overflow: auto;\n  max-height: 50vh;\n  overscroll-behavior-inline: contain;\n  container-type: inline-size;\n}\n.qb .qb-table-tools {\n  display: flex;\n  gap: 8px;\n  margin: 0 0 5px;\n  justify-content: flex-end;\n}\n.qb .qb-table-tools button {\n  font-size: 12px;\n  padding: 3px 8px;\n}\n.qb table {\n  border-collapse: collapse;\n  width: max-content;\n  min-width: 100%;\n  font-variant-numeric: tabular-nums;\n}\n.qb :is(th, td) {\n  padding: 7px 10px;\n  border: 1px solid var(--line);\n  white-space: normal;\n  overflow-wrap: anywhere;\n  word-break: normal;\n  max-width: 34ch;\n}\n.qb th {\n  background: var(--soft);\n  white-space: nowrap;\n  text-align: left;\n}\n.qb :is(th, td).qb-number {\n  text-align: right;\n  white-space: nowrap;\n}\n.qb dialog.qb-wide {\n  width: max-content;\n  max-width: 94vw;\n  max-height: 86vh;\n  overflow: auto;\n}\n.qb .qb-wide .qb-table-wrap {\n  container-type: normal;\n  margin-top: 12px;\n  max-height: calc(86vh - 96px);\n}\n.qb .qb-table-wrap thead {\n  position: sticky;\n  inset-block-start: 0;\n  z-index: 1;\n  background: var(--surface);\n}\n@container (max-width: 490px) {\n  .qb-table-wrap :is(th, td) {\n    padding-inline: 6px;\n    font-size: 13px;\n  }\n}\n@container (max-width: 390px) {\n  .qb-table-wrap :is(th, td) {\n    padding-inline: 4px;\n    font-size: 12px;\n  }\n}\n.qb [data-testid='qoder-live-computer-panel'] > * {\n  flex-shrink: 0;\n  min-width: 0;\n}\n.qb-computer-head,\n.qb-file-row {\n  display: flex;\n  align-items: center;\n  gap: 6px 10px;\n  flex-wrap: wrap;\n  font-size: 13px;\n}\n.qb-computer-head strong,\n.qb-shots .qb-row strong {\n  flex: 1;\n  min-width: 0;\n}\n.qb-computer-head strong {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.qb-computer-head small {\n  flex-basis: 100%;\n}\n.qb-computer-head {\n  gap: 2px 8px;\n}\n.qb .qb-file-row button {\n  text-align: left;\n  min-width: 0;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n  white-space: normal;\n}\n.qb-workers {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n}\n.qb-worker {\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  padding: 8px 12px;\n  background: var(--soft);\n  min-width: 0;\n}\n.qb-worker summary {\n  padding: 2px 0;\n}\n.qb-worker-head {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  width: calc(100% - 18px);\n  min-width: 0;\n  flex-wrap: wrap;\n}\n.qb-worker-head strong {\n  min-width: 0;\n  overflow-wrap: anywhere;\n  font-size: 13px;\n}\n.qb-worker-head .qb-dot {\n  margin-left: auto;\n}\n.qb-worker-preview {\n  display: block;\n  margin-top: 4px;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n.qb-worker[open] .qb-worker-preview {\n  display: none;\n}\n.qb-worker-body {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-top: 8px;\n  padding-top: 8px;\n  border-top: 1px solid var(--line);\n  min-width: 0;\n}\n.qb-worker-section {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.qb-worker-section > p {\n  font-size: 13px;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n.qb-worker-section .qb-rich {\n  font-size: 13px;\n  line-height: 1.65;\n  padding: 8px 10px;\n  border-radius: 8px;\n  background: var(--surface);\n  border: 1px solid var(--rule);\n  max-height: 240px;\n}\n.qb-files .qb-file-row {\n  border-top: 1px solid var(--line);\n  padding: 6px 0;\n}\n.qb-files button {\n  border: none;\n  flex: 1;\n  background: transparent;\n}\n.qb :is(.qb-file-row, .qb-computer-head, .qb-shots) a {\n  font-size: 13px;\n  color: var(--accent);\n  white-space: nowrap;\n  text-underline-offset: 3px;\n}\n.qb-rich {\n  font-size: 14px;\n  line-height: 1.8;\n  min-width: 0;\n  overflow: auto;\n}\n.qb .qb-rich > * + * {\n  margin-top: 10px;\n}\n.qb .qb-rich .qb-table-tools {\n  margin-top: 6px;\n}\n.qb .qb-rich .qb-table-wrap {\n  margin-top: 3px;\n}\n.qb-rich > :first-child {\n  margin-top: 0;\n}\n.qb-rich > :last-child {\n  margin-bottom: 0;\n}\n\n.qb-rich :is(ul, ol) {\n  padding-left: 1.5em;\n  list-style: revert;\n}\n.qb pre,\n.qb-rich code {\n  font:\n    13px/1.6 ui-monospace,\n    monospace;\n  background: var(--soft);\n  border-radius: 5px;\n  padding: 2px 4px;\n}\n.qb pre {\n  padding: 12px;\n  overflow: auto;\n}\n.qb pre code {\n  background: none;\n  padding: 0;\n}\n.qb-rich pre button {\n  float: right;\n  padding: 2px 8px;\n}\n.qb-added {\n  background: #16a34a26;\n}\n.qb-removed {\n  background: #ef444426;\n  text-decoration: line-through;\n}\n.qb-shots {\n  background: var(--soft);\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  padding: 12px;\n  font-size: 12px;\n  display: grid;\n  gap: 10px;\n  grid-template-columns: minmax(0, 1fr);\n}\n.qb-shots > :is(pre, .qb-rich, .qb-table-wrap) {\n  max-height: 38vh;\n  margin: 0;\n  background: var(--surface);\n}\n.qb-shots > .qb-rich {\n  padding: 10px;\n}\n.qb-shots .qb-table-wrap {\n  font-size: 13px;\n}\n.qb-shots table {\n  width: 100%;\n}\n.qb-shots td:not(.qb-number) {\n  min-width: 3.9em;\n}\n.qb-shots select {\n  width: 100%;\n}\n.qb .qb-rich a {\n  color: var(--accent);\n  text-decoration: underline;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n.qb-shots .qb-row {\n  justify-content: space-between;\n}\n.qb-shots .qb-frame {\n  padding: 0;\n  border: 0;\n  cursor: zoom-in;\n}\n.qb-shots img {\n  width: 100%;\n  max-height: 45vh;\n  object-fit: contain;\n  display: block;\n}\n@container workspace (max-width:540px) {\n  .qb-usage {\n    padding: 6px 16px 6px 10px;\n  }\n  .qb-permission {\n    display: none;\n  }\n  .qb-usage > span:last-of-type {\n    margin-left: auto;\n  }\n  .qb-transcript {\n    padding: 12px 16px;\n  }\n  .qb .qb-composer {\n    width: calc(100% - 24px);\n    margin: 4px auto 12px;\n    padding: 8px;\n  }\n  .qb-user .qb-message-body {\n    max-width: 92%;\n  }\n  .qb-composer-tools small {\n    display: none;\n  }\n  .qb-composer-tools button {\n    margin-left: auto;\n  }\n  .qb .qb-home svg {\n    display: none;\n  }\n  .qb .qb-usage button:first-child {\n    max-width: 42%;\n  }\n}\n@media (hover: hover) {\n  .qb-message-tools {\n    opacity: 0;\n  }\n  .qb-message:hover .qb-message-tools,\n  .qb-message:focus-within .qb-message-tools {\n    opacity: 1;\n  }\n}\n.qb dialog img {\n  width: auto;\n  max-width: 100%;\n  max-height: 80vh;\n}\n";

  // src/ui/panels.css
  var panels_default = ".qb :is(.qb-modal, .qb-schedule) fieldset {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-inline-size: 0;\n  border: 0;\n  padding: 0;\n  flex: none;\n}\n.qb :is(.qb-modal, .qb-schedule) fieldset[disabled] {\n  opacity: 0.72;\n}\n.qb-approval,\n.qb-schedule,\n.qb-report-body {\n  padding: 16px 18px;\n  background: var(--soft);\n  border-radius: 12px;\n}\n.qb-approval,\n.qb-report,\n.qb-report-body {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 9px;\n}\n.qb-approval {\n  background: color-mix(in srgb, #cf8925 9%, var(--surface));\n  border: 1px solid color-mix(in srgb, #cf8925 32%, var(--surface));\n}\n.qb-approval strong svg {\n  color: var(--amber);\n  margin-right: 4px;\n}\n.qb-approval pre {\n  white-space: pre-wrap;\n  max-height: 220px;\n  margin: 0;\n  background: var(--surface);\n}\n.qb-report {\n  padding: 16px 0;\n  border-top: 1px solid var(--rule);\n}\n.qb-report .qb-row .qb-quiet {\n  margin-left: auto;\n}\n.qb-report-body .qb-rich {\n  max-height: 50vh;\n}\n.qb-templates,\n.qb-choices {\n  display: grid;\n  gap: 8px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr));\n}\n.qb .qb-templates button {\n  justify-content: flex-start;\n  padding: 9px 10px;\n  gap: 8px;\n}\n.qb .qb-templates button[aria-pressed='true'] {\n  border-color: var(--accent);\n  color: var(--accent);\n  background: var(--tint);\n}\n.qb-resource,\n.qb-danger-zone {\n  font-size: 13px;\n  border-top: 1px solid var(--rule);\n  padding-top: 8px;\n}\n.qb-resource .qb-choices,\n.qb-danger-zone .qb-row {\n  margin-top: 10px;\n}\n.qb-choices label,\n.qb-switches label {\n  display: flex;\n  gap: 9px;\n  align-items: center;\n  cursor: pointer;\n  font-size: 13px;\n  min-height: 32px;\n}\n.qb-switches {\n  padding: 14px 16px;\n  background: var(--soft);\n  display: grid;\n  gap: 14px;\n  border-radius: 10px;\n}\n.qb-switches label {\n  align-items: flex-start;\n  font-weight: 550;\n}\n.qb-switches input {\n  margin-top: 2px;\n}\n.qb-switches small {\n  display: block;\n  font-weight: 400;\n  margin-top: 2px;\n}\n.qb-editor {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-height: 0;\n  flex: 1;\n}\n.qb-memory-filter .qb-search {\n  flex: 1;\n  min-width: 160px;\n}\n.qb-memory-filter select {\n  flex: 1.3;\n  min-width: 150px;\n}\n.qb-memory-matches {\n  max-height: 150px;\n  overflow: auto;\n}\n.qb-editor > div:first-child .qb-primary {\n  margin-left: auto;\n}\n.qb-memory-view {\n  padding: 18px;\n  min-height: 260px;\n  flex: 1;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n}\n.qb-memory-view pre {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.qb-editor textarea {\n  font-size: 14px;\n  line-height: 1.8;\n  padding: 16px;\n  min-height: 300px;\n  flex: 1;\n}\n.qb-page {\n  width: min(100%, 1080px);\n  align-self: center;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  padding: 22px 26px 36px;\n  gap: 18px;\n  min-height: min-content;\n  min-width: 0;\n}\n@container workspace (max-width: 720px) {\n  .qb-page {\n    padding: 16px 16px 28px;\n  }\n}\n.qb-page-heading {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  align-items: center;\n}\n.qb-page-heading p,\n.qb-help {\n  color: var(--muted);\n  font-size: 13px;\n  line-height: 1.6;\n  margin: 5px 0 0;\n}\n.qb-page .qb-tabs {\n  border-bottom: 1px solid var(--line);\n  gap: 24px;\n}\n.qb .qb-page .qb-tabs button {\n  min-height: 38px;\n}\n.qb-page .qb-filter .qb-search {\n  flex: 1;\n  max-width: 345px;\n  min-width: min(100%, 190px);\n}\n.qb-filter small {\n  margin-left: auto;\n}\n.qb .qb-task-create {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 7px 10px;\n}\n.qb-task-create small {\n  grid-column: 1/-1;\n}\n.qb .qb-task-create .qb-quiet {\n  color: var(--accent);\n  padding: 1px 6px;\n  min-height: 22px;\n  font-size: 12px;\n}\n.qb-limits {\n  padding: 10px 14px;\n  border-radius: 10px;\n  background: var(--soft);\n  font-size: 13px;\n}\n.qb-limits summary small {\n  margin-left: 6px;\n}\n.qb-limits .qb-fields {\n  margin: 12px 0;\n}\n.qb-fields {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));\n  gap: 12px;\n}\n.qb :is(.qb-field, .qb-fields label) {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 550;\n  min-width: 0;\n}\n.qb :is(.qb-field, .qb-fields label) :is(input, select, textarea, small) {\n  font-weight: 400;\n}\n.qb .qb-field textarea {\n  width: 100%;\n}\n.qb-task {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 92px 110px 68px;\n  align-items: center;\n  gap: 14px;\n  border-bottom: 1px solid var(--rule);\n  padding: 4px 0;\n  min-height: 66px;\n}\n.qb .qb-task-link {\n  display: grid;\n  justify-content: stretch;\n  min-width: 0;\n  text-align: left;\n  border: none;\n  padding: 6px 0;\n  gap: 3px;\n  background: transparent;\n}\n.qb .qb-task-link strong {\n  font-size: 14px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.qb .qb-task-link small {\n  font-weight: 400;\n}\n.qb-task[data-current='true'] strong,\n.qb-task-actions [aria-pressed='true'] {\n  color: var(--accent);\n}\n.qb .qb-task-link:not(:disabled):hover {\n  background: transparent;\n  color: var(--accent);\n}\n.qb-cost {\n  font-size: 13px;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.qb-task-actions {\n  display: flex;\n  justify-content: flex-start;\n}\n@container workspace (max-width:660px) {\n  .qb-page-heading:has(> button) {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) auto;\n    gap: 4px 8px;\n  }\n  .qb-page-heading:has(> button) > div {\n    display: contents;\n  }\n  .qb-page-heading > button {\n    grid-column: 2;\n    grid-row: 1;\n  }\n  .qb-page-heading p {\n    grid-row: 2;\n    grid-column: 1/-1;\n    margin: 0;\n  }\n  .qb-page {\n    padding: 18px 16px 28px;\n    gap: 14px;\n  }\n  .qb .qb-page .qb-tabs {\n    gap: 16px;\n  }\n  .qb .qb-task {\n    grid-template-columns: minmax(0, 1fr) auto auto;\n    gap: 2px 8px;\n    padding: 6px 0;\n  }\n  .qb .qb-task-link {\n    grid-column: 1/3;\n  }\n  .qb-task-actions {\n    grid-column: 3;\n    grid-row: 1;\n    justify-content: flex-end;\n  }\n  .qb-task .qb-dot {\n    grid-column: 1;\n    grid-row: 2;\n  }\n  .qb-task .qb-cost {\n    grid-column: 2/4;\n    grid-row: 2;\n  }\n  .qb-page .qb-filter .qb-search {\n    max-width: none;\n    flex-basis: 100%;\n  }\n  .qb-filter small {\n    margin-left: 0;\n  }\n}\n";

  // src/ui/api.js
  var API_BASE = "/api/qoder-bots";
  async function request(path, options) {
    const signal = options.signal ?? AbortSignal.timeout(9e4);
    let response, result;
    try {
      response = await fetch(API_BASE + path, { credentials: "same-origin", ...options, signal });
      result = await response.json();
    } catch (err) {
      if (signal.aborted && signal.reason?.name === "AbortError") throw err;
      if (response && !response.ok) throw new Error("\u8BF7\u6C42\u5931\u8D25 (HTTP " + response.status + ")");
      const reason = signal.aborted ? "\u8BF7\u6C42\u8D85\u65F6" : "\u672A\u6536\u5230\u6709\u6548\u54CD\u5E94";
      throw new Error(
        options.method === "POST" && !options.signal ? reason + "\uFF0C\u8BF7\u5148\u5237\u65B0\u5E76\u6838\u5BF9\u6267\u884C\u7ED3\u679C\uFF0C\u907F\u514D\u91CD\u590D\u63D0\u4EA4\u3002" : reason + "\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002"
      );
    }
    if (!response.ok || !result || result.ok === false)
      throw new Error(result?.error || "\u8BF7\u6C42\u5931\u8D25 (HTTP " + response.status + ")");
    return result;
  }
  function apiGet(path, params, signal) {
    return request(path + (params ? "?" + new URLSearchParams(params) : ""), {
      signal,
      headers: { accept: "application/json" }
    });
  }
  function apiAction(action, payload, signal) {
    return request("/action", {
      method: "POST",
      signal,
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ ...payload, action })
    });
  }
  function fileUrl(fileId, filename, inline2) {
    const q = new URLSearchParams({ id: fileId });
    if (filename) q.set("name", filename);
    if (inline2) q.set("inline", "1");
    return API_BASE + "/file?" + q.toString();
  }
  function formatTimeAgo(iso) {
    if (!iso) return "";
    const ms = Date.now() - Date.parse(iso);
    if (!Number.isFinite(ms)) return "";
    const sec = Math.max(0, Math.floor(ms / 1e3));
    if (sec < 60) return sec <= 5 ? "\u521A\u521A" : sec + " \u79D2\u524D";
    const min = Math.floor(sec / 60);
    if (min < 60) return min + " \u5206\u949F\u524D";
    const hr2 = Math.floor(min / 60);
    if (hr2 < 24) return hr2 + " \u5C0F\u65F6\u524D";
    return Math.floor(hr2 / 24) + " \u5929\u524D";
  }

  // src/ui/icons.js
  var icons_exports = {};
  __export(icons_exports, {
    Archive: () => Archive,
    ArrowLeft: () => ArrowLeft,
    ArrowUp: () => ArrowUp,
    AtSign: () => AtSign,
    BookOpen: () => BookOpen,
    Bot: () => Bot,
    CalendarClock: () => CalendarClock,
    ChartNoAxesColumn: () => ChartNoAxesColumn,
    Check: () => Check,
    ChevronDown: () => ChevronDown,
    ChevronRight: () => ChevronRight,
    CircleAlert: () => CircleAlert,
    ClipboardPaste: () => ClipboardPaste,
    Clock: () => Clock,
    Cloud: () => Cloud,
    Code: () => Code,
    Copy: () => Copy,
    CornerDownLeft: () => CornerDownLeft,
    Download: () => Download,
    ExternalLink: () => ExternalLink,
    Eye: () => Eye,
    EyeOff: () => EyeOff,
    File: () => File2,
    FileText: () => FileText,
    Globe: () => Globe,
    History: () => History,
    Inbox: () => Inbox,
    KeyRound: () => KeyRound,
    ListTodo: () => ListTodo,
    Maximize2: () => Maximize2,
    MessageSquare: () => MessageSquare,
    Minimize2: () => Minimize2,
    Monitor: () => Monitor,
    PanelLeft: () => PanelLeft,
    PanelRightClose: () => PanelRightClose,
    Paperclip: () => Paperclip,
    Pause: () => Pause,
    Pencil: () => Pencil,
    Pin: () => Pin,
    PinOff: () => PinOff,
    Play: () => Play,
    Plus: () => Plus,
    Radio: () => Radio,
    RefreshCw: () => RefreshCw,
    ScanText: () => ScanText,
    Search: () => Search,
    Settings2: () => Settings2,
    ShieldCheck: () => ShieldCheck,
    Square: () => Square,
    Terminal: () => Terminal,
    Trash2: () => Trash2,
    Users: () => Users,
    X: () => X
  });

  // node_modules/lucide/dist/esm/icons/archive.js
  var Archive = [
    ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }],
    ["path", { d: "M10 12h4" }]
  ];

  // node_modules/lucide/dist/esm/icons/arrow-left.js
  var ArrowLeft = [
    ["path", { d: "m12 19-7-7 7-7" }],
    ["path", { d: "M19 12H5" }]
  ];

  // node_modules/lucide/dist/esm/icons/arrow-up.js
  var ArrowUp = [
    ["path", { d: "m5 12 7-7 7 7" }],
    ["path", { d: "M12 19V5" }]
  ];

  // node_modules/lucide/dist/esm/icons/at-sign.js
  var AtSign = [
    ["circle", { cx: "12", cy: "12", r: "4" }],
    ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" }]
  ];

  // node_modules/lucide/dist/esm/icons/book-open.js
  var BookOpen = [
    ["path", { d: "M12 7v14" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
      }
    ]
  ];

  // node_modules/lucide/dist/esm/icons/bot.js
  var Bot = [
    ["path", { d: "M12 8V4H8" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }],
    ["path", { d: "M2 14h2" }],
    ["path", { d: "M20 14h2" }],
    ["path", { d: "M15 13v2" }],
    ["path", { d: "M9 13v2" }]
  ];

  // node_modules/lucide/dist/esm/icons/calendar-clock.js
  var CalendarClock = [
    ["path", { d: "M16 14v2.2l1.6 1" }],
    ["path", { d: "M16 2v4" }],
    ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" }],
    ["path", { d: "M3 10h5" }],
    ["path", { d: "M8 2v4" }],
    ["circle", { cx: "16", cy: "16", r: "6" }]
  ];

  // node_modules/lucide/dist/esm/icons/chart-no-axes-column.js
  var ChartNoAxesColumn = [
    ["line", { x1: "18", x2: "18", y1: "20", y2: "10" }],
    ["line", { x1: "12", x2: "12", y1: "20", y2: "4" }],
    ["line", { x1: "6", x2: "6", y1: "20", y2: "14" }]
  ];

  // node_modules/lucide/dist/esm/icons/check.js
  var Check = [["path", { d: "M20 6 9 17l-5-5" }]];

  // node_modules/lucide/dist/esm/icons/chevron-down.js
  var ChevronDown = [["path", { d: "m6 9 6 6 6-6" }]];

  // node_modules/lucide/dist/esm/icons/chevron-right.js
  var ChevronRight = [["path", { d: "m9 18 6-6-6-6" }]];

  // node_modules/lucide/dist/esm/icons/circle-alert.js
  var CircleAlert = [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16" }]
  ];

  // node_modules/lucide/dist/esm/icons/clipboard-paste.js
  var ClipboardPaste = [
    ["path", { d: "M11 14h10" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1.344" }],
    ["path", { d: "m17 18 4-4-4-4" }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113" }],
    ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1" }]
  ];

  // node_modules/lucide/dist/esm/icons/clock.js
  var Clock = [
    ["path", { d: "M12 6v6l4 2" }],
    ["circle", { cx: "12", cy: "12", r: "10" }]
  ];

  // node_modules/lucide/dist/esm/icons/cloud.js
  var Cloud = [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }]];

  // node_modules/lucide/dist/esm/icons/code.js
  var Code = [
    ["path", { d: "m16 18 6-6-6-6" }],
    ["path", { d: "m8 6-6 6 6 6" }]
  ];

  // node_modules/lucide/dist/esm/icons/copy.js
  var Copy = [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]
  ];

  // node_modules/lucide/dist/esm/icons/corner-down-left.js
  var CornerDownLeft = [
    ["path", { d: "M20 4v7a4 4 0 0 1-4 4H4" }],
    ["path", { d: "m9 10-5 5 5 5" }]
  ];

  // node_modules/lucide/dist/esm/icons/download.js
  var Download = [
    ["path", { d: "M12 15V3" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
    ["path", { d: "m7 10 5 5 5-5" }]
  ];

  // node_modules/lucide/dist/esm/icons/external-link.js
  var ExternalLink = [
    ["path", { d: "M15 3h6v6" }],
    ["path", { d: "M10 14 21 3" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
  ];

  // node_modules/lucide/dist/esm/icons/eye-off.js
  var EyeOff = [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"
      }
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"
      }
    ],
    ["path", { d: "m2 2 20 20" }]
  ];

  // node_modules/lucide/dist/esm/icons/eye.js
  var Eye = [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3" }]
  ];

  // node_modules/lucide/dist/esm/icons/file-text.js
  var FileText = [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }],
    ["path", { d: "M10 9H8" }],
    ["path", { d: "M16 13H8" }],
    ["path", { d: "M16 17H8" }]
  ];

  // node_modules/lucide/dist/esm/icons/file.js
  var File2 = [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }]
  ];

  // node_modules/lucide/dist/esm/icons/globe.js
  var Globe = [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }],
    ["path", { d: "M2 12h20" }]
  ];

  // node_modules/lucide/dist/esm/icons/history.js
  var History = [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
    ["path", { d: "M3 3v5h5" }],
    ["path", { d: "M12 7v5l4 2" }]
  ];

  // node_modules/lucide/dist/esm/icons/inbox.js
  var Inbox = [
    ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }],
    [
      "path",
      {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
      }
    ]
  ];

  // node_modules/lucide/dist/esm/icons/key-round.js
  var KeyRound = [
    [
      "path",
      {
        d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
      }
    ],
    ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor" }]
  ];

  // node_modules/lucide/dist/esm/icons/list-todo.js
  var ListTodo = [
    ["rect", { x: "3", y: "5", width: "6", height: "6", rx: "1" }],
    ["path", { d: "m3 17 2 2 4-4" }],
    ["path", { d: "M13 6h8" }],
    ["path", { d: "M13 12h8" }],
    ["path", { d: "M13 18h8" }]
  ];

  // node_modules/lucide/dist/esm/icons/maximize-2.js
  var Maximize2 = [
    ["path", { d: "M15 3h6v6" }],
    ["path", { d: "m21 3-7 7" }],
    ["path", { d: "m3 21 7-7" }],
    ["path", { d: "M9 21H3v-6" }]
  ];

  // node_modules/lucide/dist/esm/icons/message-square.js
  var MessageSquare = [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }]
  ];

  // node_modules/lucide/dist/esm/icons/minimize-2.js
  var Minimize2 = [
    ["path", { d: "m14 10 7-7" }],
    ["path", { d: "M20 10h-6V4" }],
    ["path", { d: "m3 21 7-7" }],
    ["path", { d: "M4 14h6v6" }]
  ];

  // node_modules/lucide/dist/esm/icons/monitor.js
  var Monitor = [
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21" }]
  ];

  // node_modules/lucide/dist/esm/icons/panel-left.js
  var PanelLeft = [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
    ["path", { d: "M9 3v18" }]
  ];

  // node_modules/lucide/dist/esm/icons/panel-right-close.js
  var PanelRightClose = [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
    ["path", { d: "M15 3v18" }],
    ["path", { d: "m8 9 3 3-3 3" }]
  ];

  // node_modules/lucide/dist/esm/icons/paperclip.js
  var Paperclip = [
    [
      "path",
      {
        d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"
      }
    ]
  ];

  // node_modules/lucide/dist/esm/icons/pause.js
  var Pause = [
    ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }],
    ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }]
  ];

  // node_modules/lucide/dist/esm/icons/pencil.js
  var Pencil = [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
      }
    ],
    ["path", { d: "m15 5 4 4" }]
  ];

  // node_modules/lucide/dist/esm/icons/pin-off.js
  var PinOff = [
    ["path", { d: "M12 17v5" }],
    ["path", { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" }],
    ["path", { d: "m2 2 20 20" }],
    ["path", { d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" }]
  ];

  // node_modules/lucide/dist/esm/icons/pin.js
  var Pin = [
    ["path", { d: "M12 17v5" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"
      }
    ]
  ];

  // node_modules/lucide/dist/esm/icons/play.js
  var Play = [["polygon", { points: "6 3 20 12 6 21 6 3" }]];

  // node_modules/lucide/dist/esm/icons/plus.js
  var Plus = [
    ["path", { d: "M5 12h14" }],
    ["path", { d: "M12 5v14" }]
  ];

  // node_modules/lucide/dist/esm/icons/radio.js
  var Radio = [
    ["path", { d: "M16.247 7.761a6 6 0 0 1 0 8.478" }],
    ["path", { d: "M19.075 4.933a10 10 0 0 1 0 14.134" }],
    ["path", { d: "M4.925 19.067a10 10 0 0 1 0-14.134" }],
    ["path", { d: "M7.753 16.239a6 6 0 0 1 0-8.478" }],
    ["circle", { cx: "12", cy: "12", r: "2" }]
  ];

  // node_modules/lucide/dist/esm/icons/refresh-cw.js
  var RefreshCw = [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
    ["path", { d: "M21 3v5h-5" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
    ["path", { d: "M8 16H3v5" }]
  ];

  // node_modules/lucide/dist/esm/icons/scan-text.js
  var ScanText = [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }],
    ["path", { d: "M7 8h8" }],
    ["path", { d: "M7 12h10" }],
    ["path", { d: "M7 16h6" }]
  ];

  // node_modules/lucide/dist/esm/icons/search.js
  var Search = [
    ["path", { d: "m21 21-4.34-4.34" }],
    ["circle", { cx: "11", cy: "11", r: "8" }]
  ];

  // node_modules/lucide/dist/esm/icons/settings-2.js
  var Settings2 = [
    ["path", { d: "M14 17H5" }],
    ["path", { d: "M19 7h-9" }],
    ["circle", { cx: "17", cy: "17", r: "3" }],
    ["circle", { cx: "7", cy: "7", r: "3" }]
  ];

  // node_modules/lucide/dist/esm/icons/shield-check.js
  var ShieldCheck = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4" }]
  ];

  // node_modules/lucide/dist/esm/icons/square.js
  var Square = [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]];

  // node_modules/lucide/dist/esm/icons/terminal.js
  var Terminal = [
    ["path", { d: "M12 19h8" }],
    ["path", { d: "m4 17 6-6-6-6" }]
  ];

  // node_modules/lucide/dist/esm/icons/trash-2.js
  var Trash2 = [
    ["path", { d: "M3 6h18" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17" }]
  ];

  // node_modules/lucide/dist/esm/icons/users.js
  var Users = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }],
    ["circle", { cx: "9", cy: "7", r: "4" }]
  ];

  // node_modules/lucide/dist/esm/icons/x.js
  var X = [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }]
  ];

  // src/ui/status.js
  function taskStatus(view) {
    const remote = view?.remoteSession?.status;
    const local = view?.computer?.status;
    if (remote === "terminated") return remote;
    if (remote === "needs_approval" || view?.pendingApprovals?.length || local === "needs_approval")
      return "needs_approval";
    if (remote === "rescheduling") return remote;
    if (local === "running") return local;
    return remote || local;
  }
  var AUTH_ERROR_RE = /\b(?:401|403)\b|unauthorized|authentication_error|token_invalid|token is not active|invalid pt-token|bad token/i;
  function isAuthError(error2) {
    return typeof error2 === "string" && AUTH_ERROR_RE.test(error2);
  }
  function patConsoleUrl(baseURL) {
    if (typeof baseURL === "string") {
      try {
        const { hostname } = new URL(baseURL);
        if (hostname === "qoder.com.cn" || hostname.endsWith(".qoder.com.cn")) {
          return "https://qoder.com.cn/account/integrations";
        }
      } catch {
        if (baseURL.includes("qoder.com.cn")) return "https://qoder.com.cn/account/integrations";
      }
    }
    return "https://qoder.com/account/integrations";
  }
  var PAT_SHAPE_RE = /^pt-[A-Za-z0-9._~+/=-]{12,}$/;
  function isPatToken(value) {
    return typeof value === "string" && PAT_SHAPE_RE.test(value.trim());
  }
  function extractPatToken(raw) {
    if (typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (!trimmed) return "";
    const ptMatch = trimmed.match(/(?:^|[\s'":=])(pt-[A-Za-z0-9._~+/=-]{8,})(?=$|[\s'"])/);
    if (ptMatch) return ptMatch[1];
    const assignMatch = trimmed.match(/^(?:export\s+)?[A-Z_][A-Z0-9_]*\s*=\s*(?!=)(['"]?)([^\s'"]+)\1$/);
    if (assignMatch) return assignMatch[2].trim();
    const bearerMatch = trimmed.match(/^Bearer\s+([^\s'"]+)$/i);
    if (bearerMatch) return bearerMatch[1].trim();
    return trimmed.replace(/^['"]+|['"]+$/g, "").trim();
  }
  function connectionLabel(dash, bot, view, error2, sending, online = true) {
    if (!online) return "\u7F51\u7EDC\u5DF2\u65AD\u5F00";
    if (error2) return isAuthError(error2) ? "\u51ED\u8BC1\u5931\u6548" : "\u540C\u6B65\u5931\u8D25";
    if (!dash) return "\u8FDE\u63A5\u4E2D";
    if (!dash.configured || view?.configured === false) return "\u672A\u914D\u7F6E\u51ED\u8BC1";
    if (!bot) return "\u672A\u9009\u62E9 Bot";
    if (bot.paused) return "\u5DF2\u6682\u505C";
    if (!view) return "\u8BFB\u53D6\u4E2D";
    const status = taskStatus(view);
    if (status === "terminated") return "\u5DF2\u7ED3\u675F";
    if (status === "needs_approval") return "\u5F85\u5BA1\u6279";
    if (sending) return "\u53D1\u9001\u4E2D";
    if (status === "rescheduling") return "\u91CD\u65B0\u8C03\u5EA6\u4E2D";
    if (status === "running") return "\u6267\u884C\u4E2D";
    const runtime = view.environment?.runtime?.status;
    if (["sleeping", "suspended", "stopped", "hibernated"].includes(runtime)) return "\u5DF2\u4F11\u7720";
    if (["starting", "provisioning", "resuming"].includes(runtime)) return "\u542F\u52A8\u4E2D";
    if (!view.remoteSession) return view.environment ? "\u5C1A\u672A\u542F\u52A8" : "\u672A\u7ED1\u5B9A";
    if (view.warnings?.length) return "\u4FE1\u606F\u4E0D\u5B8C\u6574";
    return view.remoteSession.status === "idle" ? "\u7A7A\u95F2" : "\u72B6\u6001\u672A\u77E5";
  }
  function connectionTone(dash, view, status, error2, online = true, bot = null) {
    if (!online || error2) return "failed";
    if (!dash || !dash.configured || view?.configured === false) return "offline";
    if (bot?.paused) return "paused";
    return status || "idle";
  }
  function rosterSummary(bot, live, view, label) {
    if (bot?.paused) {
      return {
        approval: false,
        busy: false,
        paused: true,
        title: "\u5DF2\u6682\u505C\uFF08\u8FDB\u884C\u4E2D\u4EFB\u52A1\u4E0E\u5B9A\u65F6\u8DDF\u8FDB\u5DF2\u505C\u6B62\uFF09",
        label: "\u5DF2\u6682\u505C"
      };
    }
    const others = live.filter(
      (c) => c.botId === bot.id && c.remoteSessionId !== view?.remoteSessionId && ["running", "needs_approval"].includes(c.status)
    );
    const active = ["\u53D1\u9001\u4E2D", "\u5F85\u5BA1\u6279", "\u6267\u884C\u4E2D", "\u91CD\u65B0\u8C03\u5EA6\u4E2D"].includes(label);
    const count = others.length + Number(active);
    const approval = label === "\u5F85\u5BA1\u6279" || others.some((c) => c.status === "needs_approval");
    const names = others.map((c) => c.taskTitle || c.remoteSessionId);
    if (active) names.unshift(view?.remoteSession?.title || "\u5F53\u524D\u4EFB\u52A1");
    return {
      approval,
      busy: count > 0,
      title: names.join(" \xB7 "),
      label: others.length ? count + " \u4E2A\u4EFB\u52A1" + (approval ? " \xB7 \u5F85\u5BA1\u6279" : "\u8FD0\u884C\u4E2D") : label || ""
    };
  }
  function groupEnvironments(items, current, recent, query) {
    const groups = { \u5F53\u524D\u9009\u62E9: [], \u6700\u8FD1\u4F7F\u7528: [], "Bots \u521B\u5EFA": [], \u5176\u4ED6\u73AF\u5883: [] };
    for (const e of items) {
      if (!(e.name + " " + e.id).toLowerCase().includes(query.trim().toLowerCase())) continue;
      const key = e.id === current ? "\u5F53\u524D\u9009\u62E9" : recent.includes(e.id) ? "\u6700\u8FD1\u4F7F\u7528" : e.metadata?.source === "dsh-qoder-bots" ? "Bots \u521B\u5EFA" : "\u5176\u4ED6\u73AF\u5883";
      groups[key].push(e);
    }
    return Object.entries(groups).filter(([, list2]) => list2.length);
  }

  // src/ui/confirm.js
  function trapDialogTab(el, e) {
    if (!el || e.defaultPrevented || e.key !== "Tab") return;
    const tabbable = [
      ...el.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
      )
    ].filter((node) => node.getClientRects().length > 0);
    if (!tabbable.length) {
      e.preventDefault();
      return;
    }
    const first = tabbable[0];
    const last = tabbable[tabbable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !el.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !el.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }
  function confirmAction(title, message, action = "\u786E\u8BA4") {
    return new Promise((resolve) => {
      const dialog = document.createElement("dialog");
      dialog.className = "qb-confirm";
      dialog.setAttribute("data-window-drag-exclude", "");
      dialog.setAttribute("aria-label", title);
      dialog.addEventListener("keydown", (e) => trapDialogTab(dialog, e));
      const heading2 = document.createElement("strong");
      heading2.textContent = title;
      const description = document.createElement("p");
      description.textContent = message;
      dialog.append(heading2, description);
      for (const [label, result] of [
        ["\u53D6\u6D88", "cancel"],
        [action, "confirm"]
      ]) {
        const button = document.createElement("button");
        button.textContent = label;
        button.type = "button";
        button.autofocus = result === "cancel";
        button.onclick = () => dialog.close(result);
        dialog.append(button);
      }
      dialog.onclose = () => {
        dialog.remove();
        resolve(dialog.returnValue === "confirm");
      };
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  // src/ui/controls.jsx
  var templates = {
    "web-operator": ["\u7F51\u9875\u64CD\u4F5C", "Globe"],
    "code-reviewer": ["\u4EE3\u7801\u8BC4\u5BA1", "ShieldCheck"],
    "general-coder": ["\u7F16\u7A0B\u52A9\u624B", "Code"],
    "field-monitor": ["\u4FE1\u606F\u5DE1\u68C0", "Radio"],
    "deep-researcher": ["\u6DF1\u5EA6\u7814\u7A76", "BookOpen"],
    "data-analyst": ["\u6570\u636E\u5206\u6790", "ChartNoAxesColumn"],
    "incident-commander": ["\u6545\u969C\u54CD\u5E94", "Terminal"],
    "structured-extractor": ["\u4FE1\u606F\u63D0\u53D6", "ScanText"]
  };
  var templateLabel = (id) => templates[id]?.[0] || id;
  var botIcon = (bot) => bot?.isTeam ? "Users" : templates[bot?.templateId]?.[1] || (bot?.browserEnabled ? "Globe" : "Bot");
  function controls(React) {
    function Icon({ name, size = 16 }) {
      return /* @__PURE__ */ React.createElement(
        "svg",
        {
          "aria-hidden": "true",
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.8",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        },
        (icons_exports[name] || Bot).map(([tag, attrs], i) => React.createElement(tag, { key: i, ...attrs }))
      );
    }
    function Action({ icon, label, children, className = "", ...props }) {
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          title: label,
          "aria-label": label,
          className: (children ? "" : "qb-icon ") + className,
          ...props
        },
        icon && /* @__PURE__ */ React.createElement(Icon, { name: icon }),
        children
      );
    }
    function Dialog({ title, children, onClose, busy = false, className = "", Portal, onKeyDown, ...props }) {
      const ref = React.useRef(null), heading2 = React.useId();
      React.useLayoutEffect(() => {
        const el = ref.current;
        el.showModal();
        el.querySelector("[data-initial]")?.focus();
        return () => el.close();
      }, []);
      const trapTab = (e) => {
        onKeyDown?.(e);
        trapDialogTab(ref.current, e);
      };
      const dialog = /* @__PURE__ */ React.createElement(
        "dialog",
        {
          ref,
          "data-window-drag-exclude": "",
          "aria-labelledby": heading2,
          className: "qb-modal " + className,
          onKeyDown: trapTab,
          onCancel: (e) => {
            e.preventDefault();
            if (!busy) onClose();
          },
          ...props
        },
        /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h2", { id: heading2 }, title), /* @__PURE__ */ React.createElement(Action, { icon: "X", label: "\u5173\u95ED", disabled: busy, onClick: onClose })),
        children
      );
      if (!Portal) return dialog;
      return /* @__PURE__ */ React.createElement(Portal, null, /* @__PURE__ */ React.createElement("div", { className: "qb qb-portal", lang: "zh-CN" }, dialog));
    }
    function Notice({ error: error2, children, onRetry, onClose, ...props }) {
      return /* @__PURE__ */ React.createElement("div", { className: "qb-notice" + (error2 ? " qb-error" : ""), role: error2 ? "alert" : "status", ...props }, /* @__PURE__ */ React.createElement(Icon, { name: error2 ? "CircleAlert" : "Check" }), /* @__PURE__ */ React.createElement("span", null, children), onRetry && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: onRetry }, "\u91CD\u8BD5"), onClose && /* @__PURE__ */ React.createElement(Action, { label: "\u5173\u95ED\u63D0\u793A", icon: "X", onClick: onClose }));
    }
    function Blank({ icon = "Inbox", title, children, action }) {
      return /* @__PURE__ */ React.createElement("div", { className: "qb-blank" }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 30 }), /* @__PURE__ */ React.createElement("strong", null, title), children && /* @__PURE__ */ React.createElement("p", null, children), action);
    }
    function SearchBox({ label, value, onChange, placeholder = label, ...props }) {
      return /* @__PURE__ */ React.createElement("label", { className: "qb-search" }, /* @__PURE__ */ React.createElement(Icon, { name: "Search" }), /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "search",
          "aria-label": label,
          value,
          onChange: (e) => onChange(e.target.value),
          placeholder,
          ...props
        }
      ));
    }
    function Environment({ Portal, dash, onClose, refresh, useDraft, notify }) {
      const [query, search] = React.useState(""), [busy, setBusy] = React.useState(false), [error2, setError] = React.useState("");
      const [recent, remember] = useDraft("recent-env");
      const current = dash.activeSelection?.environmentId;
      const groups = groupEnvironments(dash.environments || [], current, recent.split(","), query);
      const choose = async (id) => {
        if (!id && !await confirmAction(
          "\u5F00\u901A\u4E91\u7535\u8111\uFF1F",
          "\u8FD0\u884C\u65F6\u4F1A\u6D88\u8017 Qoder Credits\u3002\u7A7A\u95F2\u4E00\u5C0F\u65F6\u540E\u4F11\u7720\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u8FD9\u53F0\u4E91\u7535\u8111\u3002",
          "\u5F00\u901A"
        ))
          return;
        setBusy(true);
        setError("");
        try {
          const res = id ? await apiAction("selectEnv", { environmentId: id }) : await apiAction("provisionCloudComputer", { name: "dsh-bots-cloud-computer" });
          remember(
            [.../* @__PURE__ */ new Set([id || res.environment.id, ...recent.split(",")])].filter(Boolean).slice(0, 6).join(",")
          );
          await refresh();
          onClose();
          notify("ok", "\u5DF2\u66F4\u65B0\u65B0\u4EFB\u52A1\u4F7F\u7528\u7684\u9ED8\u8BA4\u4E91\u7535\u8111");
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
      };
      return /* @__PURE__ */ React.createElement(Dialog, { Portal, title: "\u9009\u62E9\u4E91\u7535\u8111", onClose, busy }, /* @__PURE__ */ React.createElement("div", { className: "qb-modal-body" }, /* @__PURE__ */ React.createElement("p", null, "\u4EC5\u5F71\u54CD\u4E4B\u540E\u521B\u5EFA\u7684\u4EFB\u52A1\u3002\u5DF2\u7ED1\u5B9A\u4E13\u7528\u73AF\u5883\u7684 Bot \u7EE7\u7EED\u4F7F\u7528\u5176\u6307\u5B9A\u73AF\u5883\u3002"), /* @__PURE__ */ React.createElement(
        SearchBox,
        {
          label: "\u67E5\u627E\u4E91\u7535\u8111",
          placeholder: "\u641C\u7D22\u540D\u79F0\u6216 ID",
          value: query,
          onChange: search,
          "data-initial": ""
        }
      ), error2 && /* @__PURE__ */ React.createElement(Notice, { error: true }, error2), /* @__PURE__ */ React.createElement("div", { className: "qb-env-list" }, groups.map(([label, items]) => /* @__PURE__ */ React.createElement("section", { key: label }, /* @__PURE__ */ React.createElement("h3", null, label), items.map((e) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: e.id,
          disabled: busy,
          onClick: () => choose(e.id),
          "aria-pressed": current === e.id
        },
        /* @__PURE__ */ React.createElement(Icon, { name: "Cloud" }),
        /* @__PURE__ */ React.createElement("span", null, e.name, /* @__PURE__ */ React.createElement("small", null, e.config?.runtime_mode === "shared" ? "\u6301\u4E45" : "\u4F1A\u8BDD", " \xB7 ", e.id)),
        current === e.id && /* @__PURE__ */ React.createElement(Icon, { name: "Check" })
      )))), !groups.length && /* @__PURE__ */ React.createElement(Blank, { title: query ? "\u6CA1\u6709\u5339\u914D\u7684\u4E91\u7535\u8111" : "\u8FD8\u6CA1\u6709\u4E91\u7535\u8111", icon: "Cloud" }))), /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement(
        Action,
        {
          "data-testid": "qoder-provision-cloud-computer-btn",
          icon: "Plus",
          disabled: busy,
          onClick: () => choose(null)
        },
        "\u5F00\u901A\u4E91\u7535\u8111"
      )));
    }
    function AuthDialog({ Portal, baseURL, refresh, notify, onClose }) {
      const INTL = "https://api.qoder.com/api/v1/cloud";
      const CN = "https://api.qoder.com.cn/api/v1/cloud";
      const initialURL = baseURL || INTL;
      const initialPreset = initialURL === CN ? CN : initialURL === INTL ? INTL : "custom";
      const [preset, setPreset] = React.useState(initialPreset);
      const [customURL, setCustomURL] = React.useState(initialPreset === "custom" ? initialURL : "");
      const [token, setToken] = React.useState("");
      const [reveal, setReveal] = React.useState(false);
      const [busy, setBusy] = React.useState(false);
      const [error2, setError] = React.useState("");
      const inputRef = React.useRef(null);
      const inFlight = React.useRef(false);
      const mounted = React.useRef(true);
      const abortRef = React.useRef(null);
      React.useEffect(() => {
        mounted.current = true;
        return () => {
          mounted.current = false;
          abortRef.current?.abort();
        };
      }, []);
      const targetGateway = preset === "custom" ? customURL.trim() : preset;
      const consoleURL = patConsoleUrl(targetGateway || initialURL);
      const stationName = consoleURL.includes("qoder.com.cn") ? "\u4E2D\u56FD\u7AD9" : "\u56FD\u9645\u7AD9";
      const connectToken = async (rawToken, alreadyLocked = false) => {
        const cleanToken = extractPatToken(rawToken);
        if (!cleanToken || !alreadyLocked && inFlight.current || preset === "custom" && !targetGateway) return;
        inFlight.current = true;
        const controller = new AbortController();
        abortRef.current = controller;
        setToken(cleanToken);
        setBusy(true);
        setError("");
        try {
          const res = await apiAction(
            "configureAuth",
            {
              token: cleanToken,
              baseURL: targetGateway || void 0,
              autoDetectRegion: preset !== "custom"
            },
            controller.signal
          );
          if (!mounted.current || controller.signal.aborted) return;
          await refresh();
          if (!mounted.current) return;
          onClose();
          const connectedStation = res.baseURL?.includes("qoder.com.cn") ? "\u4E2D\u56FD\u7AD9" : "\u56FD\u9645\u7AD9";
          notify("ok", `\u5DF2\u8FDE\u63A5 Qoder Cloud\uFF08${connectedStation}\uFF09${res.persisted ? "\uFF0C\u51ED\u8BC1\u5DF2\u5B89\u5168\u4FDD\u5B58" : ""}`);
        } catch (err) {
          if (mounted.current && !controller.signal.aborted) setError(err.message);
        } finally {
          if (abortRef.current === controller) abortRef.current = null;
          inFlight.current = false;
          if (mounted.current) setBusy(false);
        }
      };
      const submit = async (e) => {
        e.preventDefault();
        await connectToken(token);
      };
      const pasteAndConnect = async () => {
        if (inFlight.current) return;
        setError("");
        if (!navigator.clipboard?.readText) {
          setError("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u76F4\u63A5\u8BFB\u53D6\u526A\u8D34\u677F\uFF0C\u8BF7\u5728\u4E0B\u65B9\u8F93\u5165\u6846\u6309 \u2318V / Ctrl+V \u7C98\u8D34\uFF08\u5C06\u81EA\u52A8\u9A8C\u8BC1\u8FDE\u63A5\uFF09");
          inputRef.current?.focus();
          return;
        }
        inFlight.current = true;
        setBusy(true);
        let handedOff = false;
        try {
          const clip = await navigator.clipboard.readText();
          if (!mounted.current) return;
          const clean = extractPatToken(clip);
          if (!clean) {
            setError("\u526A\u8D34\u677F\u4E3A\u7A7A\uFF0C\u8BF7\u5148\u524D\u5F80 Qoder \u751F\u6210\u5E76\u590D\u5236 pt-... \u8BBF\u95EE\u4EE4\u724C");
            inputRef.current?.focus();
            return;
          }
          if (!isPatToken(clean)) {
            setError("\u526A\u8D34\u677F\u4E2D\u672A\u68C0\u6D4B\u5230 pt-... \u683C\u5F0F\u7684 Qoder \u8BBF\u95EE\u4EE4\u724C\uFF1B\u82E5\u4F7F\u7528\u5176\u4ED6\u51ED\u8BC1\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34\u5230\u4E0B\u65B9\u8F93\u5165\u6846\u540E\u70B9\u51FB\u300C\u9A8C\u8BC1\u5E76\u8FDE\u63A5\u300D");
            inputRef.current?.focus();
            return;
          }
          setToken(clean);
          if (preset === "custom" && !targetGateway) {
            setError("\u8BF7\u5148\u586B\u5199\u81EA\u5B9A\u4E49\u7F51\u5173 URL\uFF0C\u518D\u70B9\u51FB\u9A8C\u8BC1\u5E76\u8FDE\u63A5");
            return;
          }
          handedOff = true;
          await connectToken(clean, true);
        } catch {
          if (mounted.current) {
            setError("\u6D4F\u89C8\u5668\u672A\u6388\u4E88\u526A\u8D34\u677F\u8BFB\u53D6\u6743\u9650\uFF0C\u8BF7\u5728\u4E0B\u65B9\u8F93\u5165\u6846\u6309 \u2318V / Ctrl+V \u7C98\u8D34\uFF08\u5C06\u81EA\u52A8\u9A8C\u8BC1\u8FDE\u63A5\uFF09");
            inputRef.current?.focus();
          }
        } finally {
          if (!handedOff) {
            inFlight.current = false;
            if (mounted.current) setBusy(false);
          }
        }
      };
      const handlePaste = (e) => {
        if (inFlight.current) return;
        const el = e.currentTarget;
        const replacesAll = !token.trim() || el.selectionStart === 0 && el.selectionEnd === token.length;
        if (!replacesAll) return;
        const raw = e.clipboardData?.getData("text") || "";
        const extracted = extractPatToken(raw);
        if (!extracted) return;
        if (isPatToken(extracted)) {
          e.preventDefault();
          setError("");
          setToken(extracted);
          if (preset !== "custom" || targetGateway) {
            void connectToken(extracted);
          }
        } else if (extracted !== raw.trim()) {
          e.preventDefault();
          setError("");
          setToken(extracted);
        }
      };
      return /* @__PURE__ */ React.createElement(
        Dialog,
        {
          Portal,
          title: "\u914D\u7F6E Qoder Cloud \u8BBF\u95EE\u51ED\u8BC1",
          "data-testid": "qoder-auth-modal",
          onClose,
          busy
        },
        /* @__PURE__ */ React.createElement("form", { onSubmit: submit }, /* @__PURE__ */ React.createElement("div", { className: "qb-modal-body" }, /* @__PURE__ */ React.createElement("fieldset", { disabled: busy }, /* @__PURE__ */ React.createElement("div", { className: "qb-auth-steps" }, /* @__PURE__ */ React.createElement("small", null, "1. \u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6253\u5F00 Qoder \u63A7\u5236\u53F0\u521B\u5EFA Personal Access Token\uFF08\u4EE5 ", /* @__PURE__ */ React.createElement("code", null, "pt-"), " \u5F00\u5934\uFF09\u5E76\u590D\u5236\uFF1B", /* @__PURE__ */ React.createElement("br", null), "2. \u5207\u56DE\u6B64\u5904\u70B9\u51FB\u300C\u7C98\u8D34\u526A\u8D34\u677F\u5E76\u8FDE\u63A5\u300D\uFF0C\u6216\u5728\u8F93\u5165\u6846\u76F4\u63A5\u6309 ", /* @__PURE__ */ React.createElement("kbd", null, "\u2318V"), " / ", /* @__PURE__ */ React.createElement("kbd", null, "Ctrl+V"), " \u5373\u53EF\u81EA\u52A8\u8FDE\u63A5\u3002"), /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement(
          "a",
          {
            className: "qb-link-btn",
            "data-testid": "qoder-open-pat-console-link",
            href: consoleURL,
            target: "_blank",
            rel: "noopener noreferrer"
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "ExternalLink", size: 15 }),
          "\u524D\u5F80 Qoder\uFF08",
          stationName,
          "\uFF09\u751F\u6210\u4EE4\u724C"
        ), /* @__PURE__ */ React.createElement(
          Action,
          {
            icon: "ClipboardPaste",
            "data-testid": "qoder-paste-connect-btn",
            disabled: busy,
            onClick: pasteAndConnect
          },
          "\u7C98\u8D34\u526A\u8D34\u677F\u5E76\u8FDE\u63A5"
        ))), /* @__PURE__ */ React.createElement("label", { className: "qb-field" }, "\u670D\u52A1\u7AD9\u70B9", /* @__PURE__ */ React.createElement(
          "select",
          {
            "aria-label": "\u670D\u52A1\u7AD9\u70B9",
            value: preset,
            onChange: (e) => {
              setError("");
              setPreset(e.target.value);
            }
          },
          /* @__PURE__ */ React.createElement("option", { value: INTL }, "\u56FD\u9645\u7AD9 \xB7 qoder.com\uFF08\u81EA\u52A8\u8BC6\u522B\u4E2D\u56FD\u7AD9\uFF09"),
          /* @__PURE__ */ React.createElement("option", { value: CN }, "\u4E2D\u56FD\u7AD9 \xB7 qoder.com.cn\uFF08\u81EA\u52A8\u8BC6\u522B\u56FD\u9645\u7AD9\uFF09"),
          /* @__PURE__ */ React.createElement("option", { value: "custom" }, "\u81EA\u5B9A\u4E49\u7F51\u5173\u5730\u5740")
        )), preset === "custom" && /* @__PURE__ */ React.createElement("label", { className: "qb-field" }, "\u81EA\u5B9A\u4E49\u7F51\u5173 URL", /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "url",
            required: true,
            value: customURL,
            onChange: (e) => {
              setError("");
              setCustomURL(e.target.value);
            },
            placeholder: "https://api.qoder.com/api/v1/cloud"
          }
        )), /* @__PURE__ */ React.createElement("label", { className: "qb-field" }, "Personal Access Token", /* @__PURE__ */ React.createElement("div", { className: "qb-token-row" }, /* @__PURE__ */ React.createElement(
          "input",
          {
            ref: inputRef,
            "data-initial": "",
            "data-testid": "qoder-auth-pat-input",
            type: reveal ? "text" : "password",
            autoComplete: "off",
            required: true,
            value: token,
            onPaste: handlePaste,
            onChange: (e) => {
              setError("");
              setToken(e.target.value);
            },
            placeholder: "\u7C98\u8D34 pt-... \u8BBF\u95EE\u4EE4\u724C\uFF08\u7C98\u8D34\u540E\u81EA\u52A8\u9A8C\u8BC1\uFF09"
          }
        ), /* @__PURE__ */ React.createElement(
          Action,
          {
            icon: reveal ? "EyeOff" : "Eye",
            label: reveal ? "\u9690\u85CF\u4EE4\u724C" : "\u663E\u793A\u4EE4\u724C",
            "data-testid": "qoder-toggle-pat-visibility",
            disabled: busy,
            onClick: () => setReveal((v2) => !v2)
          }
        ))))), error2 && /* @__PURE__ */ React.createElement(Notice, { error: true, "data-testid": "qoder-auth-error" }, error2), /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement("button", { type: "button", disabled: busy, onClick: onClose }, "\u53D6\u6D88"), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "submit",
            className: "qb-primary",
            "data-testid": "qoder-submit-auth",
            disabled: busy || !extractPatToken(token) || preset === "custom" && !targetGateway
          },
          busy ? "\u6B63\u5728\u9A8C\u8BC1\u2026" : "\u9A8C\u8BC1\u5E76\u8FDE\u63A5"
        )))
      );
    }
    return { Icon, Action, Dialog, Notice, Blank, SearchBox, Environment, AuthDialog };
  }

  // src/ui/workbench.js
  function createPanelRegistry(sections) {
    const ids = /* @__PURE__ */ new Set();
    for (const { id, label, render } of sections) {
      if (!/^[a-z][a-z0-9-]*$/.test(id) || !label || typeof render !== "function" || ids.has(id))
        throw new Error("\u5DE5\u4F5C\u53F0\u9875\u9762\u914D\u7F6E\u65E0\u6548\u6216\u91CD\u590D " + id);
      ids.add(id);
    }
    return sections;
  }
  function availableName(base2, bots) {
    const names = new Set(bots.map((bot) => bot.name.toLowerCase()));
    let name = base2.slice(0, 64);
    for (let i = 2; names.has(name.toLowerCase()); i++) {
      const suffix = "-" + i;
      name = base2.slice(0, 64 - suffix.length) + suffix;
    }
    return name;
  }
  function latestBot(current, update) {
    return current && update?.id === current.id && update.version >= (current.version ?? 0) ? update : current;
  }
  function botItems(bots, pins = "", query = "") {
    const q = query.trim().toLowerCase();
    const pinned = new Set((pins || "").split(",").filter(Boolean));
    return (bots || []).map((b2) => ({ ...b2, pinned: pinned.has(b2.id) })).filter((b2) => !q || b2.name.toLowerCase().includes(q)).sort((a, b2) => Number(b2.pinned) - Number(a.pinned));
  }
  function formatQuoteText(selectedText, fallbackText) {
    const picked = typeof selectedText === "string" ? selectedText.trim() : "";
    const target = picked || (typeof fallbackText === "string" ? fallbackText.trim() : "");
    return target ? "\u300C" + target + "\u300D" : "";
  }
  function archiveBotWarningText(bot, bots = [], environments = [], activeEnvironmentId = "") {
    const remainingCount = Array.isArray(bots) ? bots.filter((b2) => b2.id !== bot?.id).length : 0;
    if (remainingCount > 0) {
      return "\u5F52\u6863\u540E\u6B64 Bot \u5C06\u4ECE\u5DE5\u4F5C\u53F0\u5217\u8868\u79FB\u9664\uFF0C\u5173\u8054\u7684\u4E91\u7AEF\u8D44\u6E90\u505C\u6B62\u7EE7\u7EED\u6D3E\u53D1\u65B0\u4EFB\u52A1\u3002\u8BF7\u5148\u68C0\u67E5\u5173\u8054\u7684\u5B9A\u65F6\u4EFB\u52A1\u3002";
    }
    const envId = bot?.dedicatedEnvId || activeEnvironmentId;
    const env = Array.isArray(environments) ? environments.find((e) => e.id === envId) : null;
    if (env?.config?.type === "self_hosted") {
      return "\u5F53\u524D\u662F\u5DE5\u4F5C\u53F0\u4E2D\u6700\u540E\u4E00\u4E2A\u6258\u7BA1 Bot\u3002\u5F52\u6863\u540E\u5C06\u505C\u6B62\u7EE7\u7EED\u6D3E\u53D1\u4EFB\u52A1\u4E0E\u81EA\u52A8\u8DDF\u8FDB\uFF1B\u5F53\u524D\u7ED1\u5B9A\u7684\u81EA\u6258\u7BA1\uFF08BYOC\uFF09/ \u4F01\u4E1A\u73AF\u5883\u4E0D\u4F1A\u81EA\u52A8\u91CA\u653E\uFF0C\u5F52\u6863\u524D\u8BF7\u786E\u8BA4\u6240\u9700\u4EA4\u4ED8\u4EA7\u7269\u5DF2\u4E0B\u8F7D\u3002";
    }
    return "\u6CE8\u610F\uFF1A\u5F53\u524D\u662F\u5DE5\u4F5C\u53F0\u4E2D\u6700\u540E\u4E00\u4E2A\u6258\u7BA1 Bot\uFF01\u6309 Qoder Bot \u4E91\u7535\u8111\u7EED\u5B58\u89C4\u5219\uFF0C\u5220\u9664\u5168\u90E8 Bot \u6216\u8D26\u53F7\u8FDE\u7EED 30 \u5929\u65E0\u53EF\u7528 Credits \u65F6\uFF0C\u6258\u7BA1\u4E91\u7535\u8111\u5C06\u88AB\u56DE\u6536\u91CA\u653E\u4E14\u7535\u8111\u5185\u672A\u5BFC\u51FA\u7684\u6587\u4EF6\u65E0\u6CD5\u6062\u590D\uFF08\u4F01\u4E1A\u53EF\u4FE1\u4E91\u7535\u8111\u4E0D\u81EA\u52A8\u91CA\u653E\uFF09\u3002\u8BF7\u5148\u5728\u300C\u4E91\u7535\u8111 \u2192 \u4EA7\u7269\u300D\u4E0B\u8F7D\u9700\u4FDD\u7559\u7684\u6587\u4EF6\u3002";
  }
  function taskItems(tasks, pins, query = "", filter = "all", sort = "recent") {
    const q = query.trim().toLowerCase();
    const rank = (t) => Date.parse(t.updated_at || t.created_at) || 0;
    const pinned = new Set(pins.split(",").filter(Boolean));
    return tasks.map((t) => ({ ...t, pinned: pinned.has(t.id) })).filter(
      (t) => (filter === "all" || (filter === "pinned" ? t.pinned : filter === "running" ? ["running", "rescheduling", "needs_approval"].includes(t.status) : t.status === filter)) && ((t.title || "") + " " + t.id).toLowerCase().includes(q)
    ).sort(
      (a, b2) => Number(b2.pinned) - Number(a.pinned) || (sort === "usage" ? (b2.usage?.total_credits ?? -1) - (a.usage?.total_credits ?? -1) : 0) || rank(b2) - rank(a)
    );
  }
  function matchMessages(messages, query) {
    const q = query.trim().toLowerCase();
    const hits = [];
    if (!q) return hits;
    for (let i = messages.length - 1; i >= 0 && hits.length < 20; i--) {
      const { id, role, text: text2 } = messages[i];
      if (!text2) continue;
      const at = text2.toLowerCase().indexOf(q);
      if (at < 0) continue;
      const start = Math.max(0, at - 14);
      hits.push({
        id,
        role,
        excerpt: (start ? "\u2026" : "") + text2.slice(start, at + q.length + 32).replace(/\s+/g, " ") + (text2.length > at + q.length + 32 ? "\u2026" : "")
      });
    }
    return hits;
  }
  function filterInbox(runs, done, filter, query) {
    const q = query.trim().toLowerCase();
    return runs.filter(
      (r) => (filter === "\u5168\u90E8" || filter === "\u672A\u8BFB" && !done.has(r.id) || filter === "\u5DF2\u5904\u7406" && done.has(r.id) || filter === "\u5F02\u5E38" && r.error) && [r.routineName, r.botName, r.id].some((s) => s?.toLowerCase().includes(q))
    );
  }
  function mergeApprovals(dashboard, workspace) {
    const pending = dashboard?.pendingApprovals || [];
    if (!workspace?.remoteSessionId || !workspace.pendingApprovals) return pending;
    return [
      ...workspace.pendingApprovals,
      ...pending.filter((p2) => p2.remoteSessionId !== workspace.remoteSessionId)
    ];
  }
  function formatDate(value, zone) {
    if (!value || !Number.isFinite(Date.parse(value))) return "\u2014";
    try {
      return new Intl.DateTimeFormat("zh-CN", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: zone
      }).format(new Date(value));
    } catch {
      return value;
    }
  }
  var statusText = {
    idle: "\u7A7A\u95F2",
    running: "\u6267\u884C\u4E2D",
    rescheduling: "\u91CD\u65B0\u8C03\u5EA6\u4E2D",
    terminated: "\u5DF2\u7ED3\u675F",
    needs_approval: "\u5F85\u5BA1\u6279",
    completed: "\u5DF2\u5B8C\u6210",
    failed: "\u5931\u8D25",
    paused: "\u5DF2\u6682\u505C",
    active: "\u5DF2\u542F\u7528"
  };
  var credits = (n2) => Number.isFinite(n2) ? Number(n2.toFixed(4)) + " Credits" : "\u7528\u91CF\u672A\u77E5";

  // src/ui/navigation.jsx
  function navigation(React, { Icon, Action, Dialog, SearchBox, Blank }) {
    function Toolbar({ bot, view, panelId, toggleComputer, openMenu, roster, openSearch, status, label }) {
      return /* @__PURE__ */ React.createElement("header", { className: "qb-toolbar" }, /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: "PanelLeft",
          label: roster ? "\u6536\u8D77 Bot \u5217\u8868" : "\u5C55\u5F00 Bot \u5217\u8868",
          "aria-expanded": roster,
          onClick: openMenu
        }
      ), /* @__PURE__ */ React.createElement("span", { className: "qb-brand" }, /* @__PURE__ */ React.createElement(Icon, { name: "Bot", size: 20 }), " Bots"), /* @__PURE__ */ React.createElement("h1", { className: "qb-active", title: bot?.name }, bot?.name || "\u5DE5\u4F5C\u53F0"), /* @__PURE__ */ React.createElement("span", { className: "qb-state", "data-state": status, role: "status" }, label), /* @__PURE__ */ React.createElement("button", { type: "button", className: "qb-quick", "aria-label": "\u5FEB\u901F\u67E5\u627E", onClick: openSearch }, /* @__PURE__ */ React.createElement(Icon, { name: "Search" }), /* @__PURE__ */ React.createElement("span", null, "\u67E5\u627E\u4EFB\u52A1\u3001\u6D88\u606F\u6216 Bot"), /* @__PURE__ */ React.createElement("kbd", null, /Mac|iPhone/.test(navigator.platform) ? "\u2318 K" : "Ctrl K")), bot && view && /* @__PURE__ */ React.createElement(
        Action,
        {
          className: "qb-computer-toggle",
          "data-testid": "qoder-toggle-computer",
          icon: view === "desktop" ? "ArrowLeft" : view === "split" ? "PanelRightClose" : "Monitor",
          "aria-expanded": view !== "chat",
          "aria-controls": view !== "chat" ? panelId : void 0,
          onClick: toggleComputer
        },
        view === "desktop" ? "\u8FD4\u56DE\u5BF9\u8BDD" : view === "split" ? "\u6536\u8D77\u4E91\u7535\u8111" : "\u4E91\u7535\u8111"
      ));
    }
    function Navigation({ panels, current, go, bot, counts, settings, togglePause, pausing }) {
      const ref = React.useRef(null);
      React.useLayoutEffect(() => {
        ref.current.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
      }, [current]);
      return /* @__PURE__ */ React.createElement("nav", { className: "qb-nav", "aria-label": "\u5DE5\u4F5C\u53F0", ref }, /* @__PURE__ */ React.createElement("div", null, panels.map(({ id, label, icon }) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: id,
          "aria-current": current === id ? "page" : void 0,
          "data-testid": "qoder-studio-tab-" + id,
          onClick: () => go(id)
        },
        /* @__PURE__ */ React.createElement(Icon, { name: icon }),
        label,
        !!counts[id] && /* @__PURE__ */ React.createElement("span", { className: "qb-count" }, counts[id])
      ))), bot && /* @__PURE__ */ React.createElement("div", { className: "qb-nav-actions" }, togglePause && /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: bot.paused ? "Play" : "Pause",
          label: (bot.paused ? "\u6062\u590D " : "\u6682\u505C ") + bot.name,
          "data-testid": "qoder-toggle-pause-bot",
          disabled: pausing,
          onClick: () => togglePause(bot)
        }
      ), /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: "Settings2",
          label: "Bot \u8BBE\u7F6E",
          "data-testid": "qoder-config-bot-btn-" + bot.name,
          onClick: settings
        }
      )));
    }
    function Roster({
      Portal,
      dash,
      bot,
      choose,
      go,
      show,
      view,
      label,
      attention,
      items,
      taskId,
      openTask,
      taskError,
      loading,
      overlay,
      close,
      pinnedBots = "",
      toggleBotPin
    }) {
      const [query, search] = React.useState("");
      const all = dash?.bots || [], filtered = botItems(all, pinnedBots, query);
      const env = dash?.environments?.find((e) => e.id === dash?.activeSelection?.environmentId);
      const body = /* @__PURE__ */ React.createElement("div", { "data-testid": "qoder-bots-left-roster", className: "qb-roster" }, /* @__PURE__ */ React.createElement("div", { className: "qb-roster-top" }, /* @__PURE__ */ React.createElement(Action, { "data-testid": "qoder-triage-inbox-btn", icon: "Inbox", onClick: () => go("inbox") }, "\u6536\u4EF6\u7BB1", attention > 0 && /* @__PURE__ */ React.createElement("span", { className: "qb-count" }, attention)), /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: "Plus",
          disabled: !dash?.configured,
          "data-testid": "qoder-open-create-modal-btn",
          onClick: () => show("create")
        },
        "\u65B0\u5EFA Bot"
      )), /* @__PURE__ */ React.createElement("div", { className: "qb-rail-scroll" }, /* @__PURE__ */ React.createElement("div", { className: "qb-rail-title" }, /* @__PURE__ */ React.createElement("h2", null, "\u6211\u7684 Bot ", /* @__PURE__ */ React.createElement("span", null, all.length)), /* @__PURE__ */ React.createElement(
        Action,
        {
          "data-testid": "qoder-open-team-modal-btn",
          icon: "Users",
          disabled: !dash?.configured,
          onClick: () => show("team")
        },
        "\u7EC4\u961F"
      )), all.length > 5 && /* @__PURE__ */ React.createElement(SearchBox, { label: "\u7B5B\u9009 Bot", value: query, onChange: search }), filtered.map((b2) => {
        const active = bot?.id === b2.id;
        const summary = rosterSummary(
          b2,
          dash?.liveComputers || [],
          active ? view : null,
          active ? label : null
        );
        return /* @__PURE__ */ React.createElement("div", { key: b2.id, className: "qb-rail-row" }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            "aria-current": active ? "true" : void 0,
            "data-testid": "qoder-bot-card-" + b2.name,
            className: "qb-rail-item",
            title: summary.title || b2.name,
            onClick: () => choose(b2)
          },
          /* @__PURE__ */ React.createElement(Icon, { name: botIcon(b2), size: 17 }),
          /* @__PURE__ */ React.createElement("span", null, b2.name),
          summary.paused ? /* @__PURE__ */ React.createElement("span", { className: "qb-paused-tag", "aria-label": summary.label }, "\u5DF2\u6682\u505C") : summary.busy && /* @__PURE__ */ React.createElement("span", { className: "qb-running", "aria-label": summary.label }, summary.approval ? "\u5F85\u5BA1\u6279" : summary.label)
        ), toggleBotPin && /* @__PURE__ */ React.createElement(
          Action,
          {
            className: "qb-pin-bot",
            icon: b2.pinned ? "PinOff" : "Pin",
            label: (b2.pinned ? "\u53D6\u6D88\u7F6E\u9876 " : "\u7F6E\u9876 ") + b2.name,
            "aria-pressed": b2.pinned,
            onClick: () => toggleBotPin(b2)
          }
        ));
      }), !filtered.length && /* @__PURE__ */ React.createElement("small", { className: "qb-rail-info" }, !dash ? "\u6B63\u5728\u8FDE\u63A5\u2026" : query ? "\u6CA1\u6709\u5339\u914D\u7684 Bot" : dash.configured ? "\u8FD8\u6CA1\u6709 Bot" : "\u8BF7\u5148\u914D\u7F6E\u51ED\u8BC1"), bot && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "qb-rail-title" }, /* @__PURE__ */ React.createElement("h2", null, "\u6700\u8FD1\u4EFB\u52A1"), /* @__PURE__ */ React.createElement(Action, { icon: "Plus", label: "\u65B0\u5EFA\u4EFB\u52A1", onClick: () => go("tasks", true) })), items.slice(0, 8).map((t) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: t.id,
          className: "qb-rail-item qb-recent",
          "aria-current": taskId === t.id ? "true" : void 0,
          title: t.title || t.id,
          onClick: () => openTask(t.id)
        },
        /* @__PURE__ */ React.createElement(
          Icon,
          {
            name: t.pinned ? "Pin" : t.status === "running" ? "Clock" : "MessageSquare",
            size: 14
          }
        ),
        /* @__PURE__ */ React.createElement("span", null, bot.primarySessionId === t.id ? "\u4E3B\u4EFB\u52A1" : t.title || t.id),
        t.status === "running" && /* @__PURE__ */ React.createElement("span", { className: "qb-running" }, "\u6267\u884C\u4E2D")
      )), !items.length && /* @__PURE__ */ React.createElement("small", { className: "qb-rail-info" }, taskError ? "\u672A\u80FD\u52A0\u8F7D\u6700\u8FD1\u4EFB\u52A1" : loading ? "\u6B63\u5728\u8BFB\u53D6\u2026" : "\u5C1A\u65E0\u4EFB\u52A1\u8BB0\u5F55"), /* @__PURE__ */ React.createElement(Action, { className: "qb-all-tasks", onClick: () => go("tasks") }, "\u5168\u90E8\u4EFB\u52A1", /* @__PURE__ */ React.createElement(Icon, { name: "ChevronRight", size: 14 })))), dash?.configured && /* @__PURE__ */ React.createElement("button", { className: "qb-env", "aria-label": "\u9009\u62E9\u4E91\u7535\u8111", onClick: () => show("env") }, /* @__PURE__ */ React.createElement(Icon, { name: "Cloud", size: 19 }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("small", null, "\u65B0\u4EFB\u52A1\u9ED8\u8BA4\u73AF\u5883"), /* @__PURE__ */ React.createElement("b", null, env?.name || "\u9009\u62E9\u4E91\u7535\u8111")), /* @__PURE__ */ React.createElement(Icon, { name: "ChevronRight", size: 14 })));
      return overlay ? /* @__PURE__ */ React.createElement(Dialog, { Portal, title: "Bots", className: "qb-drawer", onClose: close }, body) : /* @__PURE__ */ React.createElement("aside", { className: "qb-rail", "aria-label": "Bot \u548C\u6700\u8FD1\u4EFB\u52A1" }, body);
    }
    function QuickFind({
      Portal,
      panels,
      go,
      bots,
      bot,
      items,
      openTask,
      choose,
      show,
      onClose,
      configured,
      messages,
      locate,
      togglePause,
      toggleBotPin,
      pinnedBots = ""
    }) {
      const [query, search] = React.useState(""), [selected, pick] = React.useState(0);
      const ref = React.useRef(null);
      const isCurrentPinned = bot && pinnedBots.split(",").includes(bot.id);
      const options = [
        ...panels.map((p2) => ({ id: p2.id, title: p2.label, icon: p2.icon, group: "\u9875\u9762", run: () => go(p2.id) })),
        ...bot ? [
          { id: "new", title: "\u65B0\u5EFA\u4EFB\u52A1", icon: "Plus", group: "\u64CD\u4F5C", run: () => go("tasks", true) },
          ...togglePause ? [
            {
              id: "toggle-pause",
              title: (bot.paused ? "\u6062\u590D " : "\u6682\u505C ") + bot.name,
              icon: bot.paused ? "Play" : "Pause",
              group: "\u64CD\u4F5C",
              run: () => togglePause(bot)
            }
          ] : [],
          ...toggleBotPin ? [
            {
              id: "toggle-pin-bot",
              title: (isCurrentPinned ? "\u53D6\u6D88\u7F6E\u9876 " : "\u7F6E\u9876 ") + bot.name,
              icon: isCurrentPinned ? "PinOff" : "Pin",
              group: "\u64CD\u4F5C",
              run: () => toggleBotPin({ ...bot, pinned: isCurrentPinned })
            }
          ] : [],
          {
            id: "settings",
            title: "Bot \u8BBE\u7F6E",
            icon: "Settings2",
            group: "\u64CD\u4F5C",
            run: () => show("settings")
          }
        ] : [],
        ...configured ? [
          { id: "create", title: "\u65B0\u5EFA Bot", icon: "Bot", group: "\u64CD\u4F5C", run: () => show("create") },
          { id: "env", title: "\u9009\u62E9\u4E91\u7535\u8111", icon: "Cloud", group: "\u64CD\u4F5C", run: () => show("env") }
        ] : [],
        { id: "auth", title: "\u914D\u7F6E Qoder Cloud \u51ED\u8BC1", icon: "KeyRound", group: "\u64CD\u4F5C", run: () => show("auth") },
        ...bots.map((b2) => ({ id: b2.id, title: b2.name, icon: botIcon(b2), group: "Bot", run: () => choose(b2) })),
        ...items.map((t) => ({
          id: t.id,
          title: t.title || t.id,
          icon: t.pinned ? "Pin" : "MessageSquare",
          group: formatTimeAgo(t.updated_at) || "\u4EFB\u52A1",
          run: () => openTask(t.id)
        }))
      ].filter((o) => (o.title + " " + o.id).toLowerCase().includes(query.trim().toLowerCase()));
      for (const hit of matchMessages(messages, query)) {
        options.push({
          id: "message-" + hit.id,
          title: hit.excerpt,
          icon: "MessageSquare",
          group: hit.role === "user" ? "\u6211\u7684\u6D88\u606F" : "Bot \u56DE\u590D",
          run: () => locate(hit.id)
        });
      }
      const index = Math.min(selected, options.length - 1);
      React.useLayoutEffect(() => {
        ref.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
      }, [index, query]);
      const run = (opt) => {
        if (opt) {
          onClose();
          opt.run();
        }
      };
      return /* @__PURE__ */ React.createElement(Dialog, { Portal, title: "\u5FEB\u901F\u67E5\u627E", className: "qb-palette", onClose }, /* @__PURE__ */ React.createElement(
        SearchBox,
        {
          "data-initial": "",
          label: "\u641C\u7D22\u4EFB\u52A1\u3001Bot \u6216\u64CD\u4F5C",
          placeholder: "\u67E5\u627E\u5F53\u524D\u5BF9\u8BDD\u3001\u6700\u8FD1\u4EFB\u52A1\u3001Bot \u548C\u64CD\u4F5C",
          role: "combobox",
          "aria-expanded": "true",
          "aria-controls": "qb-results",
          "aria-activedescendant": index >= 0 ? "qb-opt-" + index : void 0,
          autoComplete: "off",
          value: query,
          onChange: (v2) => {
            search(v2);
            pick(0);
          },
          onKeyDown: (e) => {
            if (e.nativeEvent.isComposing || !options.length) return;
            if (e.key === "Enter") {
              e.preventDefault();
              run(options[index]);
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              pick((index + options.length + (e.key === "ArrowDown" ? 1 : -1)) % options.length);
            }
          }
        }
      ), /* @__PURE__ */ React.createElement("div", { id: "qb-results", role: "listbox", "aria-label": "\u67E5\u627E\u7ED3\u679C", ref }, options.map((o, i) => /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          role: "option",
          tabIndex: -1,
          key: o.id,
          id: "qb-opt-" + i,
          "aria-selected": index === i,
          onClick: () => run(o)
        },
        /* @__PURE__ */ React.createElement(Icon, { name: o.icon }),
        /* @__PURE__ */ React.createElement("span", null, o.title),
        /* @__PURE__ */ React.createElement("small", null, o.group)
      ))), !options.length && /* @__PURE__ */ React.createElement(Blank, { title: "\u6CA1\u6709\u5339\u914D\u7684\u7ED3\u679C", icon: "Search" }, "\u8BF7\u8BD5\u8BD5\u4EFB\u52A1\u540D\u3001ID \u6216 Bot \u540D\u79F0\u3002"));
    }
    return { Toolbar, Navigation, Roster, QuickFind };
  }

  // src/ui/hooks.js
  function makeHooks(React) {
    const cache = /* @__PURE__ */ new Map();
    function writeDraft(key, value) {
      cache.set(key, value);
      const storageKey = "qoder.bots." + key;
      try {
        if (value == null) sessionStorage.removeItem(storageKey);
        else sessionStorage.setItem(storageKey, value);
      } catch {
      }
    }
    function useDraft(key, initial2 = "") {
      const [, render] = React.useReducer((n2) => n2 + 1, 0);
      const storageKey = "qoder.bots." + key;
      if (!cache.has(key)) {
        try {
          cache.set(key, sessionStorage.getItem(storageKey));
        } catch {
          cache.set(key, null);
        }
      }
      const update = React.useCallback(
        (value) => {
          writeDraft(key, typeof value === "function" ? value(cache.get(key) ?? initial2) : value);
          render();
        },
        [key, initial2]
      );
      return [cache.get(key) ?? initial2, update, cache.get(key) != null];
    }
    const writes = /* @__PURE__ */ new Map();
    const listeners = /* @__PURE__ */ new Set();
    function subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
    function usePending(key) {
      const instance = React.useRef(null);
      const owner = React.useSyncExternalStore(subscribe, () => writes.get(key));
      function setPending(value) {
        if (value) writes.set(key, instance);
        else if (writes.get(key) === instance) writes.delete(key);
        for (const listener of listeners) listener();
      }
      return [!!owner, setPending, !!owner && owner !== instance];
    }
    function usePolling(key, read, interval) {
      const [result, set2] = React.useState({});
      const current = React.useRef();
      const reader = React.useRef(read);
      React.useLayoutEffect(() => {
        reader.current = read;
      });
      const refresh = React.useCallback(async () => {
        if (!key || current.current?.key !== key) return;
        const state = current.current;
        state.request?.abort();
        const request2 = state.request = new AbortController();
        try {
          const data = await reader.current(AbortSignal.any([request2.signal, AbortSignal.timeout(3e4)]));
          if (!request2.signal.aborted) set2({ key, data, at: Date.now() });
        } catch (err) {
          if (!request2.signal.aborted)
            set2((prev) => ({ ...prev.key === key ? prev : {}, key, error: err.message }));
        } finally {
          if (state.request === request2) state.request = null;
        }
      }, [key]);
      React.useEffect(() => {
        if (!key) return;
        const state = current.current = { key };
        const sync = () => {
          if (!document.hidden && !state.request) void refresh();
        };
        void refresh();
        document.addEventListener("visibilitychange", sync);
        window.addEventListener("online", sync);
        return () => {
          current.current = null;
          state.request?.abort();
          document.removeEventListener("visibilitychange", sync);
          window.removeEventListener("online", sync);
        };
      }, [refresh]);
      const view = result.key === key ? result : {};
      const ms = interval(view.data);
      React.useEffect(() => {
        if (!key || !ms) return;
        const timer = setInterval(() => {
          if (!document.hidden && !current.current?.request) void refresh();
        }, ms);
        return () => clearInterval(timer);
      }, [ms, refresh]);
      return [view.data, refresh, view.error, view.at];
    }
    return { useDraft, usePolling, usePending, writeDraft };
  }

  // node_modules/markdown-it/lib/common/utils.mjs
  var utils_exports = {};
  __export(utils_exports, {
    arrayReplaceAt: () => arrayReplaceAt,
    asciiTrim: () => asciiTrim,
    assign: () => assign,
    escapeHtml: () => escapeHtml,
    escapeRE: () => escapeRE,
    fromCodePoint: () => fromCodePoint2,
    has: () => has,
    isMdAsciiPunct: () => isMdAsciiPunct,
    isPunctChar: () => isPunctChar,
    isPunctCharCode: () => isPunctCharCode,
    isSpace: () => isSpace,
    isString: () => isString,
    isValidEntityCode: () => isValidEntityCode,
    isWhiteSpace: () => isWhiteSpace,
    lib: () => lib,
    normalizeReference: () => normalizeReference,
    unescapeAll: () => unescapeAll,
    unescapeMd: () => unescapeMd
  });

  // node_modules/mdurl/index.mjs
  var mdurl_exports = {};
  __export(mdurl_exports, {
    decode: () => decode_default,
    encode: () => encode_default,
    format: () => format,
    parse: () => parse_default
  });

  // node_modules/mdurl/lib/decode.mjs
  var decodeCache = {};
  function getDecodeCache(exclude) {
    let cache = decodeCache[exclude];
    if (cache) {
      return cache;
    }
    cache = decodeCache[exclude] = [];
    for (let i = 0; i < 128; i++) {
      const ch = String.fromCharCode(i);
      cache.push(ch);
    }
    for (let i = 0; i < exclude.length; i++) {
      const ch = exclude.charCodeAt(i);
      cache[ch] = "%" + ("0" + ch.toString(16).toUpperCase()).slice(-2);
    }
    return cache;
  }
  function decode(string, exclude) {
    if (typeof exclude !== "string") {
      exclude = decode.defaultChars;
    }
    const cache = getDecodeCache(exclude);
    return string.replace(/(%[a-f0-9]{2})+/gi, function(seq) {
      let result = "";
      for (let i = 0, l = seq.length; i < l; i += 3) {
        const b1 = parseInt(seq.slice(i + 1, i + 3), 16);
        if (b1 < 128) {
          result += cache[b1];
          continue;
        }
        if ((b1 & 224) === 192 && i + 3 < l) {
          const b2 = parseInt(seq.slice(i + 4, i + 6), 16);
          if ((b2 & 192) === 128) {
            const chr = b1 << 6 & 1984 | b2 & 63;
            if (chr < 128) {
              result += "\uFFFD\uFFFD";
            } else {
              result += String.fromCharCode(chr);
            }
            i += 3;
            continue;
          }
        }
        if ((b1 & 240) === 224 && i + 6 < l) {
          const b2 = parseInt(seq.slice(i + 4, i + 6), 16);
          const b3 = parseInt(seq.slice(i + 7, i + 9), 16);
          if ((b2 & 192) === 128 && (b3 & 192) === 128) {
            const chr = b1 << 12 & 61440 | b2 << 6 & 4032 | b3 & 63;
            if (chr < 2048 || chr >= 55296 && chr <= 57343) {
              result += "\uFFFD\uFFFD\uFFFD";
            } else {
              result += String.fromCharCode(chr);
            }
            i += 6;
            continue;
          }
        }
        if ((b1 & 248) === 240 && i + 9 < l) {
          const b2 = parseInt(seq.slice(i + 4, i + 6), 16);
          const b3 = parseInt(seq.slice(i + 7, i + 9), 16);
          const b4 = parseInt(seq.slice(i + 10, i + 12), 16);
          if ((b2 & 192) === 128 && (b3 & 192) === 128 && (b4 & 192) === 128) {
            let chr = b1 << 18 & 1835008 | b2 << 12 & 258048 | b3 << 6 & 4032 | b4 & 63;
            if (chr < 65536 || chr > 1114111) {
              result += "\uFFFD\uFFFD\uFFFD\uFFFD";
            } else {
              chr -= 65536;
              result += String.fromCharCode(55296 + (chr >> 10), 56320 + (chr & 1023));
            }
            i += 9;
            continue;
          }
        }
        result += "\uFFFD";
      }
      return result;
    });
  }
  decode.defaultChars = ";/?:@&=+$,#";
  decode.componentChars = "";
  var decode_default = decode;

  // node_modules/mdurl/lib/encode.mjs
  var encodeCache = {};
  function getEncodeCache(exclude) {
    let cache = encodeCache[exclude];
    if (cache) {
      return cache;
    }
    cache = encodeCache[exclude] = [];
    for (let i = 0; i < 128; i++) {
      const ch = String.fromCharCode(i);
      if (/^[0-9a-z]$/i.test(ch)) {
        cache.push(ch);
      } else {
        cache.push("%" + ("0" + i.toString(16).toUpperCase()).slice(-2));
      }
    }
    for (let i = 0; i < exclude.length; i++) {
      cache[exclude.charCodeAt(i)] = exclude[i];
    }
    return cache;
  }
  function encode(string, exclude, keepEscaped) {
    if (typeof exclude !== "string") {
      keepEscaped = exclude;
      exclude = encode.defaultChars;
    }
    if (typeof keepEscaped === "undefined") {
      keepEscaped = true;
    }
    const cache = getEncodeCache(exclude);
    let result = "";
    for (let i = 0, l = string.length; i < l; i++) {
      const code2 = string.charCodeAt(i);
      if (keepEscaped && code2 === 37 && i + 2 < l) {
        if (/^[0-9a-f]{2}$/i.test(string.slice(i + 1, i + 3))) {
          result += string.slice(i, i + 3);
          i += 2;
          continue;
        }
      }
      if (code2 < 128) {
        result += cache[code2];
        continue;
      }
      if (code2 >= 55296 && code2 <= 57343) {
        if (code2 >= 55296 && code2 <= 56319 && i + 1 < l) {
          const nextCode = string.charCodeAt(i + 1);
          if (nextCode >= 56320 && nextCode <= 57343) {
            result += encodeURIComponent(string[i] + string[i + 1]);
            i++;
            continue;
          }
        }
        result += "%EF%BF%BD";
        continue;
      }
      result += encodeURIComponent(string[i]);
    }
    return result;
  }
  encode.defaultChars = ";/?:@&=+$,-_.!~*'()#";
  encode.componentChars = "-_.!~*'()";
  var encode_default = encode;

  // node_modules/mdurl/lib/format.mjs
  function format(url) {
    let result = "";
    result += url.protocol || "";
    result += url.slashes ? "//" : "";
    result += url.auth ? url.auth + "@" : "";
    if (url.hostname && url.hostname.indexOf(":") !== -1) {
      result += "[" + url.hostname + "]";
    } else {
      result += url.hostname || "";
    }
    result += url.port ? ":" + url.port : "";
    result += url.pathname || "";
    result += url.search || "";
    result += url.hash || "";
    return result;
  }

  // node_modules/mdurl/lib/parse.mjs
  function Url() {
    this.protocol = null;
    this.slashes = null;
    this.auth = null;
    this.port = null;
    this.hostname = null;
    this.hash = null;
    this.search = null;
    this.pathname = null;
  }
  var protocolPattern = /^([a-z0-9.+-]+:)/i;
  var portPattern = /:[0-9]*$/;
  var simplePathPattern = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/;
  var delims = ["<", ">", '"', "`", " ", "\r", "\n", "	"];
  var unwise = ["{", "}", "|", "\\", "^", "`"].concat(delims);
  var autoEscape = ["'"].concat(unwise);
  var nonHostChars = ["%", "/", "?", ";", "#"].concat(autoEscape);
  var hostEndingChars = ["/", "?", "#"];
  var hostnameMaxLen = 255;
  var hostnamePartPattern = /^[+a-z0-9A-Z_-]{0,63}$/;
  var hostnamePartStart = /^([+a-z0-9A-Z_-]{0,63})(.*)$/;
  var hostlessProtocol = {
    javascript: true,
    "javascript:": true
  };
  var slashedProtocol = {
    http: true,
    https: true,
    ftp: true,
    gopher: true,
    file: true,
    "http:": true,
    "https:": true,
    "ftp:": true,
    "gopher:": true,
    "file:": true
  };
  function urlParse(url, slashesDenoteHost) {
    if (url && url instanceof Url) return url;
    const u = new Url();
    u.parse(url, slashesDenoteHost);
    return u;
  }
  Url.prototype.parse = function(url, slashesDenoteHost) {
    let lowerProto, hec, slashes;
    let rest = url;
    rest = rest.trim();
    if (!slashesDenoteHost && url.split("#").length === 1) {
      const simplePath = simplePathPattern.exec(rest);
      if (simplePath) {
        this.pathname = simplePath[1];
        if (simplePath[2]) {
          this.search = simplePath[2];
        }
        return this;
      }
    }
    let proto = protocolPattern.exec(rest);
    if (proto) {
      proto = proto[0];
      lowerProto = proto.toLowerCase();
      this.protocol = proto;
      rest = rest.substr(proto.length);
    }
    if (slashesDenoteHost || proto || rest.match(/^\/\/[^@\/]+@[^@\/]+/)) {
      slashes = rest.substr(0, 2) === "//";
      if (slashes && !(proto && hostlessProtocol[proto])) {
        rest = rest.substr(2);
        this.slashes = true;
      }
    }
    if (!hostlessProtocol[proto] && (slashes || proto && !slashedProtocol[proto])) {
      let hostEnd = -1;
      for (let i = 0; i < hostEndingChars.length; i++) {
        hec = rest.indexOf(hostEndingChars[i]);
        if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
          hostEnd = hec;
        }
      }
      let auth, atSign;
      if (hostEnd === -1) {
        atSign = rest.lastIndexOf("@");
      } else {
        atSign = rest.lastIndexOf("@", hostEnd);
      }
      if (atSign !== -1) {
        auth = rest.slice(0, atSign);
        rest = rest.slice(atSign + 1);
        this.auth = auth;
      }
      hostEnd = -1;
      for (let i = 0; i < nonHostChars.length; i++) {
        hec = rest.indexOf(nonHostChars[i]);
        if (hec !== -1 && (hostEnd === -1 || hec < hostEnd)) {
          hostEnd = hec;
        }
      }
      if (hostEnd === -1) {
        hostEnd = rest.length;
      }
      if (rest[hostEnd - 1] === ":") {
        hostEnd--;
      }
      const host = rest.slice(0, hostEnd);
      rest = rest.slice(hostEnd);
      this.parseHost(host);
      this.hostname = this.hostname || "";
      const ipv6Hostname = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
      if (!ipv6Hostname) {
        const hostparts = this.hostname.split(/\./);
        for (let i = 0, l = hostparts.length; i < l; i++) {
          const part = hostparts[i];
          if (!part) {
            continue;
          }
          if (!part.match(hostnamePartPattern)) {
            let newpart = "";
            for (let j = 0, k2 = part.length; j < k2; j++) {
              if (part.charCodeAt(j) > 127) {
                newpart += "x";
              } else {
                newpart += part[j];
              }
            }
            if (!newpart.match(hostnamePartPattern)) {
              const validParts = hostparts.slice(0, i);
              const notHost = hostparts.slice(i + 1);
              const bit = part.match(hostnamePartStart);
              if (bit) {
                validParts.push(bit[1]);
                notHost.unshift(bit[2]);
              }
              if (notHost.length) {
                rest = notHost.join(".") + rest;
              }
              this.hostname = validParts.join(".");
              break;
            }
          }
        }
      }
      if (this.hostname.length > hostnameMaxLen) {
        this.hostname = "";
      }
      if (ipv6Hostname) {
        this.hostname = this.hostname.substr(1, this.hostname.length - 2);
      }
    }
    const hash = rest.indexOf("#");
    if (hash !== -1) {
      this.hash = rest.substr(hash);
      rest = rest.slice(0, hash);
    }
    const qm = rest.indexOf("?");
    if (qm !== -1) {
      this.search = rest.substr(qm);
      rest = rest.slice(0, qm);
    }
    if (rest) {
      this.pathname = rest;
    }
    if (slashedProtocol[lowerProto] && this.hostname && !this.pathname) {
      this.pathname = "";
    }
    return this;
  };
  Url.prototype.parseHost = function(host) {
    let port = portPattern.exec(host);
    if (port) {
      port = port[0];
      if (port !== ":") {
        this.port = port.substr(1);
      }
      host = host.substr(0, host.length - port.length);
    }
    if (host) {
      this.hostname = host;
    }
  };
  var parse_default = urlParse;

  // node_modules/uc.micro/index.mjs
  var uc_exports = {};
  __export(uc_exports, {
    Any: () => regex_default,
    Cc: () => regex_default2,
    Cf: () => regex_default3,
    P: () => regex_default4,
    S: () => regex_default5,
    Z: () => regex_default6
  });

  // node_modules/uc.micro/properties/Any/regex.mjs
  var regex_default = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;

  // node_modules/uc.micro/categories/Cc/regex.mjs
  var regex_default2 = /[\0-\x1F\x7F-\x9F]/;

  // node_modules/uc.micro/categories/Cf/regex.mjs
  var regex_default3 = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/;

  // node_modules/uc.micro/categories/P/regex.mjs
  var regex_default4 = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/;

  // node_modules/uc.micro/categories/S/regex.mjs
  var regex_default5 = /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2426\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E3\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBC2\uFD40-\uFD4F\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED7\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDF76\uDF7B-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0\uDCB1\uDD00-\uDE53\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE88\uDE90-\uDEBD\uDEBF-\uDEC5\uDECE-\uDEDB\uDEE0-\uDEE8\uDEF0-\uDEF8\uDF00-\uDF92\uDF94-\uDFCA]/;

  // node_modules/uc.micro/categories/Z/regex.mjs
  var regex_default6 = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/;

  // node_modules/entities/lib/esm/generated/decode-data-html.js
  var decode_data_html_default = new Uint16Array(
    // prettier-ignore
    '\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.split("").map((c) => c.charCodeAt(0))
  );

  // node_modules/entities/lib/esm/generated/decode-data-xml.js
  var decode_data_xml_default = new Uint16Array(
    // prettier-ignore
    "\u0200aglq	\x1B\u026D\0\0p;\u4026os;\u4027t;\u403Et;\u403Cuot;\u4022".split("").map((c) => c.charCodeAt(0))
  );

  // node_modules/entities/lib/esm/decode_codepoint.js
  var _a;
  var decodeMap = /* @__PURE__ */ new Map([
    [0, 65533],
    // C1 Unicode control character reference replacements
    [128, 8364],
    [130, 8218],
    [131, 402],
    [132, 8222],
    [133, 8230],
    [134, 8224],
    [135, 8225],
    [136, 710],
    [137, 8240],
    [138, 352],
    [139, 8249],
    [140, 338],
    [142, 381],
    [145, 8216],
    [146, 8217],
    [147, 8220],
    [148, 8221],
    [149, 8226],
    [150, 8211],
    [151, 8212],
    [152, 732],
    [153, 8482],
    [154, 353],
    [155, 8250],
    [156, 339],
    [158, 382],
    [159, 376]
  ]);
  var fromCodePoint = (
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition, node/no-unsupported-features/es-builtins
    (_a = String.fromCodePoint) !== null && _a !== void 0 ? _a : function(codePoint) {
      let output = "";
      if (codePoint > 65535) {
        codePoint -= 65536;
        output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
        codePoint = 56320 | codePoint & 1023;
      }
      output += String.fromCharCode(codePoint);
      return output;
    }
  );
  function replaceCodePoint(codePoint) {
    var _a2;
    if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
      return 65533;
    }
    return (_a2 = decodeMap.get(codePoint)) !== null && _a2 !== void 0 ? _a2 : codePoint;
  }

  // node_modules/entities/lib/esm/decode.js
  var CharCodes;
  (function(CharCodes2) {
    CharCodes2[CharCodes2["NUM"] = 35] = "NUM";
    CharCodes2[CharCodes2["SEMI"] = 59] = "SEMI";
    CharCodes2[CharCodes2["EQUALS"] = 61] = "EQUALS";
    CharCodes2[CharCodes2["ZERO"] = 48] = "ZERO";
    CharCodes2[CharCodes2["NINE"] = 57] = "NINE";
    CharCodes2[CharCodes2["LOWER_A"] = 97] = "LOWER_A";
    CharCodes2[CharCodes2["LOWER_F"] = 102] = "LOWER_F";
    CharCodes2[CharCodes2["LOWER_X"] = 120] = "LOWER_X";
    CharCodes2[CharCodes2["LOWER_Z"] = 122] = "LOWER_Z";
    CharCodes2[CharCodes2["UPPER_A"] = 65] = "UPPER_A";
    CharCodes2[CharCodes2["UPPER_F"] = 70] = "UPPER_F";
    CharCodes2[CharCodes2["UPPER_Z"] = 90] = "UPPER_Z";
  })(CharCodes || (CharCodes = {}));
  var TO_LOWER_BIT = 32;
  var BinTrieFlags;
  (function(BinTrieFlags2) {
    BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
    BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 16256] = "BRANCH_LENGTH";
    BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
  })(BinTrieFlags || (BinTrieFlags = {}));
  function isNumber(code2) {
    return code2 >= CharCodes.ZERO && code2 <= CharCodes.NINE;
  }
  function isHexadecimalCharacter(code2) {
    return code2 >= CharCodes.UPPER_A && code2 <= CharCodes.UPPER_F || code2 >= CharCodes.LOWER_A && code2 <= CharCodes.LOWER_F;
  }
  function isAsciiAlphaNumeric(code2) {
    return code2 >= CharCodes.UPPER_A && code2 <= CharCodes.UPPER_Z || code2 >= CharCodes.LOWER_A && code2 <= CharCodes.LOWER_Z || isNumber(code2);
  }
  function isEntityInAttributeInvalidEnd(code2) {
    return code2 === CharCodes.EQUALS || isAsciiAlphaNumeric(code2);
  }
  var EntityDecoderState;
  (function(EntityDecoderState2) {
    EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
    EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
    EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
    EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
    EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
  })(EntityDecoderState || (EntityDecoderState = {}));
  var DecodingMode;
  (function(DecodingMode2) {
    DecodingMode2[DecodingMode2["Legacy"] = 0] = "Legacy";
    DecodingMode2[DecodingMode2["Strict"] = 1] = "Strict";
    DecodingMode2[DecodingMode2["Attribute"] = 2] = "Attribute";
  })(DecodingMode || (DecodingMode = {}));
  var EntityDecoder = class {
    constructor(decodeTree, emitCodePoint, errors2) {
      this.decodeTree = decodeTree;
      this.emitCodePoint = emitCodePoint;
      this.errors = errors2;
      this.state = EntityDecoderState.EntityStart;
      this.consumed = 1;
      this.result = 0;
      this.treeIndex = 0;
      this.excess = 1;
      this.decodeMode = DecodingMode.Strict;
    }
    /** Resets the instance to make it reusable. */
    startEntity(decodeMode) {
      this.decodeMode = decodeMode;
      this.state = EntityDecoderState.EntityStart;
      this.result = 0;
      this.treeIndex = 0;
      this.excess = 1;
      this.consumed = 1;
    }
    /**
     * Write an entity to the decoder. This can be called multiple times with partial entities.
     * If the entity is incomplete, the decoder will return -1.
     *
     * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
     * entity is incomplete, and resume when the next string is written.
     *
     * @param string The string containing the entity (or a continuation of the entity).
     * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    write(str, offset) {
      switch (this.state) {
        case EntityDecoderState.EntityStart: {
          if (str.charCodeAt(offset) === CharCodes.NUM) {
            this.state = EntityDecoderState.NumericStart;
            this.consumed += 1;
            return this.stateNumericStart(str, offset + 1);
          }
          this.state = EntityDecoderState.NamedEntity;
          return this.stateNamedEntity(str, offset);
        }
        case EntityDecoderState.NumericStart: {
          return this.stateNumericStart(str, offset);
        }
        case EntityDecoderState.NumericDecimal: {
          return this.stateNumericDecimal(str, offset);
        }
        case EntityDecoderState.NumericHex: {
          return this.stateNumericHex(str, offset);
        }
        case EntityDecoderState.NamedEntity: {
          return this.stateNamedEntity(str, offset);
        }
      }
    }
    /**
     * Switches between the numeric decimal and hexadecimal states.
     *
     * Equivalent to the `Numeric character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNumericStart(str, offset) {
      if (offset >= str.length) {
        return -1;
      }
      if ((str.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
        this.state = EntityDecoderState.NumericHex;
        this.consumed += 1;
        return this.stateNumericHex(str, offset + 1);
      }
      this.state = EntityDecoderState.NumericDecimal;
      return this.stateNumericDecimal(str, offset);
    }
    addToNumericResult(str, start, end, base2) {
      if (start !== end) {
        const digitCount = end - start;
        this.result = this.result * Math.pow(base2, digitCount) + parseInt(str.substr(start, digitCount), base2);
        this.consumed += digitCount;
      }
    }
    /**
     * Parses a hexadecimal numeric entity.
     *
     * Equivalent to the `Hexademical character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNumericHex(str, offset) {
      const startIdx = offset;
      while (offset < str.length) {
        const char = str.charCodeAt(offset);
        if (isNumber(char) || isHexadecimalCharacter(char)) {
          offset += 1;
        } else {
          this.addToNumericResult(str, startIdx, offset, 16);
          return this.emitNumericEntity(char, 3);
        }
      }
      this.addToNumericResult(str, startIdx, offset, 16);
      return -1;
    }
    /**
     * Parses a decimal numeric entity.
     *
     * Equivalent to the `Decimal character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNumericDecimal(str, offset) {
      const startIdx = offset;
      while (offset < str.length) {
        const char = str.charCodeAt(offset);
        if (isNumber(char)) {
          offset += 1;
        } else {
          this.addToNumericResult(str, startIdx, offset, 10);
          return this.emitNumericEntity(char, 2);
        }
      }
      this.addToNumericResult(str, startIdx, offset, 10);
      return -1;
    }
    /**
     * Validate and emit a numeric entity.
     *
     * Implements the logic from the `Hexademical character reference start
     * state` and `Numeric character reference end state` in the HTML spec.
     *
     * @param lastCp The last code point of the entity. Used to see if the
     *               entity was terminated with a semicolon.
     * @param expectedLength The minimum number of characters that should be
     *                       consumed. Used to validate that at least one digit
     *                       was consumed.
     * @returns The number of characters that were consumed.
     */
    emitNumericEntity(lastCp, expectedLength) {
      var _a2;
      if (this.consumed <= expectedLength) {
        (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.absenceOfDigitsInNumericCharacterReference(this.consumed);
        return 0;
      }
      if (lastCp === CharCodes.SEMI) {
        this.consumed += 1;
      } else if (this.decodeMode === DecodingMode.Strict) {
        return 0;
      }
      this.emitCodePoint(replaceCodePoint(this.result), this.consumed);
      if (this.errors) {
        if (lastCp !== CharCodes.SEMI) {
          this.errors.missingSemicolonAfterCharacterReference();
        }
        this.errors.validateNumericCharacterReference(this.result);
      }
      return this.consumed;
    }
    /**
     * Parses a named entity.
     *
     * Equivalent to the `Named character reference state` in the HTML spec.
     *
     * @param str The string containing the entity (or a continuation of the entity).
     * @param offset The current offset.
     * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
     */
    stateNamedEntity(str, offset) {
      const { decodeTree } = this;
      let current = decodeTree[this.treeIndex];
      let valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
      for (; offset < str.length; offset++, this.excess++) {
        const char = str.charCodeAt(offset);
        this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
        if (this.treeIndex < 0) {
          return this.result === 0 || // If we are parsing an attribute
          this.decodeMode === DecodingMode.Attribute && // We shouldn't have consumed any characters after the entity,
          (valueLength === 0 || // And there should be no invalid characters.
          isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
        }
        current = decodeTree[this.treeIndex];
        valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
        if (valueLength !== 0) {
          if (char === CharCodes.SEMI) {
            return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
          }
          if (this.decodeMode !== DecodingMode.Strict) {
            this.result = this.treeIndex;
            this.consumed += this.excess;
            this.excess = 0;
          }
        }
      }
      return -1;
    }
    /**
     * Emit a named entity that was not terminated with a semicolon.
     *
     * @returns The number of characters consumed.
     */
    emitNotTerminatedNamedEntity() {
      var _a2;
      const { result, decodeTree } = this;
      const valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
      this.emitNamedEntityData(result, valueLength, this.consumed);
      (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.missingSemicolonAfterCharacterReference();
      return this.consumed;
    }
    /**
     * Emit a named entity.
     *
     * @param result The index of the entity in the decode tree.
     * @param valueLength The number of bytes in the entity.
     * @param consumed The number of characters consumed.
     *
     * @returns The number of characters consumed.
     */
    emitNamedEntityData(result, valueLength, consumed) {
      const { decodeTree } = this;
      this.emitCodePoint(valueLength === 1 ? decodeTree[result] & ~BinTrieFlags.VALUE_LENGTH : decodeTree[result + 1], consumed);
      if (valueLength === 3) {
        this.emitCodePoint(decodeTree[result + 2], consumed);
      }
      return consumed;
    }
    /**
     * Signal to the parser that the end of the input was reached.
     *
     * Remaining data will be emitted and relevant errors will be produced.
     *
     * @returns The number of characters consumed.
     */
    end() {
      var _a2;
      switch (this.state) {
        case EntityDecoderState.NamedEntity: {
          return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
        }
        // Otherwise, emit a numeric entity if we have one.
        case EntityDecoderState.NumericDecimal: {
          return this.emitNumericEntity(0, 2);
        }
        case EntityDecoderState.NumericHex: {
          return this.emitNumericEntity(0, 3);
        }
        case EntityDecoderState.NumericStart: {
          (_a2 = this.errors) === null || _a2 === void 0 ? void 0 : _a2.absenceOfDigitsInNumericCharacterReference(this.consumed);
          return 0;
        }
        case EntityDecoderState.EntityStart: {
          return 0;
        }
      }
    }
  };
  function getDecoder(decodeTree) {
    let ret = "";
    const decoder = new EntityDecoder(decodeTree, (str) => ret += fromCodePoint(str));
    return function decodeWithTrie(str, decodeMode) {
      let lastIndex = 0;
      let offset = 0;
      while ((offset = str.indexOf("&", offset)) >= 0) {
        ret += str.slice(lastIndex, offset);
        decoder.startEntity(decodeMode);
        const len = decoder.write(
          str,
          // Skip the "&"
          offset + 1
        );
        if (len < 0) {
          lastIndex = offset + decoder.end();
          break;
        }
        lastIndex = offset + len;
        offset = len === 0 ? lastIndex + 1 : lastIndex;
      }
      const result = ret + str.slice(lastIndex);
      ret = "";
      return result;
    };
  }
  function determineBranch(decodeTree, current, nodeIdx, char) {
    const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
    const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
    if (branchCount === 0) {
      return jumpOffset !== 0 && char === jumpOffset ? nodeIdx : -1;
    }
    if (jumpOffset) {
      const value = char - jumpOffset;
      return value < 0 || value >= branchCount ? -1 : decodeTree[nodeIdx + value] - 1;
    }
    let lo = nodeIdx;
    let hi = lo + branchCount - 1;
    while (lo <= hi) {
      const mid = lo + hi >>> 1;
      const midVal = decodeTree[mid];
      if (midVal < char) {
        lo = mid + 1;
      } else if (midVal > char) {
        hi = mid - 1;
      } else {
        return decodeTree[mid + branchCount];
      }
    }
    return -1;
  }
  var htmlDecoder = getDecoder(decode_data_html_default);
  var xmlDecoder = getDecoder(decode_data_xml_default);
  function decodeHTML(str, mode = DecodingMode.Legacy) {
    return htmlDecoder(str, mode);
  }
  function decodeHTMLStrict(str) {
    return htmlDecoder(str, DecodingMode.Strict);
  }

  // node_modules/entities/lib/esm/generated/encode-html.js
  function restoreDiff(arr) {
    for (let i = 1; i < arr.length; i++) {
      arr[i][0] += arr[i - 1][0] + 1;
    }
    return arr;
  }
  var encode_html_default = new Map(/* @__PURE__ */ restoreDiff([[9, "&Tab;"], [0, "&NewLine;"], [22, "&excl;"], [0, "&quot;"], [0, "&num;"], [0, "&dollar;"], [0, "&percnt;"], [0, "&amp;"], [0, "&apos;"], [0, "&lpar;"], [0, "&rpar;"], [0, "&ast;"], [0, "&plus;"], [0, "&comma;"], [1, "&period;"], [0, "&sol;"], [10, "&colon;"], [0, "&semi;"], [0, { v: "&lt;", n: 8402, o: "&nvlt;" }], [0, { v: "&equals;", n: 8421, o: "&bne;" }], [0, { v: "&gt;", n: 8402, o: "&nvgt;" }], [0, "&quest;"], [0, "&commat;"], [26, "&lbrack;"], [0, "&bsol;"], [0, "&rbrack;"], [0, "&Hat;"], [0, "&lowbar;"], [0, "&DiacriticalGrave;"], [5, { n: 106, o: "&fjlig;" }], [20, "&lbrace;"], [0, "&verbar;"], [0, "&rbrace;"], [34, "&nbsp;"], [0, "&iexcl;"], [0, "&cent;"], [0, "&pound;"], [0, "&curren;"], [0, "&yen;"], [0, "&brvbar;"], [0, "&sect;"], [0, "&die;"], [0, "&copy;"], [0, "&ordf;"], [0, "&laquo;"], [0, "&not;"], [0, "&shy;"], [0, "&circledR;"], [0, "&macr;"], [0, "&deg;"], [0, "&PlusMinus;"], [0, "&sup2;"], [0, "&sup3;"], [0, "&acute;"], [0, "&micro;"], [0, "&para;"], [0, "&centerdot;"], [0, "&cedil;"], [0, "&sup1;"], [0, "&ordm;"], [0, "&raquo;"], [0, "&frac14;"], [0, "&frac12;"], [0, "&frac34;"], [0, "&iquest;"], [0, "&Agrave;"], [0, "&Aacute;"], [0, "&Acirc;"], [0, "&Atilde;"], [0, "&Auml;"], [0, "&angst;"], [0, "&AElig;"], [0, "&Ccedil;"], [0, "&Egrave;"], [0, "&Eacute;"], [0, "&Ecirc;"], [0, "&Euml;"], [0, "&Igrave;"], [0, "&Iacute;"], [0, "&Icirc;"], [0, "&Iuml;"], [0, "&ETH;"], [0, "&Ntilde;"], [0, "&Ograve;"], [0, "&Oacute;"], [0, "&Ocirc;"], [0, "&Otilde;"], [0, "&Ouml;"], [0, "&times;"], [0, "&Oslash;"], [0, "&Ugrave;"], [0, "&Uacute;"], [0, "&Ucirc;"], [0, "&Uuml;"], [0, "&Yacute;"], [0, "&THORN;"], [0, "&szlig;"], [0, "&agrave;"], [0, "&aacute;"], [0, "&acirc;"], [0, "&atilde;"], [0, "&auml;"], [0, "&aring;"], [0, "&aelig;"], [0, "&ccedil;"], [0, "&egrave;"], [0, "&eacute;"], [0, "&ecirc;"], [0, "&euml;"], [0, "&igrave;"], [0, "&iacute;"], [0, "&icirc;"], [0, "&iuml;"], [0, "&eth;"], [0, "&ntilde;"], [0, "&ograve;"], [0, "&oacute;"], [0, "&ocirc;"], [0, "&otilde;"], [0, "&ouml;"], [0, "&div;"], [0, "&oslash;"], [0, "&ugrave;"], [0, "&uacute;"], [0, "&ucirc;"], [0, "&uuml;"], [0, "&yacute;"], [0, "&thorn;"], [0, "&yuml;"], [0, "&Amacr;"], [0, "&amacr;"], [0, "&Abreve;"], [0, "&abreve;"], [0, "&Aogon;"], [0, "&aogon;"], [0, "&Cacute;"], [0, "&cacute;"], [0, "&Ccirc;"], [0, "&ccirc;"], [0, "&Cdot;"], [0, "&cdot;"], [0, "&Ccaron;"], [0, "&ccaron;"], [0, "&Dcaron;"], [0, "&dcaron;"], [0, "&Dstrok;"], [0, "&dstrok;"], [0, "&Emacr;"], [0, "&emacr;"], [2, "&Edot;"], [0, "&edot;"], [0, "&Eogon;"], [0, "&eogon;"], [0, "&Ecaron;"], [0, "&ecaron;"], [0, "&Gcirc;"], [0, "&gcirc;"], [0, "&Gbreve;"], [0, "&gbreve;"], [0, "&Gdot;"], [0, "&gdot;"], [0, "&Gcedil;"], [1, "&Hcirc;"], [0, "&hcirc;"], [0, "&Hstrok;"], [0, "&hstrok;"], [0, "&Itilde;"], [0, "&itilde;"], [0, "&Imacr;"], [0, "&imacr;"], [2, "&Iogon;"], [0, "&iogon;"], [0, "&Idot;"], [0, "&imath;"], [0, "&IJlig;"], [0, "&ijlig;"], [0, "&Jcirc;"], [0, "&jcirc;"], [0, "&Kcedil;"], [0, "&kcedil;"], [0, "&kgreen;"], [0, "&Lacute;"], [0, "&lacute;"], [0, "&Lcedil;"], [0, "&lcedil;"], [0, "&Lcaron;"], [0, "&lcaron;"], [0, "&Lmidot;"], [0, "&lmidot;"], [0, "&Lstrok;"], [0, "&lstrok;"], [0, "&Nacute;"], [0, "&nacute;"], [0, "&Ncedil;"], [0, "&ncedil;"], [0, "&Ncaron;"], [0, "&ncaron;"], [0, "&napos;"], [0, "&ENG;"], [0, "&eng;"], [0, "&Omacr;"], [0, "&omacr;"], [2, "&Odblac;"], [0, "&odblac;"], [0, "&OElig;"], [0, "&oelig;"], [0, "&Racute;"], [0, "&racute;"], [0, "&Rcedil;"], [0, "&rcedil;"], [0, "&Rcaron;"], [0, "&rcaron;"], [0, "&Sacute;"], [0, "&sacute;"], [0, "&Scirc;"], [0, "&scirc;"], [0, "&Scedil;"], [0, "&scedil;"], [0, "&Scaron;"], [0, "&scaron;"], [0, "&Tcedil;"], [0, "&tcedil;"], [0, "&Tcaron;"], [0, "&tcaron;"], [0, "&Tstrok;"], [0, "&tstrok;"], [0, "&Utilde;"], [0, "&utilde;"], [0, "&Umacr;"], [0, "&umacr;"], [0, "&Ubreve;"], [0, "&ubreve;"], [0, "&Uring;"], [0, "&uring;"], [0, "&Udblac;"], [0, "&udblac;"], [0, "&Uogon;"], [0, "&uogon;"], [0, "&Wcirc;"], [0, "&wcirc;"], [0, "&Ycirc;"], [0, "&ycirc;"], [0, "&Yuml;"], [0, "&Zacute;"], [0, "&zacute;"], [0, "&Zdot;"], [0, "&zdot;"], [0, "&Zcaron;"], [0, "&zcaron;"], [19, "&fnof;"], [34, "&imped;"], [63, "&gacute;"], [65, "&jmath;"], [142, "&circ;"], [0, "&caron;"], [16, "&breve;"], [0, "&DiacriticalDot;"], [0, "&ring;"], [0, "&ogon;"], [0, "&DiacriticalTilde;"], [0, "&dblac;"], [51, "&DownBreve;"], [127, "&Alpha;"], [0, "&Beta;"], [0, "&Gamma;"], [0, "&Delta;"], [0, "&Epsilon;"], [0, "&Zeta;"], [0, "&Eta;"], [0, "&Theta;"], [0, "&Iota;"], [0, "&Kappa;"], [0, "&Lambda;"], [0, "&Mu;"], [0, "&Nu;"], [0, "&Xi;"], [0, "&Omicron;"], [0, "&Pi;"], [0, "&Rho;"], [1, "&Sigma;"], [0, "&Tau;"], [0, "&Upsilon;"], [0, "&Phi;"], [0, "&Chi;"], [0, "&Psi;"], [0, "&ohm;"], [7, "&alpha;"], [0, "&beta;"], [0, "&gamma;"], [0, "&delta;"], [0, "&epsi;"], [0, "&zeta;"], [0, "&eta;"], [0, "&theta;"], [0, "&iota;"], [0, "&kappa;"], [0, "&lambda;"], [0, "&mu;"], [0, "&nu;"], [0, "&xi;"], [0, "&omicron;"], [0, "&pi;"], [0, "&rho;"], [0, "&sigmaf;"], [0, "&sigma;"], [0, "&tau;"], [0, "&upsi;"], [0, "&phi;"], [0, "&chi;"], [0, "&psi;"], [0, "&omega;"], [7, "&thetasym;"], [0, "&Upsi;"], [2, "&phiv;"], [0, "&piv;"], [5, "&Gammad;"], [0, "&digamma;"], [18, "&kappav;"], [0, "&rhov;"], [3, "&epsiv;"], [0, "&backepsilon;"], [10, "&IOcy;"], [0, "&DJcy;"], [0, "&GJcy;"], [0, "&Jukcy;"], [0, "&DScy;"], [0, "&Iukcy;"], [0, "&YIcy;"], [0, "&Jsercy;"], [0, "&LJcy;"], [0, "&NJcy;"], [0, "&TSHcy;"], [0, "&KJcy;"], [1, "&Ubrcy;"], [0, "&DZcy;"], [0, "&Acy;"], [0, "&Bcy;"], [0, "&Vcy;"], [0, "&Gcy;"], [0, "&Dcy;"], [0, "&IEcy;"], [0, "&ZHcy;"], [0, "&Zcy;"], [0, "&Icy;"], [0, "&Jcy;"], [0, "&Kcy;"], [0, "&Lcy;"], [0, "&Mcy;"], [0, "&Ncy;"], [0, "&Ocy;"], [0, "&Pcy;"], [0, "&Rcy;"], [0, "&Scy;"], [0, "&Tcy;"], [0, "&Ucy;"], [0, "&Fcy;"], [0, "&KHcy;"], [0, "&TScy;"], [0, "&CHcy;"], [0, "&SHcy;"], [0, "&SHCHcy;"], [0, "&HARDcy;"], [0, "&Ycy;"], [0, "&SOFTcy;"], [0, "&Ecy;"], [0, "&YUcy;"], [0, "&YAcy;"], [0, "&acy;"], [0, "&bcy;"], [0, "&vcy;"], [0, "&gcy;"], [0, "&dcy;"], [0, "&iecy;"], [0, "&zhcy;"], [0, "&zcy;"], [0, "&icy;"], [0, "&jcy;"], [0, "&kcy;"], [0, "&lcy;"], [0, "&mcy;"], [0, "&ncy;"], [0, "&ocy;"], [0, "&pcy;"], [0, "&rcy;"], [0, "&scy;"], [0, "&tcy;"], [0, "&ucy;"], [0, "&fcy;"], [0, "&khcy;"], [0, "&tscy;"], [0, "&chcy;"], [0, "&shcy;"], [0, "&shchcy;"], [0, "&hardcy;"], [0, "&ycy;"], [0, "&softcy;"], [0, "&ecy;"], [0, "&yucy;"], [0, "&yacy;"], [1, "&iocy;"], [0, "&djcy;"], [0, "&gjcy;"], [0, "&jukcy;"], [0, "&dscy;"], [0, "&iukcy;"], [0, "&yicy;"], [0, "&jsercy;"], [0, "&ljcy;"], [0, "&njcy;"], [0, "&tshcy;"], [0, "&kjcy;"], [1, "&ubrcy;"], [0, "&dzcy;"], [7074, "&ensp;"], [0, "&emsp;"], [0, "&emsp13;"], [0, "&emsp14;"], [1, "&numsp;"], [0, "&puncsp;"], [0, "&ThinSpace;"], [0, "&hairsp;"], [0, "&NegativeMediumSpace;"], [0, "&zwnj;"], [0, "&zwj;"], [0, "&lrm;"], [0, "&rlm;"], [0, "&dash;"], [2, "&ndash;"], [0, "&mdash;"], [0, "&horbar;"], [0, "&Verbar;"], [1, "&lsquo;"], [0, "&CloseCurlyQuote;"], [0, "&lsquor;"], [1, "&ldquo;"], [0, "&CloseCurlyDoubleQuote;"], [0, "&bdquo;"], [1, "&dagger;"], [0, "&Dagger;"], [0, "&bull;"], [2, "&nldr;"], [0, "&hellip;"], [9, "&permil;"], [0, "&pertenk;"], [0, "&prime;"], [0, "&Prime;"], [0, "&tprime;"], [0, "&backprime;"], [3, "&lsaquo;"], [0, "&rsaquo;"], [3, "&oline;"], [2, "&caret;"], [1, "&hybull;"], [0, "&frasl;"], [10, "&bsemi;"], [7, "&qprime;"], [7, { v: "&MediumSpace;", n: 8202, o: "&ThickSpace;" }], [0, "&NoBreak;"], [0, "&af;"], [0, "&InvisibleTimes;"], [0, "&ic;"], [72, "&euro;"], [46, "&tdot;"], [0, "&DotDot;"], [37, "&complexes;"], [2, "&incare;"], [4, "&gscr;"], [0, "&hamilt;"], [0, "&Hfr;"], [0, "&Hopf;"], [0, "&planckh;"], [0, "&hbar;"], [0, "&imagline;"], [0, "&Ifr;"], [0, "&lagran;"], [0, "&ell;"], [1, "&naturals;"], [0, "&numero;"], [0, "&copysr;"], [0, "&weierp;"], [0, "&Popf;"], [0, "&Qopf;"], [0, "&realine;"], [0, "&real;"], [0, "&reals;"], [0, "&rx;"], [3, "&trade;"], [1, "&integers;"], [2, "&mho;"], [0, "&zeetrf;"], [0, "&iiota;"], [2, "&bernou;"], [0, "&Cayleys;"], [1, "&escr;"], [0, "&Escr;"], [0, "&Fouriertrf;"], [1, "&Mellintrf;"], [0, "&order;"], [0, "&alefsym;"], [0, "&beth;"], [0, "&gimel;"], [0, "&daleth;"], [12, "&CapitalDifferentialD;"], [0, "&dd;"], [0, "&ee;"], [0, "&ii;"], [10, "&frac13;"], [0, "&frac23;"], [0, "&frac15;"], [0, "&frac25;"], [0, "&frac35;"], [0, "&frac45;"], [0, "&frac16;"], [0, "&frac56;"], [0, "&frac18;"], [0, "&frac38;"], [0, "&frac58;"], [0, "&frac78;"], [49, "&larr;"], [0, "&ShortUpArrow;"], [0, "&rarr;"], [0, "&darr;"], [0, "&harr;"], [0, "&updownarrow;"], [0, "&nwarr;"], [0, "&nearr;"], [0, "&LowerRightArrow;"], [0, "&LowerLeftArrow;"], [0, "&nlarr;"], [0, "&nrarr;"], [1, { v: "&rarrw;", n: 824, o: "&nrarrw;" }], [0, "&Larr;"], [0, "&Uarr;"], [0, "&Rarr;"], [0, "&Darr;"], [0, "&larrtl;"], [0, "&rarrtl;"], [0, "&LeftTeeArrow;"], [0, "&mapstoup;"], [0, "&map;"], [0, "&DownTeeArrow;"], [1, "&hookleftarrow;"], [0, "&hookrightarrow;"], [0, "&larrlp;"], [0, "&looparrowright;"], [0, "&harrw;"], [0, "&nharr;"], [1, "&lsh;"], [0, "&rsh;"], [0, "&ldsh;"], [0, "&rdsh;"], [1, "&crarr;"], [0, "&cularr;"], [0, "&curarr;"], [2, "&circlearrowleft;"], [0, "&circlearrowright;"], [0, "&leftharpoonup;"], [0, "&DownLeftVector;"], [0, "&RightUpVector;"], [0, "&LeftUpVector;"], [0, "&rharu;"], [0, "&DownRightVector;"], [0, "&dharr;"], [0, "&dharl;"], [0, "&RightArrowLeftArrow;"], [0, "&udarr;"], [0, "&LeftArrowRightArrow;"], [0, "&leftleftarrows;"], [0, "&upuparrows;"], [0, "&rightrightarrows;"], [0, "&ddarr;"], [0, "&leftrightharpoons;"], [0, "&Equilibrium;"], [0, "&nlArr;"], [0, "&nhArr;"], [0, "&nrArr;"], [0, "&DoubleLeftArrow;"], [0, "&DoubleUpArrow;"], [0, "&DoubleRightArrow;"], [0, "&dArr;"], [0, "&DoubleLeftRightArrow;"], [0, "&DoubleUpDownArrow;"], [0, "&nwArr;"], [0, "&neArr;"], [0, "&seArr;"], [0, "&swArr;"], [0, "&lAarr;"], [0, "&rAarr;"], [1, "&zigrarr;"], [6, "&larrb;"], [0, "&rarrb;"], [15, "&DownArrowUpArrow;"], [7, "&loarr;"], [0, "&roarr;"], [0, "&hoarr;"], [0, "&forall;"], [0, "&comp;"], [0, { v: "&part;", n: 824, o: "&npart;" }], [0, "&exist;"], [0, "&nexist;"], [0, "&empty;"], [1, "&Del;"], [0, "&Element;"], [0, "&NotElement;"], [1, "&ni;"], [0, "&notni;"], [2, "&prod;"], [0, "&coprod;"], [0, "&sum;"], [0, "&minus;"], [0, "&MinusPlus;"], [0, "&dotplus;"], [1, "&Backslash;"], [0, "&lowast;"], [0, "&compfn;"], [1, "&radic;"], [2, "&prop;"], [0, "&infin;"], [0, "&angrt;"], [0, { v: "&ang;", n: 8402, o: "&nang;" }], [0, "&angmsd;"], [0, "&angsph;"], [0, "&mid;"], [0, "&nmid;"], [0, "&DoubleVerticalBar;"], [0, "&NotDoubleVerticalBar;"], [0, "&and;"], [0, "&or;"], [0, { v: "&cap;", n: 65024, o: "&caps;" }], [0, { v: "&cup;", n: 65024, o: "&cups;" }], [0, "&int;"], [0, "&Int;"], [0, "&iiint;"], [0, "&conint;"], [0, "&Conint;"], [0, "&Cconint;"], [0, "&cwint;"], [0, "&ClockwiseContourIntegral;"], [0, "&awconint;"], [0, "&there4;"], [0, "&becaus;"], [0, "&ratio;"], [0, "&Colon;"], [0, "&dotminus;"], [1, "&mDDot;"], [0, "&homtht;"], [0, { v: "&sim;", n: 8402, o: "&nvsim;" }], [0, { v: "&backsim;", n: 817, o: "&race;" }], [0, { v: "&ac;", n: 819, o: "&acE;" }], [0, "&acd;"], [0, "&VerticalTilde;"], [0, "&NotTilde;"], [0, { v: "&eqsim;", n: 824, o: "&nesim;" }], [0, "&sime;"], [0, "&NotTildeEqual;"], [0, "&cong;"], [0, "&simne;"], [0, "&ncong;"], [0, "&ap;"], [0, "&nap;"], [0, "&ape;"], [0, { v: "&apid;", n: 824, o: "&napid;" }], [0, "&backcong;"], [0, { v: "&asympeq;", n: 8402, o: "&nvap;" }], [0, { v: "&bump;", n: 824, o: "&nbump;" }], [0, { v: "&bumpe;", n: 824, o: "&nbumpe;" }], [0, { v: "&doteq;", n: 824, o: "&nedot;" }], [0, "&doteqdot;"], [0, "&efDot;"], [0, "&erDot;"], [0, "&Assign;"], [0, "&ecolon;"], [0, "&ecir;"], [0, "&circeq;"], [1, "&wedgeq;"], [0, "&veeeq;"], [1, "&triangleq;"], [2, "&equest;"], [0, "&ne;"], [0, { v: "&Congruent;", n: 8421, o: "&bnequiv;" }], [0, "&nequiv;"], [1, { v: "&le;", n: 8402, o: "&nvle;" }], [0, { v: "&ge;", n: 8402, o: "&nvge;" }], [0, { v: "&lE;", n: 824, o: "&nlE;" }], [0, { v: "&gE;", n: 824, o: "&ngE;" }], [0, { v: "&lnE;", n: 65024, o: "&lvertneqq;" }], [0, { v: "&gnE;", n: 65024, o: "&gvertneqq;" }], [0, { v: "&ll;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nLtv;"], [7577, "&nLt;"]])) }], [0, { v: "&gg;", n: new Map(/* @__PURE__ */ restoreDiff([[824, "&nGtv;"], [7577, "&nGt;"]])) }], [0, "&between;"], [0, "&NotCupCap;"], [0, "&nless;"], [0, "&ngt;"], [0, "&nle;"], [0, "&nge;"], [0, "&lesssim;"], [0, "&GreaterTilde;"], [0, "&nlsim;"], [0, "&ngsim;"], [0, "&LessGreater;"], [0, "&gl;"], [0, "&NotLessGreater;"], [0, "&NotGreaterLess;"], [0, "&pr;"], [0, "&sc;"], [0, "&prcue;"], [0, "&sccue;"], [0, "&PrecedesTilde;"], [0, { v: "&scsim;", n: 824, o: "&NotSucceedsTilde;" }], [0, "&NotPrecedes;"], [0, "&NotSucceeds;"], [0, { v: "&sub;", n: 8402, o: "&NotSubset;" }], [0, { v: "&sup;", n: 8402, o: "&NotSuperset;" }], [0, "&nsub;"], [0, "&nsup;"], [0, "&sube;"], [0, "&supe;"], [0, "&NotSubsetEqual;"], [0, "&NotSupersetEqual;"], [0, { v: "&subne;", n: 65024, o: "&varsubsetneq;" }], [0, { v: "&supne;", n: 65024, o: "&varsupsetneq;" }], [1, "&cupdot;"], [0, "&UnionPlus;"], [0, { v: "&sqsub;", n: 824, o: "&NotSquareSubset;" }], [0, { v: "&sqsup;", n: 824, o: "&NotSquareSuperset;" }], [0, "&sqsube;"], [0, "&sqsupe;"], [0, { v: "&sqcap;", n: 65024, o: "&sqcaps;" }], [0, { v: "&sqcup;", n: 65024, o: "&sqcups;" }], [0, "&CirclePlus;"], [0, "&CircleMinus;"], [0, "&CircleTimes;"], [0, "&osol;"], [0, "&CircleDot;"], [0, "&circledcirc;"], [0, "&circledast;"], [1, "&circleddash;"], [0, "&boxplus;"], [0, "&boxminus;"], [0, "&boxtimes;"], [0, "&dotsquare;"], [0, "&RightTee;"], [0, "&dashv;"], [0, "&DownTee;"], [0, "&bot;"], [1, "&models;"], [0, "&DoubleRightTee;"], [0, "&Vdash;"], [0, "&Vvdash;"], [0, "&VDash;"], [0, "&nvdash;"], [0, "&nvDash;"], [0, "&nVdash;"], [0, "&nVDash;"], [0, "&prurel;"], [1, "&LeftTriangle;"], [0, "&RightTriangle;"], [0, { v: "&LeftTriangleEqual;", n: 8402, o: "&nvltrie;" }], [0, { v: "&RightTriangleEqual;", n: 8402, o: "&nvrtrie;" }], [0, "&origof;"], [0, "&imof;"], [0, "&multimap;"], [0, "&hercon;"], [0, "&intcal;"], [0, "&veebar;"], [1, "&barvee;"], [0, "&angrtvb;"], [0, "&lrtri;"], [0, "&bigwedge;"], [0, "&bigvee;"], [0, "&bigcap;"], [0, "&bigcup;"], [0, "&diam;"], [0, "&sdot;"], [0, "&sstarf;"], [0, "&divideontimes;"], [0, "&bowtie;"], [0, "&ltimes;"], [0, "&rtimes;"], [0, "&leftthreetimes;"], [0, "&rightthreetimes;"], [0, "&backsimeq;"], [0, "&curlyvee;"], [0, "&curlywedge;"], [0, "&Sub;"], [0, "&Sup;"], [0, "&Cap;"], [0, "&Cup;"], [0, "&fork;"], [0, "&epar;"], [0, "&lessdot;"], [0, "&gtdot;"], [0, { v: "&Ll;", n: 824, o: "&nLl;" }], [0, { v: "&Gg;", n: 824, o: "&nGg;" }], [0, { v: "&leg;", n: 65024, o: "&lesg;" }], [0, { v: "&gel;", n: 65024, o: "&gesl;" }], [2, "&cuepr;"], [0, "&cuesc;"], [0, "&NotPrecedesSlantEqual;"], [0, "&NotSucceedsSlantEqual;"], [0, "&NotSquareSubsetEqual;"], [0, "&NotSquareSupersetEqual;"], [2, "&lnsim;"], [0, "&gnsim;"], [0, "&precnsim;"], [0, "&scnsim;"], [0, "&nltri;"], [0, "&NotRightTriangle;"], [0, "&nltrie;"], [0, "&NotRightTriangleEqual;"], [0, "&vellip;"], [0, "&ctdot;"], [0, "&utdot;"], [0, "&dtdot;"], [0, "&disin;"], [0, "&isinsv;"], [0, "&isins;"], [0, { v: "&isindot;", n: 824, o: "&notindot;" }], [0, "&notinvc;"], [0, "&notinvb;"], [1, { v: "&isinE;", n: 824, o: "&notinE;" }], [0, "&nisd;"], [0, "&xnis;"], [0, "&nis;"], [0, "&notnivc;"], [0, "&notnivb;"], [6, "&barwed;"], [0, "&Barwed;"], [1, "&lceil;"], [0, "&rceil;"], [0, "&LeftFloor;"], [0, "&rfloor;"], [0, "&drcrop;"], [0, "&dlcrop;"], [0, "&urcrop;"], [0, "&ulcrop;"], [0, "&bnot;"], [1, "&profline;"], [0, "&profsurf;"], [1, "&telrec;"], [0, "&target;"], [5, "&ulcorn;"], [0, "&urcorn;"], [0, "&dlcorn;"], [0, "&drcorn;"], [2, "&frown;"], [0, "&smile;"], [9, "&cylcty;"], [0, "&profalar;"], [7, "&topbot;"], [6, "&ovbar;"], [1, "&solbar;"], [60, "&angzarr;"], [51, "&lmoustache;"], [0, "&rmoustache;"], [2, "&OverBracket;"], [0, "&bbrk;"], [0, "&bbrktbrk;"], [37, "&OverParenthesis;"], [0, "&UnderParenthesis;"], [0, "&OverBrace;"], [0, "&UnderBrace;"], [2, "&trpezium;"], [4, "&elinters;"], [59, "&blank;"], [164, "&circledS;"], [55, "&boxh;"], [1, "&boxv;"], [9, "&boxdr;"], [3, "&boxdl;"], [3, "&boxur;"], [3, "&boxul;"], [3, "&boxvr;"], [7, "&boxvl;"], [7, "&boxhd;"], [7, "&boxhu;"], [7, "&boxvh;"], [19, "&boxH;"], [0, "&boxV;"], [0, "&boxdR;"], [0, "&boxDr;"], [0, "&boxDR;"], [0, "&boxdL;"], [0, "&boxDl;"], [0, "&boxDL;"], [0, "&boxuR;"], [0, "&boxUr;"], [0, "&boxUR;"], [0, "&boxuL;"], [0, "&boxUl;"], [0, "&boxUL;"], [0, "&boxvR;"], [0, "&boxVr;"], [0, "&boxVR;"], [0, "&boxvL;"], [0, "&boxVl;"], [0, "&boxVL;"], [0, "&boxHd;"], [0, "&boxhD;"], [0, "&boxHD;"], [0, "&boxHu;"], [0, "&boxhU;"], [0, "&boxHU;"], [0, "&boxvH;"], [0, "&boxVh;"], [0, "&boxVH;"], [19, "&uhblk;"], [3, "&lhblk;"], [3, "&block;"], [8, "&blk14;"], [0, "&blk12;"], [0, "&blk34;"], [13, "&square;"], [8, "&blacksquare;"], [0, "&EmptyVerySmallSquare;"], [1, "&rect;"], [0, "&marker;"], [2, "&fltns;"], [1, "&bigtriangleup;"], [0, "&blacktriangle;"], [0, "&triangle;"], [2, "&blacktriangleright;"], [0, "&rtri;"], [3, "&bigtriangledown;"], [0, "&blacktriangledown;"], [0, "&dtri;"], [2, "&blacktriangleleft;"], [0, "&ltri;"], [6, "&loz;"], [0, "&cir;"], [32, "&tridot;"], [2, "&bigcirc;"], [8, "&ultri;"], [0, "&urtri;"], [0, "&lltri;"], [0, "&EmptySmallSquare;"], [0, "&FilledSmallSquare;"], [8, "&bigstar;"], [0, "&star;"], [7, "&phone;"], [49, "&female;"], [1, "&male;"], [29, "&spades;"], [2, "&clubs;"], [1, "&hearts;"], [0, "&diamondsuit;"], [3, "&sung;"], [2, "&flat;"], [0, "&natural;"], [0, "&sharp;"], [163, "&check;"], [3, "&cross;"], [8, "&malt;"], [21, "&sext;"], [33, "&VerticalSeparator;"], [25, "&lbbrk;"], [0, "&rbbrk;"], [84, "&bsolhsub;"], [0, "&suphsol;"], [28, "&LeftDoubleBracket;"], [0, "&RightDoubleBracket;"], [0, "&lang;"], [0, "&rang;"], [0, "&Lang;"], [0, "&Rang;"], [0, "&loang;"], [0, "&roang;"], [7, "&longleftarrow;"], [0, "&longrightarrow;"], [0, "&longleftrightarrow;"], [0, "&DoubleLongLeftArrow;"], [0, "&DoubleLongRightArrow;"], [0, "&DoubleLongLeftRightArrow;"], [1, "&longmapsto;"], [2, "&dzigrarr;"], [258, "&nvlArr;"], [0, "&nvrArr;"], [0, "&nvHarr;"], [0, "&Map;"], [6, "&lbarr;"], [0, "&bkarow;"], [0, "&lBarr;"], [0, "&dbkarow;"], [0, "&drbkarow;"], [0, "&DDotrahd;"], [0, "&UpArrowBar;"], [0, "&DownArrowBar;"], [2, "&Rarrtl;"], [2, "&latail;"], [0, "&ratail;"], [0, "&lAtail;"], [0, "&rAtail;"], [0, "&larrfs;"], [0, "&rarrfs;"], [0, "&larrbfs;"], [0, "&rarrbfs;"], [2, "&nwarhk;"], [0, "&nearhk;"], [0, "&hksearow;"], [0, "&hkswarow;"], [0, "&nwnear;"], [0, "&nesear;"], [0, "&seswar;"], [0, "&swnwar;"], [8, { v: "&rarrc;", n: 824, o: "&nrarrc;" }], [1, "&cudarrr;"], [0, "&ldca;"], [0, "&rdca;"], [0, "&cudarrl;"], [0, "&larrpl;"], [2, "&curarrm;"], [0, "&cularrp;"], [7, "&rarrpl;"], [2, "&harrcir;"], [0, "&Uarrocir;"], [0, "&lurdshar;"], [0, "&ldrushar;"], [2, "&LeftRightVector;"], [0, "&RightUpDownVector;"], [0, "&DownLeftRightVector;"], [0, "&LeftUpDownVector;"], [0, "&LeftVectorBar;"], [0, "&RightVectorBar;"], [0, "&RightUpVectorBar;"], [0, "&RightDownVectorBar;"], [0, "&DownLeftVectorBar;"], [0, "&DownRightVectorBar;"], [0, "&LeftUpVectorBar;"], [0, "&LeftDownVectorBar;"], [0, "&LeftTeeVector;"], [0, "&RightTeeVector;"], [0, "&RightUpTeeVector;"], [0, "&RightDownTeeVector;"], [0, "&DownLeftTeeVector;"], [0, "&DownRightTeeVector;"], [0, "&LeftUpTeeVector;"], [0, "&LeftDownTeeVector;"], [0, "&lHar;"], [0, "&uHar;"], [0, "&rHar;"], [0, "&dHar;"], [0, "&luruhar;"], [0, "&ldrdhar;"], [0, "&ruluhar;"], [0, "&rdldhar;"], [0, "&lharul;"], [0, "&llhard;"], [0, "&rharul;"], [0, "&lrhard;"], [0, "&udhar;"], [0, "&duhar;"], [0, "&RoundImplies;"], [0, "&erarr;"], [0, "&simrarr;"], [0, "&larrsim;"], [0, "&rarrsim;"], [0, "&rarrap;"], [0, "&ltlarr;"], [1, "&gtrarr;"], [0, "&subrarr;"], [1, "&suplarr;"], [0, "&lfisht;"], [0, "&rfisht;"], [0, "&ufisht;"], [0, "&dfisht;"], [5, "&lopar;"], [0, "&ropar;"], [4, "&lbrke;"], [0, "&rbrke;"], [0, "&lbrkslu;"], [0, "&rbrksld;"], [0, "&lbrksld;"], [0, "&rbrkslu;"], [0, "&langd;"], [0, "&rangd;"], [0, "&lparlt;"], [0, "&rpargt;"], [0, "&gtlPar;"], [0, "&ltrPar;"], [3, "&vzigzag;"], [1, "&vangrt;"], [0, "&angrtvbd;"], [6, "&ange;"], [0, "&range;"], [0, "&dwangle;"], [0, "&uwangle;"], [0, "&angmsdaa;"], [0, "&angmsdab;"], [0, "&angmsdac;"], [0, "&angmsdad;"], [0, "&angmsdae;"], [0, "&angmsdaf;"], [0, "&angmsdag;"], [0, "&angmsdah;"], [0, "&bemptyv;"], [0, "&demptyv;"], [0, "&cemptyv;"], [0, "&raemptyv;"], [0, "&laemptyv;"], [0, "&ohbar;"], [0, "&omid;"], [0, "&opar;"], [1, "&operp;"], [1, "&olcross;"], [0, "&odsold;"], [1, "&olcir;"], [0, "&ofcir;"], [0, "&olt;"], [0, "&ogt;"], [0, "&cirscir;"], [0, "&cirE;"], [0, "&solb;"], [0, "&bsolb;"], [3, "&boxbox;"], [3, "&trisb;"], [0, "&rtriltri;"], [0, { v: "&LeftTriangleBar;", n: 824, o: "&NotLeftTriangleBar;" }], [0, { v: "&RightTriangleBar;", n: 824, o: "&NotRightTriangleBar;" }], [11, "&iinfin;"], [0, "&infintie;"], [0, "&nvinfin;"], [4, "&eparsl;"], [0, "&smeparsl;"], [0, "&eqvparsl;"], [5, "&blacklozenge;"], [8, "&RuleDelayed;"], [1, "&dsol;"], [9, "&bigodot;"], [0, "&bigoplus;"], [0, "&bigotimes;"], [1, "&biguplus;"], [1, "&bigsqcup;"], [5, "&iiiint;"], [0, "&fpartint;"], [2, "&cirfnint;"], [0, "&awint;"], [0, "&rppolint;"], [0, "&scpolint;"], [0, "&npolint;"], [0, "&pointint;"], [0, "&quatint;"], [0, "&intlarhk;"], [10, "&pluscir;"], [0, "&plusacir;"], [0, "&simplus;"], [0, "&plusdu;"], [0, "&plussim;"], [0, "&plustwo;"], [1, "&mcomma;"], [0, "&minusdu;"], [2, "&loplus;"], [0, "&roplus;"], [0, "&Cross;"], [0, "&timesd;"], [0, "&timesbar;"], [1, "&smashp;"], [0, "&lotimes;"], [0, "&rotimes;"], [0, "&otimesas;"], [0, "&Otimes;"], [0, "&odiv;"], [0, "&triplus;"], [0, "&triminus;"], [0, "&tritime;"], [0, "&intprod;"], [2, "&amalg;"], [0, "&capdot;"], [1, "&ncup;"], [0, "&ncap;"], [0, "&capand;"], [0, "&cupor;"], [0, "&cupcap;"], [0, "&capcup;"], [0, "&cupbrcap;"], [0, "&capbrcup;"], [0, "&cupcup;"], [0, "&capcap;"], [0, "&ccups;"], [0, "&ccaps;"], [2, "&ccupssm;"], [2, "&And;"], [0, "&Or;"], [0, "&andand;"], [0, "&oror;"], [0, "&orslope;"], [0, "&andslope;"], [1, "&andv;"], [0, "&orv;"], [0, "&andd;"], [0, "&ord;"], [1, "&wedbar;"], [6, "&sdote;"], [3, "&simdot;"], [2, { v: "&congdot;", n: 824, o: "&ncongdot;" }], [0, "&easter;"], [0, "&apacir;"], [0, { v: "&apE;", n: 824, o: "&napE;" }], [0, "&eplus;"], [0, "&pluse;"], [0, "&Esim;"], [0, "&Colone;"], [0, "&Equal;"], [1, "&ddotseq;"], [0, "&equivDD;"], [0, "&ltcir;"], [0, "&gtcir;"], [0, "&ltquest;"], [0, "&gtquest;"], [0, { v: "&leqslant;", n: 824, o: "&nleqslant;" }], [0, { v: "&geqslant;", n: 824, o: "&ngeqslant;" }], [0, "&lesdot;"], [0, "&gesdot;"], [0, "&lesdoto;"], [0, "&gesdoto;"], [0, "&lesdotor;"], [0, "&gesdotol;"], [0, "&lap;"], [0, "&gap;"], [0, "&lne;"], [0, "&gne;"], [0, "&lnap;"], [0, "&gnap;"], [0, "&lEg;"], [0, "&gEl;"], [0, "&lsime;"], [0, "&gsime;"], [0, "&lsimg;"], [0, "&gsiml;"], [0, "&lgE;"], [0, "&glE;"], [0, "&lesges;"], [0, "&gesles;"], [0, "&els;"], [0, "&egs;"], [0, "&elsdot;"], [0, "&egsdot;"], [0, "&el;"], [0, "&eg;"], [2, "&siml;"], [0, "&simg;"], [0, "&simlE;"], [0, "&simgE;"], [0, { v: "&LessLess;", n: 824, o: "&NotNestedLessLess;" }], [0, { v: "&GreaterGreater;", n: 824, o: "&NotNestedGreaterGreater;" }], [1, "&glj;"], [0, "&gla;"], [0, "&ltcc;"], [0, "&gtcc;"], [0, "&lescc;"], [0, "&gescc;"], [0, "&smt;"], [0, "&lat;"], [0, { v: "&smte;", n: 65024, o: "&smtes;" }], [0, { v: "&late;", n: 65024, o: "&lates;" }], [0, "&bumpE;"], [0, { v: "&PrecedesEqual;", n: 824, o: "&NotPrecedesEqual;" }], [0, { v: "&sce;", n: 824, o: "&NotSucceedsEqual;" }], [2, "&prE;"], [0, "&scE;"], [0, "&precneqq;"], [0, "&scnE;"], [0, "&prap;"], [0, "&scap;"], [0, "&precnapprox;"], [0, "&scnap;"], [0, "&Pr;"], [0, "&Sc;"], [0, "&subdot;"], [0, "&supdot;"], [0, "&subplus;"], [0, "&supplus;"], [0, "&submult;"], [0, "&supmult;"], [0, "&subedot;"], [0, "&supedot;"], [0, { v: "&subE;", n: 824, o: "&nsubE;" }], [0, { v: "&supE;", n: 824, o: "&nsupE;" }], [0, "&subsim;"], [0, "&supsim;"], [2, { v: "&subnE;", n: 65024, o: "&varsubsetneqq;" }], [0, { v: "&supnE;", n: 65024, o: "&varsupsetneqq;" }], [2, "&csub;"], [0, "&csup;"], [0, "&csube;"], [0, "&csupe;"], [0, "&subsup;"], [0, "&supsub;"], [0, "&subsub;"], [0, "&supsup;"], [0, "&suphsub;"], [0, "&supdsub;"], [0, "&forkv;"], [0, "&topfork;"], [0, "&mlcp;"], [8, "&Dashv;"], [1, "&Vdashl;"], [0, "&Barv;"], [0, "&vBar;"], [0, "&vBarv;"], [1, "&Vbar;"], [0, "&Not;"], [0, "&bNot;"], [0, "&rnmid;"], [0, "&cirmid;"], [0, "&midcir;"], [0, "&topcir;"], [0, "&nhpar;"], [0, "&parsim;"], [9, { v: "&parsl;", n: 8421, o: "&nparsl;" }], [44343, { n: new Map(/* @__PURE__ */ restoreDiff([[56476, "&Ascr;"], [1, "&Cscr;"], [0, "&Dscr;"], [2, "&Gscr;"], [2, "&Jscr;"], [0, "&Kscr;"], [2, "&Nscr;"], [0, "&Oscr;"], [0, "&Pscr;"], [0, "&Qscr;"], [1, "&Sscr;"], [0, "&Tscr;"], [0, "&Uscr;"], [0, "&Vscr;"], [0, "&Wscr;"], [0, "&Xscr;"], [0, "&Yscr;"], [0, "&Zscr;"], [0, "&ascr;"], [0, "&bscr;"], [0, "&cscr;"], [0, "&dscr;"], [1, "&fscr;"], [1, "&hscr;"], [0, "&iscr;"], [0, "&jscr;"], [0, "&kscr;"], [0, "&lscr;"], [0, "&mscr;"], [0, "&nscr;"], [1, "&pscr;"], [0, "&qscr;"], [0, "&rscr;"], [0, "&sscr;"], [0, "&tscr;"], [0, "&uscr;"], [0, "&vscr;"], [0, "&wscr;"], [0, "&xscr;"], [0, "&yscr;"], [0, "&zscr;"], [52, "&Afr;"], [0, "&Bfr;"], [1, "&Dfr;"], [0, "&Efr;"], [0, "&Ffr;"], [0, "&Gfr;"], [2, "&Jfr;"], [0, "&Kfr;"], [0, "&Lfr;"], [0, "&Mfr;"], [0, "&Nfr;"], [0, "&Ofr;"], [0, "&Pfr;"], [0, "&Qfr;"], [1, "&Sfr;"], [0, "&Tfr;"], [0, "&Ufr;"], [0, "&Vfr;"], [0, "&Wfr;"], [0, "&Xfr;"], [0, "&Yfr;"], [1, "&afr;"], [0, "&bfr;"], [0, "&cfr;"], [0, "&dfr;"], [0, "&efr;"], [0, "&ffr;"], [0, "&gfr;"], [0, "&hfr;"], [0, "&ifr;"], [0, "&jfr;"], [0, "&kfr;"], [0, "&lfr;"], [0, "&mfr;"], [0, "&nfr;"], [0, "&ofr;"], [0, "&pfr;"], [0, "&qfr;"], [0, "&rfr;"], [0, "&sfr;"], [0, "&tfr;"], [0, "&ufr;"], [0, "&vfr;"], [0, "&wfr;"], [0, "&xfr;"], [0, "&yfr;"], [0, "&zfr;"], [0, "&Aopf;"], [0, "&Bopf;"], [1, "&Dopf;"], [0, "&Eopf;"], [0, "&Fopf;"], [0, "&Gopf;"], [1, "&Iopf;"], [0, "&Jopf;"], [0, "&Kopf;"], [0, "&Lopf;"], [0, "&Mopf;"], [1, "&Oopf;"], [3, "&Sopf;"], [0, "&Topf;"], [0, "&Uopf;"], [0, "&Vopf;"], [0, "&Wopf;"], [0, "&Xopf;"], [0, "&Yopf;"], [1, "&aopf;"], [0, "&bopf;"], [0, "&copf;"], [0, "&dopf;"], [0, "&eopf;"], [0, "&fopf;"], [0, "&gopf;"], [0, "&hopf;"], [0, "&iopf;"], [0, "&jopf;"], [0, "&kopf;"], [0, "&lopf;"], [0, "&mopf;"], [0, "&nopf;"], [0, "&oopf;"], [0, "&popf;"], [0, "&qopf;"], [0, "&ropf;"], [0, "&sopf;"], [0, "&topf;"], [0, "&uopf;"], [0, "&vopf;"], [0, "&wopf;"], [0, "&xopf;"], [0, "&yopf;"], [0, "&zopf;"]])) }], [8906, "&fflig;"], [0, "&filig;"], [0, "&fllig;"], [0, "&ffilig;"], [0, "&ffllig;"]]));

  // node_modules/entities/lib/esm/escape.js
  var xmlCodeMap = /* @__PURE__ */ new Map([
    [34, "&quot;"],
    [38, "&amp;"],
    [39, "&apos;"],
    [60, "&lt;"],
    [62, "&gt;"]
  ]);
  var getCodePoint = (
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    String.prototype.codePointAt != null ? (str, index) => str.codePointAt(index) : (
      // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
      (c, index) => (c.charCodeAt(index) & 64512) === 55296 ? (c.charCodeAt(index) - 55296) * 1024 + c.charCodeAt(index + 1) - 56320 + 65536 : c.charCodeAt(index)
    )
  );
  function getEscaper(regex, map2) {
    return function escape3(data) {
      let match2;
      let lastIdx = 0;
      let result = "";
      while (match2 = regex.exec(data)) {
        if (lastIdx !== match2.index) {
          result += data.substring(lastIdx, match2.index);
        }
        result += map2.get(match2[0].charCodeAt(0));
        lastIdx = match2.index + 1;
      }
      return result + data.substring(lastIdx);
    };
  }
  var escapeUTF8 = getEscaper(/[&<>'"]/g, xmlCodeMap);
  var escapeAttribute = getEscaper(/["&\u00A0]/g, /* @__PURE__ */ new Map([
    [34, "&quot;"],
    [38, "&amp;"],
    [160, "&nbsp;"]
  ]));
  var escapeText = getEscaper(/[&<>\u00A0]/g, /* @__PURE__ */ new Map([
    [38, "&amp;"],
    [60, "&lt;"],
    [62, "&gt;"],
    [160, "&nbsp;"]
  ]));

  // node_modules/entities/lib/esm/index.js
  var EntityLevel;
  (function(EntityLevel2) {
    EntityLevel2[EntityLevel2["XML"] = 0] = "XML";
    EntityLevel2[EntityLevel2["HTML"] = 1] = "HTML";
  })(EntityLevel || (EntityLevel = {}));
  var EncodingMode;
  (function(EncodingMode2) {
    EncodingMode2[EncodingMode2["UTF8"] = 0] = "UTF8";
    EncodingMode2[EncodingMode2["ASCII"] = 1] = "ASCII";
    EncodingMode2[EncodingMode2["Extensive"] = 2] = "Extensive";
    EncodingMode2[EncodingMode2["Attribute"] = 3] = "Attribute";
    EncodingMode2[EncodingMode2["Text"] = 4] = "Text";
  })(EncodingMode || (EncodingMode = {}));

  // node_modules/markdown-it/lib/common/utils.mjs
  function _class(obj) {
    return Object.prototype.toString.call(obj);
  }
  function isString(obj) {
    return _class(obj) === "[object String]";
  }
  var _hasOwnProperty = Object.prototype.hasOwnProperty;
  function has(object, key) {
    return _hasOwnProperty.call(object, key);
  }
  function assign(obj) {
    const sources = Array.prototype.slice.call(arguments, 1);
    sources.forEach(function(source) {
      if (!source) {
        return;
      }
      if (typeof source !== "object") {
        throw new TypeError(source + "must be object");
      }
      Object.keys(source).forEach(function(key) {
        obj[key] = source[key];
      });
    });
    return obj;
  }
  function arrayReplaceAt(src, pos, newElements) {
    return [].concat(src.slice(0, pos), newElements, src.slice(pos + 1));
  }
  function isValidEntityCode(c) {
    if (c >= 55296 && c <= 57343) {
      return false;
    }
    if (c >= 64976 && c <= 65007) {
      return false;
    }
    if ((c & 65535) === 65535 || (c & 65535) === 65534) {
      return false;
    }
    if (c >= 0 && c <= 8) {
      return false;
    }
    if (c === 11) {
      return false;
    }
    if (c >= 14 && c <= 31) {
      return false;
    }
    if (c >= 127 && c <= 159) {
      return false;
    }
    if (c > 1114111) {
      return false;
    }
    return true;
  }
  function fromCodePoint2(c) {
    if (c > 65535) {
      c -= 65536;
      const surrogate1 = 55296 + (c >> 10);
      const surrogate2 = 56320 + (c & 1023);
      return String.fromCharCode(surrogate1, surrogate2);
    }
    return String.fromCharCode(c);
  }
  var UNESCAPE_MD_RE = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g;
  var ENTITY_RE = /&([a-z#][a-z0-9]{1,31});/gi;
  var UNESCAPE_ALL_RE = new RegExp(UNESCAPE_MD_RE.source + "|" + ENTITY_RE.source, "gi");
  var DIGITAL_ENTITY_TEST_RE = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
  function replaceEntityPattern(match2, name) {
    if (name.charCodeAt(0) === 35 && DIGITAL_ENTITY_TEST_RE.test(name)) {
      const code2 = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      if (isValidEntityCode(code2)) {
        return fromCodePoint2(code2);
      }
      return match2;
    }
    const decoded = decodeHTML(match2);
    if (decoded !== match2) {
      return decoded;
    }
    return match2;
  }
  function unescapeMd(str) {
    if (str.indexOf("\\") < 0) {
      return str;
    }
    return str.replace(UNESCAPE_MD_RE, "$1");
  }
  function unescapeAll(str) {
    if (str.indexOf("\\") < 0 && str.indexOf("&") < 0) {
      return str;
    }
    return str.replace(UNESCAPE_ALL_RE, function(match2, escaped, entity2) {
      if (escaped) {
        return escaped;
      }
      return replaceEntityPattern(match2, entity2);
    });
  }
  var HTML_ESCAPE_TEST_RE = /[&<>"]/;
  var HTML_ESCAPE_REPLACE_RE = /[&<>"]/g;
  var HTML_REPLACEMENTS = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  };
  function replaceUnsafeChar(ch) {
    return HTML_REPLACEMENTS[ch];
  }
  function escapeHtml(str) {
    if (HTML_ESCAPE_TEST_RE.test(str)) {
      return str.replace(HTML_ESCAPE_REPLACE_RE, replaceUnsafeChar);
    }
    return str;
  }
  var REGEXP_ESCAPE_RE = /[.?*+^$[\]\\(){}|-]/g;
  function escapeRE(str) {
    return str.replace(REGEXP_ESCAPE_RE, "\\$&");
  }
  function isSpace(code2) {
    switch (code2) {
      case 9:
      case 32:
        return true;
    }
    return false;
  }
  function isWhiteSpace(code2) {
    if (code2 >= 8192 && code2 <= 8202) {
      return true;
    }
    switch (code2) {
      case 9:
      // \t
      case 10:
      // \n
      case 11:
      // \v
      case 12:
      // \f
      case 13:
      // \r
      case 32:
      case 160:
      case 5760:
      case 8239:
      case 8287:
      case 12288:
        return true;
    }
    return false;
  }
  function isPunctChar(ch) {
    return regex_default4.test(ch) || regex_default5.test(ch);
  }
  function isPunctCharCode(code2) {
    return isPunctChar(fromCodePoint2(code2));
  }
  function isMdAsciiPunct(ch) {
    switch (ch) {
      case 33:
      case 34:
      case 35:
      case 36:
      case 37:
      case 38:
      case 39:
      case 40:
      case 41:
      case 42:
      case 43:
      case 44:
      case 45:
      case 46:
      case 47:
      case 58:
      case 59:
      case 60:
      case 61:
      case 62:
      case 63:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 124:
      case 125:
      case 126:
        return true;
      default:
        return false;
    }
  }
  function normalizeReference(str) {
    str = str.trim().replace(/\s+/g, " ");
    if ("\u1E9E".toLowerCase() === "\u1E7E") {
      str = str.replace(/ẞ/g, "\xDF");
    }
    return str.toLowerCase().toUpperCase();
  }
  function isAsciiTrimmable(c) {
    return c === 32 || c === 9 || c === 10 || c === 13;
  }
  function asciiTrim(str) {
    let start = 0;
    for (; start < str.length; start++) {
      if (!isAsciiTrimmable(str.charCodeAt(start))) {
        break;
      }
    }
    let end = str.length - 1;
    for (; end >= start; end--) {
      if (!isAsciiTrimmable(str.charCodeAt(end))) {
        break;
      }
    }
    return str.slice(start, end + 1);
  }
  var lib = { mdurl: mdurl_exports, ucmicro: uc_exports };

  // node_modules/markdown-it/lib/helpers/index.mjs
  var helpers_exports = {};
  __export(helpers_exports, {
    parseLinkDestination: () => parseLinkDestination,
    parseLinkLabel: () => parseLinkLabel,
    parseLinkTitle: () => parseLinkTitle
  });

  // node_modules/markdown-it/lib/helpers/parse_link_label.mjs
  function parseLinkLabel(state, start, disableNested) {
    let level, found, marker, prevPos;
    const max = state.posMax;
    const oldPos = state.pos;
    state.pos = start + 1;
    level = 1;
    while (state.pos < max) {
      marker = state.src.charCodeAt(state.pos);
      if (marker === 93) {
        level--;
        if (level === 0) {
          found = true;
          break;
        }
      }
      prevPos = state.pos;
      state.md.inline.skipToken(state);
      if (marker === 91) {
        if (prevPos === state.pos - 1) {
          level++;
        } else if (disableNested) {
          state.pos = oldPos;
          return -1;
        }
      }
    }
    let labelEnd = -1;
    if (found) {
      labelEnd = state.pos;
    }
    state.pos = oldPos;
    return labelEnd;
  }

  // node_modules/markdown-it/lib/helpers/parse_link_destination.mjs
  function parseLinkDestination(str, start, max) {
    let code2;
    let pos = start;
    const result = {
      ok: false,
      pos: 0,
      str: ""
    };
    if (str.charCodeAt(pos) === 60) {
      pos++;
      while (pos < max) {
        code2 = str.charCodeAt(pos);
        if (code2 === 10) {
          return result;
        }
        if (code2 === 60) {
          return result;
        }
        if (code2 === 62) {
          result.pos = pos + 1;
          result.str = unescapeAll(str.slice(start + 1, pos));
          result.ok = true;
          return result;
        }
        if (code2 === 92 && pos + 1 < max) {
          pos += 2;
          continue;
        }
        pos++;
      }
      return result;
    }
    let level = 0;
    while (pos < max) {
      code2 = str.charCodeAt(pos);
      if (code2 === 32) {
        break;
      }
      if (code2 < 32 || code2 === 127) {
        break;
      }
      if (code2 === 92 && pos + 1 < max) {
        if (str.charCodeAt(pos + 1) === 32) {
          pos++;
          continue;
        }
        pos += 2;
        continue;
      }
      if (code2 === 40) {
        level++;
        if (level > 32) {
          return result;
        }
      }
      if (code2 === 41) {
        if (level === 0) {
          break;
        }
        level--;
      }
      pos++;
    }
    if (start === pos) {
      return result;
    }
    if (level !== 0) {
      return result;
    }
    result.str = unescapeAll(str.slice(start, pos));
    result.pos = pos;
    result.ok = true;
    return result;
  }

  // node_modules/markdown-it/lib/helpers/parse_link_title.mjs
  function parseLinkTitle(str, start, max, prev_state) {
    let code2;
    let pos = start;
    const state = {
      // if `true`, this is a valid link title
      ok: false,
      // if `true`, this link can be continued on the next line
      can_continue: false,
      // if `ok`, it's the position of the first character after the closing marker
      pos: 0,
      // if `ok`, it's the unescaped title
      str: "",
      // expected closing marker character code
      marker: 0
    };
    if (prev_state) {
      state.str = prev_state.str;
      state.marker = prev_state.marker;
    } else {
      if (pos >= max) {
        return state;
      }
      let marker = str.charCodeAt(pos);
      if (marker !== 34 && marker !== 39 && marker !== 40) {
        return state;
      }
      start++;
      pos++;
      if (marker === 40) {
        marker = 41;
      }
      state.marker = marker;
    }
    while (pos < max) {
      code2 = str.charCodeAt(pos);
      if (code2 === state.marker) {
        state.pos = pos + 1;
        state.str += unescapeAll(str.slice(start, pos));
        state.ok = true;
        return state;
      } else if (code2 === 40 && state.marker === 41) {
        return state;
      } else if (code2 === 92 && pos + 1 < max) {
        pos++;
      }
      pos++;
    }
    state.can_continue = true;
    state.str += unescapeAll(str.slice(start, pos));
    return state;
  }

  // node_modules/markdown-it/lib/renderer.mjs
  var default_rules = {};
  default_rules.code_inline = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    return "<code" + slf.renderAttrs(token) + ">" + escapeHtml(token.content) + "</code>";
  };
  default_rules.code_block = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    return "<pre" + slf.renderAttrs(token) + "><code>" + escapeHtml(tokens[idx].content) + "</code></pre>\n";
  };
  default_rules.fence = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    const info = token.info ? unescapeAll(token.info).trim() : "";
    let langName = "";
    let langAttrs = "";
    if (info) {
      const arr = info.split(/(\s+)/g);
      langName = arr[0];
      langAttrs = arr.slice(2).join("");
    }
    let highlighted;
    if (options.highlight) {
      highlighted = options.highlight(token.content, langName, langAttrs) || escapeHtml(token.content);
    } else {
      highlighted = escapeHtml(token.content);
    }
    if (highlighted.indexOf("<pre") === 0) {
      return highlighted + "\n";
    }
    if (info) {
      const i = token.attrIndex("class");
      const tmpAttrs = token.attrs ? token.attrs.slice() : [];
      if (i < 0) {
        tmpAttrs.push(["class", options.langPrefix + langName]);
      } else {
        tmpAttrs[i] = tmpAttrs[i].slice();
        tmpAttrs[i][1] += " " + options.langPrefix + langName;
      }
      const tmpToken = {
        attrs: tmpAttrs
      };
      return `<pre><code${slf.renderAttrs(tmpToken)}>${highlighted}</code></pre>
`;
    }
    return `<pre><code${slf.renderAttrs(token)}>${highlighted}</code></pre>
`;
  };
  default_rules.image = function(tokens, idx, options, env, slf) {
    const token = tokens[idx];
    token.attrs[token.attrIndex("alt")][1] = slf.renderInlineAsText(token.children, options, env);
    return slf.renderToken(tokens, idx, options);
  };
  default_rules.hardbreak = function(tokens, idx, options) {
    return options.xhtmlOut ? "<br />\n" : "<br>\n";
  };
  default_rules.softbreak = function(tokens, idx, options) {
    return options.breaks ? options.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
  };
  default_rules.text = function(tokens, idx) {
    return escapeHtml(tokens[idx].content);
  };
  default_rules.html_block = function(tokens, idx) {
    return tokens[idx].content;
  };
  default_rules.html_inline = function(tokens, idx) {
    return tokens[idx].content;
  };
  function Renderer() {
    this.rules = assign({}, default_rules);
  }
  Renderer.prototype.renderAttrs = function renderAttrs(token) {
    let i, l, result;
    if (!token.attrs) {
      return "";
    }
    result = "";
    for (i = 0, l = token.attrs.length; i < l; i++) {
      result += " " + escapeHtml(token.attrs[i][0]) + '="' + escapeHtml(token.attrs[i][1]) + '"';
    }
    return result;
  };
  Renderer.prototype.renderToken = function renderToken(tokens, idx, options) {
    const token = tokens[idx];
    let result = "";
    if (token.hidden) {
      return "";
    }
    if (token.block && token.nesting !== -1 && idx && tokens[idx - 1].hidden) {
      result += "\n";
    }
    result += (token.nesting === -1 ? "</" : "<") + token.tag;
    result += this.renderAttrs(token);
    if (token.nesting === 0 && options.xhtmlOut) {
      result += " /";
    }
    let needLf = false;
    if (token.block) {
      needLf = true;
      if (token.nesting === 1) {
        if (idx + 1 < tokens.length) {
          const nextToken = tokens[idx + 1];
          if (nextToken.type === "inline" || nextToken.hidden) {
            needLf = false;
          } else if (nextToken.nesting === -1 && nextToken.tag === token.tag) {
            needLf = false;
          }
        }
      }
    }
    result += needLf ? ">\n" : ">";
    return result;
  };
  Renderer.prototype.renderInline = function(tokens, options, env) {
    let result = "";
    const rules = this.rules;
    for (let i = 0, len = tokens.length; i < len; i++) {
      const type = tokens[i].type;
      if (typeof rules[type] !== "undefined") {
        result += rules[type](tokens, i, options, env, this);
      } else {
        result += this.renderToken(tokens, i, options);
      }
    }
    return result;
  };
  Renderer.prototype.renderInlineAsText = function(tokens, options, env) {
    let result = "";
    for (let i = 0, len = tokens.length; i < len; i++) {
      switch (tokens[i].type) {
        case "text":
          result += tokens[i].content;
          break;
        case "image":
          result += this.renderInlineAsText(tokens[i].children, options, env);
          break;
        case "html_inline":
        case "html_block":
          result += tokens[i].content;
          break;
        case "softbreak":
        case "hardbreak":
          result += "\n";
          break;
        default:
      }
    }
    return result;
  };
  Renderer.prototype.render = function(tokens, options, env) {
    let result = "";
    const rules = this.rules;
    for (let i = 0, len = tokens.length; i < len; i++) {
      const type = tokens[i].type;
      if (type === "inline") {
        result += this.renderInline(tokens[i].children, options, env);
      } else if (typeof rules[type] !== "undefined") {
        result += rules[type](tokens, i, options, env, this);
      } else {
        result += this.renderToken(tokens, i, options, env);
      }
    }
    return result;
  };
  var renderer_default = Renderer;

  // node_modules/markdown-it/lib/ruler.mjs
  function Ruler() {
    this.__rules__ = [];
    this.__cache__ = null;
  }
  Ruler.prototype.__find__ = function(name) {
    for (let i = 0; i < this.__rules__.length; i++) {
      if (this.__rules__[i].name === name) {
        return i;
      }
    }
    return -1;
  };
  Ruler.prototype.__compile__ = function() {
    const self2 = this;
    const chains = [""];
    self2.__rules__.forEach(function(rule) {
      if (!rule.enabled) {
        return;
      }
      rule.alt.forEach(function(altName) {
        if (chains.indexOf(altName) < 0) {
          chains.push(altName);
        }
      });
    });
    self2.__cache__ = {};
    chains.forEach(function(chain) {
      self2.__cache__[chain] = [];
      self2.__rules__.forEach(function(rule) {
        if (!rule.enabled) {
          return;
        }
        if (chain && rule.alt.indexOf(chain) < 0) {
          return;
        }
        self2.__cache__[chain].push(rule.fn);
      });
    });
  };
  Ruler.prototype.at = function(name, fn, options) {
    const index = this.__find__(name);
    const opt = options || {};
    if (index === -1) {
      throw new Error("Parser rule not found: " + name);
    }
    this.__rules__[index].fn = fn;
    this.__rules__[index].alt = opt.alt || [];
    this.__cache__ = null;
  };
  Ruler.prototype.before = function(beforeName, ruleName, fn, options) {
    const index = this.__find__(beforeName);
    const opt = options || {};
    if (index === -1) {
      throw new Error("Parser rule not found: " + beforeName);
    }
    this.__rules__.splice(index, 0, {
      name: ruleName,
      enabled: true,
      fn,
      alt: opt.alt || []
    });
    this.__cache__ = null;
  };
  Ruler.prototype.after = function(afterName, ruleName, fn, options) {
    const index = this.__find__(afterName);
    const opt = options || {};
    if (index === -1) {
      throw new Error("Parser rule not found: " + afterName);
    }
    this.__rules__.splice(index + 1, 0, {
      name: ruleName,
      enabled: true,
      fn,
      alt: opt.alt || []
    });
    this.__cache__ = null;
  };
  Ruler.prototype.push = function(ruleName, fn, options) {
    const opt = options || {};
    this.__rules__.push({
      name: ruleName,
      enabled: true,
      fn,
      alt: opt.alt || []
    });
    this.__cache__ = null;
  };
  Ruler.prototype.enable = function(list2, ignoreInvalid) {
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    const result = [];
    list2.forEach(function(name) {
      const idx = this.__find__(name);
      if (idx < 0) {
        if (ignoreInvalid) {
          return;
        }
        throw new Error("Rules manager: invalid rule name " + name);
      }
      this.__rules__[idx].enabled = true;
      result.push(name);
    }, this);
    this.__cache__ = null;
    return result;
  };
  Ruler.prototype.enableOnly = function(list2, ignoreInvalid) {
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    this.__rules__.forEach(function(rule) {
      rule.enabled = false;
    });
    this.enable(list2, ignoreInvalid);
  };
  Ruler.prototype.disable = function(list2, ignoreInvalid) {
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    const result = [];
    list2.forEach(function(name) {
      const idx = this.__find__(name);
      if (idx < 0) {
        if (ignoreInvalid) {
          return;
        }
        throw new Error("Rules manager: invalid rule name " + name);
      }
      this.__rules__[idx].enabled = false;
      result.push(name);
    }, this);
    this.__cache__ = null;
    return result;
  };
  Ruler.prototype.getRules = function(chainName) {
    if (this.__cache__ === null) {
      this.__compile__();
    }
    return this.__cache__[chainName] || [];
  };
  var ruler_default = Ruler;

  // node_modules/markdown-it/lib/token.mjs
  function Token(type, tag, nesting) {
    this.type = type;
    this.tag = tag;
    this.attrs = null;
    this.map = null;
    this.nesting = nesting;
    this.level = 0;
    this.children = null;
    this.content = "";
    this.markup = "";
    this.info = "";
    this.meta = null;
    this.block = false;
    this.hidden = false;
  }
  Token.prototype.attrIndex = function attrIndex(name) {
    if (!this.attrs) {
      return -1;
    }
    const attrs = this.attrs;
    for (let i = 0, len = attrs.length; i < len; i++) {
      if (attrs[i][0] === name) {
        return i;
      }
    }
    return -1;
  };
  Token.prototype.attrPush = function attrPush(attrData) {
    if (this.attrs) {
      this.attrs.push(attrData);
    } else {
      this.attrs = [attrData];
    }
  };
  Token.prototype.attrSet = function attrSet(name, value) {
    const idx = this.attrIndex(name);
    const attrData = [name, value];
    if (idx < 0) {
      this.attrPush(attrData);
    } else {
      this.attrs[idx] = attrData;
    }
  };
  Token.prototype.attrGet = function attrGet(name) {
    const idx = this.attrIndex(name);
    let value = null;
    if (idx >= 0) {
      value = this.attrs[idx][1];
    }
    return value;
  };
  Token.prototype.attrJoin = function attrJoin(name, value) {
    const idx = this.attrIndex(name);
    if (idx < 0) {
      this.attrPush([name, value]);
    } else {
      this.attrs[idx][1] = this.attrs[idx][1] + " " + value;
    }
  };
  var token_default = Token;

  // node_modules/markdown-it/lib/rules_core/state_core.mjs
  function StateCore(src, md2, env) {
    this.src = src;
    this.env = env;
    this.tokens = [];
    this.inlineMode = false;
    this.md = md2;
  }
  StateCore.prototype.Token = token_default;
  var state_core_default = StateCore;

  // node_modules/markdown-it/lib/rules_core/normalize.mjs
  var NEWLINES_RE = /\r\n?|\n/g;
  var NULL_RE = /\0/g;
  function normalize(state) {
    let str;
    str = state.src.replace(NEWLINES_RE, "\n");
    str = str.replace(NULL_RE, "\uFFFD");
    state.src = str;
  }

  // node_modules/markdown-it/lib/rules_core/block.mjs
  function block(state) {
    let token;
    if (state.inlineMode) {
      token = new state.Token("inline", "", 0);
      token.content = state.src;
      token.map = [0, 1];
      token.children = [];
      state.tokens.push(token);
    } else {
      state.md.block.parse(state.src, state.md, state.env, state.tokens);
    }
  }

  // node_modules/markdown-it/lib/rules_core/inline.mjs
  function inline(state) {
    const tokens = state.tokens;
    for (let i = 0, l = tokens.length; i < l; i++) {
      const tok = tokens[i];
      if (tok.type === "inline") {
        state.md.inline.parse(tok.content, state.md, state.env, tok.children);
      }
    }
  }

  // node_modules/markdown-it/lib/rules_core/linkify.mjs
  function isLinkOpen(str) {
    return /^<a[>\s]/i.test(str);
  }
  function isLinkClose(str) {
    return /^<\/a\s*>/i.test(str);
  }
  function linkify(state) {
    const blockTokens = state.tokens;
    if (!state.md.options.linkify) {
      return;
    }
    for (let j = 0, l = blockTokens.length; j < l; j++) {
      if (blockTokens[j].type !== "inline" || !state.md.linkify.pretest(blockTokens[j].content)) {
        continue;
      }
      const tokens = blockTokens[j].children;
      const replacements = [];
      let htmlLinkLevel = 0;
      for (let i = tokens.length - 1; i >= 0; i--) {
        const currentToken = tokens[i];
        if (currentToken.type === "link_close") {
          i--;
          while (tokens[i].level !== currentToken.level && tokens[i].type !== "link_open") {
            i--;
          }
          continue;
        }
        if (currentToken.type === "html_inline") {
          if (isLinkOpen(currentToken.content) && htmlLinkLevel > 0) {
            htmlLinkLevel--;
          }
          if (isLinkClose(currentToken.content)) {
            htmlLinkLevel++;
          }
        }
        if (htmlLinkLevel > 0) {
          continue;
        }
        if (currentToken.type === "text" && state.md.linkify.test(currentToken.content)) {
          const text2 = currentToken.content;
          let links = state.md.linkify.match(text2);
          const nodes = [];
          let level = currentToken.level;
          let lastPos = 0;
          if (links.length > 0 && links[0].index === 0 && i > 0 && tokens[i - 1].type === "text_special") {
            links = links.slice(1);
          }
          for (let ln = 0; ln < links.length; ln++) {
            const url = links[ln].url;
            const fullUrl = state.md.normalizeLink(url);
            if (!state.md.validateLink(fullUrl)) {
              continue;
            }
            let urlText = links[ln].text;
            if (!links[ln].schema) {
              urlText = state.md.normalizeLinkText("http://" + urlText).replace(/^http:\/\//, "");
            } else if (links[ln].schema === "mailto:" && !/^mailto:/i.test(urlText)) {
              urlText = state.md.normalizeLinkText("mailto:" + urlText).replace(/^mailto:/, "");
            } else {
              urlText = state.md.normalizeLinkText(urlText);
            }
            const pos = links[ln].index;
            if (pos > lastPos) {
              const token = new state.Token("text", "", 0);
              token.content = text2.slice(lastPos, pos);
              token.level = level;
              nodes.push(token);
            }
            const token_o = new state.Token("link_open", "a", 1);
            token_o.attrs = [["href", fullUrl]];
            token_o.level = level++;
            token_o.markup = "linkify";
            token_o.info = "auto";
            nodes.push(token_o);
            const token_t = new state.Token("text", "", 0);
            token_t.content = urlText;
            token_t.level = level;
            nodes.push(token_t);
            const token_c = new state.Token("link_close", "a", -1);
            token_c.level = --level;
            token_c.markup = "linkify";
            token_c.info = "auto";
            nodes.push(token_c);
            lastPos = links[ln].lastIndex;
          }
          if (lastPos < text2.length) {
            const token = new state.Token("text", "", 0);
            token.content = text2.slice(lastPos);
            token.level = level;
            nodes.push(token);
          }
          replacements.push({ index: i, nodes });
        }
      }
      if (replacements.length > 0) {
        let newTokensLength = tokens.length;
        for (const replacement of replacements) {
          newTokensLength += replacement.nodes.length - 1;
        }
        const newTokens = new Array(newTokensLength);
        let replacementIndex = 0;
        let newTokenIndex = 0;
        replacements.reverse();
        for (let i = 0; i < tokens.length; i++) {
          const replacement = replacements[replacementIndex];
          if (replacement?.index === i) {
            for (const node of replacement.nodes) {
              newTokens[newTokenIndex++] = node;
            }
            replacementIndex++;
          } else {
            newTokens[newTokenIndex++] = tokens[i];
          }
        }
        blockTokens[j].children = newTokens;
      }
    }
  }

  // node_modules/markdown-it/lib/rules_core/replacements.mjs
  var RARE_RE = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/;
  var SCOPED_ABBR_TEST_RE = /\((c|tm|r)\)/i;
  var SCOPED_ABBR_RE = /\((c|tm|r)\)/ig;
  var SCOPED_ABBR = {
    c: "\xA9",
    r: "\xAE",
    tm: "\u2122"
  };
  function replaceFn(match2, name) {
    return SCOPED_ABBR[name.toLowerCase()];
  }
  function replace_scoped(inlineTokens) {
    let inside_autolink = 0;
    for (let i = inlineTokens.length - 1; i >= 0; i--) {
      const token = inlineTokens[i];
      if (token.type === "text" && !inside_autolink) {
        token.content = token.content.replace(SCOPED_ABBR_RE, replaceFn);
      }
      if (token.type === "link_open" && token.info === "auto") {
        inside_autolink--;
      }
      if (token.type === "link_close" && token.info === "auto") {
        inside_autolink++;
      }
    }
  }
  function replace_rare(inlineTokens) {
    let inside_autolink = 0;
    for (let i = inlineTokens.length - 1; i >= 0; i--) {
      const token = inlineTokens[i];
      if (token.type === "text" && !inside_autolink) {
        if (RARE_RE.test(token.content)) {
          token.content = token.content.replace(/\+-/g, "\xB1").replace(/\.{2,}/g, "\u2026").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/mg, "$1\u2014").replace(/(^|\s)--(?=\s|$)/mg, "$1\u2013").replace(/(^|[^-\s])--(?=[^-\s]|$)/mg, "$1\u2013");
        }
      }
      if (token.type === "link_open" && token.info === "auto") {
        inside_autolink--;
      }
      if (token.type === "link_close" && token.info === "auto") {
        inside_autolink++;
      }
    }
  }
  function replace(state) {
    let blkIdx;
    if (!state.md.options.typographer) {
      return;
    }
    for (blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
      if (state.tokens[blkIdx].type !== "inline") {
        continue;
      }
      if (SCOPED_ABBR_TEST_RE.test(state.tokens[blkIdx].content)) {
        replace_scoped(state.tokens[blkIdx].children);
      }
      if (RARE_RE.test(state.tokens[blkIdx].content)) {
        replace_rare(state.tokens[blkIdx].children);
      }
    }
  }

  // node_modules/markdown-it/lib/rules_core/smartquotes.mjs
  var QUOTE_TEST_RE = /['"]/;
  var QUOTE_RE = /['"]/g;
  var APOSTROPHE = "\u2019";
  var MAX_OPENERS = 1e3;
  function truncateStack(stack, heads, length) {
    while (stack.length > length) {
      const item = stack.pop();
      if (item.isSingleQuote) {
        heads.single = item.prevSameQuoteIdx;
      } else {
        heads.double = item.prevSameQuoteIdx;
      }
    }
  }
  function addReplacement(replacements, tokenIdx, pos, ch) {
    if (!replacements[tokenIdx]) {
      replacements[tokenIdx] = [];
    }
    replacements[tokenIdx].push({ pos, ch });
  }
  function applyReplacements(str, replacements) {
    let result = "";
    let lastPos = 0;
    replacements.sort((a, b2) => a.pos - b2.pos);
    for (let i = 0; i < replacements.length; i++) {
      const replacement = replacements[i];
      result += str.slice(lastPos, replacement.pos) + replacement.ch;
      lastPos = replacement.pos + 1;
    }
    return result + str.slice(lastPos);
  }
  function process_inlines(tokens, state) {
    let j;
    const stack = [];
    const heads = { single: -1, double: -1 };
    const replacements = {};
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      const thisLevel = tokens[i].level;
      for (j = stack.length - 1; j >= 0; j--) {
        if (stack[j].level <= thisLevel) {
          break;
        }
      }
      truncateStack(stack, heads, j + 1);
      if (token.type !== "text") {
        continue;
      }
      const text2 = token.content;
      let pos = 0;
      const max = text2.length;
      OUTER:
        while (pos < max) {
          QUOTE_RE.lastIndex = pos;
          const t = QUOTE_RE.exec(text2);
          if (!t) {
            break;
          }
          let canOpen = true;
          let canClose = true;
          pos = t.index + 1;
          const isSingle = t[0] === "'";
          let lastChar = 32;
          if (t.index - 1 >= 0) {
            lastChar = text2.charCodeAt(t.index - 1);
          } else {
            for (j = i - 1; j >= 0; j--) {
              if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
              if (!tokens[j].content) continue;
              lastChar = tokens[j].content.charCodeAt(tokens[j].content.length - 1);
              break;
            }
          }
          let nextChar = 32;
          if (pos < max) {
            nextChar = text2.charCodeAt(pos);
          } else {
            for (j = i + 1; j < tokens.length; j++) {
              if (tokens[j].type === "softbreak" || tokens[j].type === "hardbreak") break;
              if (!tokens[j].content) continue;
              nextChar = tokens[j].content.charCodeAt(0);
              break;
            }
          }
          const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctCharCode(lastChar);
          const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctCharCode(nextChar);
          const isLastWhiteSpace = isWhiteSpace(lastChar);
          const isNextWhiteSpace = isWhiteSpace(nextChar);
          if (isNextWhiteSpace) {
            canOpen = false;
          } else if (isNextPunctChar) {
            if (!(isLastWhiteSpace || isLastPunctChar)) {
              canOpen = false;
            }
          }
          if (isLastWhiteSpace) {
            canClose = false;
          } else if (isLastPunctChar) {
            if (!(isNextWhiteSpace || isNextPunctChar)) {
              canClose = false;
            }
          }
          if (nextChar === 34 && t[0] === '"') {
            if (lastChar >= 48 && lastChar <= 57) {
              canClose = canOpen = false;
            }
          }
          if (canOpen && canClose) {
            canOpen = isLastPunctChar;
            canClose = isNextPunctChar;
          }
          if (!canOpen && !canClose) {
            if (isSingle) {
              addReplacement(replacements, i, t.index, APOSTROPHE);
            }
            continue;
          }
          if (canClose) {
            j = isSingle ? heads.single : heads.double;
            if (j >= 0 && stack[j].level === thisLevel) {
              const item = stack[j];
              let openQuote;
              let closeQuote;
              if (isSingle) {
                openQuote = state.md.options.quotes[2];
                closeQuote = state.md.options.quotes[3];
              } else {
                openQuote = state.md.options.quotes[0];
                closeQuote = state.md.options.quotes[1];
              }
              addReplacement(replacements, i, t.index, closeQuote);
              addReplacement(replacements, item.tokenIdx, item.contentPos, openQuote);
              truncateStack(stack, heads, j);
              continue OUTER;
            }
          }
          if (canOpen) {
            if (stack.length >= MAX_OPENERS) {
              return;
            }
            stack.push({
              tokenIdx: i,
              contentPos: t.index,
              isSingleQuote: isSingle,
              level: thisLevel,
              // stack index of the previous opener of the same quote type, -1 if none
              prevSameQuoteIdx: isSingle ? heads.single : heads.double
            });
            if (isSingle) {
              heads.single = stack.length - 1;
            } else {
              heads.double = stack.length - 1;
            }
          } else if (canClose && isSingle) {
            addReplacement(replacements, i, t.index, APOSTROPHE);
          }
        }
    }
    Object.keys(replacements).forEach(function(tokenIdx) {
      tokens[tokenIdx].content = applyReplacements(tokens[tokenIdx].content, replacements[tokenIdx]);
    });
  }
  function smartquotes(state) {
    if (!state.md.options.typographer) {
      return;
    }
    for (let blkIdx = state.tokens.length - 1; blkIdx >= 0; blkIdx--) {
      if (state.tokens[blkIdx].type !== "inline" || !QUOTE_TEST_RE.test(state.tokens[blkIdx].content)) {
        continue;
      }
      process_inlines(state.tokens[blkIdx].children, state);
    }
  }

  // node_modules/markdown-it/lib/rules_core/text_join.mjs
  function text_join(state) {
    let curr, last;
    const blockTokens = state.tokens;
    const l = blockTokens.length;
    for (let j = 0; j < l; j++) {
      if (blockTokens[j].type !== "inline") continue;
      const tokens = blockTokens[j].children;
      const max = tokens.length;
      for (curr = 0; curr < max; curr++) {
        if (tokens[curr].type === "text_special") {
          tokens[curr].type = "text";
        }
      }
      for (curr = last = 0; curr < max; curr++) {
        if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text") {
          tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
        } else {
          if (curr !== last) {
            tokens[last] = tokens[curr];
          }
          last++;
        }
      }
      if (curr !== last) {
        tokens.length = last;
      }
    }
  }

  // node_modules/markdown-it/lib/parser_core.mjs
  var _rules = [
    ["normalize", normalize],
    ["block", block],
    ["inline", inline],
    ["linkify", linkify],
    ["replacements", replace],
    ["smartquotes", smartquotes],
    // `text_join` finds `text_special` tokens (for escape sequences)
    // and joins them with the rest of the text
    ["text_join", text_join]
  ];
  function Core() {
    this.ruler = new ruler_default();
    for (let i = 0; i < _rules.length; i++) {
      this.ruler.push(_rules[i][0], _rules[i][1]);
    }
  }
  Core.prototype.process = function(state) {
    const rules = this.ruler.getRules("");
    for (let i = 0, l = rules.length; i < l; i++) {
      rules[i](state);
    }
  };
  Core.prototype.State = state_core_default;
  var parser_core_default = Core;

  // node_modules/markdown-it/lib/rules_block/state_block.mjs
  function StateBlock(src, md2, env, tokens) {
    this.src = src;
    this.md = md2;
    this.env = env;
    this.tokens = tokens;
    this.bMarks = [];
    this.eMarks = [];
    this.tShift = [];
    this.sCount = [];
    this.bsCount = [];
    this.blkIndent = 0;
    this.line = 0;
    this.lineMax = 0;
    this.tight = false;
    this.ddIndent = -1;
    this.listIndent = -1;
    this.parentType = "root";
    this.level = 0;
    const s = this.src;
    for (let start = 0, pos = 0, indent = 0, offset = 0, len = s.length, indent_found = false; pos < len; pos++) {
      const ch = s.charCodeAt(pos);
      if (!indent_found) {
        if (isSpace(ch)) {
          indent++;
          if (ch === 9) {
            offset += 4 - offset % 4;
          } else {
            offset++;
          }
          continue;
        } else {
          indent_found = true;
        }
      }
      if (ch === 10 || pos === len - 1) {
        if (ch !== 10) {
          pos++;
        }
        this.bMarks.push(start);
        this.eMarks.push(pos);
        this.tShift.push(indent);
        this.sCount.push(offset);
        this.bsCount.push(0);
        indent_found = false;
        indent = 0;
        offset = 0;
        start = pos + 1;
      }
    }
    this.bMarks.push(s.length);
    this.eMarks.push(s.length);
    this.tShift.push(0);
    this.sCount.push(0);
    this.bsCount.push(0);
    this.lineMax = this.bMarks.length - 1;
  }
  StateBlock.prototype.push = function(type, tag, nesting) {
    const token = new token_default(type, tag, nesting);
    token.block = true;
    if (nesting < 0) this.level--;
    token.level = this.level;
    if (nesting > 0) this.level++;
    this.tokens.push(token);
    return token;
  };
  StateBlock.prototype.isEmpty = function isEmpty(line) {
    return this.bMarks[line] + this.tShift[line] >= this.eMarks[line];
  };
  StateBlock.prototype.skipEmptyLines = function skipEmptyLines(from) {
    for (let max = this.lineMax; from < max; from++) {
      if (this.bMarks[from] + this.tShift[from] < this.eMarks[from]) {
        break;
      }
    }
    return from;
  };
  StateBlock.prototype.skipSpaces = function skipSpaces(pos) {
    for (let max = this.src.length; pos < max; pos++) {
      const ch = this.src.charCodeAt(pos);
      if (!isSpace(ch)) {
        break;
      }
    }
    return pos;
  };
  StateBlock.prototype.skipSpacesBack = function skipSpacesBack(pos, min) {
    if (pos <= min) {
      return pos;
    }
    while (pos > min) {
      if (!isSpace(this.src.charCodeAt(--pos))) {
        return pos + 1;
      }
    }
    return pos;
  };
  StateBlock.prototype.skipChars = function skipChars(pos, code2) {
    for (let max = this.src.length; pos < max; pos++) {
      if (this.src.charCodeAt(pos) !== code2) {
        break;
      }
    }
    return pos;
  };
  StateBlock.prototype.skipCharsBack = function skipCharsBack(pos, code2, min) {
    if (pos <= min) {
      return pos;
    }
    while (pos > min) {
      if (code2 !== this.src.charCodeAt(--pos)) {
        return pos + 1;
      }
    }
    return pos;
  };
  StateBlock.prototype.getLines = function getLines(begin, end, indent, keepLastLF) {
    if (begin >= end) {
      return "";
    }
    const queue = new Array(end - begin);
    for (let i = 0, line = begin; line < end; line++, i++) {
      let lineIndent = 0;
      const lineStart = this.bMarks[line];
      let first = lineStart;
      let last;
      if (line + 1 < end || keepLastLF) {
        last = this.eMarks[line] + 1;
      } else {
        last = this.eMarks[line];
      }
      while (first < last && lineIndent < indent) {
        const ch = this.src.charCodeAt(first);
        if (isSpace(ch)) {
          if (ch === 9) {
            lineIndent += 4 - (lineIndent + this.bsCount[line]) % 4;
          } else {
            lineIndent++;
          }
        } else if (first - lineStart < this.tShift[line]) {
          lineIndent++;
        } else {
          break;
        }
        first++;
      }
      if (lineIndent > indent) {
        queue[i] = new Array(lineIndent - indent + 1).join(" ") + this.src.slice(first, last);
      } else {
        queue[i] = this.src.slice(first, last);
      }
    }
    return queue.join("");
  };
  StateBlock.prototype.Token = token_default;
  var state_block_default = StateBlock;

  // node_modules/markdown-it/lib/rules_block/table.mjs
  var MAX_AUTOCOMPLETED_CELLS = 65536;
  function getLine(state, line) {
    const pos = state.bMarks[line] + state.tShift[line];
    const max = state.eMarks[line];
    return state.src.slice(pos, max);
  }
  function escapedSplit(str) {
    const result = [];
    const max = str.length;
    let pos = 0;
    let ch = str.charCodeAt(pos);
    let isEscaped = false;
    let lastPos = 0;
    let current = "";
    while (pos < max) {
      if (ch === 124) {
        if (!isEscaped) {
          result.push(current + str.substring(lastPos, pos));
          current = "";
          lastPos = pos + 1;
        } else {
          current += str.substring(lastPos, pos - 1);
          lastPos = pos;
        }
      }
      isEscaped = ch === 92;
      pos++;
      ch = str.charCodeAt(pos);
    }
    result.push(current + str.substring(lastPos));
    return result;
  }
  function table(state, startLine, endLine, silent) {
    if (startLine + 2 > endLine) {
      return false;
    }
    let nextLine = startLine + 1;
    if (state.sCount[nextLine] < state.blkIndent) {
      return false;
    }
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      return false;
    }
    let pos = state.bMarks[nextLine] + state.tShift[nextLine];
    if (pos >= state.eMarks[nextLine]) {
      return false;
    }
    const firstCh = state.src.charCodeAt(pos++);
    if (firstCh !== 124 && firstCh !== 45 && firstCh !== 58) {
      return false;
    }
    if (pos >= state.eMarks[nextLine]) {
      return false;
    }
    const secondCh = state.src.charCodeAt(pos++);
    if (secondCh !== 124 && secondCh !== 45 && secondCh !== 58 && !isSpace(secondCh)) {
      return false;
    }
    if (firstCh === 45 && isSpace(secondCh)) {
      return false;
    }
    while (pos < state.eMarks[nextLine]) {
      const ch = state.src.charCodeAt(pos);
      if (ch !== 124 && ch !== 45 && ch !== 58 && !isSpace(ch)) {
        return false;
      }
      pos++;
    }
    let lineText = getLine(state, startLine + 1);
    let columns = lineText.split("|");
    const aligns = [];
    for (let i = 0; i < columns.length; i++) {
      const t = columns[i].trim();
      if (!t) {
        if (i === 0 || i === columns.length - 1) {
          continue;
        } else {
          return false;
        }
      }
      if (!/^:?-+:?$/.test(t)) {
        return false;
      }
      if (t.charCodeAt(t.length - 1) === 58) {
        aligns.push(t.charCodeAt(0) === 58 ? "center" : "right");
      } else if (t.charCodeAt(0) === 58) {
        aligns.push("left");
      } else {
        aligns.push("");
      }
    }
    lineText = getLine(state, startLine).trim();
    if (lineText.indexOf("|") === -1) {
      return false;
    }
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    columns = escapedSplit(lineText);
    if (columns.length && columns[0] === "") columns.shift();
    if (columns.length && columns[columns.length - 1] === "") columns.pop();
    const columnCount = columns.length;
    if (columnCount === 0 || columnCount !== aligns.length) {
      return false;
    }
    if (silent) {
      return true;
    }
    const oldParentType = state.parentType;
    state.parentType = "table";
    const terminatorRules = state.md.block.ruler.getRules("blockquote");
    const token_to = state.push("table_open", "table", 1);
    const tableLines = [startLine, 0];
    token_to.map = tableLines;
    const token_tho = state.push("thead_open", "thead", 1);
    token_tho.map = [startLine, startLine + 1];
    const token_htro = state.push("tr_open", "tr", 1);
    token_htro.map = [startLine, startLine + 1];
    for (let i = 0; i < columns.length; i++) {
      const token_ho = state.push("th_open", "th", 1);
      if (aligns[i]) {
        token_ho.attrs = [["style", "text-align:" + aligns[i]]];
      }
      const token_il = state.push("inline", "", 0);
      token_il.content = columns[i].trim();
      token_il.children = [];
      state.push("th_close", "th", -1);
    }
    state.push("tr_close", "tr", -1);
    state.push("thead_close", "thead", -1);
    let tbodyLines;
    let autocompletedCells = 0;
    for (nextLine = startLine + 2; nextLine < endLine; nextLine++) {
      if (state.sCount[nextLine] < state.blkIndent) {
        break;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
      lineText = getLine(state, nextLine).trim();
      if (!lineText) {
        break;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        break;
      }
      columns = escapedSplit(lineText);
      if (columns.length && columns[0] === "") columns.shift();
      if (columns.length && columns[columns.length - 1] === "") columns.pop();
      autocompletedCells += columnCount - columns.length;
      if (autocompletedCells > MAX_AUTOCOMPLETED_CELLS) {
        break;
      }
      if (nextLine === startLine + 2) {
        const token_tbo = state.push("tbody_open", "tbody", 1);
        token_tbo.map = tbodyLines = [startLine + 2, 0];
      }
      const token_tro = state.push("tr_open", "tr", 1);
      token_tro.map = [nextLine, nextLine + 1];
      for (let i = 0; i < columnCount; i++) {
        const token_tdo = state.push("td_open", "td", 1);
        if (aligns[i]) {
          token_tdo.attrs = [["style", "text-align:" + aligns[i]]];
        }
        const token_il = state.push("inline", "", 0);
        token_il.content = columns[i] ? columns[i].trim() : "";
        token_il.children = [];
        state.push("td_close", "td", -1);
      }
      state.push("tr_close", "tr", -1);
    }
    if (tbodyLines) {
      state.push("tbody_close", "tbody", -1);
      tbodyLines[1] = nextLine;
    }
    state.push("table_close", "table", -1);
    tableLines[1] = nextLine;
    state.parentType = oldParentType;
    state.line = nextLine;
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/code.mjs
  function code(state, startLine, endLine) {
    if (state.sCount[startLine] - state.blkIndent < 4) {
      return false;
    }
    let nextLine = startLine + 1;
    let last = nextLine;
    while (nextLine < endLine) {
      if (state.isEmpty(nextLine)) {
        nextLine++;
        continue;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        nextLine++;
        last = nextLine;
        continue;
      }
      break;
    }
    state.line = last;
    const token = state.push("code_block", "code", 0);
    token.content = state.getLines(startLine, last, 4 + state.blkIndent, false) + "\n";
    token.map = [startLine, state.line];
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/fence.mjs
  function fence(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (pos + 3 > max) {
      return false;
    }
    const marker = state.src.charCodeAt(pos);
    if (marker !== 126 && marker !== 96) {
      return false;
    }
    let mem = pos;
    pos = state.skipChars(pos, marker);
    let len = pos - mem;
    if (len < 3) {
      return false;
    }
    const markup = state.src.slice(mem, pos);
    const params = state.src.slice(pos, max);
    if (marker === 96) {
      if (params.indexOf(String.fromCharCode(marker)) >= 0) {
        return false;
      }
    }
    if (silent) {
      return true;
    }
    let nextLine = startLine;
    let haveEndMarker = false;
    for (; ; ) {
      nextLine++;
      if (nextLine >= endLine) {
        break;
      }
      pos = mem = state.bMarks[nextLine] + state.tShift[nextLine];
      max = state.eMarks[nextLine];
      if (pos < max && state.sCount[nextLine] < state.blkIndent) {
        break;
      }
      if (state.src.charCodeAt(pos) !== marker) {
        continue;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        continue;
      }
      pos = state.skipChars(pos, marker);
      if (pos - mem < len) {
        continue;
      }
      pos = state.skipSpaces(pos);
      if (pos < max) {
        continue;
      }
      haveEndMarker = true;
      break;
    }
    len = state.sCount[startLine];
    state.line = nextLine + (haveEndMarker ? 1 : 0);
    const token = state.push("fence", "code", 0);
    token.info = params;
    token.content = state.getLines(startLine + 1, nextLine, len, true);
    token.markup = markup;
    token.map = [startLine, state.line];
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/blockquote.mjs
  function blockquote(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    const oldLineMax = state.lineMax;
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (state.src.charCodeAt(pos) !== 62) {
      return false;
    }
    if (silent) {
      return true;
    }
    const oldBMarks = [];
    const oldBSCount = [];
    const oldSCount = [];
    const oldTShift = [];
    const terminatorRules = state.md.block.ruler.getRules("blockquote");
    const oldParentType = state.parentType;
    state.parentType = "blockquote";
    let lastLineEmpty = false;
    let nextLine;
    for (nextLine = startLine; nextLine < endLine; nextLine++) {
      const isOutdented = state.sCount[nextLine] < state.blkIndent;
      pos = state.bMarks[nextLine] + state.tShift[nextLine];
      max = state.eMarks[nextLine];
      if (pos >= max) {
        break;
      }
      if (state.src.charCodeAt(pos++) === 62 && !isOutdented) {
        let initial2 = state.sCount[nextLine] + 1;
        let spaceAfterMarker;
        let adjustTab;
        if (state.src.charCodeAt(pos) === 32) {
          pos++;
          initial2++;
          adjustTab = false;
          spaceAfterMarker = true;
        } else if (state.src.charCodeAt(pos) === 9) {
          spaceAfterMarker = true;
          if ((state.bsCount[nextLine] + initial2) % 4 === 3) {
            pos++;
            initial2++;
            adjustTab = false;
          } else {
            adjustTab = true;
          }
        } else {
          spaceAfterMarker = false;
        }
        let offset = initial2;
        oldBMarks.push(state.bMarks[nextLine]);
        state.bMarks[nextLine] = pos;
        while (pos < max) {
          const ch = state.src.charCodeAt(pos);
          if (isSpace(ch)) {
            if (ch === 9) {
              offset += 4 - (offset + state.bsCount[nextLine] + (adjustTab ? 1 : 0)) % 4;
            } else {
              offset++;
            }
          } else {
            break;
          }
          pos++;
        }
        lastLineEmpty = pos >= max;
        oldBSCount.push(state.bsCount[nextLine]);
        state.bsCount[nextLine] = state.sCount[nextLine] + 1 + (spaceAfterMarker ? 1 : 0);
        oldSCount.push(state.sCount[nextLine]);
        state.sCount[nextLine] = offset - initial2;
        oldTShift.push(state.tShift[nextLine]);
        state.tShift[nextLine] = pos - state.bMarks[nextLine];
        continue;
      }
      if (lastLineEmpty) {
        break;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        state.lineMax = nextLine;
        if (state.blkIndent !== 0) {
          oldBMarks.push(state.bMarks[nextLine]);
          oldBSCount.push(state.bsCount[nextLine]);
          oldTShift.push(state.tShift[nextLine]);
          oldSCount.push(state.sCount[nextLine]);
          state.sCount[nextLine] -= state.blkIndent;
        }
        break;
      }
      oldBMarks.push(state.bMarks[nextLine]);
      oldBSCount.push(state.bsCount[nextLine]);
      oldTShift.push(state.tShift[nextLine]);
      oldSCount.push(state.sCount[nextLine]);
      state.sCount[nextLine] = -1;
    }
    const oldIndent = state.blkIndent;
    state.blkIndent = 0;
    const token_o = state.push("blockquote_open", "blockquote", 1);
    token_o.markup = ">";
    const lines = [startLine, 0];
    token_o.map = lines;
    state.md.block.tokenize(state, startLine, nextLine);
    const token_c = state.push("blockquote_close", "blockquote", -1);
    token_c.markup = ">";
    state.lineMax = oldLineMax;
    state.parentType = oldParentType;
    lines[1] = state.line;
    for (let i = 0; i < oldTShift.length; i++) {
      state.bMarks[i + startLine] = oldBMarks[i];
      state.tShift[i + startLine] = oldTShift[i];
      state.sCount[i + startLine] = oldSCount[i];
      state.bsCount[i + startLine] = oldBSCount[i];
    }
    state.blkIndent = oldIndent;
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/hr.mjs
  function hr(state, startLine, endLine, silent) {
    const max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    const marker = state.src.charCodeAt(pos++);
    if (marker !== 42 && marker !== 45 && marker !== 95) {
      return false;
    }
    let cnt = 1;
    while (pos < max) {
      const ch = state.src.charCodeAt(pos++);
      if (ch !== marker && !isSpace(ch)) {
        return false;
      }
      if (ch === marker) {
        cnt++;
      }
    }
    if (cnt < 3) {
      return false;
    }
    if (silent) {
      return true;
    }
    state.line = startLine + 1;
    const token = state.push("hr", "hr", 0);
    token.map = [startLine, state.line];
    token.markup = Array(cnt + 1).join(String.fromCharCode(marker));
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/list.mjs
  function skipBulletListMarker(state, startLine) {
    const max = state.eMarks[startLine];
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    const marker = state.src.charCodeAt(pos++);
    if (marker !== 42 && marker !== 45 && marker !== 43) {
      return -1;
    }
    if (pos < max) {
      const ch = state.src.charCodeAt(pos);
      if (!isSpace(ch)) {
        return -1;
      }
    }
    return pos;
  }
  function skipOrderedListMarker(state, startLine) {
    const start = state.bMarks[startLine] + state.tShift[startLine];
    const max = state.eMarks[startLine];
    let pos = start;
    if (pos + 1 >= max) {
      return -1;
    }
    let ch = state.src.charCodeAt(pos++);
    if (ch < 48 || ch > 57) {
      return -1;
    }
    for (; ; ) {
      if (pos >= max) {
        return -1;
      }
      ch = state.src.charCodeAt(pos++);
      if (ch >= 48 && ch <= 57) {
        if (pos - start >= 10) {
          return -1;
        }
        continue;
      }
      if (ch === 41 || ch === 46) {
        break;
      }
      return -1;
    }
    if (pos < max) {
      ch = state.src.charCodeAt(pos);
      if (!isSpace(ch)) {
        return -1;
      }
    }
    return pos;
  }
  function markTightParagraphs(state, idx) {
    const level = state.level + 2;
    for (let i = idx + 2, l = state.tokens.length - 2; i < l; i++) {
      if (state.tokens[i].level === level && state.tokens[i].type === "paragraph_open") {
        state.tokens[i + 2].hidden = true;
        state.tokens[i].hidden = true;
        i += 2;
      }
    }
  }
  function list(state, startLine, endLine, silent) {
    let max, pos, start, token;
    let nextLine = startLine;
    let tight = true;
    if (state.sCount[nextLine] - state.blkIndent >= 4) {
      return false;
    }
    if (state.listIndent >= 0 && state.sCount[nextLine] - state.listIndent >= 4 && state.sCount[nextLine] < state.blkIndent) {
      return false;
    }
    let isTerminatingParagraph = false;
    if (silent && state.parentType === "paragraph") {
      if (state.sCount[nextLine] >= state.blkIndent) {
        isTerminatingParagraph = true;
      }
    }
    let isOrdered;
    let markerValue;
    let posAfterMarker;
    if ((posAfterMarker = skipOrderedListMarker(state, nextLine)) >= 0) {
      isOrdered = true;
      start = state.bMarks[nextLine] + state.tShift[nextLine];
      markerValue = Number(state.src.slice(start, posAfterMarker - 1));
      if (isTerminatingParagraph && markerValue !== 1) return false;
    } else if ((posAfterMarker = skipBulletListMarker(state, nextLine)) >= 0) {
      isOrdered = false;
    } else {
      return false;
    }
    if (isTerminatingParagraph) {
      if (state.skipSpaces(posAfterMarker) >= state.eMarks[nextLine]) return false;
    }
    if (silent) {
      return true;
    }
    const markerCharCode = state.src.charCodeAt(posAfterMarker - 1);
    const listTokIdx = state.tokens.length;
    if (isOrdered) {
      token = state.push("ordered_list_open", "ol", 1);
      if (markerValue !== 1) {
        token.attrs = [["start", markerValue]];
      }
    } else {
      token = state.push("bullet_list_open", "ul", 1);
    }
    const listLines = [nextLine, 0];
    token.map = listLines;
    token.markup = String.fromCharCode(markerCharCode);
    let prevEmptyEnd = false;
    const terminatorRules = state.md.block.ruler.getRules("list");
    const oldParentType = state.parentType;
    state.parentType = "list";
    while (nextLine < endLine) {
      pos = posAfterMarker;
      max = state.eMarks[nextLine];
      const initial2 = state.sCount[nextLine] + posAfterMarker - (state.bMarks[nextLine] + state.tShift[nextLine]);
      let offset = initial2;
      while (pos < max) {
        const ch = state.src.charCodeAt(pos);
        if (ch === 9) {
          offset += 4 - (offset + state.bsCount[nextLine]) % 4;
        } else if (ch === 32) {
          offset++;
        } else {
          break;
        }
        pos++;
      }
      const contentStart = pos;
      let indentAfterMarker;
      if (contentStart >= max) {
        indentAfterMarker = 1;
      } else {
        indentAfterMarker = offset - initial2;
      }
      if (indentAfterMarker > 4) {
        indentAfterMarker = 1;
      }
      const indent = initial2 + indentAfterMarker;
      token = state.push("list_item_open", "li", 1);
      token.markup = String.fromCharCode(markerCharCode);
      const itemLines = [nextLine, 0];
      token.map = itemLines;
      if (isOrdered) {
        token.info = state.src.slice(start, posAfterMarker - 1);
      }
      const oldTight = state.tight;
      const oldTShift = state.tShift[nextLine];
      const oldSCount = state.sCount[nextLine];
      const oldListIndent = state.listIndent;
      state.listIndent = state.blkIndent;
      state.blkIndent = indent;
      state.tight = true;
      state.tShift[nextLine] = contentStart - state.bMarks[nextLine];
      state.sCount[nextLine] = offset;
      if (contentStart >= max && state.isEmpty(nextLine + 1)) {
        state.line = Math.min(state.line + 2, endLine);
      } else {
        state.md.block.tokenize(state, nextLine, endLine, true);
      }
      if (!state.tight || prevEmptyEnd) {
        tight = false;
      }
      prevEmptyEnd = state.line - nextLine > 1 && state.isEmpty(state.line - 1);
      state.blkIndent = state.listIndent;
      state.listIndent = oldListIndent;
      state.tShift[nextLine] = oldTShift;
      state.sCount[nextLine] = oldSCount;
      state.tight = oldTight;
      token = state.push("list_item_close", "li", -1);
      token.markup = String.fromCharCode(markerCharCode);
      nextLine = state.line;
      itemLines[1] = nextLine;
      if (nextLine >= endLine) {
        break;
      }
      if (state.sCount[nextLine] < state.blkIndent) {
        break;
      }
      if (state.sCount[nextLine] - state.blkIndent >= 4) {
        break;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
      if (isOrdered) {
        posAfterMarker = skipOrderedListMarker(state, nextLine);
        if (posAfterMarker < 0) {
          break;
        }
        start = state.bMarks[nextLine] + state.tShift[nextLine];
      } else {
        posAfterMarker = skipBulletListMarker(state, nextLine);
        if (posAfterMarker < 0) {
          break;
        }
      }
      if (markerCharCode !== state.src.charCodeAt(posAfterMarker - 1)) {
        break;
      }
    }
    if (isOrdered) {
      token = state.push("ordered_list_close", "ol", -1);
    } else {
      token = state.push("bullet_list_close", "ul", -1);
    }
    token.markup = String.fromCharCode(markerCharCode);
    listLines[1] = nextLine;
    state.line = nextLine;
    state.parentType = oldParentType;
    if (tight) {
      markTightParagraphs(state, listTokIdx);
    }
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/reference.mjs
  var MAX_LABEL_LENGTH = 999;
  function countCodePoints(str) {
    let length = str.length;
    for (let i = 0; i < str.length - 1; i++) {
      const high = str.charCodeAt(i);
      if (high < 55296 || high > 56319) {
        continue;
      }
      const low = str.charCodeAt(i + 1);
      if (low >= 56320 && low <= 57343) {
        length--;
        i++;
      }
    }
    return length;
  }
  function lineEnd(state, line) {
    return Math.min(state.eMarks[line] + 1, state.src.length);
  }
  function getNextLinePos(state, nextLine) {
    const endLine = state.lineMax;
    if (nextLine >= endLine || state.isEmpty(nextLine)) {
      return -1;
    }
    let isContinuation = false;
    if (state.sCount[nextLine] - state.blkIndent > 3) {
      isContinuation = true;
    }
    if (state.sCount[nextLine] < 0) {
      isContinuation = true;
    }
    if (!isContinuation) {
      const terminatorRules = state.md.block.ruler.getRules("reference");
      const oldParentType = state.parentType;
      state.parentType = "reference";
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      state.parentType = oldParentType;
      if (terminate) {
        return -1;
      }
    }
    return state.bMarks[nextLine] + state.tShift[nextLine];
  }
  function reference(state, startLine, _endLine, silent) {
    const src = state.src;
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let nextLine = startLine + 1;
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (src.charCodeAt(pos) !== 91) {
      return false;
    }
    let max = lineEnd(state, startLine);
    let rawLabel = "";
    let labelEnd = -1;
    let segmentStart = ++pos;
    while (pos < max) {
      if (rawLabel.length + pos - segmentStart > MAX_LABEL_LENGTH * 2) {
        return false;
      }
      let ch = src.charCodeAt(pos);
      if (ch === 91) {
        return false;
      }
      if (ch === 93) {
        labelEnd = pos;
        break;
      }
      if (ch === 92) {
        ch = src.charCodeAt(++pos);
      }
      if (ch === 10 && pos < max) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) {
          return false;
        }
        rawLabel += src.slice(segmentStart, max);
        pos = segmentStart = nextPos;
        max = lineEnd(state, nextLine++);
        continue;
      }
      pos++;
    }
    if (labelEnd < 0 || src.charCodeAt(labelEnd + 1) !== 58) {
      return false;
    }
    rawLabel += src.slice(segmentStart, labelEnd);
    if (rawLabel.length > MAX_LABEL_LENGTH && countCodePoints(rawLabel) > MAX_LABEL_LENGTH) {
      return false;
    }
    pos = labelEnd + 2;
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (ch === 10) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) {
          break;
        }
        pos = nextPos;
        max = lineEnd(state, nextLine++);
      } else if (isSpace(ch)) {
        pos++;
      } else {
        break;
      }
    }
    const destRes = state.md.helpers.parseLinkDestination(src, pos, max);
    if (!destRes.ok) {
      return false;
    }
    const href = state.md.normalizeLink(destRes.str);
    if (!state.md.validateLink(href)) {
      return false;
    }
    pos = destRes.pos;
    const destEndPos = pos;
    const destEndMax = max;
    const destEndLineNo = nextLine;
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (ch === 10) {
        const nextPos = getNextLinePos(state, nextLine);
        if (nextPos < 0) {
          break;
        }
        pos = nextPos;
        max = lineEnd(state, nextLine++);
      } else if (isSpace(ch)) {
        pos++;
      } else {
        break;
      }
    }
    const titleStart = pos;
    let titleRes = state.md.helpers.parseLinkTitle(src, pos, max);
    while (titleRes.can_continue) {
      const nextPos = getNextLinePos(state, nextLine);
      if (nextPos < 0) break;
      pos = nextPos;
      max = lineEnd(state, nextLine++);
      titleRes = state.md.helpers.parseLinkTitle(src, pos, max, titleRes);
    }
    let title;
    if (titleStart !== destEndPos && titleRes.ok) {
      title = titleRes.str;
      pos = titleRes.pos;
    } else {
      title = "";
      pos = destEndPos;
      max = destEndMax;
      nextLine = destEndLineNo;
    }
    while (pos < max) {
      const ch = src.charCodeAt(pos);
      if (!isSpace(ch)) {
        break;
      }
      pos++;
    }
    if (pos < max && src.charCodeAt(pos) !== 10) {
      if (title) {
        title = "";
        pos = destEndPos;
        max = destEndMax;
        nextLine = destEndLineNo;
        while (pos < max) {
          const ch = src.charCodeAt(pos);
          if (!isSpace(ch)) {
            break;
          }
          pos++;
        }
      }
    }
    if (pos < max && src.charCodeAt(pos) !== 10) {
      return false;
    }
    const label = normalizeReference(rawLabel);
    if (!label) {
      return false;
    }
    if (silent) {
      return true;
    }
    if (typeof state.env.references === "undefined") {
      state.env.references = {};
    }
    if (typeof state.env.references[label] === "undefined") {
      state.env.references[label] = { title, href };
    }
    state.line = nextLine;
    return true;
  }

  // node_modules/markdown-it/lib/common/html_blocks.mjs
  var html_blocks_default = [
    "address",
    "article",
    "aside",
    "base",
    "basefont",
    "blockquote",
    "body",
    "caption",
    "center",
    "col",
    "colgroup",
    "dd",
    "details",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "frame",
    "frameset",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hr",
    "html",
    "iframe",
    "legend",
    "li",
    "link",
    "main",
    "menu",
    "menuitem",
    "nav",
    "noframes",
    "ol",
    "optgroup",
    "option",
    "p",
    "param",
    "search",
    "section",
    "summary",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "title",
    "tr",
    "track",
    "ul"
  ];

  // node_modules/markdown-it/lib/common/html_re.mjs
  var attr_name = "[a-zA-Z_:][a-zA-Z0-9:._-]*";
  var unquoted = "[^\"'=<>`\\x00-\\x20]+";
  var single_quoted = "'[^']*'";
  var double_quoted = '"[^"]*"';
  var attr_value = "(?:" + unquoted + "|" + single_quoted + "|" + double_quoted + ")";
  var attribute = "(?:\\s+" + attr_name + "(?:\\s*=\\s*" + attr_value + ")?)";
  var open_tag = "<[A-Za-z][A-Za-z0-9\\-]*" + attribute + "*\\s*\\/?>";
  var close_tag = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>";
  var comment = "<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->";
  var processing = "<[?][\\s\\S]*?[?]>";
  var declaration = "<![A-Za-z][^>]*>";
  var cdata = "<!\\[CDATA\\[[\\s\\S]*?\\]\\]>";
  var HTML_TAG_RE = new RegExp("^(?:" + open_tag + "|" + close_tag + "|" + comment + "|" + processing + "|" + declaration + "|" + cdata + ")");
  var HTML_OPEN_CLOSE_TAG_RE = new RegExp("^(?:" + open_tag + "|" + close_tag + ")");

  // node_modules/markdown-it/lib/rules_block/html_block.mjs
  var HTML_SEQUENCES = [
    [/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, true],
    [/^<!--/, /-->/, true],
    [/^<\?/, /\?>/, true],
    [/^<![A-Za-z]/, />/, true],
    [/^<!\[CDATA\[/, /\]\]>/, true],
    [new RegExp("^</?(" + html_blocks_default.join("|") + ")(?=(\\s|/?>|$))", "i"), /^$/, true],
    [new RegExp(HTML_OPEN_CLOSE_TAG_RE.source + "\\s*$"), /^$/, false]
  ];
  function html_block(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    if (!state.md.options.html) {
      return false;
    }
    if (state.src.charCodeAt(pos) !== 60) {
      return false;
    }
    let lineText = state.src.slice(pos, max);
    let i = 0;
    for (; i < HTML_SEQUENCES.length; i++) {
      if (HTML_SEQUENCES[i][0].test(lineText)) {
        break;
      }
    }
    if (i === HTML_SEQUENCES.length) {
      return false;
    }
    if (silent) {
      return HTML_SEQUENCES[i][2];
    }
    let nextLine = startLine + 1;
    const endsOnBlankLine = HTML_SEQUENCES[i][1].test("");
    if (!HTML_SEQUENCES[i][1].test(lineText)) {
      for (; nextLine < endLine; nextLine++) {
        if (state.sCount[nextLine] < state.blkIndent) {
          if (endsOnBlankLine || !state.isEmpty(nextLine)) {
            break;
          }
        }
        pos = state.bMarks[nextLine] + state.tShift[nextLine];
        max = state.eMarks[nextLine];
        lineText = state.src.slice(pos, max);
        if (HTML_SEQUENCES[i][1].test(lineText)) {
          if (lineText.length !== 0) {
            nextLine++;
          }
          break;
        }
      }
    }
    state.line = nextLine;
    const token = state.push("html_block", "", 0);
    token.map = [startLine, nextLine];
    token.content = state.getLines(startLine, nextLine, state.blkIndent, true);
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/heading.mjs
  function heading(state, startLine, endLine, silent) {
    let pos = state.bMarks[startLine] + state.tShift[startLine];
    let max = state.eMarks[startLine];
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    let ch = state.src.charCodeAt(pos);
    if (ch !== 35 || pos >= max) {
      return false;
    }
    let level = 1;
    ch = state.src.charCodeAt(++pos);
    while (ch === 35 && pos < max && level <= 6) {
      level++;
      ch = state.src.charCodeAt(++pos);
    }
    if (level > 6 || pos < max && !isSpace(ch)) {
      return false;
    }
    if (silent) {
      return true;
    }
    max = state.skipSpacesBack(max, pos);
    const tmp = state.skipCharsBack(max, 35, pos);
    if (tmp > pos && isSpace(state.src.charCodeAt(tmp - 1))) {
      max = tmp;
    }
    state.line = startLine + 1;
    const token_o = state.push("heading_open", "h" + String(level), 1);
    token_o.markup = "########".slice(0, level);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = asciiTrim(state.src.slice(pos, max));
    token_i.map = [startLine, state.line];
    token_i.children = [];
    const token_c = state.push("heading_close", "h" + String(level), -1);
    token_c.markup = "########".slice(0, level);
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/lheading.mjs
  function lheading(state, startLine, endLine) {
    const terminatorRules = state.md.block.ruler.getRules("paragraph");
    if (state.sCount[startLine] - state.blkIndent >= 4) {
      return false;
    }
    const oldParentType = state.parentType;
    state.parentType = "paragraph";
    let level = 0;
    let marker;
    let nextLine = startLine + 1;
    for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
      if (state.sCount[nextLine] - state.blkIndent > 3) {
        continue;
      }
      if (state.sCount[nextLine] >= state.blkIndent) {
        let pos = state.bMarks[nextLine] + state.tShift[nextLine];
        const max = state.eMarks[nextLine];
        if (pos < max) {
          marker = state.src.charCodeAt(pos);
          if (marker === 45 || marker === 61) {
            pos = state.skipChars(pos, marker);
            pos = state.skipSpaces(pos);
            if (pos >= max) {
              level = marker === 61 ? 1 : 2;
              break;
            }
          }
        }
      }
      if (state.sCount[nextLine] < 0) {
        continue;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
    }
    if (!level) {
      state.parentType = oldParentType;
      return false;
    }
    const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
    state.line = nextLine + 1;
    const token_o = state.push("heading_open", "h" + String(level), 1);
    token_o.markup = String.fromCharCode(marker);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = content;
    token_i.map = [startLine, state.line - 1];
    token_i.children = [];
    const token_c = state.push("heading_close", "h" + String(level), -1);
    token_c.markup = String.fromCharCode(marker);
    state.parentType = oldParentType;
    return true;
  }

  // node_modules/markdown-it/lib/rules_block/paragraph.mjs
  function paragraph(state, startLine, endLine) {
    const terminatorRules = state.md.block.ruler.getRules("paragraph");
    const oldParentType = state.parentType;
    let nextLine = startLine + 1;
    state.parentType = "paragraph";
    for (; nextLine < endLine && !state.isEmpty(nextLine); nextLine++) {
      if (state.sCount[nextLine] - state.blkIndent > 3) {
        continue;
      }
      if (state.sCount[nextLine] < 0) {
        continue;
      }
      let terminate = false;
      for (let i = 0, l = terminatorRules.length; i < l; i++) {
        if (terminatorRules[i](state, nextLine, endLine, true)) {
          terminate = true;
          break;
        }
      }
      if (terminate) {
        break;
      }
    }
    const content = asciiTrim(state.getLines(startLine, nextLine, state.blkIndent, false));
    state.line = nextLine;
    const token_o = state.push("paragraph_open", "p", 1);
    token_o.map = [startLine, state.line];
    const token_i = state.push("inline", "", 0);
    token_i.content = content;
    token_i.map = [startLine, state.line];
    token_i.children = [];
    state.push("paragraph_close", "p", -1);
    state.parentType = oldParentType;
    return true;
  }

  // node_modules/markdown-it/lib/parser_block.mjs
  var _rules2 = [
    // First 2 params - rule name & source. Secondary array - list of rules,
    // which can be terminated by this one.
    ["table", table, ["paragraph", "reference"]],
    ["code", code],
    ["fence", fence, ["paragraph", "reference", "blockquote", "list"]],
    ["blockquote", blockquote, ["paragraph", "reference", "blockquote", "list"]],
    ["hr", hr, ["paragraph", "reference", "blockquote", "list"]],
    ["list", list, ["paragraph", "reference", "blockquote"]],
    ["reference", reference],
    ["html_block", html_block, ["paragraph", "reference", "blockquote"]],
    ["heading", heading, ["paragraph", "reference", "blockquote"]],
    ["lheading", lheading],
    ["paragraph", paragraph]
  ];
  function ParserBlock() {
    this.ruler = new ruler_default();
    for (let i = 0; i < _rules2.length; i++) {
      this.ruler.push(_rules2[i][0], _rules2[i][1], { alt: (_rules2[i][2] || []).slice() });
    }
  }
  ParserBlock.prototype.tokenize = function(state, startLine, endLine) {
    const rules = this.ruler.getRules("");
    const len = rules.length;
    const maxNesting = state.md.options.maxNesting;
    let line = startLine;
    let hasEmptyLines = false;
    while (line < endLine) {
      state.line = line = state.skipEmptyLines(line);
      if (line >= endLine) {
        break;
      }
      if (state.sCount[line] < state.blkIndent) {
        break;
      }
      if (state.level >= maxNesting) {
        state.line = endLine;
        break;
      }
      const prevLine = state.line;
      let ok = false;
      for (let i = 0; i < len; i++) {
        ok = rules[i](state, line, endLine, false);
        if (ok) {
          if (prevLine >= state.line) {
            throw new Error("block rule didn't increment state.line");
          }
          break;
        }
      }
      if (!ok) throw new Error("none of the block rules matched");
      state.tight = !hasEmptyLines;
      if (state.isEmpty(state.line - 1)) {
        hasEmptyLines = true;
      }
      line = state.line;
      if (line < endLine && state.isEmpty(line)) {
        hasEmptyLines = true;
        line++;
        state.line = line;
      }
    }
  };
  ParserBlock.prototype.parse = function(src, md2, env, outTokens) {
    if (!src) {
      return;
    }
    const state = new this.State(src, md2, env, outTokens);
    this.tokenize(state, state.line, state.lineMax);
  };
  ParserBlock.prototype.State = state_block_default;
  var parser_block_default = ParserBlock;

  // node_modules/markdown-it/lib/rules_inline/state_inline.mjs
  function StateInline(src, md2, env, outTokens) {
    this.src = src;
    this.env = env;
    this.md = md2;
    this.tokens = outTokens;
    this.tokens_meta = Array(outTokens.length);
    this.pos = 0;
    this.posMax = this.src.length;
    this.level = 0;
    this.pending = "";
    this.pendingLevel = 0;
    this.cache = {};
    this.delimiters = [];
    this._prev_delimiters = [];
    this.backticks = {};
    this.backticksScanned = false;
    this.skipHtmlSpecial = false;
    this.linkLevel = 0;
  }
  StateInline.prototype.pushPending = function() {
    const token = new token_default("text", "", 0);
    token.content = this.pending;
    token.level = this.pendingLevel;
    this.tokens.push(token);
    this.pending = "";
    return token;
  };
  StateInline.prototype.push = function(type, tag, nesting) {
    if (this.pending) {
      this.pushPending();
    }
    const token = new token_default(type, tag, nesting);
    let token_meta = null;
    if (nesting < 0) {
      this.level--;
      this.delimiters = this._prev_delimiters.pop();
    }
    token.level = this.level;
    if (nesting > 0) {
      this.level++;
      this._prev_delimiters.push(this.delimiters);
      this.delimiters = [];
      token_meta = { delimiters: this.delimiters };
    }
    this.pendingLevel = this.level;
    this.tokens.push(token);
    this.tokens_meta.push(token_meta);
    return token;
  };
  StateInline.prototype.scanDelims = function(start, canSplitWord) {
    const max = this.posMax;
    const marker = this.src.charCodeAt(start);
    let lastChar;
    if (start === 0) {
      lastChar = 32;
    } else if (start === 1) {
      lastChar = this.src.charCodeAt(0);
      if ((lastChar & 63488) === 55296) {
        lastChar = 65533;
      }
    } else {
      lastChar = this.src.charCodeAt(start - 1);
      if ((lastChar & 64512) === 56320) {
        const highSurr = this.src.charCodeAt(start - 2);
        lastChar = (highSurr & 64512) === 55296 ? 65536 + (highSurr - 55296 << 10) + (lastChar - 56320) : 65533;
      } else if ((lastChar & 64512) === 55296) {
        lastChar = 65533;
      }
    }
    let pos = start;
    while (pos < max && this.src.charCodeAt(pos) === marker) {
      pos++;
    }
    const count = pos - start;
    let nextChar = pos < max ? this.src.charCodeAt(pos) : 32;
    if ((nextChar & 64512) === 55296) {
      const lowSurr = this.src.charCodeAt(pos + 1);
      nextChar = (lowSurr & 64512) === 56320 ? 65536 + (nextChar - 55296 << 10) + (lowSurr - 56320) : 65533;
    } else if ((nextChar & 64512) === 56320) {
      nextChar = 65533;
    }
    const isLastPunctChar = isMdAsciiPunct(lastChar) || isPunctCharCode(lastChar);
    const isNextPunctChar = isMdAsciiPunct(nextChar) || isPunctCharCode(nextChar);
    const isLastWhiteSpace = isWhiteSpace(lastChar);
    const isNextWhiteSpace = isWhiteSpace(nextChar);
    const left_flanking = !isNextWhiteSpace && (!isNextPunctChar || isLastWhiteSpace || isLastPunctChar);
    const right_flanking = !isLastWhiteSpace && (!isLastPunctChar || isNextWhiteSpace || isNextPunctChar);
    const can_open = left_flanking && (canSplitWord || !right_flanking || isLastPunctChar);
    const can_close = right_flanking && (canSplitWord || !left_flanking || isNextPunctChar);
    return { can_open, can_close, length: count };
  };
  StateInline.prototype.Token = token_default;
  var state_inline_default = StateInline;

  // node_modules/markdown-it/lib/rules_inline/text.mjs
  function isTerminatorChar(ch) {
    switch (ch) {
      case 10:
      case 33:
      case 35:
      case 36:
      case 37:
      case 38:
      case 42:
      case 43:
      case 45:
      case 58:
      case 60:
      case 61:
      case 62:
      case 64:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 123:
      case 125:
      case 126:
        return true;
      default:
        return false;
    }
  }
  function text(state, silent) {
    let pos = state.pos;
    while (pos < state.posMax && !isTerminatorChar(state.src.charCodeAt(pos))) {
      pos++;
    }
    if (pos === state.pos) {
      return false;
    }
    if (!silent) {
      state.pending += state.src.slice(state.pos, pos);
    }
    state.pos = pos;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/linkify.mjs
  function isAsciiAlpha(code2) {
    return code2 >= 65 && code2 <= 90 || code2 >= 97 && code2 <= 122;
  }
  function isSchemeChar(code2) {
    return code2 >= 65 && code2 <= 90 || code2 >= 97 && code2 <= 122 || code2 >= 48 && code2 <= 57 || code2 === 43 || code2 === 45 || code2 === 46;
  }
  function linkify2(state, silent) {
    if (!state.md.options.linkify) return false;
    if (state.linkLevel > 0) return false;
    const pos = state.pos;
    const max = state.posMax;
    if (pos + 3 > max) return false;
    if (state.src.charCodeAt(pos) !== 58) return false;
    if (state.src.charCodeAt(pos + 1) !== 47) return false;
    if (state.src.charCodeAt(pos + 2) !== 47) return false;
    const protoMin = pos - Math.min(10, state.pending.length, pos);
    let protoStart = pos;
    while (protoStart > protoMin && isSchemeChar(state.src.charCodeAt(protoStart - 1))) {
      protoStart--;
    }
    if (protoStart === pos || !isAsciiAlpha(state.src.charCodeAt(protoStart))) return false;
    const protoLength = pos - protoStart;
    const link2 = state.md.linkify.matchAtStart(state.src.slice(protoStart));
    if (!link2) return false;
    let url = link2.url;
    if (url.length <= protoLength) return false;
    let urlEnd = url.length;
    while (urlEnd > 0 && url.charCodeAt(urlEnd - 1) === 42) {
      urlEnd--;
    }
    if (urlEnd !== url.length) {
      url = url.slice(0, urlEnd);
    }
    const fullUrl = state.md.normalizeLink(url);
    if (!state.md.validateLink(fullUrl)) return false;
    if (!silent) {
      state.pending = state.pending.slice(0, -protoLength);
      const token_o = state.push("link_open", "a", 1);
      token_o.attrs = [["href", fullUrl]];
      token_o.markup = "linkify";
      token_o.info = "auto";
      const token_t = state.push("text", "", 0);
      token_t.content = state.md.normalizeLinkText(url);
      const token_c = state.push("link_close", "a", -1);
      token_c.markup = "linkify";
      token_c.info = "auto";
    }
    state.pos += url.length - protoLength;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/newline.mjs
  function newline(state, silent) {
    let pos = state.pos;
    if (state.src.charCodeAt(pos) !== 10) {
      return false;
    }
    const pmax = state.pending.length - 1;
    const max = state.posMax;
    if (!silent) {
      if (pmax >= 0 && state.pending.charCodeAt(pmax) === 32) {
        if (pmax >= 1 && state.pending.charCodeAt(pmax - 1) === 32) {
          let ws = pmax - 1;
          while (ws >= 1 && state.pending.charCodeAt(ws - 1) === 32) ws--;
          state.pending = state.pending.slice(0, ws);
          state.push("hardbreak", "br", 0);
        } else {
          state.pending = state.pending.slice(0, -1);
          state.push("softbreak", "br", 0);
        }
      } else {
        state.push("softbreak", "br", 0);
      }
    }
    pos++;
    while (pos < max && isSpace(state.src.charCodeAt(pos))) {
      pos++;
    }
    state.pos = pos;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/escape.mjs
  var ESCAPED = [];
  for (let i = 0; i < 256; i++) {
    ESCAPED.push(0);
  }
  "\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(ch) {
    ESCAPED[ch.charCodeAt(0)] = 1;
  });
  function escape2(state, silent) {
    let pos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(pos) !== 92) return false;
    pos++;
    if (pos >= max) return false;
    let ch1 = state.src.charCodeAt(pos);
    if (ch1 === 10) {
      if (!silent) {
        state.push("hardbreak", "br", 0);
      }
      pos++;
      while (pos < max) {
        ch1 = state.src.charCodeAt(pos);
        if (!isSpace(ch1)) break;
        pos++;
      }
      state.pos = pos;
      return true;
    }
    if (ch1 === 32) {
      if (!silent) {
        const token = state.push("text_special", "", 0);
        token.content = "\\";
        token.markup = "\\";
        token.info = "escape";
      }
      state.pos = pos;
      return true;
    }
    let escapedStr = state.src[pos];
    if (ch1 >= 55296 && ch1 <= 56319 && pos + 1 < max) {
      const ch2 = state.src.charCodeAt(pos + 1);
      if (ch2 >= 56320 && ch2 <= 57343) {
        escapedStr += state.src[pos + 1];
        pos++;
      }
    }
    const origStr = "\\" + escapedStr;
    if (!silent) {
      const token = state.push("text_special", "", 0);
      if (ch1 < 256 && ESCAPED[ch1] !== 0) {
        token.content = escapedStr;
      } else {
        token.content = origStr;
      }
      token.markup = origStr;
      token.info = "escape";
    }
    state.pos = pos + 1;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/backticks.mjs
  function backtick(state, silent) {
    let pos = state.pos;
    const ch = state.src.charCodeAt(pos);
    if (ch !== 96) {
      return false;
    }
    const start = pos;
    pos++;
    const max = state.posMax;
    while (pos < max && state.src.charCodeAt(pos) === 96) {
      pos++;
    }
    const marker = state.src.slice(start, pos);
    const openerLength = marker.length;
    if (state.backticksScanned && (state.backticks[openerLength] || 0) <= start) {
      if (!silent) state.pending += marker;
      state.pos += openerLength;
      return true;
    }
    let matchEnd = pos;
    let matchStart;
    while ((matchStart = state.src.indexOf("`", matchEnd)) !== -1) {
      matchEnd = matchStart + 1;
      while (matchEnd < max && state.src.charCodeAt(matchEnd) === 96) {
        matchEnd++;
      }
      const closerLength = matchEnd - matchStart;
      if (closerLength === openerLength) {
        if (!silent) {
          const token = state.push("code_inline", "code", 0);
          token.markup = marker;
          token.content = state.src.slice(pos, matchStart).replace(/\n/g, " ").replace(/^ (.+) $/, "$1");
        }
        state.pos = matchEnd;
        return true;
      }
      state.backticks[closerLength] = matchStart;
    }
    state.backticksScanned = true;
    if (!silent) state.pending += marker;
    state.pos += openerLength;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/strikethrough.mjs
  function strikethrough_tokenize(state, silent) {
    const start = state.pos;
    const marker = state.src.charCodeAt(start);
    if (silent) {
      return false;
    }
    if (marker !== 126) {
      return false;
    }
    const scanned = state.scanDelims(state.pos, true);
    let len = scanned.length;
    const ch = String.fromCharCode(marker);
    if (len < 2) {
      return false;
    }
    let token;
    if (len % 2) {
      token = state.push("text", "", 0);
      token.content = ch;
      len--;
    }
    for (let i = 0; i < len; i += 2) {
      token = state.push("text", "", 0);
      token.content = ch + ch;
      state.delimiters.push({
        marker,
        length: 0,
        // disable "rule of 3" length checks meant for emphasis
        token: state.tokens.length - 1,
        end: -1,
        open: scanned.can_open,
        close: scanned.can_close
      });
    }
    state.pos += scanned.length;
    return true;
  }
  function postProcess(state, delimiters) {
    let token;
    const loneMarkers = [];
    const max = delimiters.length;
    for (let i = 0; i < max; i++) {
      const startDelim = delimiters[i];
      if (startDelim.marker !== 126) {
        continue;
      }
      if (startDelim.end === -1) {
        continue;
      }
      const endDelim = delimiters[startDelim.end];
      token = state.tokens[startDelim.token];
      token.type = "s_open";
      token.tag = "s";
      token.nesting = 1;
      token.markup = "~~";
      token.content = "";
      token = state.tokens[endDelim.token];
      token.type = "s_close";
      token.tag = "s";
      token.nesting = -1;
      token.markup = "~~";
      token.content = "";
      if (state.tokens[endDelim.token - 1].type === "text" && state.tokens[endDelim.token - 1].content === "~") {
        loneMarkers.push(endDelim.token - 1);
      }
    }
    while (loneMarkers.length) {
      const i = loneMarkers.pop();
      let j = i + 1;
      while (j < state.tokens.length && state.tokens[j].type === "s_close") {
        j++;
      }
      j--;
      if (i !== j) {
        token = state.tokens[j];
        state.tokens[j] = state.tokens[i];
        state.tokens[i] = token;
      }
    }
  }
  function strikethrough_postProcess(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    postProcess(state, state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
        postProcess(state, tokens_meta[curr].delimiters);
      }
    }
  }
  var strikethrough_default = {
    tokenize: strikethrough_tokenize,
    postProcess: strikethrough_postProcess
  };

  // node_modules/markdown-it/lib/rules_inline/emphasis.mjs
  function emphasis_tokenize(state, silent) {
    const start = state.pos;
    const marker = state.src.charCodeAt(start);
    if (silent) {
      return false;
    }
    if (marker !== 95 && marker !== 42) {
      return false;
    }
    const scanned = state.scanDelims(state.pos, marker === 42);
    for (let i = 0; i < scanned.length; i++) {
      const token = state.push("text", "", 0);
      token.content = String.fromCharCode(marker);
      state.delimiters.push({
        // Char code of the starting marker (number).
        //
        marker,
        // Total length of these series of delimiters.
        //
        length: scanned.length,
        // A position of the token this delimiter corresponds to.
        //
        token: state.tokens.length - 1,
        // If this delimiter is matched as a valid opener, `end` will be
        // equal to its position, otherwise it's `-1`.
        //
        end: -1,
        // Boolean flags that determine if this delimiter could open or close
        // an emphasis.
        //
        open: scanned.can_open,
        close: scanned.can_close
      });
    }
    state.pos += scanned.length;
    return true;
  }
  function postProcess2(state, delimiters) {
    const max = delimiters.length;
    for (let i = max - 1; i >= 0; i--) {
      const startDelim = delimiters[i];
      if (startDelim.marker !== 95 && startDelim.marker !== 42) {
        continue;
      }
      if (startDelim.end === -1) {
        continue;
      }
      const endDelim = delimiters[startDelim.end];
      const isStrong = i > 0 && delimiters[i - 1].end === startDelim.end + 1 && // check that first two markers match and adjacent
      delimiters[i - 1].marker === startDelim.marker && delimiters[i - 1].token === startDelim.token - 1 && // check that last two markers are adjacent (we can safely assume they match)
      delimiters[startDelim.end + 1].token === endDelim.token + 1;
      const ch = String.fromCharCode(startDelim.marker);
      const token_o = state.tokens[startDelim.token];
      token_o.type = isStrong ? "strong_open" : "em_open";
      token_o.tag = isStrong ? "strong" : "em";
      token_o.nesting = 1;
      token_o.markup = isStrong ? ch + ch : ch;
      token_o.content = "";
      const token_c = state.tokens[endDelim.token];
      token_c.type = isStrong ? "strong_close" : "em_close";
      token_c.tag = isStrong ? "strong" : "em";
      token_c.nesting = -1;
      token_c.markup = isStrong ? ch + ch : ch;
      token_c.content = "";
      if (isStrong) {
        state.tokens[delimiters[i - 1].token].content = "";
        state.tokens[delimiters[startDelim.end + 1].token].content = "";
        i--;
      }
    }
  }
  function emphasis_post_process(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    postProcess2(state, state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
        postProcess2(state, tokens_meta[curr].delimiters);
      }
    }
  }
  var emphasis_default = {
    tokenize: emphasis_tokenize,
    postProcess: emphasis_post_process
  };

  // node_modules/markdown-it/lib/rules_inline/link.mjs
  function link(state, silent) {
    let code2, label, res, ref;
    let href = "";
    let title = "";
    let start = state.pos;
    let parseReference = true;
    if (state.src.charCodeAt(state.pos) !== 91) {
      return false;
    }
    const oldPos = state.pos;
    const max = state.posMax;
    const labelStart = state.pos + 1;
    const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos, true);
    if (labelEnd < 0) {
      return false;
    }
    let pos = labelEnd + 1;
    if (pos < max && state.src.charCodeAt(pos) === 40) {
      parseReference = false;
      pos++;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
      if (pos >= max) {
        return false;
      }
      start = pos;
      res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
      if (res.ok) {
        href = state.md.normalizeLink(res.str);
        if (state.md.validateLink(href)) {
          pos = res.pos;
        } else {
          href = "";
        }
        start = pos;
        for (; pos < max; pos++) {
          code2 = state.src.charCodeAt(pos);
          if (!isSpace(code2) && code2 !== 10) {
            break;
          }
        }
        res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
        if (pos < max && start !== pos && res.ok) {
          title = res.str;
          pos = res.pos;
          for (; pos < max; pos++) {
            code2 = state.src.charCodeAt(pos);
            if (!isSpace(code2) && code2 !== 10) {
              break;
            }
          }
        }
      }
      if (pos >= max || state.src.charCodeAt(pos) !== 41) {
        parseReference = true;
      }
      pos++;
    }
    if (parseReference) {
      if (typeof state.env.references === "undefined") {
        return false;
      }
      if (pos < max && state.src.charCodeAt(pos) === 91) {
        start = pos + 1;
        pos = state.md.helpers.parseLinkLabel(state, pos);
        if (pos >= 0) {
          label = state.src.slice(start, pos++);
        } else {
          pos = labelEnd + 1;
        }
      } else {
        pos = labelEnd + 1;
      }
      if (!label) {
        label = state.src.slice(labelStart, labelEnd);
      }
      ref = state.env.references[normalizeReference(label)];
      if (!ref) {
        state.pos = oldPos;
        return false;
      }
      href = ref.href;
      title = ref.title;
    }
    if (!silent) {
      state.pos = labelStart;
      state.posMax = labelEnd;
      const token_o = state.push("link_open", "a", 1);
      const attrs = [["href", href]];
      token_o.attrs = attrs;
      if (title) {
        attrs.push(["title", title]);
      }
      state.linkLevel++;
      state.md.inline.tokenize(state);
      state.linkLevel--;
      state.push("link_close", "a", -1);
    }
    state.pos = pos;
    state.posMax = max;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/image.mjs
  function image(state, silent) {
    let code2, content, label, pos, ref, res, title, start;
    let href = "";
    const oldPos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(state.pos) !== 33) {
      return false;
    }
    if (state.src.charCodeAt(state.pos + 1) !== 91) {
      return false;
    }
    const labelStart = state.pos + 2;
    const labelEnd = state.md.helpers.parseLinkLabel(state, state.pos + 1, false);
    if (labelEnd < 0) {
      return false;
    }
    pos = labelEnd + 1;
    if (pos < max && state.src.charCodeAt(pos) === 40) {
      pos++;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
      if (pos >= max) {
        return false;
      }
      start = pos;
      res = state.md.helpers.parseLinkDestination(state.src, pos, state.posMax);
      if (res.ok) {
        href = state.md.normalizeLink(res.str);
        if (state.md.validateLink(href)) {
          pos = res.pos;
        } else {
          href = "";
        }
      }
      start = pos;
      for (; pos < max; pos++) {
        code2 = state.src.charCodeAt(pos);
        if (!isSpace(code2) && code2 !== 10) {
          break;
        }
      }
      res = state.md.helpers.parseLinkTitle(state.src, pos, state.posMax);
      if (pos < max && start !== pos && res.ok) {
        title = res.str;
        pos = res.pos;
        for (; pos < max; pos++) {
          code2 = state.src.charCodeAt(pos);
          if (!isSpace(code2) && code2 !== 10) {
            break;
          }
        }
      } else {
        title = "";
      }
      if (pos >= max || state.src.charCodeAt(pos) !== 41) {
        state.pos = oldPos;
        return false;
      }
      pos++;
    } else {
      if (typeof state.env.references === "undefined") {
        return false;
      }
      if (pos < max && state.src.charCodeAt(pos) === 91) {
        start = pos + 1;
        pos = state.md.helpers.parseLinkLabel(state, pos);
        if (pos >= 0) {
          label = state.src.slice(start, pos++);
        } else {
          pos = labelEnd + 1;
        }
      } else {
        pos = labelEnd + 1;
      }
      if (!label) {
        label = state.src.slice(labelStart, labelEnd);
      }
      ref = state.env.references[normalizeReference(label)];
      if (!ref) {
        state.pos = oldPos;
        return false;
      }
      href = ref.href;
      title = ref.title;
    }
    if (!silent) {
      content = state.src.slice(labelStart, labelEnd);
      const tokens = [];
      state.md.inline.parse(
        content,
        state.md,
        state.env,
        tokens
      );
      const token = state.push("image", "img", 0);
      const attrs = [["src", href], ["alt", ""]];
      token.attrs = attrs;
      token.children = tokens;
      token.content = content;
      if (title) {
        attrs.push(["title", title]);
      }
    }
    state.pos = pos;
    state.posMax = max;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/autolink.mjs
  var EMAIL_RE = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/;
  var AUTOLINK_RE = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
  function autolink(state, silent) {
    let pos = state.pos;
    if (state.src.charCodeAt(pos) !== 60) {
      return false;
    }
    const start = state.pos;
    const max = state.posMax;
    for (; ; ) {
      if (++pos >= max) return false;
      const ch = state.src.charCodeAt(pos);
      if (ch === 60) return false;
      if (ch === 62) break;
    }
    const url = state.src.slice(start + 1, pos);
    if (AUTOLINK_RE.test(url)) {
      const fullUrl = state.md.normalizeLink(url);
      if (!state.md.validateLink(fullUrl)) {
        return false;
      }
      if (!silent) {
        const token_o = state.push("link_open", "a", 1);
        token_o.attrs = [["href", fullUrl]];
        token_o.markup = "autolink";
        token_o.info = "auto";
        const token_t = state.push("text", "", 0);
        token_t.content = state.md.normalizeLinkText(url);
        const token_c = state.push("link_close", "a", -1);
        token_c.markup = "autolink";
        token_c.info = "auto";
      }
      state.pos += url.length + 2;
      return true;
    }
    if (EMAIL_RE.test(url)) {
      const fullUrl = state.md.normalizeLink("mailto:" + url);
      if (!state.md.validateLink(fullUrl)) {
        return false;
      }
      if (!silent) {
        const token_o = state.push("link_open", "a", 1);
        token_o.attrs = [["href", fullUrl]];
        token_o.markup = "autolink";
        token_o.info = "auto";
        const token_t = state.push("text", "", 0);
        token_t.content = state.md.normalizeLinkText(url);
        const token_c = state.push("link_close", "a", -1);
        token_c.markup = "autolink";
        token_c.info = "auto";
      }
      state.pos += url.length + 2;
      return true;
    }
    return false;
  }

  // node_modules/markdown-it/lib/rules_inline/html_inline.mjs
  function isLinkOpen2(str) {
    return /^<a[>\s]/i.test(str);
  }
  function isLinkClose2(str) {
    return /^<\/a\s*>/i.test(str);
  }
  function isLetter(ch) {
    const lc = ch | 32;
    return lc >= 97 && lc <= 122;
  }
  function scanSpecial(state, pos) {
    const src = state.src;
    let start;
    let terminator;
    if (src.startsWith("<!--", pos)) {
      if (src.startsWith(">", pos + 4)) {
        return pos + 5;
      }
      if (src.startsWith("->", pos + 4)) {
        return pos + 6;
      }
      start = pos + 4;
      terminator = "-->";
    } else if (src.startsWith("<![CDATA[", pos)) {
      start = pos + 9;
      terminator = "]]>";
    } else if (src.charCodeAt(pos + 1) === 63) {
      start = pos + 2;
      terminator = "?>";
    } else if (isLetter(src.charCodeAt(pos + 2))) {
      start = pos + 3;
      terminator = ">";
    } else {
      return -1;
    }
    if (state.skipHtmlSpecial) {
      return -1;
    }
    const end = src.indexOf(terminator, start);
    if (end < 0) {
      state.skipHtmlSpecial = true;
      return -1;
    }
    return end + terminator.length;
  }
  function html_inline(state, silent) {
    if (!state.md.options.html) {
      return false;
    }
    const max = state.posMax;
    const pos = state.pos;
    if (state.src.charCodeAt(pos) !== 60 || pos + 2 >= max) {
      return false;
    }
    let end;
    const ch = state.src.charCodeAt(pos + 1);
    if (ch === 33 || ch === 63) {
      end = scanSpecial(state, pos);
    } else if (ch === 47 || isLetter(ch)) {
      const match2 = state.src.slice(pos).match(HTML_OPEN_CLOSE_TAG_RE);
      end = match2 ? pos + match2[0].length : -1;
    } else {
      return false;
    }
    if (end < 0) {
      return false;
    }
    if (!silent) {
      const token = state.push("html_inline", "", 0);
      token.content = state.src.slice(pos, end);
      if (isLinkOpen2(token.content)) state.linkLevel++;
      if (isLinkClose2(token.content)) state.linkLevel--;
    }
    state.pos = end;
    return true;
  }

  // node_modules/markdown-it/lib/rules_inline/entity.mjs
  var DIGITAL_RE = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i;
  var NAMED_RE = /^&([a-z][a-z0-9]{1,31});/i;
  function entity(state, silent) {
    const pos = state.pos;
    const max = state.posMax;
    if (state.src.charCodeAt(pos) !== 38) return false;
    if (pos + 1 >= max) return false;
    const ch = state.src.charCodeAt(pos + 1);
    if (ch === 35) {
      const match2 = state.src.slice(pos).match(DIGITAL_RE);
      if (match2) {
        if (!silent) {
          const code2 = match2[1][0].toLowerCase() === "x" ? parseInt(match2[1].slice(1), 16) : parseInt(match2[1], 10);
          const token = state.push("text_special", "", 0);
          token.content = isValidEntityCode(code2) ? fromCodePoint2(code2) : fromCodePoint2(65533);
          token.markup = match2[0];
          token.info = "entity";
        }
        state.pos += match2[0].length;
        return true;
      }
    } else {
      const match2 = state.src.slice(pos).match(NAMED_RE);
      if (match2) {
        const decoded = decodeHTMLStrict(match2[0]);
        if (decoded !== match2[0]) {
          if (!silent) {
            const token = state.push("text_special", "", 0);
            token.content = decoded;
            token.markup = match2[0];
            token.info = "entity";
          }
          state.pos += match2[0].length;
          return true;
        }
      }
    }
    return false;
  }

  // node_modules/markdown-it/lib/rules_inline/balance_pairs.mjs
  function processDelimiters(delimiters) {
    const openersBottom = {};
    const max = delimiters.length;
    if (!max) return;
    let headerIdx = 0;
    let lastTokenIdx = -2;
    const jumps = [];
    for (let closerIdx = 0; closerIdx < max; closerIdx++) {
      const closer = delimiters[closerIdx];
      jumps.push(0);
      if (delimiters[headerIdx].marker !== closer.marker || lastTokenIdx !== closer.token - 1) {
        headerIdx = closerIdx;
      }
      lastTokenIdx = closer.token;
      closer.length = closer.length || 0;
      if (!closer.close) continue;
      if (!openersBottom.hasOwnProperty(closer.marker)) {
        openersBottom[closer.marker] = [-1, -1, -1, -1, -1, -1];
      }
      const minOpenerIdx = openersBottom[closer.marker][(closer.open ? 3 : 0) + closer.length % 3];
      let openerIdx = headerIdx - jumps[headerIdx] - 1;
      let newMinOpenerIdx = openerIdx;
      for (; openerIdx > minOpenerIdx; openerIdx -= jumps[openerIdx] + 1) {
        const opener = delimiters[openerIdx];
        if (opener.marker !== closer.marker) continue;
        if (opener.open && opener.end < 0) {
          let isOddMatch = false;
          if (opener.close || closer.open) {
            if ((opener.length + closer.length) % 3 === 0) {
              if (opener.length % 3 !== 0 || closer.length % 3 !== 0) {
                isOddMatch = true;
              }
            }
          }
          if (!isOddMatch) {
            const lastJump = openerIdx > 0 && !delimiters[openerIdx - 1].open ? jumps[openerIdx - 1] + 1 : 0;
            jumps[closerIdx] = closerIdx - openerIdx + lastJump;
            jumps[openerIdx] = lastJump;
            closer.open = false;
            opener.end = closerIdx;
            opener.close = false;
            newMinOpenerIdx = -1;
            lastTokenIdx = -2;
            break;
          }
        }
      }
      if (newMinOpenerIdx !== -1) {
        openersBottom[closer.marker][(closer.open ? 3 : 0) + (closer.length || 0) % 3] = newMinOpenerIdx;
      }
    }
  }
  function link_pairs(state) {
    const tokens_meta = state.tokens_meta;
    const max = state.tokens_meta.length;
    processDelimiters(state.delimiters);
    for (let curr = 0; curr < max; curr++) {
      if (tokens_meta[curr] && tokens_meta[curr].delimiters) {
        processDelimiters(tokens_meta[curr].delimiters);
      }
    }
  }

  // node_modules/markdown-it/lib/rules_inline/fragments_join.mjs
  function fragments_join(state) {
    let curr, last;
    let level = 0;
    const tokens = state.tokens;
    const max = state.tokens.length;
    for (curr = last = 0; curr < max; curr++) {
      if (tokens[curr].nesting < 0) level--;
      tokens[curr].level = level;
      if (tokens[curr].nesting > 0) level++;
      if (tokens[curr].type === "text" && curr + 1 < max && tokens[curr + 1].type === "text") {
        tokens[curr + 1].content = tokens[curr].content + tokens[curr + 1].content;
      } else {
        if (curr !== last) {
          tokens[last] = tokens[curr];
        }
        last++;
      }
    }
    if (curr !== last) {
      tokens.length = last;
    }
  }

  // node_modules/markdown-it/lib/parser_inline.mjs
  var _rules3 = [
    ["text", text],
    ["linkify", linkify2],
    ["newline", newline],
    ["escape", escape2],
    ["backticks", backtick],
    ["strikethrough", strikethrough_default.tokenize],
    ["emphasis", emphasis_default.tokenize],
    ["link", link],
    ["image", image],
    ["autolink", autolink],
    ["html_inline", html_inline],
    ["entity", entity]
  ];
  var _rules22 = [
    ["balance_pairs", link_pairs],
    ["strikethrough", strikethrough_default.postProcess],
    ["emphasis", emphasis_default.postProcess],
    // rules for pairs separate '**' into its own text tokens, which may be left unused,
    // rule below merges unused segments back with the rest of the text
    ["fragments_join", fragments_join]
  ];
  function ParserInline() {
    this.ruler = new ruler_default();
    for (let i = 0; i < _rules3.length; i++) {
      this.ruler.push(_rules3[i][0], _rules3[i][1]);
    }
    this.ruler2 = new ruler_default();
    for (let i = 0; i < _rules22.length; i++) {
      this.ruler2.push(_rules22[i][0], _rules22[i][1]);
    }
  }
  ParserInline.prototype.skipToken = function(state) {
    const pos = state.pos;
    const rules = this.ruler.getRules("");
    const len = rules.length;
    const maxNesting = state.md.options.maxNesting;
    const cache = state.cache;
    if (typeof cache[pos] !== "undefined") {
      state.pos = cache[pos];
      return;
    }
    let ok = false;
    if (state.level < maxNesting) {
      for (let i = 0; i < len; i++) {
        state.level++;
        ok = rules[i](state, true);
        state.level--;
        if (ok) {
          if (pos >= state.pos) {
            throw new Error("inline rule didn't increment state.pos");
          }
          break;
        }
      }
    } else {
      state.pos = state.posMax;
    }
    if (!ok) {
      state.pos++;
    }
    cache[pos] = state.pos;
  };
  ParserInline.prototype.tokenize = function(state) {
    const rules = this.ruler.getRules("");
    const len = rules.length;
    const end = state.posMax;
    const maxNesting = state.md.options.maxNesting;
    while (state.pos < end) {
      const prevPos = state.pos;
      let ok = false;
      if (state.level < maxNesting) {
        for (let i = 0; i < len; i++) {
          ok = rules[i](state, false);
          if (ok) {
            if (prevPos >= state.pos) {
              throw new Error("inline rule didn't increment state.pos");
            }
            break;
          }
        }
      }
      if (ok) {
        if (state.pos >= end) {
          break;
        }
        continue;
      }
      state.pending += state.src[state.pos++];
    }
    if (state.pending) {
      state.pushPending();
    }
  };
  ParserInline.prototype.parse = function(str, md2, env, outTokens) {
    const state = new this.State(str, md2, env, outTokens);
    this.tokenize(state);
    const rules = this.ruler2.getRules("");
    const len = rules.length;
    for (let i = 0; i < len; i++) {
      rules[i](state);
    }
  };
  ParserInline.prototype.State = state_inline_default;
  var parser_inline_default = ParserInline;

  // node_modules/linkify-it/lib/re.mjs
  function re_default(opts) {
    const re = {};
    opts = opts || {};
    re.src_Any = regex_default.source;
    re.src_Cc = regex_default2.source;
    re.src_Z = regex_default6.source;
    re.src_P = regex_default4.source;
    re.src_ZPCc = [re.src_Z, re.src_P, re.src_Cc].join("|");
    re.src_ZCc = [re.src_Z, re.src_Cc].join("|");
    const text_separators = "[><\uFF5C]";
    re.src_pseudo_letter = `(?:(?!${text_separators}|${re.src_ZPCc})${re.src_Any})`;
    re.src_ip4 = "(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)";
    re.src_auth = `(?:(?:(?!${re.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`;
    re.src_port = "(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?";
    re.src_host_terminator = `(?=$|${text_separators}|${re.src_ZPCc})(?!${opts["---"] ? "-(?!--)|" : "-|"}_|:\\d|\\.-|\\.(?!$|${re.src_ZPCc}))`;
    re.src_path = `(?:[/?#](?:(?!${re.src_ZCc}|${text_separators}|[()[\\]{}.,"'?!\\-;]).|\\[(?:(?!${re.src_ZCc}|\\]).)*\\]|\\((?:(?!${re.src_ZCc}|[)]).)*\\)|\\{(?:(?!${re.src_ZCc}|[}]).)*\\}|\\"(?:(?!${re.src_ZCc}|["]).)+\\"|\\'(?:(?!${re.src_ZCc}|[']).)+\\'|\\'(?=${re.src_pseudo_letter}|[-])|\\.{2,}[a-zA-Z0-9%/&]|\\.(?!${re.src_ZCc}|[.]|$)|` + (opts["---"] ? "\\-(?!--(?:[^-]|$))(?:-*)|" : "\\-+|") + // allow `,,,` in paths
    `,(?!${re.src_ZCc}|$)|;(?!${re.src_ZCc}|$)|\\!+(?!${re.src_ZCc}|[!]|$)|\\?(?!${re.src_ZCc}|[?]|$))+|\\/)?`;
    re.src_email_name = '[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]{0,63}';
    re.src_xn = "xn--[a-z0-9\\-]{1,59}";
    re.src_domain_root = // Allow letters & digits (http://test1)
    "(?:" + re.src_xn + `|${re.src_pseudo_letter}{1,63})`;
    re.src_domain = "(?:" + re.src_xn + `|(?:${re.src_pseudo_letter})|(?:${re.src_pseudo_letter}(?:-|${re.src_pseudo_letter}){0,61}${re.src_pseudo_letter}))`;
    re.src_host = `(?:(?:(?:(?:${re.src_domain})\\.)*${re.src_domain}))`;
    re.tpl_host_fuzzy = "(?:" + re.src_ip4 + `|(?:(?:(?:${re.src_domain})\\.)+(?:%TLDS%)))`;
    re.tpl_host_no_ip_fuzzy = `(?:(?:(?:${re.src_domain})\\.)+(?:%TLDS%))`;
    re.src_host_strict = re.src_host + re.src_host_terminator;
    re.tpl_host_fuzzy_strict = re.tpl_host_fuzzy + re.src_host_terminator;
    re.src_host_port_strict = re.src_host + re.src_port + re.src_host_terminator;
    re.tpl_host_port_fuzzy_strict = re.tpl_host_fuzzy + re.src_port + re.src_host_terminator;
    re.tpl_host_port_no_ip_fuzzy_strict = re.tpl_host_no_ip_fuzzy + re.src_port + re.src_host_terminator;
    re.tpl_host_fuzzy_test = `localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:${re.src_ZPCc}|>|$))`;
    re.tpl_email_fuzzy = `(^|${text_separators}|"|\\(|${re.src_ZCc})(${re.src_email_name}@${re.tpl_host_fuzzy_strict})`;
    re.tpl_link_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
    // but can start with > (markdown blockquote)
    `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uFF5C]|${re.src_ZPCc}))((?![$+<=>^\`|\uFF5C])${re.tpl_host_port_fuzzy_strict}${re.src_path})`;
    re.tpl_link_no_ip_fuzzy = // Fuzzy link can't be prepended with .:/\- and non punctuation.
    // but can start with > (markdown blockquote)
    `(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uFF5C]|${re.src_ZPCc}))((?![$+<=>^\`|\uFF5C])${re.tpl_host_port_no_ip_fuzzy_strict}${re.src_path})`;
    return re;
  }

  // node_modules/linkify-it/index.mjs
  function assign2(obj) {
    const sources = Array.prototype.slice.call(arguments, 1);
    sources.forEach(function(source) {
      if (!source) {
        return;
      }
      Object.keys(source).forEach(function(key) {
        obj[key] = source[key];
      });
    });
    return obj;
  }
  function _class2(obj) {
    return Object.prototype.toString.call(obj);
  }
  function isString2(obj) {
    return _class2(obj) === "[object String]";
  }
  function isObject(obj) {
    return _class2(obj) === "[object Object]";
  }
  function isRegExp(obj) {
    return _class2(obj) === "[object RegExp]";
  }
  function isFunction(obj) {
    return _class2(obj) === "[object Function]";
  }
  function escapeRE2(str) {
    return str.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
  }
  var defaultOptions = {
    fuzzyLink: true,
    fuzzyEmail: true,
    fuzzyIP: false
  };
  function isOptionsObj(obj) {
    return Object.keys(obj || {}).reduce(function(acc, k2) {
      return acc || defaultOptions.hasOwnProperty(k2);
    }, false);
  }
  var defaultSchemas = {
    "http:": {
      validate: function(text2, pos, self2) {
        const tail = text2.slice(pos);
        if (!self2.re.http) {
          self2.re.http = new RegExp(
            `^\\/\\/${self2.re.src_auth}${self2.re.src_host_port_strict}${self2.re.src_path}`,
            "i"
          );
        }
        if (self2.re.http.test(tail)) {
          return tail.match(self2.re.http)[0].length;
        }
        return 0;
      }
    },
    "https:": "http:",
    "ftp:": "http:",
    "//": {
      validate: function(text2, pos, self2) {
        const tail = text2.slice(pos);
        if (!self2.re.no_http) {
          self2.re.no_http = new RegExp(
            "^" + self2.re.src_auth + // Don't allow single-level domains, because of false positives like '//test'
            // with code comments
            `(?:localhost|(?:(?:${self2.re.src_domain})\\.)+${self2.re.src_domain_root})` + self2.re.src_port + self2.re.src_host_terminator + self2.re.src_path,
            "i"
          );
        }
        if (self2.re.no_http.test(tail)) {
          if (pos >= 3 && text2[pos - 3] === ":") {
            return 0;
          }
          if (pos >= 3 && text2[pos - 3] === "/") {
            return 0;
          }
          return tail.match(self2.re.no_http)[0].length;
        }
        return 0;
      }
    },
    "mailto:": {
      validate: function(text2, pos, self2) {
        const tail = text2.slice(pos);
        if (!self2.re.mailto) {
          self2.re.mailto = new RegExp(
            `^${self2.re.src_email_name}@${self2.re.src_host_strict}`,
            "i"
          );
        }
        if (self2.re.mailto.test(tail)) {
          return tail.match(self2.re.mailto)[0].length;
        }
        return 0;
      }
    }
  };
  var tlds_2ch_src_re = "a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]";
  var tlds_default = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|\u0440\u0444".split("|");
  function createValidator(re) {
    return function(text2, pos) {
      const tail = text2.slice(pos);
      if (re.test(tail)) {
        return tail.match(re)[0].length;
      }
      return 0;
    };
  }
  function createNormalizer() {
    return function(match2, self2) {
      self2.normalize(match2);
    };
  }
  function compile(self2) {
    const re = self2.re = re_default(self2.__opts__);
    const tlds2 = self2.__tlds__.slice();
    self2.onCompile();
    if (!self2.__tlds_replaced__) {
      tlds2.push(tlds_2ch_src_re);
    }
    tlds2.push(re.src_xn);
    re.src_tlds = tlds2.join("|");
    function untpl(tpl) {
      return tpl.replace("%TLDS%", re.src_tlds);
    }
    re.email_fuzzy = RegExp(untpl(re.tpl_email_fuzzy), "i");
    re.email_fuzzy_global = RegExp(untpl(re.tpl_email_fuzzy), "ig");
    re.link_fuzzy = RegExp(untpl(re.tpl_link_fuzzy), "i");
    re.link_fuzzy_global = RegExp(untpl(re.tpl_link_fuzzy), "ig");
    re.link_no_ip_fuzzy = RegExp(untpl(re.tpl_link_no_ip_fuzzy), "i");
    re.link_no_ip_fuzzy_global = RegExp(untpl(re.tpl_link_no_ip_fuzzy), "ig");
    re.host_fuzzy_test = RegExp(untpl(re.tpl_host_fuzzy_test), "i");
    const aliases = [];
    self2.__compiled__ = {};
    function schemaError(name, val) {
      throw new Error(`(LinkifyIt) Invalid schema "${name}": ${val}`);
    }
    Object.keys(self2.__schemas__).forEach(function(name) {
      const val = self2.__schemas__[name];
      if (val === null) {
        return;
      }
      const compiled = { validate: null, link: null };
      self2.__compiled__[name] = compiled;
      if (isObject(val)) {
        if (isRegExp(val.validate)) {
          compiled.validate = createValidator(val.validate);
        } else if (isFunction(val.validate)) {
          compiled.validate = val.validate;
        } else {
          schemaError(name, val);
        }
        if (isFunction(val.normalize)) {
          compiled.normalize = val.normalize;
        } else if (!val.normalize) {
          compiled.normalize = createNormalizer();
        } else {
          schemaError(name, val);
        }
        return;
      }
      if (isString2(val)) {
        aliases.push(name);
        return;
      }
      schemaError(name, val);
    });
    aliases.forEach(function(alias) {
      if (!self2.__compiled__[self2.__schemas__[alias]]) {
        return;
      }
      self2.__compiled__[alias].validate = self2.__compiled__[self2.__schemas__[alias]].validate;
      self2.__compiled__[alias].normalize = self2.__compiled__[self2.__schemas__[alias]].normalize;
    });
    self2.__compiled__[""] = { validate: null, normalize: createNormalizer() };
    const slist = Object.keys(self2.__compiled__).filter(function(name) {
      return name.length > 0 && self2.__compiled__[name];
    }).map(escapeRE2).join("|");
    self2.re.schema_test = RegExp(`(^|(?!_)(?:[><\uFF5C]|${re.src_ZPCc}))(${slist})`, "i");
    self2.re.schema_search = RegExp(`(^|(?!_)(?:[><\uFF5C]|${re.src_ZPCc}))(${slist})`, "ig");
    self2.re.schema_at_start = RegExp(`^${self2.re.schema_search.source}`, "i");
    self2.re.pretest = RegExp(
      `(${self2.re.schema_test.source})|(${self2.re.host_fuzzy_test.source})|@`,
      "i"
    );
  }
  function Match(text2, schema, index, lastIndex) {
    const raw = text2.slice(index, lastIndex);
    this.schema = schema.toLowerCase();
    this.index = index;
    this.lastIndex = lastIndex;
    this.raw = raw;
    this.text = raw;
    this.url = raw;
  }
  function LinkifyIt(schemas, options) {
    if (!(this instanceof LinkifyIt)) {
      return new LinkifyIt(schemas, options);
    }
    if (!options) {
      if (isOptionsObj(schemas)) {
        options = schemas;
        schemas = {};
      }
    }
    this.__opts__ = assign2({}, defaultOptions, options);
    this.__schemas__ = assign2({}, defaultSchemas, schemas);
    this.__compiled__ = {};
    this.__tlds__ = tlds_default;
    this.__tlds_replaced__ = false;
    this.re = {};
    compile(this);
  }
  LinkifyIt.prototype.add = function add(schema, definition) {
    this.__schemas__[schema] = definition;
    compile(this);
    return this;
  };
  LinkifyIt.prototype.set = function set(options) {
    this.__opts__ = assign2(this.__opts__, options);
    return this;
  };
  LinkifyIt.prototype.test = function test(text2) {
    if (!text2.length) {
      return false;
    }
    let m2, re;
    if (this.re.schema_test.test(text2)) {
      re = this.re.schema_search;
      re.lastIndex = 0;
      while ((m2 = re.exec(text2)) !== null) {
        if (this.testSchemaAt(text2, m2[2], re.lastIndex)) {
          return true;
        }
      }
    }
    if (this.__opts__.fuzzyLink && this.__compiled__["http:"]) {
      if (text2.search(this.re.host_fuzzy_test) >= 0) {
        if (text2.match(this.__opts__.fuzzyIP ? this.re.link_fuzzy : this.re.link_no_ip_fuzzy) !== null) {
          return true;
        }
      }
    }
    if (this.__opts__.fuzzyEmail && this.__compiled__["mailto:"]) {
      if (text2.indexOf("@") >= 0) {
        if (text2.match(this.re.email_fuzzy) !== null) {
          return true;
        }
      }
    }
    return false;
  };
  LinkifyIt.prototype.pretest = function pretest(text2) {
    return this.re.pretest.test(text2);
  };
  LinkifyIt.prototype.testSchemaAt = function testSchemaAt(text2, schema, pos) {
    if (!this.__compiled__[schema.toLowerCase()]) {
      return 0;
    }
    return this.__compiled__[schema.toLowerCase()].validate(text2, pos, this);
  };
  LinkifyIt.prototype.match = function match(text2) {
    const result = [];
    const type_schemed = [];
    const type_fuzzy_link = [];
    const type_fuzzy_email = [];
    let m2, len, re;
    function choose(a, b2) {
      if (!a) {
        return b2;
      }
      if (!b2) {
        return a;
      }
      if (a.index !== b2.index) {
        return a.index < b2.index ? a : b2;
      }
      return a.lastIndex >= b2.lastIndex ? a : b2;
    }
    if (!text2.length) {
      return null;
    }
    if (this.re.schema_test.test(text2)) {
      re = this.re.schema_search;
      re.lastIndex = 0;
      while ((m2 = re.exec(text2)) !== null) {
        len = this.testSchemaAt(text2, m2[2], re.lastIndex);
        if (len) {
          type_schemed.push({
            schema: m2[2],
            index: m2.index + m2[1].length,
            lastIndex: m2.index + m2[0].length + len
          });
        }
      }
    }
    if (this.__opts__.fuzzyLink && this.__compiled__["http:"]) {
      re = this.__opts__.fuzzyIP ? this.re.link_fuzzy_global : this.re.link_no_ip_fuzzy_global;
      re.lastIndex = 0;
      while ((m2 = re.exec(text2)) !== null) {
        type_fuzzy_link.push({
          schema: "",
          index: m2.index + m2[1].length,
          lastIndex: m2.index + m2[0].length
        });
      }
    }
    if (this.__opts__.fuzzyEmail && this.__compiled__["mailto:"]) {
      re = this.re.email_fuzzy_global;
      re.lastIndex = 0;
      while ((m2 = re.exec(text2)) !== null) {
        type_fuzzy_email.push({
          schema: "mailto:",
          index: m2.index + m2[1].length,
          lastIndex: m2.index + m2[0].length
        });
      }
    }
    const indexes = [0, 0, 0];
    let lastIndex = 0;
    for (; ; ) {
      const candidates = [
        type_schemed[indexes[0]],
        type_fuzzy_email[indexes[1]],
        type_fuzzy_link[indexes[2]]
      ];
      const candidate = choose(choose(candidates[0], candidates[1]), candidates[2]);
      if (!candidate) {
        break;
      }
      if (candidate === candidates[0]) {
        indexes[0]++;
      } else if (candidate === candidates[1]) {
        indexes[1]++;
      } else {
        indexes[2]++;
      }
      if (candidate.index < lastIndex) {
        continue;
      }
      const match2 = new Match(text2, candidate.schema, candidate.index, candidate.lastIndex);
      this.__compiled__[match2.schema].normalize(match2, this);
      result.push(match2);
      lastIndex = candidate.lastIndex;
    }
    if (result.length) {
      return result;
    }
    return null;
  };
  LinkifyIt.prototype.matchAtStart = function matchAtStart(text2) {
    if (!text2.length) return null;
    const m2 = this.re.schema_at_start.exec(text2);
    if (!m2) return null;
    const len = this.testSchemaAt(text2, m2[2], m2[0].length);
    if (!len) return null;
    const match2 = new Match(text2, m2[2], m2.index + m2[1].length, m2.index + m2[0].length + len);
    this.__compiled__[match2.schema].normalize(match2, this);
    return match2;
  };
  LinkifyIt.prototype.tlds = function tlds(list2, keepOld) {
    list2 = Array.isArray(list2) ? list2 : [list2];
    if (!keepOld) {
      this.__tlds__ = list2.slice();
      this.__tlds_replaced__ = true;
      compile(this);
      return this;
    }
    this.__tlds__ = this.__tlds__.concat(list2).sort().filter(function(el, idx, arr) {
      return el !== arr[idx - 1];
    }).reverse();
    compile(this);
    return this;
  };
  LinkifyIt.prototype.normalize = function normalize2(match2) {
    if (!match2.schema) {
      match2.url = `http://${match2.url}`;
    }
    if (match2.schema === "mailto:" && !/^mailto:/i.test(match2.url)) {
      match2.url = `mailto:${match2.url}`;
    }
  };
  LinkifyIt.prototype.onCompile = function onCompile() {
  };
  var linkify_it_default = LinkifyIt;

  // node_modules/punycode.js/punycode.es6.js
  var maxInt = 2147483647;
  var base = 36;
  var tMin = 1;
  var tMax = 26;
  var skew = 38;
  var damp = 700;
  var initialBias = 72;
  var initialN = 128;
  var delimiter = "-";
  var regexPunycode = /^xn--/;
  var regexNonASCII = /[^\0-\x7F]/;
  var regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g;
  var errors = {
    "overflow": "Overflow: input needs wider integers to process",
    "not-basic": "Illegal input >= 0x80 (not a basic code point)",
    "invalid-input": "Invalid input"
  };
  var baseMinusTMin = base - tMin;
  var floor = Math.floor;
  var stringFromCharCode = String.fromCharCode;
  function error(type) {
    throw new RangeError(errors[type]);
  }
  function map(array, callback) {
    const result = [];
    let length = array.length;
    while (length--) {
      result[length] = callback(array[length]);
    }
    return result;
  }
  function mapDomain(domain, callback) {
    const parts = domain.split("@");
    let result = "";
    if (parts.length > 1) {
      result = parts[0] + "@";
      domain = parts[1];
    }
    domain = domain.replace(regexSeparators, ".");
    const labels = domain.split(".");
    const encoded = map(labels, callback).join(".");
    return result + encoded;
  }
  function ucs2decode(string) {
    const output = [];
    let counter = 0;
    const length = string.length;
    while (counter < length) {
      const value = string.charCodeAt(counter++);
      if (value >= 55296 && value <= 56319 && counter < length) {
        const extra = string.charCodeAt(counter++);
        if ((extra & 64512) == 56320) {
          output.push(((value & 1023) << 10) + (extra & 1023) + 65536);
        } else {
          output.push(value);
          counter--;
        }
      } else {
        output.push(value);
      }
    }
    return output;
  }
  var ucs2encode = (codePoints) => String.fromCodePoint(...codePoints);
  var basicToDigit = function(codePoint) {
    if (codePoint >= 48 && codePoint < 58) {
      return 26 + (codePoint - 48);
    }
    if (codePoint >= 65 && codePoint < 91) {
      return codePoint - 65;
    }
    if (codePoint >= 97 && codePoint < 123) {
      return codePoint - 97;
    }
    return base;
  };
  var digitToBasic = function(digit, flag) {
    return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
  };
  var adapt = function(delta, numPoints, firstTime) {
    let k2 = 0;
    delta = firstTime ? floor(delta / damp) : delta >> 1;
    delta += floor(delta / numPoints);
    for (; delta > baseMinusTMin * tMax >> 1; k2 += base) {
      delta = floor(delta / baseMinusTMin);
    }
    return floor(k2 + (baseMinusTMin + 1) * delta / (delta + skew));
  };
  var decode2 = function(input) {
    const output = [];
    const inputLength = input.length;
    let i = 0;
    let n2 = initialN;
    let bias = initialBias;
    let basic = input.lastIndexOf(delimiter);
    if (basic < 0) {
      basic = 0;
    }
    for (let j = 0; j < basic; ++j) {
      if (input.charCodeAt(j) >= 128) {
        error("not-basic");
      }
      output.push(input.charCodeAt(j));
    }
    for (let index = basic > 0 ? basic + 1 : 0; index < inputLength; ) {
      const oldi = i;
      for (let w = 1, k2 = base; ; k2 += base) {
        if (index >= inputLength) {
          error("invalid-input");
        }
        const digit = basicToDigit(input.charCodeAt(index++));
        if (digit >= base) {
          error("invalid-input");
        }
        if (digit > floor((maxInt - i) / w)) {
          error("overflow");
        }
        i += digit * w;
        const t = k2 <= bias ? tMin : k2 >= bias + tMax ? tMax : k2 - bias;
        if (digit < t) {
          break;
        }
        const baseMinusT = base - t;
        if (w > floor(maxInt / baseMinusT)) {
          error("overflow");
        }
        w *= baseMinusT;
      }
      const out = output.length + 1;
      bias = adapt(i - oldi, out, oldi == 0);
      if (floor(i / out) > maxInt - n2) {
        error("overflow");
      }
      n2 += floor(i / out);
      i %= out;
      output.splice(i++, 0, n2);
    }
    return String.fromCodePoint(...output);
  };
  var encode2 = function(input) {
    const output = [];
    input = ucs2decode(input);
    const inputLength = input.length;
    let n2 = initialN;
    let delta = 0;
    let bias = initialBias;
    for (const currentValue of input) {
      if (currentValue < 128) {
        output.push(stringFromCharCode(currentValue));
      }
    }
    const basicLength = output.length;
    let handledCPCount = basicLength;
    if (basicLength) {
      output.push(delimiter);
    }
    while (handledCPCount < inputLength) {
      let m2 = maxInt;
      for (const currentValue of input) {
        if (currentValue >= n2 && currentValue < m2) {
          m2 = currentValue;
        }
      }
      const handledCPCountPlusOne = handledCPCount + 1;
      if (m2 - n2 > floor((maxInt - delta) / handledCPCountPlusOne)) {
        error("overflow");
      }
      delta += (m2 - n2) * handledCPCountPlusOne;
      n2 = m2;
      for (const currentValue of input) {
        if (currentValue < n2 && ++delta > maxInt) {
          error("overflow");
        }
        if (currentValue === n2) {
          let q = delta;
          for (let k2 = base; ; k2 += base) {
            const t = k2 <= bias ? tMin : k2 >= bias + tMax ? tMax : k2 - bias;
            if (q < t) {
              break;
            }
            const qMinusT = q - t;
            const baseMinusT = base - t;
            output.push(
              stringFromCharCode(digitToBasic(t + qMinusT % baseMinusT, 0))
            );
            q = floor(qMinusT / baseMinusT);
          }
          output.push(stringFromCharCode(digitToBasic(q, 0)));
          bias = adapt(delta, handledCPCountPlusOne, handledCPCount === basicLength);
          delta = 0;
          ++handledCPCount;
        }
      }
      ++delta;
      ++n2;
    }
    return output.join("");
  };
  var toUnicode = function(input) {
    return mapDomain(input, function(string) {
      return regexPunycode.test(string) ? decode2(string.slice(4).toLowerCase()) : string;
    });
  };
  var toASCII = function(input) {
    return mapDomain(input, function(string) {
      return regexNonASCII.test(string) ? "xn--" + encode2(string) : string;
    });
  };
  var punycode = {
    /**
     * A string representing the current Punycode.js version number.
     * @memberOf punycode
     * @type String
     */
    "version": "2.3.1",
    /**
     * An object of methods to convert from JavaScript's internal character
     * representation (UCS-2) to Unicode code points, and back.
     * @see <https://mathiasbynens.be/notes/javascript-encoding>
     * @memberOf punycode
     * @type Object
     */
    "ucs2": {
      "decode": ucs2decode,
      "encode": ucs2encode
    },
    "decode": decode2,
    "encode": encode2,
    "toASCII": toASCII,
    "toUnicode": toUnicode
  };
  var punycode_es6_default = punycode;

  // node_modules/markdown-it/lib/presets/default.mjs
  var default_default = {
    options: {
      // Enable HTML tags in source
      html: false,
      // Use '/' to close single tags (<br />)
      xhtmlOut: false,
      // Convert '\n' in paragraphs into <br>
      breaks: false,
      // CSS language prefix for fenced blocks
      langPrefix: "language-",
      // autoconvert URL-like texts to links
      linkify: false,
      // Enable some language-neutral replacements + quotes beautification
      typographer: false,
      // Double + single quotes replacement pairs, when typographer enabled,
      // and smartquotes on. Could be either a String or an Array.
      //
      // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
      // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
      quotes: "\u201C\u201D\u2018\u2019",
      /* “”‘’ */
      // Highlighter function. Should return escaped HTML,
      // or '' if the source string is not changed and should be escaped externaly.
      // If result starts with <pre... internal wrapper is skipped.
      //
      // function (/*str, lang*/) { return ''; }
      //
      highlight: null,
      // Internal protection, recursion limit
      maxNesting: 100
    },
    components: {
      core: {},
      block: {},
      inline: {}
    }
  };

  // node_modules/markdown-it/lib/presets/zero.mjs
  var zero_default = {
    options: {
      // Enable HTML tags in source
      html: false,
      // Use '/' to close single tags (<br />)
      xhtmlOut: false,
      // Convert '\n' in paragraphs into <br>
      breaks: false,
      // CSS language prefix for fenced blocks
      langPrefix: "language-",
      // autoconvert URL-like texts to links
      linkify: false,
      // Enable some language-neutral replacements + quotes beautification
      typographer: false,
      // Double + single quotes replacement pairs, when typographer enabled,
      // and smartquotes on. Could be either a String or an Array.
      //
      // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
      // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
      quotes: "\u201C\u201D\u2018\u2019",
      /* “”‘’ */
      // Highlighter function. Should return escaped HTML,
      // or '' if the source string is not changed and should be escaped externaly.
      // If result starts with <pre... internal wrapper is skipped.
      //
      // function (/*str, lang*/) { return ''; }
      //
      highlight: null,
      // Internal protection, recursion limit
      maxNesting: 20
    },
    components: {
      core: {
        rules: [
          "normalize",
          "block",
          "inline",
          "text_join"
        ]
      },
      block: {
        rules: [
          "paragraph"
        ]
      },
      inline: {
        rules: [
          "text"
        ],
        rules2: [
          "balance_pairs",
          "fragments_join"
        ]
      }
    }
  };

  // node_modules/markdown-it/lib/presets/commonmark.mjs
  var commonmark_default = {
    options: {
      // Enable HTML tags in source
      html: true,
      // Use '/' to close single tags (<br />)
      xhtmlOut: true,
      // Convert '\n' in paragraphs into <br>
      breaks: false,
      // CSS language prefix for fenced blocks
      langPrefix: "language-",
      // autoconvert URL-like texts to links
      linkify: false,
      // Enable some language-neutral replacements + quotes beautification
      typographer: false,
      // Double + single quotes replacement pairs, when typographer enabled,
      // and smartquotes on. Could be either a String or an Array.
      //
      // For example, you can use '«»„“' for Russian, '„“‚‘' for German,
      // and ['«\xA0', '\xA0»', '‹\xA0', '\xA0›'] for French (including nbsp).
      quotes: "\u201C\u201D\u2018\u2019",
      /* “”‘’ */
      // Highlighter function. Should return escaped HTML,
      // or '' if the source string is not changed and should be escaped externaly.
      // If result starts with <pre... internal wrapper is skipped.
      //
      // function (/*str, lang*/) { return ''; }
      //
      highlight: null,
      // Internal protection, recursion limit
      maxNesting: 20
    },
    components: {
      core: {
        rules: [
          "normalize",
          "block",
          "inline",
          "text_join"
        ]
      },
      block: {
        rules: [
          "blockquote",
          "code",
          "fence",
          "heading",
          "hr",
          "html_block",
          "lheading",
          "list",
          "reference",
          "paragraph"
        ]
      },
      inline: {
        rules: [
          "autolink",
          "backticks",
          "emphasis",
          "entity",
          "escape",
          "html_inline",
          "image",
          "link",
          "newline",
          "text"
        ],
        rules2: [
          "balance_pairs",
          "emphasis",
          "fragments_join"
        ]
      }
    }
  };

  // node_modules/markdown-it/lib/index.mjs
  var config = {
    default: default_default,
    zero: zero_default,
    commonmark: commonmark_default
  };
  var BAD_PROTO_RE = /^(vbscript|javascript|file|data):/;
  var GOOD_DATA_RE = /^data:image\/(gif|png|jpeg|webp);/;
  function validateLink(url) {
    const str = url.trim().toLowerCase();
    return BAD_PROTO_RE.test(str) ? GOOD_DATA_RE.test(str) : true;
  }
  var RECODE_HOSTNAME_FOR = ["http:", "https:", "mailto:"];
  function normalizeLink(url) {
    const parsed = parse_default(url, true);
    if (parsed.hostname) {
      if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) {
        try {
          parsed.hostname = punycode_es6_default.toASCII(parsed.hostname);
        } catch (er) {
        }
      }
    }
    return encode_default(format(parsed));
  }
  function normalizeLinkText(url) {
    const parsed = parse_default(url, true);
    if (parsed.hostname) {
      if (!parsed.protocol || RECODE_HOSTNAME_FOR.indexOf(parsed.protocol) >= 0) {
        try {
          parsed.hostname = punycode_es6_default.toUnicode(parsed.hostname);
        } catch (er) {
        }
      }
    }
    return decode_default(format(parsed), decode_default.defaultChars + "%");
  }
  function MarkdownIt(presetName, options) {
    if (!(this instanceof MarkdownIt)) {
      return new MarkdownIt(presetName, options);
    }
    if (!options) {
      if (!isString(presetName)) {
        options = presetName || {};
        presetName = "default";
      }
    }
    this.inline = new parser_inline_default();
    this.block = new parser_block_default();
    this.core = new parser_core_default();
    this.renderer = new renderer_default();
    this.linkify = new linkify_it_default();
    this.validateLink = validateLink;
    this.normalizeLink = normalizeLink;
    this.normalizeLinkText = normalizeLinkText;
    this.utils = utils_exports;
    this.helpers = assign({}, helpers_exports);
    this.options = {};
    this.configure(presetName);
    if (options) {
      this.set(options);
    }
  }
  MarkdownIt.prototype.set = function(options) {
    assign(this.options, options);
    return this;
  };
  MarkdownIt.prototype.configure = function(presets2) {
    const self2 = this;
    if (isString(presets2)) {
      const presetName = presets2;
      presets2 = config[presetName];
      if (!presets2) {
        throw new Error('Wrong `markdown-it` preset "' + presetName + '", check name');
      }
    }
    if (!presets2) {
      throw new Error("Wrong `markdown-it` preset, can't be empty");
    }
    if (presets2.options) {
      self2.set(presets2.options);
    }
    if (presets2.components) {
      Object.keys(presets2.components).forEach(function(name) {
        if (presets2.components[name].rules) {
          self2[name].ruler.enableOnly(presets2.components[name].rules);
        }
        if (presets2.components[name].rules2) {
          self2[name].ruler2.enableOnly(presets2.components[name].rules2);
        }
      });
    }
    return this;
  };
  MarkdownIt.prototype.enable = function(list2, ignoreInvalid) {
    let result = [];
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    ["core", "block", "inline"].forEach(function(chain) {
      result = result.concat(this[chain].ruler.enable(list2, true));
    }, this);
    result = result.concat(this.inline.ruler2.enable(list2, true));
    const missed = list2.filter(function(name) {
      return result.indexOf(name) < 0;
    });
    if (missed.length && !ignoreInvalid) {
      throw new Error("MarkdownIt. Failed to enable unknown rule(s): " + missed);
    }
    return this;
  };
  MarkdownIt.prototype.disable = function(list2, ignoreInvalid) {
    let result = [];
    if (!Array.isArray(list2)) {
      list2 = [list2];
    }
    ["core", "block", "inline"].forEach(function(chain) {
      result = result.concat(this[chain].ruler.disable(list2, true));
    }, this);
    result = result.concat(this.inline.ruler2.disable(list2, true));
    const missed = list2.filter(function(name) {
      return result.indexOf(name) < 0;
    });
    if (missed.length && !ignoreInvalid) {
      throw new Error("MarkdownIt. Failed to disable unknown rule(s): " + missed);
    }
    return this;
  };
  MarkdownIt.prototype.use = function(plugin) {
    const args = [this].concat(Array.prototype.slice.call(arguments, 1));
    plugin.apply(plugin, args);
    return this;
  };
  MarkdownIt.prototype.parse = function(src, env) {
    if (typeof src !== "string") {
      throw new Error("Input data should be a String");
    }
    const state = new this.core.State(src, this, env);
    this.core.process(state);
    return state.tokens;
  };
  MarkdownIt.prototype.render = function(src, env) {
    env = env || {};
    return this.renderer.render(this.parse(src, env), this.options, env);
  };
  MarkdownIt.prototype.parseInline = function(src, env) {
    const state = new this.core.State(src, this, env);
    state.inlineMode = true;
    this.core.process(state);
    return state.tokens;
  };
  MarkdownIt.prototype.renderInline = function(src, env) {
    env = env || {};
    return this.renderer.render(this.parseInline(src, env), this.options, env);
  };
  var lib_default = MarkdownIt;

  // src/ui/markdown.js
  var md = new lib_default({ html: false, breaks: true, linkify: true }).disable("image");
  for (const method of ["test", "match", "matchAtStart"]) {
    const original = md.linkify[method].bind(md.linkify);
    md.linkify[method] = (value) => original(value.replace(/[，。；！？、：“”‘’《》（）【】]/g, " "));
  }
  md.renderer.rules.table_open = () => '<div class="qb-table-wrap" tabindex="0" role="region" aria-label="\u6570\u636E\u8868\u683C"><table>';
  md.renderer.rules.table_close = () => "</table></div>";
  md.renderer.rules.link_open = (tokens, i, options, env, renderer) => {
    tokens[i].attrSet("target", "_blank");
    tokens[i].attrSet("rel", "noopener noreferrer");
    return renderer.renderToken(tokens, i, options);
  };
  var renderMarkdown = (text2) => md.render(text2);

  // src/ui/output.jsx
  function decorateTable(table2) {
    for (const cell of table2.querySelectorAll("td")) {
      if (/^[+−-]?[¥￥$€]?[\d,.]+(?:%|元)?$/.test(cell.textContent.trim())) cell.classList.add("qb-number");
    }
    for (const header of table2.querySelectorAll("thead th")) {
      header.scope = "col";
      const first = table2.tBodies[0]?.rows[0]?.cells[header.cellIndex];
      if (first?.classList.contains("qb-number")) header.classList.add("qb-number");
    }
  }
  function enlargeTable(table2) {
    const dialog = document.createElement("dialog");
    dialog.className = "qb-wide";
    dialog.setAttribute("data-window-drag-exclude", "");
    dialog.setAttribute("aria-label", "\u8868\u683C\u9884\u89C8");
    dialog.addEventListener("keydown", (e) => trapDialogTab(dialog, e));
    const close = document.createElement("button");
    close.textContent = "\u5173\u95ED";
    close.onclick = () => dialog.close();
    dialog.onclose = () => dialog.remove();
    const region = table2.parentElement.cloneNode(false);
    region.append(table2.cloneNode(true));
    dialog.append(close, region);
    table2.closest(".qb").append(dialog);
    dialog.showModal();
  }
  function outputComponents(React) {
    const RichText = React.memo(function RichText2({ text: text2 }) {
      const ref = React.useRef(null);
      const html = React.useMemo(() => renderMarkdown(text2), [text2]);
      React.useLayoutEffect(() => {
        const buttons = [];
        for (const code2 of ref.current.querySelectorAll("pre > code")) {
          const copy = document.createElement("button");
          copy.textContent = "\u590D\u5236";
          copy.onclick = async () => {
            try {
              await navigator.clipboard.writeText(code2.textContent);
              copy.textContent = "\u5DF2\u590D\u5236";
            } catch {
              copy.textContent = "\u65E0\u6CD5\u590D\u5236\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9";
            }
          };
          code2.before(copy);
          buttons.push(copy);
          if (code2.classList.contains("language-diff")) {
            code2.replaceChildren(
              ...code2.textContent.split(/(?<=\n)/).map((line) => {
                const span = document.createElement("span");
                span.textContent = line;
                span.className = line.startsWith("+") ? "qb-added" : line.startsWith("-") ? "qb-removed" : "";
                return span;
              })
            );
          }
        }
        for (const table2 of ref.current.querySelectorAll("table")) {
          decorateTable(table2);
          const bar = document.createElement("div");
          bar.className = "qb-table-tools";
          const expand = document.createElement("button");
          expand.textContent = "\u5C55\u5F00\u8868\u683C";
          expand.onclick = () => enlargeTable(table2);
          const copy = document.createElement("button");
          copy.textContent = "\u590D\u5236\u8868\u683C";
          copy.onclick = async () => {
            try {
              await navigator.clipboard.writeText(table2.innerText);
              copy.textContent = "\u5DF2\u590D\u5236";
            } catch {
              copy.textContent = "\u8BF7\u624B\u52A8\u590D\u5236";
            }
          };
          bar.append(copy, expand);
          table2.parentElement.before(bar);
          buttons.push(bar);
        }
        return () => buttons.forEach((b2) => b2.remove());
      }, [html]);
      return /* @__PURE__ */ React.createElement("div", { ref, className: "qb-rich", dangerouslySetInnerHTML: { __html: html } });
    });
    return { RichText };
  }
  function encodeFiles(files) {
    return Promise.all(
      files.map(
        (file) => new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve({ name: file.name, type: file.type, data: reader.result.split(",")[1] });
          reader.onerror = () => reject(new Error("\u65E0\u6CD5\u8BFB\u53D6 " + file.name));
          reader.readAsDataURL(file);
        })
      )
    );
  }

  // src/ui/message-input.jsx
  function referenceAt(input) {
    const { value, selectionStart: end, selectionEnd } = input;
    if (end !== selectionEnd) return null;
    const match2 = /(?:^|[^\w@＠.+-])[@＠]([^\s@＠]*)$/u.exec(value.slice(0, end));
    return match2 ? { start: end - match2[1].length - 1, end, query: match2[1].toLowerCase() } : null;
  }
  function messageInput(React, Icon, displayMessage2) {
    return function MessageInput({ box, text: text2, edit, send, addFiles, bots, artifacts, messages, ...props }) {
      const listId = React.useId();
      const list2 = React.useRef(null);
      const [token, setToken] = React.useState(null);
      const [selected, select] = React.useState(0);
      const choices = React.useMemo(() => {
        if (!token) return [];
        const recent = messages.filter((m2) => m2.text).slice(-5).reverse();
        return [
          ...bots.map((b2) => ({ icon: "AtSign", kind: "Bot", title: b2.name, value: "@" + b2.name })),
          ...(artifacts || []).map((f2) => ({
            icon: "File",
            kind: "\u6587\u4EF6",
            title: f2.filename,
            value: f2.filename + " (" + f2.fileId + ")"
          })),
          ...recent.map((m2) => ({
            icon: "MessageSquare",
            kind: m2.role === "user" ? "\u6211\u7684\u6D88\u606F" : "Bot \u56DE\u590D",
            title: displayMessage2(m2.text).replace(/\s+/g, " "),
            value: "\u300C" + displayMessage2(m2.text) + "\u300D"
          }))
        ].filter((c) => c.title.toLowerCase().includes(token.query));
      }, [token, bots, artifacts, messages]);
      const index = Math.min(selected, choices.length - 1);
      React.useLayoutEffect(() => {
        list2.current?.children[index]?.scrollIntoView({ block: "nearest" });
      }, [index, token]);
      function update(input) {
        setToken(referenceAt(input));
        select(0);
      }
      function insert(choice) {
        setToken(null);
        if (!choice) return;
        const tail = text2.slice(token.end);
        const head = text2.slice(0, token.start) + choice.value + (/^[\s\p{P}]/u.test(tail) ? "" : " ");
        edit(head + tail);
        const input = box.current;
        requestAnimationFrame(() => {
          if (!input?.isConnected || input.value !== head + tail) return;
          input.focus({ preventScroll: true });
          input.setSelectionRange(head.length, head.length);
        });
      }
      function onBlur(e) {
        if (!e.relatedTarget || e.relatedTarget !== box.current && e.relatedTarget !== list2.current)
          setToken(null);
      }
      function keyDown(e) {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if (token && e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          box.current?.focus({ preventScroll: true });
          setToken(null);
        } else if (token && choices.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
          e.preventDefault();
          select((index + choices.length + (e.key === "ArrowDown" ? 1 : -1)) % choices.length);
        } else if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          if (token) insert(choices[index]);
          else void send();
        }
      }
      return /* @__PURE__ */ React.createElement(React.Fragment, null, token && (choices.length ? /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "qb-mentions",
          ref: list2,
          id: listId,
          role: "listbox",
          "aria-label": "\u53EF\u5F15\u7528\u5185\u5BB9",
          tabIndex: 0,
          "aria-activedescendant": listId + "-" + index,
          onBlur,
          onKeyDown: keyDown
        },
        choices.map((choice, i) => /* @__PURE__ */ React.createElement(
          "div",
          {
            key: i,
            id: listId + "-" + i,
            role: "option",
            "aria-selected": i === index,
            onMouseDown: (e) => e.preventDefault(),
            onClick: () => insert(choice)
          },
          /* @__PURE__ */ React.createElement(Icon, { name: choice.icon }),
          /* @__PURE__ */ React.createElement("span", null, choice.title),
          /* @__PURE__ */ React.createElement("small", null, choice.kind)
        ))
      ) : /* @__PURE__ */ React.createElement("div", { className: "qb-mentions", role: "status" }, "\u6CA1\u6709\u5339\u914D\u7684 Bot\u3001\u6587\u4EF6\u6216\u6700\u8FD1\u6D88\u606F")), /* @__PURE__ */ React.createElement(
        "textarea",
        {
          ...props,
          ref: box,
          "data-testid": "qoder-bot-composer-input",
          "aria-label": "\u53D1\u9001\u7ED9 Bot \u7684\u6307\u4EE4",
          "aria-autocomplete": "list",
          "aria-controls": choices.length ? listId : void 0,
          "aria-activedescendant": index >= 0 ? listId + "-" + index : void 0,
          value: text2,
          rows: 2,
          onChange: (e) => {
            edit(e.target.value);
            if (!e.nativeEvent.isComposing) update(e.target);
          },
          onCompositionStart: () => setToken(null),
          onCompositionEnd: (e) => update(e.currentTarget),
          onSelect: (e) => {
            if (token && (e.currentTarget.selectionStart !== token.end || e.currentTarget.selectionEnd !== token.end))
              setToken(null);
          },
          onBlur,
          onPaste: (e) => {
            if (e.clipboardData.files.length) {
              e.preventDefault();
              setToken(null);
              addFiles(e.clipboardData.files);
            }
          },
          onKeyDown: keyDown
        }
      ));
    };
  }

  // src/ui/conversation.jsx
  var titles = {
    browser_navigate: "\u6253\u5F00\u7F51\u9875",
    browser_screenshot: "\u622A\u53D6\u7F51\u9875",
    browser_get_title: "\u8BFB\u53D6\u6807\u9898",
    browser_get_attr: "\u8BFB\u53D6\u9875\u9762\u5C5E\u6027",
    browser_get_count: "\u68C0\u67E5\u9875\u9762\u5143\u7D20",
    Bash: "\u6267\u884C\u547D\u4EE4",
    Read: "\u8BFB\u53D6\u6587\u4EF6",
    Write: "\u5199\u5165\u6587\u4EF6",
    Edit: "\u7F16\u8F91\u6587\u4EF6",
    Glob: "\u67E5\u627E\u6587\u4EF6",
    Grep: "\u68C0\u7D22\u5185\u5BB9",
    WebFetch: "\u8BBF\u95EE\u7F51\u9875",
    WebSearch: "\u641C\u7D22\u7F51\u9875",
    TodoWrite: "\u66F4\u65B0\u6E05\u5355",
    DeliverArtifacts: "\u4EA4\u4ED8\u6587\u4EF6",
    manage_bot_routine: "\u7BA1\u7406\u5B9A\u65F6\u4EFB\u52A1",
    delegate_to_bot: "\u8F6C\u4EA4\u5176\u4ED6 Bot",
    create_agent: "\u5524\u9192\u534F\u4F5C\u6210\u5458",
    send_message: "\u53D1\u9001\u534F\u4F5C\u6D88\u606F",
    wait_agent: "\u7B49\u5F85\u6210\u5458\u56DE\u590D",
    close_agent: "\u7ED3\u675F\u6210\u5458\u4EFB\u52A1"
  };
  function stepTitle(step) {
    const name = step.title?.split("/").at(-1);
    if (Object.hasOwn(titles, name)) return titles[name];
    return step.title?.replace(/^[^ ]+\s*派生 Worker 子智能体:\s*/, "\u6D3E\u53D1\u6210\u5458 \xB7 ").replace(/^[^ ]+\s*委派(?:子)?任务\s*→\s*/, "\u5206\u6D3E\u4EFB\u52A1 \u2192 ").replace(/^[^ ]+\s*收到 Worker 汇报\s*←\s*/, "\u6536\u5230\u6C47\u62A5 \u2190 ").replace(/^[^ ]+ Worker (?=子线程)/, "").replace(/^[^ ]+ 交付产物: /, "\u5DF2\u4EA4\u4ED8 \xB7 ");
  }
  function conversationComponents(React) {
    function ActivityList({ activities, formatTime }) {
      if (!activities.length) return /* @__PURE__ */ React.createElement("small", null, "\u6682\u65E0\u6267\u884C\u8BB0\u5F55");
      return /* @__PURE__ */ React.createElement("div", { className: "qb-events" }, activities.map((act) => {
        const name = stepTitle(act);
        const row = /* @__PURE__ */ React.createElement("span", { className: "qb-event" }, /* @__PURE__ */ React.createElement("span", null, name), act.timestamp && /* @__PURE__ */ React.createElement("small", { title: new Date(act.timestamp).toLocaleString() }, formatTime(act.timestamp)));
        if (!act.detail && name === act.title) return /* @__PURE__ */ React.createElement("div", { key: act.id }, row);
        return /* @__PURE__ */ React.createElement("details", { key: act.id }, /* @__PURE__ */ React.createElement("summary", null, row), name !== act.title && /* @__PURE__ */ React.createElement("small", null, act.title), act.detail && /* @__PURE__ */ React.createElement("code", null, act.detail));
      }));
    }
    function MessageList({ children, submitted, approval }) {
      const viewport = React.useRef(null);
      const body = React.useRef(null);
      const follow = React.useRef(true);
      const lastBottom = React.useRef(0);
      const align = React.useCallback(() => {
        const el = viewport.current;
        if (!el) return;
        el.scrollTop = el.scrollHeight;
        lastBottom.current = el.scrollTop;
      }, []);
      const [away, setAway] = React.useState(false);
      const jump = React.useCallback(() => {
        follow.current = true;
        setAway(false);
        align();
      }, [align]);
      React.useLayoutEffect(() => {
        const el = viewport.current;
        const resize = new ResizeObserver(() => {
          if (!el.clientHeight) return;
          if (follow.current) align();
          else if (el.scrollHeight - el.clientHeight - el.scrollTop < 32) jump();
          else setAway(true);
        });
        resize.observe(el);
        resize.observe(body.current);
        return () => resize.disconnect();
      }, [jump]);
      React.useLayoutEffect(jump, [jump, submitted]);
      const onScroll = (e) => {
        const el = e.currentTarget;
        if (!el.clientHeight) return;
        if (follow.current && el.scrollTop >= lastBottom.current) return;
        follow.current = el.scrollHeight - el.clientHeight - el.scrollTop < 32;
        if (follow.current) lastBottom.current = el.scrollTop;
        setAway(!follow.current);
      };
      return /* @__PURE__ */ React.createElement("div", { className: "qb-scroll-area" }, /* @__PURE__ */ React.createElement("div", { "data-testid": "qoder-bot-message-list", className: "qb-scroll", ref: viewport, onScroll }, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "qb-transcript",
          ref: body,
          onClickCapture: (event) => {
            if (event.target.closest("details:not([open]) > summary")) follow.current = false;
          }
        },
        children
      )), away && /* @__PURE__ */ React.createElement("button", { className: "qb-jump", type: "button", onClick: jump }, approval ? "\u67E5\u770B\u5F85\u5BA1\u6279\u64CD\u4F5C" : "\u67E5\u770B\u6700\u65B0\u7ED3\u679C", " \u2193"));
    }
    function StepChain({ steps, failed }) {
      if (!steps?.length) return null;
      return /* @__PURE__ */ React.createElement("details", { "data-testid": "bot-message-steps", className: "qb-steps", open: failed || void 0 }, /* @__PURE__ */ React.createElement("summary", null, failed ? "\u6267\u884C\u5F02\u5E38" : "\u6267\u884C\u8FC7\u7A0B", " \xB7 ", steps.length, " \u6B65"), /* @__PURE__ */ React.createElement("ol", null, steps.map((s, i) => /* @__PURE__ */ React.createElement("li", { key: s.id || i }, /* @__PURE__ */ React.createElement("strong", { title: s.title }, stepTitle(s)), s.detail && /* @__PURE__ */ React.createElement("code", null, s.detail)))));
    }
    function Progress({ startedAt, latest, syncedAt, stage, sending }) {
      const [now, tick] = React.useState(Date.now);
      React.useEffect(() => {
        const timer = setInterval(() => tick(Date.now()), 1e3);
        return () => clearInterval(timer);
      }, []);
      const elapsed = (date) => Math.max(0, Math.floor((now - date) / 1e3));
      const start = Date.parse(startedAt);
      const last = Date.parse(latest?.timestamp);
      const step = latest && (!Number.isFinite(start) || last >= start) ? latest : null;
      const description = step && stepTitle(step);
      const quiet = Number.isFinite(start) && elapsed(step ? last : start) >= 12;
      return /* @__PURE__ */ React.createElement("div", { className: "qb-progress" }, /* @__PURE__ */ React.createElement("span", null, sending ? "\u6B63\u5728\u63D0\u4EA4\u6307\u4EE4" : stage === "rescheduling" ? "\u91CD\u65B0\u8C03\u5EA6\u4E2D" : description ? "\u6700\u8FD1\u4E00\u6B65 \xB7 " + description : "\u5DF2\u63D0\u4EA4\uFF0C\u7B49\u5F85\u4E91\u7AEF\u8FD4\u56DE"), Number.isFinite(start) && !sending && /* @__PURE__ */ React.createElement("span", null, "\u5DF2\u7528 ", elapsed(start), " \u79D2"), !sending && quiet && /* @__PURE__ */ React.createElement("small", null, "\u7B49\u5F85\u4E0B\u4E00\u6761\u4E8B\u4EF6 \xB7 \u4E0A\u6B21\u540C\u6B65 ", syncedAt ? new Date(syncedAt).toLocaleTimeString() : "\u672A\u77E5"));
    }
    return { MessageList, StepChain, Progress, ActivityList };
  }

  // src/ui/chat.jsx
  var displayMessage = (text2) => text2.replace(/\n附件路径 \/mnt\/session\/uploads\/file_[a-z0-9_]+-([^\n/]+)(?=\n|$)/gi, "\n\u9644\u4EF6 \xB7 $1");
  var suggestions = (bot) => bot.isTeam ? [
    ["\u5206\u914D\u4EFB\u52A1", "\u628A\u5F53\u524D\u76EE\u6807\u62C6\u6210\u53EF\u5E76\u884C\u6267\u884C\u7684\u5B50\u4EFB\u52A1\uFF0C\u5217\u51FA\u8D1F\u8D23\u4EBA\u548C\u9884\u671F\u4EA4\u4ED8\u7269\uFF0C\u7B49\u6211\u786E\u8BA4\u3002"],
    ["\u6C47\u603B\u8FDB\u5EA6", "\u6C47\u603B\u6BCF\u4E2A\u6210\u5458\u7684\u4EFB\u52A1\u8FDB\u5EA6\uFF0C\u6807\u51FA\u9700\u8981\u6211\u51B3\u5B9A\u7684\u95EE\u9898\u3002"]
  ] : bot.browserEnabled ? [
    ["\u68C0\u67E5\u7F51\u9875", "\u8BF7\u6838\u5BF9\u6807\u9898\u548C\u7AD9\u5185\u94FE\u63A5\uFF0C\u4EA4\u4ED8\u9996\u5C4F\u622A\u56FE\u5E76\u6C47\u62A5\u68C0\u67E5\u7ED3\u679C\u3002\u9875\u9762\u5730\u5740\u4E3A "],
    ["\u6574\u7406\u7F51\u9875\u5185\u5BB9", "\u8BF7\u6574\u7406\u76EE\u6807\u9875\u9762\u7684\u6838\u5FC3\u5185\u5BB9\u548C\u6765\u6E90\uFF0C\u6309\u4E3B\u9898\u5217\u6210\u8868\u683C\u3002\u9875\u9762\u5730\u5740\u4E3A "]
  ] : [
    ["\u67E5\u770B\u5DE5\u4F5C\u73AF\u5883", "\u5217\u51FA\u5F53\u524D\u4E91\u7535\u8111\u4E2D\u53EF\u7528\u7684\u5DE5\u5177\u548C\u5DE5\u4F5C\u76EE\u5F55\u3002"],
    ["\u6574\u7406\u9644\u4EF6", "\u8BFB\u53D6\u6211\u4E0A\u4F20\u7684\u9644\u4EF6\uFF0C\u5F52\u7EB3\u5173\u952E\u6570\u636E\u5E76\u4EE5\u8868\u683C\u6C47\u603B\uFF0C\u6807\u8BB0\u9700\u8981\u590D\u6838\u7684\u5730\u65B9\u3002"]
  ];
  function chatPanel(React, { Icon, Action, Blank, RichText, Approval, useDraft }) {
    const { MessageList, StepChain, Progress } = conversationComponents(React);
    const MessageInput = messageInput(React, Icon, displayMessage);
    function Intro({ bot, fill, go }) {
      return /* @__PURE__ */ React.createElement("div", { className: "qb-intro" }, /* @__PURE__ */ React.createElement(Icon, { name: botIcon(bot), size: 30 }), /* @__PURE__ */ React.createElement("h2", null, bot.name), /* @__PURE__ */ React.createElement("p", null, bot.description || "\u63CF\u8FF0\u8981\u5B8C\u6210\u7684\u4EFB\u52A1\uFF0C\u4E5F\u53EF\u4EE5\u5148\u6DFB\u52A0\u8981\u5904\u7406\u7684\u6587\u4EF6\u3002"), /* @__PURE__ */ React.createElement("div", null, suggestions(bot).map(([label, text2], i) => /* @__PURE__ */ React.createElement("button", { key: i, "data-testid": "qoder-starter-prompt-" + i, onClick: () => fill(text2) }, /* @__PURE__ */ React.createElement(Icon, { name: i ? "FileText" : botIcon(bot) }), /* @__PURE__ */ React.createElement("span", null, label), /* @__PURE__ */ React.createElement(Icon, { name: "CornerDownLeft", size: 14 }))), /* @__PURE__ */ React.createElement("button", { onClick: () => go("tasks") }, /* @__PURE__ */ React.createElement(Icon, { name: "History" }), /* @__PURE__ */ React.createElement("span", null, "\u7EE7\u7EED\u4E4B\u524D\u7684\u4EFB\u52A1"), /* @__PURE__ */ React.createElement(Icon, { name: "ChevronRight", size: 14 }))));
    }
    function Message({ msg, bot, bots, openFile, openTask, fill, notify }) {
      const articleRef = React.useRef(null);
      const mine = msg.role === "user", text2 = mine ? displayMessage(msg.text || "") : msg.text || "";
      const handoffs = (msg.steps || []).filter((s) => s.kind === "handoff" && s.handoffTargetBot);
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(text2);
          notify("ok", "\u5DF2\u590D\u5236\u6D88\u606F");
        } catch {
          notify("err", "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u6587\u5B57");
        }
      };
      const quoteOrEdit = () => {
        if (mine) {
          fill(text2);
          return;
        }
        let selectedSnippet = "";
        const sel = typeof window !== "undefined" && window.getSelection ? window.getSelection() : null;
        const host = articleRef.current;
        if (sel && !sel.isCollapsed && sel.rangeCount > 0 && host) {
          if (host.contains(sel.anchorNode) && host.contains(sel.focusNode)) {
            selectedSnippet = sel.toString();
          }
        }
        const formatted = formatQuoteText(selectedSnippet, text2);
        if (formatted) fill(formatted);
      };
      return /* @__PURE__ */ React.createElement(
        "article",
        {
          ref: articleRef,
          "data-message-id": msg.id,
          tabIndex: -1,
          "data-testid": mine ? "qoder-msg-user" : "qoder-msg-assistant",
          className: "qb-message " + (mine ? "qb-user" : "qb-answer")
        },
        !mine && /* @__PURE__ */ React.createElement("div", { className: "qb-byline" }, /* @__PURE__ */ React.createElement(Icon, { name: botIcon(bot), size: 18 }), /* @__PURE__ */ React.createElement("strong", null, bot.name), /* @__PURE__ */ React.createElement("small", null, msg.timestamp && formatTimeAgo(msg.timestamp))),
        /* @__PURE__ */ React.createElement("div", { className: "qb-message-body" }, !mine && /* @__PURE__ */ React.createElement(StepChain, { steps: msg.steps, failed: !!msg.error }), text2 && (mine ? /* @__PURE__ */ React.createElement("div", { className: "qb-bubble" }, text2) : /* @__PURE__ */ React.createElement(RichText, { text: text2 })), msg.error && /* @__PURE__ */ React.createElement("div", { className: "qb-error qb-notice", role: "alert" }, msg.error), handoffs.map((h2) => {
          const targetRef = String(h2.handoffTargetBot || "").toLowerCase();
          const targetBot = (bots || []).find(
            (b2) => b2.id === h2.handoffTargetBot || b2.name.toLowerCase() === targetRef
          );
          const targetLabel = targetBot?.name || h2.handoffTargetBotName || h2.handoffTargetBot;
          return /* @__PURE__ */ React.createElement("div", { className: "qb-file-row", key: h2.id, "data-testid": "qoder-handoff-card" }, targetBot ? /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "button",
              onClick: () => openTask(h2.handoffSessionId || null, targetBot.id)
            },
            /* @__PURE__ */ React.createElement(Icon, { name: "AtSign" }),
            "\u5DF2\u8F6C\u7ED9 ",
            targetLabel,
            " \xB7 \u67E5\u770B\u5BF9\u8BDD"
          ) : /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement(Icon, { name: "AtSign" }), " \u5DF2\u8F6C\u7ED9 ", targetLabel));
        }), msg.artifacts?.map((a) => /* @__PURE__ */ React.createElement("div", { className: "qb-file-row", key: a.fileId }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => openFile(a.fileId) }, /* @__PURE__ */ React.createElement(Icon, { name: "FileText" }), "\u9884\u89C8 \xB7 ", a.filename), /* @__PURE__ */ React.createElement("a", { download: a.filename, href: fileUrl(a.fileId, a.filename, false) }, "\u4E0B\u8F7D")))),
        text2 && /* @__PURE__ */ React.createElement("div", { className: "qb-message-tools" }, /* @__PURE__ */ React.createElement(Action, { icon: "Copy", label: "\u590D\u5236\u6D88\u606F", onClick: copy }), /* @__PURE__ */ React.createElement(
          Action,
          {
            icon: mine ? "Pencil" : "CornerDownLeft",
            label: mine ? "\u518D\u6B21\u7F16\u8F91" : "\u5F15\u7528\u56DE\u590D",
            onMouseDown: (e) => {
              if (!mine) e.preventDefault();
            },
            onClick: quoteOrEdit
          }
        ))
      );
    }
    return function Chat(ctx) {
      const {
        dash,
        workspace,
        taskId,
        adopted,
        scope,
        status,
        missingApproval,
        problem,
        bot,
        openTask,
        notify,
        openFile,
        go,
        files,
        setFiles,
        sending,
        submitting,
        repaint,
        submitted,
        onSubmit,
        timeoutMinutes,
        poll,
        reloadTasks,
        budget,
        syncedAt,
        togglePause,
        pausing
      } = ctx;
      const [text2, edit] = useDraft("message." + scope), box = React.useRef(null);
      const [stopping, stop] = React.useState(""), [drag, dragOver] = React.useState(false);
      const session = workspace?.remoteSession, usage = session?.usage, messages = workspace?.messages || [], approvals = workspace?.pendingApprovals || [];
      const ended = status === "terminated" && !!adopted, busy = ["running", "rescheduling"].includes(status), paused = !!bot?.paused;
      const locked = sending || ended;
      const canSend = !!workspace?.configured && !locked && !paused && !problem && !busy && status !== "needs_approval" && !!text2.trim();
      const fill = React.useCallback(
        (value) => {
          if (locked) return;
          edit((prior) => (prior ? prior + "\n" : "") + value);
          requestAnimationFrame(() => box.current?.focus());
        },
        [locked, edit]
      );
      const history = React.useMemo(
        () => messages.map((m2) => /* @__PURE__ */ React.createElement(Message, { key: m2.id, msg: m2, bots: dash?.bots, ...{ bot, openFile, openTask, fill, notify } })),
        [messages, bot, dash?.bots, openFile, openTask, fill, notify]
      );
      function addFiles(incoming) {
        if (locked) return;
        const next = [...files, ...incoming];
        if (next.length > 10 || next.reduce((sum, f2) => sum + f2.size, 0) > 10485760)
          return notify("err", "\u6700\u591A\u6DFB\u52A0 10 \u4E2A\u6587\u4EF6\uFF0C\u5408\u8BA1\u4E0D\u8D85\u8FC7 10 MB");
        setFiles(next);
      }
      const send = async () => {
        if (!canSend || submitting.has(scope)) return;
        submitting.add(scope);
        repaint();
        try {
          const sent = await apiAction("sendBotMessage", {
            botId: bot.id,
            text: text2.trim(),
            files: await encodeFiles(files),
            timeoutMinutes,
            remoteSessionId: adopted || void 0
          });
          edit(null);
          setFiles([]);
          onSubmit(sent);
          await Promise.all([poll(), reloadTasks()]);
        } catch (err) {
          notify("err", bot.name + " \u53D1\u9001\u6307\u4EE4\u5931\u8D25 \xB7 " + err.message);
        } finally {
          submitting.delete(scope);
          repaint();
        }
      };
      const interrupt = async () => {
        if (!taskId || stopping === scope) return;
        stop(scope);
        try {
          await apiAction("interruptBotTurn", { botId: bot.id, remoteSessionId: taskId });
          notify("ok", "\u5DF2\u8BF7\u6C42\u505C\u6B62\u5F53\u524D\u4EFB\u52A1");
          await Promise.all([poll(), reloadTasks()]);
        } catch (err) {
          notify("err", err.message);
        } finally {
          stop("");
        }
      };
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "qb-usage" }, /* @__PURE__ */ React.createElement("button", { className: "qb-quiet", title: "\u5207\u6362\u4EFB\u52A1", onClick: () => go("tasks") }, /* @__PURE__ */ React.createElement("span", null, adopted ? session?.title || "\u72EC\u7ACB\u4EFB\u52A1" : "\u4E3B\u4EFB\u52A1"), /* @__PURE__ */ React.createElement(Icon, { name: "ChevronDown", size: 14 })), adopted && /* @__PURE__ */ React.createElement(
        Action,
        {
          className: "qb-quiet qb-home",
          icon: "ArrowLeft",
          label: "\u8FD4\u56DE\u4E3B\u4EFB\u52A1",
          onClick: () => openTask(null)
        },
        "\u8FD4\u56DE\u4E3B\u4EFB\u52A1"
      ), /* @__PURE__ */ React.createElement("span", { className: "qb-permission" }, paused ? "\u5DF2\u6682\u505C" : bot.isTeam ? "\u534F\u4F5C\u7EC4" : bot.approvalMode === "gated" ? "\u654F\u611F\u64CD\u4F5C\u9700\u5BA1\u6279" : "\u81EA\u52A8\u6267\u884C"), session && /* @__PURE__ */ React.createElement(
        "span",
        {
          title: "\u6A21\u578B " + credits(usage?.model_credits) + " \xB7 \u6C99\u7BB1 " + credits(usage?.sandbox_runtime_credits)
        },
        credits(usage?.total_credits)
      ), budget > 0 && usage?.total_credits >= Number(budget) && /* @__PURE__ */ React.createElement("b", { role: "alert" }, "\u5DF2\u8FBE\u7528\u91CF\u63D0\u9192\u503C")), paused && /* @__PURE__ */ React.createElement("div", { className: "qb-notice", role: "status", "data-testid": "qoder-bot-paused-banner" }, /* @__PURE__ */ React.createElement(Icon, { name: "Pause" }), /* @__PURE__ */ React.createElement("span", null, "\u6B64 Bot \u5DF2\u6682\u505C\uFF0C\u5386\u53F2\u8BB0\u5F55\u4E0E\u8F93\u5165\u8349\u7A3F\u5747\u5DF2\u4FDD\u7559\uFF0C\u81EA\u52A8\u8DDF\u8FDB\u5DF2\u505C\u6B62\u3002"), togglePause && /* @__PURE__ */ React.createElement("button", { type: "button", disabled: pausing, onClick: () => togglePause(bot) }, "\u6062\u590D")), /* @__PURE__ */ React.createElement(MessageList, { key: scope, submitted, approval: !!approvals.length }, !messages.length && (!workspace || problem ? /* @__PURE__ */ React.createElement(Blank, { title: problem ? "\u6682\u65F6\u65E0\u6CD5\u540C\u6B65" : "\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u2026" }) : !ended && status !== "needs_approval" && /* @__PURE__ */ React.createElement(Intro, { bot, fill, go })), history, approvals.map((item) => /* @__PURE__ */ React.createElement(Approval, { key: item.toolUseId, ctx, item }))), (busy || sending) && !problem && /* @__PURE__ */ React.createElement(
        Progress,
        {
          key: scope,
          startedAt: workspace?.startedAt || messages.findLast((m2) => m2.role === "user")?.timestamp,
          latest: workspace?.computer?.activities?.[0] || messages.at(-1)?.steps?.at(-1),
          syncedAt,
          stage: status,
          sending
        }
      ), ended ? /* @__PURE__ */ React.createElement("div", { className: "qb-progress" }, "\u5DF2\u7ED3\u675F\u7684\u4EFB\u52A1\u53EA\u80FD\u67E5\u770B\u3002", /* @__PURE__ */ React.createElement("button", { onClick: () => go("tasks", true) }, "\u9009\u62E9\u6216\u65B0\u5EFA\u4EFB\u52A1")) : /* @__PURE__ */ React.createElement(
        "form",
        {
          className: "qb-composer",
          "data-testid": "qoder-bot-composer-form",
          "data-drag": drag,
          onSubmit: (e) => {
            e.preventDefault();
            void send();
          },
          onDragOver: (e) => {
            e.preventDefault();
            dragOver(true);
          },
          onDragLeave: (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) dragOver(false);
          },
          onDrop: (e) => {
            e.preventDefault();
            dragOver(false);
            addFiles(e.dataTransfer.files);
          }
        },
        files.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "qb-row qb-attachments" }, files.map((file, i) => /* @__PURE__ */ React.createElement(
          "button",
          {
            key: i,
            type: "button",
            "aria-label": "\u79FB\u9664 " + file.name,
            disabled: sending,
            onClick: () => setFiles(files.filter((_2, j) => i !== j))
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "File" }),
          file.name,
          /* @__PURE__ */ React.createElement("small", null, Math.ceil(file.size / 1024), " KB"),
          /* @__PURE__ */ React.createElement(Icon, { name: "X", size: 13 })
        ))),
        /* @__PURE__ */ React.createElement(
          MessageInput,
          {
            key: scope,
            ...{ box, text: text2, edit, send, addFiles, messages },
            bots: dash.bots,
            artifacts: workspace?.computer?.artifacts,
            disabled: sending,
            placeholder: drag ? "\u677E\u5F00\u4EE5\u6DFB\u52A0\u9644\u4EF6" : busy ? "\u53EF\u4EE5\u5148\u5199\u4E0B\u4E0B\u4E00\u6761\u6307\u4EE4\u2026" : "\u7ED9 " + bot.name + " \u53D1\u6D88\u606F\uFF0C\u8F93\u5165 @ \u5F15\u7528"
          }
        ),
        /* @__PURE__ */ React.createElement("div", { className: "qb-composer-tools" }, /* @__PURE__ */ React.createElement("label", { className: "qb-attach", title: "\u9009\u62E9\u3001\u62D6\u653E\u6216\u7C98\u8D34\u6587\u4EF6\uFF0C\u6700\u591A 10 \u4E2A\uFF0C\u5408\u8BA1 10 MB" }, /* @__PURE__ */ React.createElement(Icon, { name: "Paperclip" }), "\u9644\u4EF6", /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "file",
            multiple: true,
            disabled: sending,
            onChange: (e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }
          }
        )), /* @__PURE__ */ React.createElement("small", null, paused ? "\u6062\u590D Bot \u540E\u53EF\u53D1\u9001" : status === "needs_approval" ? "\u8BF7\u5148\u5904\u7406\u5BA1\u6279" : busy ? "\u6267\u884C\u7ED3\u675F\u540E\u53EF\u53D1\u9001" : "Shift + Enter \u6362\u884C"), sending ? /* @__PURE__ */ React.createElement("button", { disabled: true }, "\u53D1\u9001\u4E2D\u2026") : busy || missingApproval ? /* @__PURE__ */ React.createElement(
          Action,
          {
            icon: "Square",
            "data-testid": "qoder-bot-stop-btn",
            disabled: !taskId || stopping === scope,
            className: "qb-danger",
            onClick: interrupt
          },
          "\u505C\u6B62"
        ) : /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "submit",
            "aria-label": "\u53D1\u9001",
            title: "\u53D1\u9001 (Enter)",
            disabled: !canSend,
            className: "qb-primary",
            "data-testid": "qoder-bot-send-btn"
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "ArrowUp", size: 18 })
        ))
      ));
    };
  }

  // src/ui/tasks.jsx
  function taskPanel(React, { Action, Notice, Blank, SearchBox, useDraft, usePending }) {
    return function Tasks({
      bot,
      tasks,
      taskId,
      taskError,
      loading,
      openTask,
      reloadTasks,
      notify,
      budget,
      setBudget,
      timeoutMinutes,
      setTimeoutMinutes,
      newTask,
      pins,
      savePins
    }) {
      const [query, search] = React.useState(""), [filter, setFilter] = React.useState("all"), [sort, setSort] = React.useState("recent");
      const [name, rename] = useDraft("new-task." + bot.id);
      const [busy, setBusy] = usePending("tasks." + bot.id);
      const input = React.useRef(null);
      React.useEffect(() => {
        if (newTask) input.current?.focus();
      }, [newTask]);
      const filtered = taskItems(tasks, pins, query, filter, sort);
      const counts = tasks.filter((t) => Number.isFinite(t.usage?.total_credits));
      const total = counts.length ? counts.reduce((s, t) => s + t.usage.total_credits, 0) : null;
      const pin = (t) => savePins(
        t.pinned ? pins.split(",").filter((id) => id !== t.id).join(",") : [t.id, ...pins.split(",").filter(Boolean)].slice(0, 100).join(",")
      );
      const change = async (task) => {
        if (busy || !task && !name.trim()) return;
        if (task && !await confirmAction("\u5F52\u6863\u4EFB\u52A1\uFF1F", "\u300C" + (task.title || task.id) + "\u300D\u5C06\u4ECE\u5217\u8868\u79FB\u9664\u3002", "\u5F52\u6863"))
          return;
        setBusy(true);
        try {
          if (task) {
            await apiAction("archiveTask", { botId: bot.id, remoteSessionId: task.id });
            if (task.pinned) pin(task);
            notify("ok", "\u5DF2\u5F52\u6863\u4EFB\u52A1");
          } else {
            const result = await apiAction("newTask", { botId: bot.id, title: name.trim() });
            rename(null);
            if (input.current) openTask(result.remoteSessionId);
            else notify("ok", bot.name + " \u5DF2\u521B\u5EFA\u4EFB\u52A1\u300C" + name.trim() + "\u300D");
          }
          await reloadTasks();
        } catch (err) {
          notify("err", err.message);
        } finally {
          setBusy(false);
        }
      };
      return /* @__PURE__ */ React.createElement("div", { className: "qb-page" }, /* @__PURE__ */ React.createElement("header", { className: "qb-page-heading" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, "\u4EFB\u52A1"), /* @__PURE__ */ React.createElement("p", null, bot.name, " \xB7 \u5404\u4EFB\u52A1\u6709\u72EC\u7ACB\u5BF9\u8BDD\uFF0C\u5171\u4EAB Bot \u7684\u8BB0\u5FC6\u3002")), /* @__PURE__ */ React.createElement(Action, { icon: "RefreshCw", disabled: busy, onClick: reloadTasks }, "\u5237\u65B0")), /* @__PURE__ */ React.createElement(
        "form",
        {
          className: "qb-task-create",
          "aria-label": "\u65B0\u5EFA\u72EC\u7ACB\u4EFB\u52A1",
          "aria-busy": busy,
          onSubmit: (e) => {
            e.preventDefault();
            void change();
          }
        },
        /* @__PURE__ */ React.createElement(
          "input",
          {
            ref: input,
            "aria-label": "\u65B0\u4EFB\u52A1\u540D\u79F0",
            placeholder: "\u4E3A\u72EC\u7ACB\u4EFB\u52A1\u547D\u540D",
            maxLength: 80,
            value: name,
            onChange: (e) => rename(e.target.value),
            disabled: busy
          }
        ),
        /* @__PURE__ */ React.createElement("button", { className: "qb-primary", disabled: busy || !name.trim() }, "\u65B0\u5EFA\u72EC\u7ACB\u4EFB\u52A1"),
        /* @__PURE__ */ React.createElement("small", null, "\u65B0\u4F1A\u8BDD\u53EF\u80FD\u4EA7\u751F\u8D39\u7528\u3002", taskId !== bot.primarySessionId && /* @__PURE__ */ React.createElement("button", { className: "qb-quiet", type: "button", onClick: () => openTask(null) }, "\u8FD4\u56DE\u4E3B\u4EFB\u52A1"))
      ), /* @__PURE__ */ React.createElement("details", { className: "qb-limits" }, /* @__PURE__ */ React.createElement("summary", null, "\u7528\u91CF\u4E0E\u63D0\u9192 \xB7 ", credits(total), " ", /* @__PURE__ */ React.createElement("small", null, "\u5DF2\u62A5\u544A ", counts.length, " / ", tasks.length)), /* @__PURE__ */ React.createElement("div", { className: "qb-fields" }, /* @__PURE__ */ React.createElement("label", null, "\u4F1A\u8BDD\u7528\u91CF\u63D0\u9192\uFF08Credits\uFF09", /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "number",
          placeholder: "\u5173\u95ED",
          min: "0",
          step: "any",
          value: budget,
          onChange: (e) => setBudget(e.target.value)
        }
      )), /* @__PURE__ */ React.createElement("label", null, "\u5355\u8F6E\u8D85\u65F6\uFF08\u5206\u949F\uFF09", /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "number",
          placeholder: "\u5173\u95ED",
          min: "0",
          max: "1440",
          value: timeoutMinutes,
          onChange: (e) => setTimeoutMinutes(e.target.value)
        }
      ))), /* @__PURE__ */ React.createElement("small", null, "\u672C\u6807\u7B7E\u9875\u751F\u6548\uFF0C\u7559\u7A7A\u6216\u586B 0 \u5173\u95ED\u3002\u7528\u91CF\u63D0\u9192\u4E0D\u4F1A\u505C\u6B62\u4EFB\u52A1\u3002\u8D85\u65F6\u7531\u672C\u5730\u670D\u52A1\u8BF7\u6C42\u505C\u6B62\uFF0C\u9000\u51FA\u670D\u52A1\u540E\u5931\u6548\u3002")), /* @__PURE__ */ React.createElement("div", { className: "qb-tabs", role: "group", "aria-label": "\u7B5B\u9009\u4EFB\u52A1" }, [
        ["all", "\u5168\u90E8"],
        ["pinned", "\u5DF2\u56FA\u5B9A"],
        ["running", "\u8FDB\u884C\u4E2D"],
        ["idle", "\u7A7A\u95F2"],
        ["terminated", "\u5DF2\u7ED3\u675F"]
      ].map(([key, label]) => /* @__PURE__ */ React.createElement("button", { key, "aria-pressed": filter === key, onClick: () => setFilter(key) }, label))), /* @__PURE__ */ React.createElement("div", { className: "qb-between qb-filter" }, /* @__PURE__ */ React.createElement(
        SearchBox,
        {
          label: "\u641C\u7D22\u4EFB\u52A1",
          placeholder: "\u641C\u7D22\u6700\u8FD1 100 \u4E2A\u4EFB\u52A1\u7684\u540D\u79F0\u6216 ID",
          value: query,
          onChange: search
        }
      ), /* @__PURE__ */ React.createElement("small", null, filtered.length, " \u4E2A\u4EFB\u52A1"), /* @__PURE__ */ React.createElement("select", { "aria-label": "\u4EFB\u52A1\u6392\u5E8F", value: sort, onChange: (e) => setSort(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "recent" }, "\u6700\u8FD1\u66F4\u65B0"), /* @__PURE__ */ React.createElement("option", { value: "usage" }, "\u7528\u91CF\u4ECE\u9AD8\u5230\u4F4E"))), taskError && /* @__PURE__ */ React.createElement(Notice, { error: true, onRetry: reloadTasks }, taskError), loading ? /* @__PURE__ */ React.createElement("small", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u2026") : !filtered.length && !taskError ? /* @__PURE__ */ React.createElement(
        Blank,
        {
          title: tasks.length ? "\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1" : "\u8FD8\u6CA1\u6709\u4EFB\u52A1",
          icon: "ListTodo",
          action: tasks.length ? /* @__PURE__ */ React.createElement(
            "button",
            {
              onClick: () => {
                search("");
                setFilter("all");
              }
            },
            "\u6E05\u9664\u7B5B\u9009"
          ) : /* @__PURE__ */ React.createElement("button", { onClick: () => openTask(null) }, "\u6253\u5F00\u4E3B\u4EFB\u52A1")
        }
      ) : /* @__PURE__ */ React.createElement("div", { className: "qb-task-list" }, filtered.map((t) => /* @__PURE__ */ React.createElement("div", { key: t.id, className: "qb-task", "data-current": t.id === taskId }, /* @__PURE__ */ React.createElement("button", { className: "qb-task-link", disabled: busy, title: t.id, onClick: () => openTask(t.id) }, /* @__PURE__ */ React.createElement("strong", null, t.title || t.id), /* @__PURE__ */ React.createElement("small", null, t.id === bot.primarySessionId ? "\u4E3B\u4EFB\u52A1" : "\u72EC\u7ACB\u4EFB\u52A1", t.id === taskId ? " \xB7 \u5F53\u524D" : "", t.updated_at || t.created_at ? " \xB7 " + formatDate(t.updated_at || t.created_at) : "")), /* @__PURE__ */ React.createElement("span", { className: "qb-dot", "data-state": t.status }, statusText[t.status] || t.status), /* @__PURE__ */ React.createElement("span", { className: "qb-cost" }, credits(t.usage?.total_credits)), /* @__PURE__ */ React.createElement("div", { className: "qb-task-actions" }, /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: t.pinned ? "PinOff" : "Pin",
          label: (t.pinned ? "\u53D6\u6D88\u56FA\u5B9A " : "\u56FA\u5B9A ") + (t.title || t.id),
          "aria-pressed": t.pinned,
          onClick: () => pin(t),
          disabled: busy
        }
      ), t.id !== taskId && t.id !== bot.primarySessionId && t.status === "idle" && /* @__PURE__ */ React.createElement(
        Action,
        {
          label: "\u5F52\u6863 " + (t.title || t.id),
          icon: "Archive",
          disabled: busy,
          onClick: () => change(t)
        }
      ))))), /* @__PURE__ */ React.createElement("small", null, "\u56FA\u5B9A\u7684\u4EFB\u52A1\u7F6E\u9876\uFF0C\u4FDD\u5B58\u5728\u672C\u6807\u7B7E\u9875\u3002"));
    };
  }

  // node_modules/diff/libesm/diff/base.js
  var Diff = class {
    diff(oldStr, newStr, options = {}) {
      let callback;
      if (typeof options === "function") {
        callback = options;
        options = {};
      } else if ("callback" in options) {
        callback = options.callback;
      }
      const oldString = this.castInput(oldStr, options);
      const newString = this.castInput(newStr, options);
      const oldTokens = this.removeEmpty(this.tokenize(oldString, options));
      const newTokens = this.removeEmpty(this.tokenize(newString, options));
      return this.diffWithOptionsObj(oldTokens, newTokens, options, callback);
    }
    diffWithOptionsObj(oldTokens, newTokens, options, callback) {
      var _a2;
      const done = (value) => {
        value = this.postProcess(value, options);
        if (callback) {
          setTimeout(function() {
            callback(value);
          }, 0);
          return void 0;
        } else {
          return value;
        }
      };
      const newLen = newTokens.length, oldLen = oldTokens.length;
      let editLength = 1;
      let maxEditLength = newLen + oldLen;
      if (options.maxEditLength != null) {
        maxEditLength = Math.min(maxEditLength, options.maxEditLength);
      }
      const maxExecutionTime = (_a2 = options.timeout) !== null && _a2 !== void 0 ? _a2 : Infinity;
      const abortAfterTimestamp = Date.now() + maxExecutionTime;
      const bestPath = [{ oldPos: -1, lastComponent: void 0 }];
      let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options);
      if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
        return done(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
      }
      let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
      const execEditLength = () => {
        for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength); diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
          let basePath;
          const removePath = bestPath[diagonalPath - 1], addPath = bestPath[diagonalPath + 1];
          if (removePath) {
            bestPath[diagonalPath - 1] = void 0;
          }
          let canAdd = false;
          if (addPath) {
            const addPathNewPos = addPath.oldPos - diagonalPath;
            canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
          }
          const canRemove = removePath && removePath.oldPos + 1 < oldLen;
          if (!canAdd && !canRemove) {
            bestPath[diagonalPath] = void 0;
            continue;
          }
          if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) {
            basePath = this.addToPath(addPath, true, false, 0, options);
          } else {
            basePath = this.addToPath(removePath, false, true, 1, options);
          }
          newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options);
          if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
            return done(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
          } else {
            bestPath[diagonalPath] = basePath;
            if (basePath.oldPos + 1 >= oldLen) {
              maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
            }
            if (newPos + 1 >= newLen) {
              minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
            }
          }
        }
        editLength++;
      };
      if (callback) {
        (function exec() {
          setTimeout(function() {
            if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) {
              return callback(void 0);
            }
            if (!execEditLength()) {
              exec();
            }
          }, 0);
        })();
      } else {
        while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
          const ret = execEditLength();
          if (ret) {
            return ret;
          }
        }
      }
    }
    addToPath(path, added, removed, oldPosInc, options) {
      const last = path.lastComponent;
      if (last && !options.oneChangePerToken && last.added === added && last.removed === removed) {
        return {
          oldPos: path.oldPos + oldPosInc,
          lastComponent: { count: last.count + 1, added, removed, previousComponent: last.previousComponent }
        };
      } else {
        return {
          oldPos: path.oldPos + oldPosInc,
          lastComponent: { count: 1, added, removed, previousComponent: last }
        };
      }
    }
    extractCommon(basePath, newTokens, oldTokens, diagonalPath, options) {
      const newLen = newTokens.length, oldLen = oldTokens.length;
      let oldPos = basePath.oldPos, newPos = oldPos - diagonalPath, commonCount = 0;
      while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options)) {
        newPos++;
        oldPos++;
        commonCount++;
        if (options.oneChangePerToken) {
          basePath.lastComponent = { count: 1, previousComponent: basePath.lastComponent, added: false, removed: false };
        }
      }
      if (commonCount && !options.oneChangePerToken) {
        basePath.lastComponent = { count: commonCount, previousComponent: basePath.lastComponent, added: false, removed: false };
      }
      basePath.oldPos = oldPos;
      return newPos;
    }
    equals(left, right, options) {
      if (options.comparator) {
        return options.comparator(left, right);
      } else {
        return left === right || !!options.ignoreCase && left.toLowerCase() === right.toLowerCase();
      }
    }
    removeEmpty(array) {
      const ret = [];
      for (let i = 0; i < array.length; i++) {
        if (array[i]) {
          ret.push(array[i]);
        }
      }
      return ret;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    castInput(value, options) {
      return value;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    tokenize(value, options) {
      return Array.from(value);
    }
    join(chars) {
      return chars.join("");
    }
    postProcess(changeObjects, options) {
      return changeObjects;
    }
    get useLongestToken() {
      return false;
    }
    buildValues(lastComponent, newTokens, oldTokens) {
      const components = [];
      let nextComponent;
      while (lastComponent) {
        components.push(lastComponent);
        nextComponent = lastComponent.previousComponent;
        delete lastComponent.previousComponent;
        lastComponent = nextComponent;
      }
      components.reverse();
      const componentLen = components.length;
      let componentPos = 0, newPos = 0, oldPos = 0;
      for (; componentPos < componentLen; componentPos++) {
        const component = components[componentPos];
        if (!component.removed) {
          if (!component.added && this.useLongestToken) {
            let value = newTokens.slice(newPos, newPos + component.count);
            value = value.map(function(value2, i) {
              const oldValue = oldTokens[oldPos + i];
              return oldValue.length > value2.length ? oldValue : value2;
            });
            component.value = this.join(value);
          } else {
            component.value = this.join(newTokens.slice(newPos, newPos + component.count));
          }
          newPos += component.count;
          if (!component.added) {
            oldPos += component.count;
          }
        } else {
          component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
          oldPos += component.count;
        }
      }
      return components;
    }
  };

  // node_modules/diff/libesm/diff/line.js
  var LineDiff = class extends Diff {
    constructor() {
      super(...arguments);
      this.tokenize = tokenize;
    }
    equals(left, right, options) {
      if (options.ignoreWhitespace) {
        if (!options.newlineIsToken || !left.includes("\n")) {
          left = left.trim();
        }
        if (!options.newlineIsToken || !right.includes("\n")) {
          right = right.trim();
        }
      } else if (options.ignoreNewlineAtEof && !options.newlineIsToken) {
        if (left.endsWith("\n")) {
          left = left.slice(0, -1);
        }
        if (right.endsWith("\n")) {
          right = right.slice(0, -1);
        }
      }
      return super.equals(left, right, options);
    }
  };
  var lineDiff = new LineDiff();
  function diffLines(oldStr, newStr, options) {
    return lineDiff.diff(oldStr, newStr, options);
  }
  function tokenize(value, options) {
    if (options.stripTrailingCr) {
      value = value.replace(/\r\n/g, "\n");
    }
    const retLines = [], linesAndNewlines = value.split(/(\n|\r\n)/);
    if (!linesAndNewlines[linesAndNewlines.length - 1]) {
      linesAndNewlines.pop();
    }
    for (let i = 0; i < linesAndNewlines.length; i++) {
      const line = linesAndNewlines[i];
      if (i % 2 && !options.newlineIsToken) {
        retLines[retLines.length - 1] += line;
      } else {
        retLines.push(line);
      }
    }
    return retLines;
  }

  // src/ui/memory.jsx
  function memoryPanel(React, api, useDraft, usePolling, confirmAction2, ui) {
    const { Action, RichText, Notice, SearchBox } = ui;
    function HistoryVersion({ version, store, memory, saving, load }) {
      const [open, setOpen] = React.useState(false);
      const needsContent = !version.unavailable && version.content == null;
      const [detail, retry, error2] = usePolling(
        open && needsContent && version.id,
        (signal) => api("readMemoryVersion", { memoryStoreId: store, memoryId: memory, versionId: version.id }, signal),
        () => 0
      );
      const content = version.content ?? detail?.content;
      return /* @__PURE__ */ React.createElement("details", { onToggle: (e) => setOpen(e.currentTarget.open) }, /* @__PURE__ */ React.createElement("summary", null, new Date(version.time).toLocaleString(), " \xB7 ", version.session || version.source || "\u6765\u6E90\u672A\u77E5"), error2 ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: retry }, "\u7248\u672C\u6B63\u6587\u52A0\u8F7D\u5931\u8D25\uFF0C\u91CD\u8BD5") : needsContent && !detail ? /* @__PURE__ */ React.createElement("p", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u7248\u672C\u6B63\u6587\u2026") : content == null ? /* @__PURE__ */ React.createElement("p", null, "\u6B64\u7248\u672C\u5185\u5BB9\u4E0D\u53EF\u7528") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("pre", null, content || "\uFF08\u7A7A\u6587\u4EF6\uFF09"), /* @__PURE__ */ React.createElement("button", { type: "button", disabled: saving, onClick: () => load(content) }, "\u8F7D\u5165\u4E3A\u8349\u7A3F")));
    }
    function Editor({ bot, store, entry, saved, notify, saving, setSaving }) {
      const mounted = React.useRef(true);
      React.useEffect(() => {
        mounted.current = true;
        return () => {
          mounted.current = false;
        };
      }, []);
      const fresh = !entry;
      const key = "memory." + bot.id + "." + store + "." + (entry?.id || "new");
      const [path, setPath] = useDraft(key + ".path", entry?.path || "");
      const entryKey = entry?.id ? (store || "") + ":" + entry.id : null;
      const [detail, reload, error2] = usePolling(
        entryKey,
        async (signal) => entry.content != null ? entry : (await api("readMemory", { memoryStoreId: store, memoryId: entry.id }, signal)).entry,
        () => 0
      );
      const [value, setValue, dirty] = useDraft(key, detail?.content || "");
      const [mode, setMode] = React.useState("\u7F16\u8F91");
      const [version, setVersion] = useDraft(key + ".version");
      const [showVersions, toggleVersions] = React.useState(false);
      const [history, fetchHistory, historyError] = usePolling(
        showVersions && entryKey,
        (signal) => api("memoryVersions", { memoryStoreId: store, memoryId: entry.id }, signal),
        () => 0
      );
      const [base2, setBase] = useDraft(key + ".hash");
      const head = detail?.content_sha256 || entry?.content_sha256;
      const edit = (text2) => {
        if (!dirty) {
          if (head) setBase(head);
          if (detail?.version != null) setVersion(String(detail.version));
        }
        setValue(text2);
      };
      const clear = () => {
        setBase(null);
        setVersion(null);
        setValue(null);
        setMode("\u7F16\u8F91");
      };
      if (!fresh && !detail) return error2 ? /* @__PURE__ */ React.createElement("button", { onClick: reload }, "\u8BFB\u53D6\u5931\u8D25\uFF0C\u91CD\u8BD5") : /* @__PURE__ */ React.createElement("p", null, "\u8BFB\u53D6\u4E2D\u2026");
      const conflict = !!(base2 && head && base2 !== head || version && detail?.version != null && Number(version) !== detail.version);
      const save = async () => {
        if (saving || !path.trim() || !dirty || conflict) return;
        const targetBotId = bot.id;
        const targetPath = path.trim().replace(/^\/+/, "");
        setSaving(true);
        try {
          await api("writeMemory", {
            botId: targetBotId,
            path,
            content: value,
            createOnly: fresh,
            expectedStore: store,
            expectedVersion: version ? Number(version) : detail?.version ?? entry?.version,
            expectedHash: base2 || head
          });
          clear();
          setPath(null);
          if (mounted.current) await saved(targetPath);
          notify("ok", "\u8BB0\u5FC6\u5DF2\u4FDD\u5B58");
        } catch (err) {
          notify("err", err.message);
        } finally {
          setSaving(false);
        }
      };
      return /* @__PURE__ */ React.createElement(
        "section",
        {
          className: "qb-editor",
          onKeyDown: (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
              e.preventDefault();
              void save();
            }
          }
        },
        conflict && /* @__PURE__ */ React.createElement(Notice, { error: true }, "\u4E91\u7AEF\u7248\u672C\u6709\u66F4\u65B0\u3002\u5148\u67E5\u770B\u5DEE\u5F02\uFF0C\u518D\u9009\u62E9\u4FDD\u7559\u8349\u7A3F\u6216\u653E\u5F03\u3002"),
        conflict && /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setMode("\u5DEE\u5F02") }, "\u67E5\u770B\u5DEE\u5F02"), /* @__PURE__ */ React.createElement(
          "button",
          {
            disabled: saving,
            onClick: async () => {
              if (await confirmAction2("\u4FDD\u7559\u672C\u5730\u8349\u7A3F\uFF1F", "\u4FDD\u5B58\u65F6\u5C06\u7528\u8349\u7A3F\u66FF\u6362\u5F53\u524D\u4E91\u7AEF\u5185\u5BB9\u3002", "\u4FDD\u7559\u8349\u7A3F")) {
                setBase(head || null);
                setVersion(detail.version == null ? null : String(detail.version));
              }
            }
          },
          "\u4EE5\u5F53\u524D\u7248\u672C\u4E3A\u57FA\u7840\u4FDD\u7559\u8349\u7A3F"
        )),
        /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, fresh ? /* @__PURE__ */ React.createElement(
          "input",
          {
            "aria-label": "\u65B0\u8BB0\u5FC6\u8DEF\u5F84",
            placeholder: "\u76EE\u5F55/\u6587\u4EF6\u540D.md",
            value: path,
            onChange: (e) => setPath(e.target.value),
            disabled: saving
          }
        ) : /* @__PURE__ */ React.createElement("b", null, path, " \xB7 v", detail.version ?? entry.version ?? "\u2014"), !fresh && /* @__PURE__ */ React.createElement(
          Action,
          {
            className: "qb-quiet",
            icon: "History",
            "aria-expanded": showVersions,
            onClick: () => toggleVersions(!showVersions)
          },
          "\u5386\u53F2\u7248\u672C"
        ), dirty && /* @__PURE__ */ React.createElement(
          "button",
          {
            disabled: saving,
            onClick: async () => {
              if (await confirmAction2("\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5185\u5BB9\uFF1F", path)) {
                clear();
                setPath(null);
                reload();
              }
            }
          },
          "\u653E\u5F03\u8349\u7A3F"
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            title: "\u4FDD\u5B58\u8BB0\u5FC6 (\u2318/Ctrl + S)",
            className: "qb-primary",
            disabled: saving || !path.trim() || !dirty || conflict,
            onClick: save
          },
          saving ? "\u4FDD\u5B58\u4E2D\u2026" : "\u4FDD\u5B58\u8BB0\u5FC6"
        )),
        showVersions && /* @__PURE__ */ React.createElement("div", null, historyError ? /* @__PURE__ */ React.createElement("button", { onClick: fetchHistory }, "\u7248\u672C\u52A0\u8F7D\u5931\u8D25\uFF0C\u91CD\u8BD5") : !history ? "\u8BFB\u53D6\u4E2D\u2026" : history.versions.length === 0 ? "\u6682\u65E0\u7248\u672C" : history.versions.map((v2) => /* @__PURE__ */ React.createElement(
          HistoryVersion,
          {
            key: v2.id,
            version: v2,
            store,
            memory: entry.id,
            saving,
            load: async (content) => {
              if (!dirty || await confirmAction2("\u66FF\u6362\u5F53\u524D\u8349\u7A3F\uFF1F", "\u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u5165\u8BB0\u5FC6\u5E93\u3002"))
                edit(content);
            }
          }
        ))),
        /* @__PURE__ */ React.createElement("div", { className: "qb-tabs", role: "group", "aria-label": "\u8BB0\u5FC6\u89C6\u56FE" }, ["\u7F16\u8F91", "\u9884\u89C8", "\u5DEE\u5F02"].map((m2) => /* @__PURE__ */ React.createElement("button", { key: m2, "aria-pressed": mode === m2, onClick: () => setMode(m2) }, m2))),
        mode === "\u9884\u89C8" ? /* @__PURE__ */ React.createElement("div", { className: "qb-memory-view" }, /* @__PURE__ */ React.createElement(RichText, { text: value || "\u8FD8\u6CA1\u6709\u5185\u5BB9" })) : mode === "\u5DEE\u5F02" ? /* @__PURE__ */ React.createElement("div", { className: "qb-memory-view" }, value === (detail?.content || "") ? /* @__PURE__ */ React.createElement("small", null, "\u4E0E\u5F53\u524D\u7248\u672C\u4E00\u81F4") : /* @__PURE__ */ React.createElement("pre", null, diffLines(detail?.content || "", value).map((d2, i) => /* @__PURE__ */ React.createElement("span", { key: i, className: d2.added ? "qb-added" : d2.removed ? "qb-removed" : "" }, d2.value)))) : /* @__PURE__ */ React.createElement(
          "textarea",
          {
            "aria-label": "\u8BB0\u5FC6\u5185\u5BB9",
            "data-testid": "qoder-memory-editor-textarea",
            disabled: saving,
            value,
            onChange: (e) => edit(e.target.value)
          }
        ),
        /* @__PURE__ */ React.createElement("div", { className: "qb-between" }, /* @__PURE__ */ React.createElement("small", null, dirty ? "\u672A\u4FDD\u5B58 \xB7 \u8349\u7A3F\u4EC5\u5728\u672C\u6807\u7B7E\u9875\u4FDD\u7559" : fresh ? "\u65B0\u6587\u4EF6" : "\u5DF2\u540C\u6B65", " \xB7 ", value.length, " \u5B57\u7B26 \xB7", " ", formatDate(detail?.updated_at || entry?.updated_at)), !fresh && /* @__PURE__ */ React.createElement(
          Action,
          {
            icon: "Trash2",
            className: "qb-quiet qb-danger",
            disabled: saving || dirty,
            onClick: async () => {
              if (!await confirmAction2("\u5220\u9664\u8BB0\u5FC6\u6587\u4EF6\uFF1F", "\u300C" + path + "\u300D\u5C06\u4ECE\u8BB0\u5FC6\u5E93\u4E2D\u5220\u9664\u3002", "\u5220\u9664\u6587\u4EF6"))
                return;
              setSaving(true);
              try {
                await api("deleteMemory", {
                  botId: bot.id,
                  pathOrId: entry.id,
                  expectedStore: store,
                  expectedVersion: detail.version,
                  expectedHash: head
                });
                clear();
                if (mounted.current) await saved(null);
                notify("ok", "\u5DF2\u5220\u9664 " + path);
              } catch (err) {
                notify("err", err.message);
              } finally {
                setSaving(false);
              }
            }
          },
          "\u5220\u9664\u6587\u4EF6"
        ))
      );
    }
    return function Memory({ bot, notify, refresh }) {
      const mounted = React.useRef(true);
      React.useEffect(() => {
        mounted.current = true;
        return () => {
          mounted.current = false;
        };
      }, []);
      const [busy, setBusy, waiting] = ui.usePending("memory." + bot.id);
      const [data, reload, error2] = usePolling(
        waiting ? null : bot.id,
        (signal) => api("inspectMemories", { botId: bot.id }, signal),
        () => 0
      );
      const [selected, select] = useDraft("selected-memory." + bot.id, null);
      const [query, search] = React.useState("");
      const [preview, setPreview] = React.useState(null);
      const run = async (action, options = {}) => {
        setBusy(true);
        try {
          const res = await api(action, { botId: bot.id, ...options });
          if (!mounted.current) return;
          if (action === "previewDream") {
            setPreview({ ...res, paths: res.changes.map((c) => c.path) });
            return;
          }
          setPreview(null);
          notify("ok", action === "startDream" ? "\u6574\u7406\u5DF2\u63D0\u4EA4\uFF0C\u5B8C\u6210\u540E\u53EF\u9884\u89C8\u5DEE\u5F02" : "\u5DF2\u66F4\u65B0\u8BB0\u5FC6\uFF0C\u8BF7\u6838\u5BF9\u5F53\u524D\u7248\u672C");
          await Promise.all([refresh(), reload()]);
        } catch (err) {
          notify("err", err.message);
        } finally {
          setBusy(false);
        }
      };
      if (waiting) return /* @__PURE__ */ React.createElement("p", { role: "status" }, "\u6B63\u5728\u540C\u6B65\u8BB0\u5FC6\u2026");
      if (error2) return /* @__PURE__ */ React.createElement("button", { onClick: reload }, error2, " \xB7 \u91CD\u8BD5");
      if (!data) return /* @__PURE__ */ React.createElement("p", null, "\u52A0\u8F7D\u8BB0\u5FC6\u2026");
      const list2 = data.entries || [];
      const file = selected === "" ? void 0 : list2.find((i) => i.path === selected) || list2[0];
      const matches = list2.filter((i) => i.path.toLowerCase().includes(query.trim().toLowerCase()));
      return /* @__PURE__ */ React.createElement("div", { className: "qb-page" }, /* @__PURE__ */ React.createElement("header", { className: "qb-page-heading" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, "\u957F\u671F\u8BB0\u5FC6"), /* @__PURE__ */ React.createElement("p", null, bot.name, " \xB7 ", list2.length, " \u4E2A\u6587\u4EF6 \xB7 \u8DE8\u4EFB\u52A1\u6301\u4E45\u8BB0\u4F4F\u504F\u597D\u4E0E\u4E0A\u4E0B\u6587\uFF1B\u70B9\u51FB\u300C\u6574\u7406\u8BB0\u5FC6\u300D\u53EF\u81EA\u52A8\u4ECE\u8FD1\u671F\u4F1A\u8BDD\u63D0\u70BC\u8981\u70B9")), /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement(Action, { label: "\u5237\u65B0\u8BB0\u5FC6\u5E93", icon: "RefreshCw", disabled: busy, onClick: reload }), /* @__PURE__ */ React.createElement(
        "button",
        {
          disabled: busy || !data.store,
          "data-testid": "qoder-start-dream-btn",
          onClick: () => run("startDream", { previewOnly: true })
        },
        "\u6574\u7406\u8BB0\u5FC6"
      ), data.bot.lastDreamId && /* @__PURE__ */ React.createElement("button", { disabled: busy, onClick: () => run("previewDream") }, "\u9884\u89C8\u6574\u7406\u7ED3\u679C"), data.bot.previousMemoryStoreId && /* @__PURE__ */ React.createElement(
        "button",
        {
          disabled: busy,
          onClick: async () => {
            if (await confirmAction2("\u56DE\u6EDA\u8BB0\u5FC6\u5E93", "\u5C06\u5207\u6362\u5230\u4E0A\u4E2A\u5FEB\u7167\uFF0C\u540C\u65F6\u66F4\u65B0\u5173\u8054\u5B9A\u65F6\u4EFB\u52A1\u3002"))
              run("rollbackDream");
          }
        },
        "\u56DE\u6EDA\u5FEB\u7167"
      ))), preview && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "\u8BB0\u5FC6\u6574\u7406\u9884\u89C8\uFF08\u5FEB\u7167 ", preview.id, "\uFF09\xB7 \u52FE\u9009\u8981\u91C7\u7EB3\u7684\u53D8\u66F4\u540E\u5E94\u7528\uFF0C\u672A\u4FDD\u5B58\u8349\u7A3F\u4FDD\u7559\u5728\u539F\u5E93\u3002"), preview.changes.map((c) => /* @__PURE__ */ React.createElement("details", { key: c.path }, /* @__PURE__ */ React.createElement("summary", null, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "checkbox",
          "aria-label": "\u5E94\u7528 " + c.path,
          checked: preview.paths.includes(c.path),
          onChange: (e) => setPreview({
            ...preview,
            paths: e.target.checked ? [...preview.paths, c.path] : preview.paths.filter((p2) => p2 !== c.path)
          })
        }
      ), c.removed ? "\u5220\u9664" : c.added ? "\u65B0\u589E" : "\u4FEE\u6539", " \xB7 ", c.path), /* @__PURE__ */ React.createElement("pre", null, diffLines(c.before, c.after).map((d2, i) => /* @__PURE__ */ React.createElement("span", { key: i, className: d2.added ? "qb-added" : d2.removed ? "qb-removed" : "" }, d2.value))))), /* @__PURE__ */ React.createElement("button", { disabled: busy, onClick: () => setPreview(null) }, "\u5173\u95ED"), /* @__PURE__ */ React.createElement(
        "button",
        {
          disabled: busy || !preview.paths.length,
          onClick: async () => {
            if (await confirmAction2(
              "\u5E94\u7528\u6240\u9009\u6587\u4EF6\uFF1F",
              "\u5207\u6362\u8BB0\u5FC6\u5E93\u5E76\u66F4\u65B0\u5173\u8054\u5B9A\u65F6\u4EFB\u52A1\u3002\u90E8\u5206\u5E94\u7528\u4F1A\u521B\u5EFA\u65B0\u8BB0\u5FC6\u5E93\u3002"
            ))
              run("applyDream", { dreamId: preview.id, paths: preview.paths, revision: preview.revision });
          }
        },
        "\u5E94\u7528 ",
        preview.paths.length,
        " \u9879"
      )), /* @__PURE__ */ React.createElement("div", { className: "qb-row qb-memory-filter" }, /* @__PURE__ */ React.createElement(SearchBox, { label: "\u641C\u7D22\u8BB0\u5FC6\u8DEF\u5F84", placeholder: "\u6309\u76EE\u5F55\u6216\u6587\u4EF6\u540D\u641C\u7D22", value: query, onChange: search }), /* @__PURE__ */ React.createElement(
        "select",
        {
          disabled: busy,
          "aria-label": "\u8BB0\u5FC6\u6587\u4EF6",
          value: file?.path || "",
          onChange: (e) => {
            select(e.target.value);
            search("");
          }
        },
        /* @__PURE__ */ React.createElement("option", { value: "" }, "\u65B0\u5EFA\u6587\u4EF6"),
        list2.filter((i) => i === file || i.path.toLowerCase().includes(query.toLowerCase())).map((i) => /* @__PURE__ */ React.createElement("option", { key: i.id }, i.path))
      ), /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: "Plus",
          disabled: busy,
          onClick: () => {
            select("");
            search("");
          }
        },
        "\u65B0\u5EFA"
      )), query && /* @__PURE__ */ React.createElement("div", { className: "qb-row qb-memory-matches" }, matches.length ? matches.map((i) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: i.id,
          disabled: busy,
          onClick: () => {
            select(i.path);
            search("");
          }
        },
        i.path
      )) : /* @__PURE__ */ React.createElement("small", null, "\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6")), /* @__PURE__ */ React.createElement(
        Editor,
        {
          key: bot.id + ":" + (data.store?.id || "") + ":" + (file?.id || "new") + ":" + (file?.content_sha256 || file?.version || ""),
          bot,
          store: data.store?.id,
          entry: file,
          notify,
          saving: busy,
          setSaving: setBusy,
          saved: async (p2) => {
            select(p2);
            await reload();
          }
        }
      ));
    };
  }

  // node_modules/croner/dist/croner.js
  function h(n2, t, e, r, s, i, a, l) {
    return h.fromTZ(h.tp(n2, t, e, r, s, i, a), l);
  }
  h.fromTZISO = (n2, t, e) => h.fromTZ(k(n2, t), e);
  h.fromTZ = function(n2, t) {
    let e = new Date(Date.UTC(n2.y, n2.m - 1, n2.d, n2.h, n2.i, n2.s)), r = D(n2.tz, e), s = new Date(e.getTime() - r), i = D(n2.tz, s);
    if (i - r === 0) return s;
    {
      let a = new Date(e.getTime() - i), l = D(n2.tz, a);
      if (l - i === 0) return a;
      if (!t && l - i > 0) return a;
      if (t) throw new Error("Invalid date passed to fromTZ()");
      return s;
    }
  };
  h.toTZ = function(n2, t) {
    let e = n2.toLocaleString("en-US", { timeZone: t }).replace(/[\u202f]/, " "), r = new Date(e);
    return { y: r.getFullYear(), m: r.getMonth() + 1, d: r.getDate(), h: r.getHours(), i: r.getMinutes(), s: r.getSeconds(), tz: t };
  };
  h.tp = (n2, t, e, r, s, i, a) => ({ y: n2, m: t, d: e, h: r, i: s, s: i, tz: a });
  function D(n2, t = /* @__PURE__ */ new Date()) {
    let e = t.toLocaleString("en-US", { timeZone: n2, timeZoneName: "shortOffset" }).split(" ").slice(-1)[0], r = t.toLocaleString("en-US").replace(/[\u202f]/, " ");
    return Date.parse(`${r} GMT`) - Date.parse(`${r} ${e}`);
  }
  function k(n2, t) {
    let e = new Date(Date.parse(n2));
    if (isNaN(e)) throw new Error("minitz: Invalid ISO8601 passed to parser.");
    let r = n2.substring(9);
    return n2.includes("Z") || r.includes("-") || r.includes("+") ? h.tp(e.getUTCFullYear(), e.getUTCMonth() + 1, e.getUTCDate(), e.getUTCHours(), e.getUTCMinutes(), e.getUTCSeconds(), "Etc/UTC") : h.tp(e.getFullYear(), e.getMonth() + 1, e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), t);
  }
  h.minitz = h;
  var b = 32;
  var p = 31 | b;
  var v = [1, 2, 4, 8, 16];
  var d = class {
    pattern;
    timezone;
    second;
    minute;
    hour;
    day;
    month;
    dayOfWeek;
    lastDayOfMonth;
    starDOM;
    starDOW;
    constructor(t, e) {
      this.pattern = t, this.timezone = e, this.second = Array(60).fill(0), this.minute = Array(60).fill(0), this.hour = Array(24).fill(0), this.day = Array(31).fill(0), this.month = Array(12).fill(0), this.dayOfWeek = Array(7).fill(0), this.lastDayOfMonth = false, this.starDOM = false, this.starDOW = false, this.parse();
    }
    parse() {
      if (!(typeof this.pattern == "string" || this.pattern instanceof String)) throw new TypeError("CronPattern: Pattern has to be of type string.");
      this.pattern.indexOf("@") >= 0 && (this.pattern = this.handleNicknames(this.pattern).trim());
      let t = this.pattern.replace(/\s+/g, " ").split(" ");
      if (t.length < 5 || t.length > 6) throw new TypeError("CronPattern: invalid configuration format ('" + this.pattern + "'), exactly five or six space separated parts are required.");
      if (t.length === 5 && t.unshift("0"), t[3].indexOf("L") >= 0 && (t[3] = t[3].replace("L", ""), this.lastDayOfMonth = true), t[3] == "*" && (this.starDOM = true), t[4].length >= 3 && (t[4] = this.replaceAlphaMonths(t[4])), t[5].length >= 3 && (t[5] = this.replaceAlphaDays(t[5])), t[5] == "*" && (this.starDOW = true), this.pattern.indexOf("?") >= 0) {
        let e = new f(/* @__PURE__ */ new Date(), this.timezone).getDate(true);
        t[0] = t[0].replace("?", e.getSeconds().toString()), t[1] = t[1].replace("?", e.getMinutes().toString()), t[2] = t[2].replace("?", e.getHours().toString()), this.starDOM || (t[3] = t[3].replace("?", e.getDate().toString())), t[4] = t[4].replace("?", (e.getMonth() + 1).toString()), this.starDOW || (t[5] = t[5].replace("?", e.getDay().toString()));
      }
      this.throwAtIllegalCharacters(t), this.partToArray("second", t[0], 0, 1), this.partToArray("minute", t[1], 0, 1), this.partToArray("hour", t[2], 0, 1), this.partToArray("day", t[3], -1, 1), this.partToArray("month", t[4], -1, 1), this.partToArray("dayOfWeek", t[5], 0, p), this.dayOfWeek[7] && (this.dayOfWeek[0] = this.dayOfWeek[7]);
    }
    partToArray(t, e, r, s) {
      let i = this[t], a = t === "day" && this.lastDayOfMonth;
      if (e === "" && !a) throw new TypeError("CronPattern: configuration entry " + t + " (" + e + ") is empty, check for trailing spaces.");
      if (e === "*") return i.fill(s);
      let l = e.split(",");
      if (l.length > 1) for (let o = 0; o < l.length; o++) this.partToArray(t, l[o], r, s);
      else e.indexOf("-") !== -1 && e.indexOf("/") !== -1 ? this.handleRangeWithStepping(e, t, r, s) : e.indexOf("-") !== -1 ? this.handleRange(e, t, r, s) : e.indexOf("/") !== -1 ? this.handleStepping(e, t, r, s) : e !== "" && this.handleNumber(e, t, r, s);
    }
    throwAtIllegalCharacters(t) {
      for (let e = 0; e < t.length; e++) if ((e === 5 ? /[^/*0-9,\-#L]+/ : /[^/*0-9,-]+/).test(t[e])) throw new TypeError("CronPattern: configuration entry " + e + " (" + t[e] + ") contains illegal characters.");
    }
    handleNumber(t, e, r, s) {
      let i = this.extractNth(t, e), a = parseInt(i[0], 10) + r;
      if (isNaN(a)) throw new TypeError("CronPattern: " + e + " is not a number: '" + t + "'");
      this.setPart(e, a, i[1] || s);
    }
    setPart(t, e, r) {
      if (!Object.prototype.hasOwnProperty.call(this, t)) throw new TypeError("CronPattern: Invalid part specified: " + t);
      if (t === "dayOfWeek") {
        if (e === 7 && (e = 0), e < 0 || e > 6) throw new RangeError("CronPattern: Invalid value for dayOfWeek: " + e);
        this.setNthWeekdayOfMonth(e, r);
        return;
      }
      if (t === "second" || t === "minute") {
        if (e < 0 || e >= 60) throw new RangeError("CronPattern: Invalid value for " + t + ": " + e);
      } else if (t === "hour") {
        if (e < 0 || e >= 24) throw new RangeError("CronPattern: Invalid value for " + t + ": " + e);
      } else if (t === "day") {
        if (e < 0 || e >= 31) throw new RangeError("CronPattern: Invalid value for " + t + ": " + e);
      } else if (t === "month" && (e < 0 || e >= 12)) throw new RangeError("CronPattern: Invalid value for " + t + ": " + e);
      this[t][e] = r;
    }
    handleRangeWithStepping(t, e, r, s) {
      let i = this.extractNth(t, e), a = i[0].match(/^(\d+)-(\d+)\/(\d+)$/);
      if (a === null) throw new TypeError("CronPattern: Syntax error, illegal range with stepping: '" + t + "'");
      let [, l, o, u] = a, c = parseInt(l, 10) + r, w = parseInt(o, 10) + r, C = parseInt(u, 10);
      if (isNaN(c)) throw new TypeError("CronPattern: Syntax error, illegal lower range (NaN)");
      if (isNaN(w)) throw new TypeError("CronPattern: Syntax error, illegal upper range (NaN)");
      if (isNaN(C)) throw new TypeError("CronPattern: Syntax error, illegal stepping: (NaN)");
      if (C === 0) throw new TypeError("CronPattern: Syntax error, illegal stepping: 0");
      if (C > this[e].length) throw new TypeError("CronPattern: Syntax error, steps cannot be greater than maximum value of part (" + this[e].length + ")");
      if (c > w) throw new TypeError("CronPattern: From value is larger than to value: '" + t + "'");
      for (let T = c; T <= w; T += C) this.setPart(e, T, i[1] || s);
    }
    extractNth(t, e) {
      let r = t, s;
      if (r.includes("#")) {
        if (e !== "dayOfWeek") throw new Error("CronPattern: nth (#) only allowed in day-of-week field");
        s = r.split("#")[1], r = r.split("#")[0];
      }
      return [r, s];
    }
    handleRange(t, e, r, s) {
      let i = this.extractNth(t, e), a = i[0].split("-");
      if (a.length !== 2) throw new TypeError("CronPattern: Syntax error, illegal range: '" + t + "'");
      let l = parseInt(a[0], 10) + r, o = parseInt(a[1], 10) + r;
      if (isNaN(l)) throw new TypeError("CronPattern: Syntax error, illegal lower range (NaN)");
      if (isNaN(o)) throw new TypeError("CronPattern: Syntax error, illegal upper range (NaN)");
      if (l > o) throw new TypeError("CronPattern: From value is larger than to value: '" + t + "'");
      for (let u = l; u <= o; u++) this.setPart(e, u, i[1] || s);
    }
    handleStepping(t, e, r, s) {
      let i = this.extractNth(t, e), a = i[0].split("/");
      if (a.length !== 2) throw new TypeError("CronPattern: Syntax error, illegal stepping: '" + t + "'");
      a[0] === "" && (a[0] = "*");
      let l = 0;
      a[0] !== "*" && (l = parseInt(a[0], 10) + r);
      let o = parseInt(a[1], 10);
      if (isNaN(o)) throw new TypeError("CronPattern: Syntax error, illegal stepping: (NaN)");
      if (o === 0) throw new TypeError("CronPattern: Syntax error, illegal stepping: 0");
      if (o > this[e].length) throw new TypeError("CronPattern: Syntax error, max steps for part is (" + this[e].length + ")");
      for (let u = l; u < this[e].length; u += o) this.setPart(e, u, i[1] || s);
    }
    replaceAlphaDays(t) {
      return t.replace(/-sun/gi, "-7").replace(/sun/gi, "0").replace(/mon/gi, "1").replace(/tue/gi, "2").replace(/wed/gi, "3").replace(/thu/gi, "4").replace(/fri/gi, "5").replace(/sat/gi, "6");
    }
    replaceAlphaMonths(t) {
      return t.replace(/jan/gi, "1").replace(/feb/gi, "2").replace(/mar/gi, "3").replace(/apr/gi, "4").replace(/may/gi, "5").replace(/jun/gi, "6").replace(/jul/gi, "7").replace(/aug/gi, "8").replace(/sep/gi, "9").replace(/oct/gi, "10").replace(/nov/gi, "11").replace(/dec/gi, "12");
    }
    handleNicknames(t) {
      let e = t.trim().toLowerCase();
      return e === "@yearly" || e === "@annually" ? "0 0 1 1 *" : e === "@monthly" ? "0 0 1 * *" : e === "@weekly" ? "0 0 * * 0" : e === "@daily" ? "0 0 * * *" : e === "@hourly" ? "0 * * * *" : t;
    }
    setNthWeekdayOfMonth(t, e) {
      if (typeof e != "number" && e === "L") this.dayOfWeek[t] = this.dayOfWeek[t] | b;
      else if (e === p) this.dayOfWeek[t] = p;
      else if (e < 6 && e > 0) this.dayOfWeek[t] = this.dayOfWeek[t] | v[e - 1];
      else throw new TypeError(`CronPattern: nth weekday out of range, should be 1-5 or L. Value: ${e}, Type: ${typeof e}`);
    }
  };
  var O = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var m = [["month", "year", 0], ["day", "month", -1], ["hour", "day", 0], ["minute", "hour", 0], ["second", "minute", 0]];
  var f = class n {
    tz;
    ms;
    second;
    minute;
    hour;
    day;
    month;
    year;
    constructor(t, e) {
      if (this.tz = e, t && t instanceof Date) if (!isNaN(t)) this.fromDate(t);
      else throw new TypeError("CronDate: Invalid date passed to CronDate constructor");
      else if (t === void 0) this.fromDate(/* @__PURE__ */ new Date());
      else if (t && typeof t == "string") this.fromString(t);
      else if (t instanceof n) this.fromCronDate(t);
      else throw new TypeError("CronDate: Invalid type (" + typeof t + ") passed to CronDate constructor");
    }
    isNthWeekdayOfMonth(t, e, r, s) {
      let a = new Date(Date.UTC(t, e, r)).getUTCDay(), l = 0;
      for (let o = 1; o <= r; o++) new Date(Date.UTC(t, e, o)).getUTCDay() === a && l++;
      if (s & p && v[l - 1] & s) return true;
      if (s & b) {
        let o = new Date(Date.UTC(t, e + 1, 0)).getUTCDate();
        for (let u = r + 1; u <= o; u++) if (new Date(Date.UTC(t, e, u)).getUTCDay() === a) return false;
        return true;
      }
      return false;
    }
    fromDate(t) {
      if (this.tz !== void 0) if (typeof this.tz == "number") this.ms = t.getUTCMilliseconds(), this.second = t.getUTCSeconds(), this.minute = t.getUTCMinutes() + this.tz, this.hour = t.getUTCHours(), this.day = t.getUTCDate(), this.month = t.getUTCMonth(), this.year = t.getUTCFullYear(), this.apply();
      else {
        let e = h.toTZ(t, this.tz);
        this.ms = t.getMilliseconds(), this.second = e.s, this.minute = e.i, this.hour = e.h, this.day = e.d, this.month = e.m - 1, this.year = e.y;
      }
      else this.ms = t.getMilliseconds(), this.second = t.getSeconds(), this.minute = t.getMinutes(), this.hour = t.getHours(), this.day = t.getDate(), this.month = t.getMonth(), this.year = t.getFullYear();
    }
    fromCronDate(t) {
      this.tz = t.tz, this.year = t.year, this.month = t.month, this.day = t.day, this.hour = t.hour, this.minute = t.minute, this.second = t.second, this.ms = t.ms;
    }
    apply() {
      if (this.month > 11 || this.day > O[this.month] || this.hour > 59 || this.minute > 59 || this.second > 59 || this.hour < 0 || this.minute < 0 || this.second < 0) {
        let t = new Date(Date.UTC(this.year, this.month, this.day, this.hour, this.minute, this.second, this.ms));
        return this.ms = t.getUTCMilliseconds(), this.second = t.getUTCSeconds(), this.minute = t.getUTCMinutes(), this.hour = t.getUTCHours(), this.day = t.getUTCDate(), this.month = t.getUTCMonth(), this.year = t.getUTCFullYear(), true;
      } else return false;
    }
    fromString(t) {
      if (typeof this.tz == "number") {
        let e = h.fromTZISO(t);
        this.ms = e.getUTCMilliseconds(), this.second = e.getUTCSeconds(), this.minute = e.getUTCMinutes(), this.hour = e.getUTCHours(), this.day = e.getUTCDate(), this.month = e.getUTCMonth(), this.year = e.getUTCFullYear(), this.apply();
      } else return this.fromDate(h.fromTZISO(t, this.tz));
    }
    findNext(t, e, r, s) {
      let i = this[e], a;
      r.lastDayOfMonth && (this.month !== 1 ? a = O[this.month] : a = new Date(Date.UTC(this.year, this.month + 1, 0, 0, 0, 0, 0)).getUTCDate());
      let l = !r.starDOW && e == "day" ? new Date(Date.UTC(this.year, this.month, 1, 0, 0, 0, 0)).getUTCDay() : void 0;
      for (let o = this[e] + s; o < r[e].length; o++) {
        let u = r[e][o];
        if (e === "day" && r.lastDayOfMonth && o - s == a && (u = 1), e === "day" && !r.starDOW) {
          let c = r.dayOfWeek[(l + (o - s - 1)) % 7];
          if (c && c & p) c = this.isNthWeekdayOfMonth(this.year, this.month, o - s, c) ? 1 : 0;
          else if (c) throw new Error(`CronDate: Invalid value for dayOfWeek encountered. ${c}`);
          t.legacyMode && !r.starDOM ? u = u || c : u = u && c;
        }
        if (u) return this[e] = o - s, i !== this[e] ? 2 : 1;
      }
      return 3;
    }
    recurse(t, e, r) {
      let s = this.findNext(e, m[r][0], t, m[r][2]);
      if (s > 1) {
        let i = r + 1;
        for (; i < m.length; ) this[m[i][0]] = -m[i][2], i++;
        if (s === 3) return this[m[r][1]]++, this[m[r][0]] = -m[r][2], this.apply(), this.recurse(t, e, 0);
        if (this.apply()) return this.recurse(t, e, r - 1);
      }
      return r += 1, r >= m.length ? this : this.year >= 3e3 ? null : this.recurse(t, e, r);
    }
    increment(t, e, r) {
      return this.second += e.interval !== void 0 && e.interval > 1 && r ? e.interval : 1, this.ms = 0, this.apply(), this.recurse(t, e, 0);
    }
    getDate(t) {
      return t || this.tz === void 0 ? new Date(this.year, this.month, this.day, this.hour, this.minute, this.second, this.ms) : typeof this.tz == "number" ? new Date(Date.UTC(this.year, this.month, this.day, this.hour, this.minute - this.tz, this.second, this.ms)) : h.fromTZ(h.tp(this.year, this.month + 1, this.day, this.hour, this.minute, this.second, this.tz), false);
    }
    getTime() {
      return this.getDate(false).getTime();
    }
  };
  function N(n2) {
    if (n2 === void 0 && (n2 = {}), delete n2.name, n2.legacyMode = n2.legacyMode === void 0 ? true : n2.legacyMode, n2.paused = n2.paused === void 0 ? false : n2.paused, n2.maxRuns = n2.maxRuns === void 0 ? 1 / 0 : n2.maxRuns, n2.catch = n2.catch === void 0 ? false : n2.catch, n2.interval = n2.interval === void 0 ? 0 : parseInt(n2.interval.toString(), 10), n2.utcOffset = n2.utcOffset === void 0 ? void 0 : parseInt(n2.utcOffset.toString(), 10), n2.unref = n2.unref === void 0 ? false : n2.unref, n2.startAt && (n2.startAt = new f(n2.startAt, n2.timezone)), n2.stopAt && (n2.stopAt = new f(n2.stopAt, n2.timezone)), n2.interval !== null) {
      if (isNaN(n2.interval)) throw new Error("CronOptions: Supplied value for interval is not a number");
      if (n2.interval < 0) throw new Error("CronOptions: Supplied value for interval can not be negative");
    }
    if (n2.utcOffset !== void 0) {
      if (isNaN(n2.utcOffset)) throw new Error("CronOptions: Invalid value passed for utcOffset, should be number representing minutes offset from UTC.");
      if (n2.utcOffset < -870 || n2.utcOffset > 870) throw new Error("CronOptions: utcOffset out of bounds.");
      if (n2.utcOffset !== void 0 && n2.timezone) throw new Error("CronOptions: Combining 'utcOffset' with 'timezone' is not allowed.");
    }
    if (n2.unref !== true && n2.unref !== false) throw new Error("CronOptions: Unref should be either true, false or undefined(false).");
    return n2;
  }
  function g(n2) {
    return Object.prototype.toString.call(n2) === "[object Function]" || typeof n2 == "function" || n2 instanceof Function;
  }
  function S(n2) {
    return g(n2);
  }
  function P(n2) {
    typeof Deno < "u" && typeof Deno.unrefTimer < "u" ? Deno.unrefTimer(n2) : n2 && typeof n2.unref < "u" && n2.unref();
  }
  var _ = 30 * 1e3;
  var y = [];
  var R = class {
    name;
    options;
    _states;
    fn;
    constructor(t, e, r) {
      let s, i;
      if (g(e)) i = e;
      else if (typeof e == "object") s = e;
      else if (e !== void 0) throw new Error("Cron: Invalid argument passed for optionsIn. Should be one of function, or object (options).");
      if (g(r)) i = r;
      else if (typeof r == "object") s = r;
      else if (r !== void 0) throw new Error("Cron: Invalid argument passed for funcIn. Should be one of function, or object (options).");
      if (this.name = s?.name, this.options = N(s), this._states = { kill: false, blocking: false, previousRun: void 0, currentRun: void 0, once: void 0, currentTimeout: void 0, maxRuns: s ? s.maxRuns : void 0, paused: s ? s.paused : false, pattern: new d("* * * * *") }, t && (t instanceof Date || typeof t == "string" && t.indexOf(":") > 0) ? this._states.once = new f(t, this.options.timezone || this.options.utcOffset) : this._states.pattern = new d(t, this.options.timezone), this.name) {
        if (y.find((l) => l.name === this.name)) throw new Error("Cron: Tried to initialize new named job '" + this.name + "', but name already taken.");
        y.push(this);
      }
      return i !== void 0 && S(i) && (this.fn = i, this.schedule()), this;
    }
    nextRun(t) {
      let e = this._next(t);
      return e ? e.getDate(false) : null;
    }
    nextRuns(t, e) {
      this._states.maxRuns !== void 0 && t > this._states.maxRuns && (t = this._states.maxRuns);
      let r = [], s = e || this._states.currentRun || void 0;
      for (; t-- && (s = this.nextRun(s)); ) r.push(s);
      return r;
    }
    getPattern() {
      return this._states.pattern ? this._states.pattern.pattern : void 0;
    }
    isRunning() {
      let t = this.nextRun(this._states.currentRun), e = !this._states.paused, r = this.fn !== void 0, s = !this._states.kill;
      return e && r && s && t !== null;
    }
    isStopped() {
      return this._states.kill;
    }
    isBusy() {
      return this._states.blocking;
    }
    currentRun() {
      return this._states.currentRun ? this._states.currentRun.getDate() : null;
    }
    previousRun() {
      return this._states.previousRun ? this._states.previousRun.getDate() : null;
    }
    msToNext(t) {
      let e = this._next(t);
      return e ? t instanceof f || t instanceof Date ? e.getTime() - t.getTime() : e.getTime() - new f(t).getTime() : null;
    }
    stop() {
      this._states.kill = true, this._states.currentTimeout && clearTimeout(this._states.currentTimeout);
      let t = y.indexOf(this);
      t >= 0 && y.splice(t, 1);
    }
    pause() {
      return this._states.paused = true, !this._states.kill;
    }
    resume() {
      return this._states.paused = false, !this._states.kill;
    }
    schedule(t) {
      if (t && this.fn) throw new Error("Cron: It is not allowed to schedule two functions using the same Croner instance.");
      t && (this.fn = t);
      let e = this.msToNext(), r = this.nextRun(this._states.currentRun);
      return e == null || isNaN(e) || r === null ? this : (e > _ && (e = _), this._states.currentTimeout = setTimeout(() => this._checkTrigger(r), e), this._states.currentTimeout && this.options.unref && P(this._states.currentTimeout), this);
    }
    async _trigger(t) {
      if (this._states.blocking = true, this._states.currentRun = new f(void 0, this.options.timezone || this.options.utcOffset), this.options.catch) try {
        this.fn !== void 0 && await this.fn(this, this.options.context);
      } catch (e) {
        g(this.options.catch) && this.options.catch(e, this);
      }
      else this.fn !== void 0 && await this.fn(this, this.options.context);
      this._states.previousRun = new f(t, this.options.timezone || this.options.utcOffset), this._states.blocking = false;
    }
    async trigger() {
      await this._trigger();
    }
    runsLeft() {
      return this._states.maxRuns;
    }
    _checkTrigger(t) {
      let e = /* @__PURE__ */ new Date(), r = !this._states.paused && e.getTime() >= t.getTime(), s = this._states.blocking && this.options.protect;
      r && !s ? (this._states.maxRuns !== void 0 && this._states.maxRuns--, this._trigger()) : r && s && g(this.options.protect) && setTimeout(() => this.options.protect(this), 0), this.schedule();
    }
    _next(t) {
      let e = !!(t || this._states.currentRun), r = false;
      !t && this.options.startAt && this.options.interval && ([t, e] = this._calculatePreviousRun(t, e), r = !t), t = new f(t, this.options.timezone || this.options.utcOffset), this.options.startAt && t && t.getTime() < this.options.startAt.getTime() && (t = this.options.startAt);
      let s = this._states.once || new f(t, this.options.timezone || this.options.utcOffset);
      return !r && s !== this._states.once && (s = s.increment(this._states.pattern, this.options, e)), this._states.once && this._states.once.getTime() <= t.getTime() || s === null || this._states.maxRuns !== void 0 && this._states.maxRuns <= 0 || this._states.kill || this.options.stopAt && s.getTime() >= this.options.stopAt.getTime() ? null : s;
    }
    _calculatePreviousRun(t, e) {
      let r = new f(void 0, this.options.timezone || this.options.utcOffset), s = t;
      if (this.options.startAt.getTime() <= r.getTime()) {
        s = this.options.startAt;
        let i = s.getTime() + this.options.interval * 1e3;
        for (; i <= r.getTime(); ) s = new f(s, this.options.timezone || this.options.utcOffset).increment(this._states.pattern, this.options, true), i = s.getTime() + this.options.interval * 1e3;
        e = true;
      }
      return s === null && (s = void 0), [s, e];
    }
  };

  // src/schedule.ts
  function nextRuns(expression, timezone, from = /* @__PURE__ */ new Date()) {
    const value = expression.trim();
    if (value.startsWith("@")) throw new Error("shortcut is not supported \xB7 \u8BF7\u586B\u5199\u4E94\u6BB5 Cron");
    if (value.split(/\s+/).length !== 5)
      throw new Error("expected a 5-field POSIX cron expression \xB7 \u8BF7\u4F9D\u6B21\u586B\u5199\u5206\u3001\u65F6\u3001\u65E5\u3001\u6708\u3001\u661F\u671F");
    const withoutNames = value.replace(
      /JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC|SUN|MON|TUE|WED|THU|FRI|SAT/gi,
      ""
    );
    if (/[^0-9*/ ,\-\s]/.test(withoutNames))
      throw new Error("special characters are not supported \xB7 \u8BF7\u4F7F\u7528\u6807\u51C6\u4E94\u6BB5 Cron");
    new Intl.DateTimeFormat("zh-CN", { timeZone: timezone });
    const job = new R(value.replace(/\s+/g, " "), { timezone, paused: true });
    const dates = job.nextRuns(3, from);
    if (!dates.length) throw new Error("\u6B64\u8868\u8FBE\u5F0F\u6CA1\u6709\u53EF\u6267\u884C\u7684\u65E5\u671F");
    return dates;
  }

  // src/ui/routines.jsx
  var presets = [
    ["0 9 * * 1-5", "\u5468\u4E00\u81F3\u5468\u4E94 09:00"],
    ["0 9 * * *", "\u6BCF\u5929 09:00"],
    ["0 */4 * * *", "\u6BCF 4 \u5C0F\u65F6"],
    ["manual", "\u4EC5\u624B\u52A8\u89E6\u53D1"],
    ["custom", "\u81EA\u5B9A\u4E49 Cron"]
  ];
  var zones = [
    .../* @__PURE__ */ new Set([
      "UTC",
      "Asia/Shanghai",
      Intl.DateTimeFormat().resolvedOptions().timeZone,
      ...Intl.supportedValuesOf?.("timeZone") || []
    ])
  ];
  function routinePanel(React, { Action, Blank, Notice, useDraft, usePending }) {
    function Schedule({ bot, notify, refresh }) {
      const [name, rename] = useDraft("routine-name." + bot.id), [prompt, edit] = useDraft("routine-text." + bot.id);
      const [preset, setPreset] = useDraft("routine-preset." + bot.id, presets[0][0]), [custom, setCustom] = useDraft("routine-cron." + bot.id, presets[0][0]);
      const [zone, setZone] = useDraft(
        "routine-zone." + bot.id,
        Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai"
      );
      const [busy, setBusy] = usePending("schedule." + bot.id), [error2, fail] = React.useState("");
      const expression = preset === "manual" ? void 0 : preset === "custom" ? custom.trim() : preset;
      const [minute, tick] = React.useState(() => Math.floor(Date.now() / 6e4));
      React.useEffect(() => {
        const update = () => tick(Math.floor(Date.now() / 6e4));
        const timer = setTimeout(update, 60010 - Date.now() % 6e4);
        document.addEventListener("visibilitychange", update);
        return () => {
          clearTimeout(timer);
          document.removeEventListener("visibilitychange", update);
        };
      }, [minute]);
      const preview = React.useMemo(() => {
        if (expression === void 0) return {};
        try {
          return { runs: nextRuns(expression, zone).map((d2) => formatDate(d2.toISOString(), zone)) };
        } catch (err) {
          const limits = {
            minute: "\u5206\u949F\u5E94\u4E3A 0\u201359",
            hour: "\u5C0F\u65F6\u5E94\u4E3A 0\u201323",
            day: "\u65E5\u671F\u5E94\u4E3A 1\u201331",
            month: "\u6708\u4EFD\u5E94\u4E3A 1\u201312",
            dayOfWeek: "\u661F\u671F\u5E94\u4E3A 0\u20137"
          };
          const field = /Invalid value for (\w+)/.exec(err.message)?.[1];
          return {
            error: limits[field] || (err.message.includes("\u6B64\u8868\u8FBE\u5F0F") ? err.message : "\u8BF7\u8F93\u5165\u6709\u6548\u7684\u4E94\u6BB5 Cron\uFF0C\u4F9D\u6B21\u4E3A\u5206\u3001\u65F6\u3001\u65E5\u3001\u6708\u3001\u661F\u671F\u3002\u6B65\u957F\u9700\u5927\u4E8E 0\u3002")
          };
        }
      }, [expression, zone, minute]);
      const defaultName = "\u5B9A\u65F6\u5DE1\u68C0-" + bot.name;
      const submit = async (e) => {
        e.preventDefault();
        if (!prompt.trim() || busy || preview.error) return;
        const title = name.trim() || defaultName;
        const form = e.currentTarget;
        setBusy(true);
        fail("");
        try {
          await apiAction("createRoutine", {
            botId: bot.id,
            name: title,
            taskPrompt: prompt.trim(),
            cronExpression: expression,
            timezone: expression ? zone : void 0
          });
          rename(null);
          edit(null);
          notify("ok", "\u5DF2\u521B\u5EFA\u300C" + title + "\u300D");
          await refresh();
        } catch (err) {
          if (form.isConnected) fail(err.message);
          else notify("err", bot.name + " \u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1\u5931\u8D25 \xB7 " + err.message);
        } finally {
          setBusy(false);
        }
      };
      return /* @__PURE__ */ React.createElement("form", { onSubmit: submit, className: "qb-schedule", "aria-label": "\u65B0\u5EFA\u5B9A\u65F6\u4EFB\u52A1", "aria-busy": busy }, /* @__PURE__ */ React.createElement("fieldset", { disabled: busy }, /* @__PURE__ */ React.createElement("div", { className: "qb-fields" }, /* @__PURE__ */ React.createElement("label", null, "\u4EFB\u52A1\u540D\u79F0", /* @__PURE__ */ React.createElement(
        "input",
        {
          placeholder: "\u7559\u7A7A\u4F7F\u7528 " + defaultName,
          maxLength: 256,
          value: name,
          onChange: (e) => rename(e.target.value)
        }
      )), /* @__PURE__ */ React.createElement("label", null, "\u6267\u884C\u9891\u7387", /* @__PURE__ */ React.createElement("select", { value: preset, onChange: (e) => setPreset(e.target.value) }, presets.map(([id, text2]) => /* @__PURE__ */ React.createElement("option", { key: id, value: id }, text2)))), preset !== "manual" && /* @__PURE__ */ React.createElement("label", null, "\u65F6\u533A", /* @__PURE__ */ React.createElement("select", { value: zone, onChange: (e) => setZone(e.target.value) }, zones.map((z) => /* @__PURE__ */ React.createElement("option", { key: z }, z))))), preset === "custom" && /* @__PURE__ */ React.createElement("label", { className: "qb-field" }, "Cron \u8868\u8FBE\u5F0F", /* @__PURE__ */ React.createElement(
        "input",
        {
          required: true,
          maxLength: 160,
          "aria-invalid": !!preview.error,
          placeholder: "\u5206 \u65F6 \u65E5 \u6708 \u661F\u671F",
          value: custom,
          onChange: (e) => setCustom(e.target.value)
        }
      )), preview.error ? /* @__PURE__ */ React.createElement(Notice, { error: true }, preview.error) : preview.runs && /* @__PURE__ */ React.createElement("small", { role: "status" }, "\u9884\u8BA1\u6267\u884C\u65F6\u95F4\uFF08", zone, "\uFF09 \xB7 ", preview.runs.join("\u3001")), /* @__PURE__ */ React.createElement("label", { className: "qb-field" }, "\u4EFB\u52A1\u6307\u4EE4", /* @__PURE__ */ React.createElement(
        "textarea",
        {
          rows: 3,
          value: prompt,
          onChange: (e) => edit(e.target.value),
          placeholder: "\u5199\u660E\u6570\u636E\u6765\u6E90\u3001\u68C0\u67E5\u8303\u56F4\u548C\u9700\u8981\u4EA4\u4ED8\u7684\u62A5\u544A\u3002",
          required: true
        }
      )), /* @__PURE__ */ React.createElement("div", { className: "qb-between" }, /* @__PURE__ */ React.createElement("small", null, "\u4E91\u7AEF\u8FD0\u884C\u4F1A\u6D88\u8017 Credits\u3002\u5173\u95ED\u672C\u673A\u540E\uFF0C\u5DF2\u542F\u7528\u7684\u8BA1\u5212\u4ECD\u4F1A\u6267\u884C\u3002"), /* @__PURE__ */ React.createElement("button", { className: "qb-primary", disabled: !prompt.trim() || !!preview.error }, busy ? "\u521B\u5EFA\u4E2D\u2026" : "\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1")), error2 && /* @__PURE__ */ React.createElement(Notice, { error: true }, error2)));
    }
    function Routine({ dep, runs, notify, refresh }) {
      const [busy, setBusy] = usePending("routine." + dep.id);
      const schedule = dep.schedule;
      const recent = runs.filter((r) => r.deployment_id === dep.id).sort((a, b2) => Date.parse(b2.created_at) - Date.parse(a.created_at));
      const failures = recent.findIndex((r) => !r.error);
      const paused = dep.status === "paused";
      const control = async (op) => {
        if (busy) return;
        if (op === "archive" && !await confirmAction("\u5F52\u6863\u5B9A\u65F6\u4EFB\u52A1\uFF1F", "\u300C" + dep.name + "\u300D\u4F1A\u4ECE\u5217\u8868\u79FB\u9664\uFF0C\u540E\u7EED\u4E0D\u518D\u6267\u884C\u3002", "\u5F52\u6863"))
          return;
        if (op === "run" && !await confirmAction(
          "\u7ACB\u5373\u8FD0\u884C\uFF1F",
          "\u300C" + dep.name + "\u300D\u5C06\u989D\u5916\u6267\u884C\u4E00\u6B21\uFF0C\u4F1A\u4EA7\u751F\u4E91\u7AEF\u7528\u91CF\u3002",
          "\u7ACB\u5373\u8FD0\u884C"
        ))
          return;
        setBusy(true);
        try {
          await apiAction("controlRoutine", { deploymentId: dep.id, op });
          notify(
            "ok",
            { run: "\u5DF2\u8BF7\u6C42\u8FD0\u884C", archive: "\u5DF2\u5F52\u6863", pause: "\u5DF2\u6682\u505C", unpause: "\u5DF2\u6062\u590D" }[op] + " \xB7 " + dep.name
          );
          await refresh();
        } catch (err) {
          notify("err", err.message);
        } finally {
          setBusy(false);
        }
      };
      return /* @__PURE__ */ React.createElement("article", { className: "qb-report" }, /* @__PURE__ */ React.createElement("div", { className: "qb-between" }, /* @__PURE__ */ React.createElement("strong", null, dep.name), /* @__PURE__ */ React.createElement("span", { className: "qb-dot", "data-state": dep.status }, statusText[dep.status] || dep.status)), /* @__PURE__ */ React.createElement("small", null, schedule ? schedule.expression + " \xB7 " + schedule.timezone + " \xB7 " + (paused ? "\u5DF2\u6682\u505C" : "\u4E0B\u6B21 " + formatDate(schedule.upcoming_runs_at?.[0], schedule.timezone)) : "\u53EA\u5728\u624B\u52A8\u89E6\u53D1\u65F6\u8FD0\u884C"), recent.length > 0 && /* @__PURE__ */ React.createElement("small", null, "\u4E0A\u6B21 ", formatDate(recent[0].created_at, schedule?.timezone), " \xB7", " ", recent[0].error ? "\u8FD1\u671F\u8FDE\u7EED\u542F\u52A8\u5931\u8D25 " + (failures < 0 ? recent.length : failures) + " \u6B21" : "\u5DF2\u89E6\u53D1"), /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement(Action, { disabled: busy, icon: "Play", onClick: () => control("run") }, "\u7ACB\u5373\u8FD0\u884C"), /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: paused ? "Play" : "Pause",
          disabled: busy,
          onClick: () => control(paused ? "unpause" : "pause")
        },
        paused ? "\u6062\u590D" : "\u6682\u505C"
      ), /* @__PURE__ */ React.createElement(Action, { icon: "Archive", className: "qb-quiet", disabled: busy, onClick: () => control("archive") }, "\u5F52\u6863")));
    }
    return function Routines(ctx) {
      const [all, showAll] = React.useState(false);
      const items = (ctx.dash.routines || []).filter((r) => all || r.agent?.id === ctx.bot.id);
      return /* @__PURE__ */ React.createElement("div", { className: "qb-page" }, /* @__PURE__ */ React.createElement("header", { className: "qb-page-heading" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, "\u5B9A\u65F6\u4EFB\u52A1"), /* @__PURE__ */ React.createElement("p", null, "\u4E3A ", ctx.bot.name, " \u65B0\u5EFA\u8BA1\u5212\uFF0C\u8FD0\u884C\u7ED3\u679C\u53EF\u5728\u6536\u4EF6\u7BB1\u67E5\u770B\u3002")), /* @__PURE__ */ React.createElement(Action, { icon: "Inbox", onClick: () => ctx.go("inbox") }, "\u67E5\u770B\u62A5\u544A")), /* @__PURE__ */ React.createElement(Schedule, { ...ctx }), /* @__PURE__ */ React.createElement("div", { className: "qb-between" }, /* @__PURE__ */ React.createElement("h3", null, "\u5DF2\u521B\u5EFA\u7684\u4EFB\u52A1 \xB7 ", items.length), /* @__PURE__ */ React.createElement(
        "select",
        {
          "aria-label": "\u5B9A\u65F6\u4EFB\u52A1\u8303\u56F4",
          value: all ? "all" : "active",
          onChange: (e) => showAll(e.target.value === "all")
        },
        /* @__PURE__ */ React.createElement("option", { value: "active" }, "\u5F53\u524D Bot"),
        /* @__PURE__ */ React.createElement("option", { value: "all" }, "\u5168\u90E8 Bot")
      )), items.length ? /* @__PURE__ */ React.createElement("div", null, items.map((dep) => /* @__PURE__ */ React.createElement("div", { key: dep.id }, all && /* @__PURE__ */ React.createElement("small", null, ctx.dash.bots.find((b2) => b2.id === dep.agent?.id)?.name || dep.agent?.id), /* @__PURE__ */ React.createElement(
        Routine,
        {
          dep,
          runs: ctx.dash.inboxRuns || [],
          notify: ctx.notify,
          refresh: ctx.refresh
        }
      )))) : /* @__PURE__ */ React.createElement(Blank, { icon: "CalendarClock", title: "\u8FD8\u6CA1\u6709\u5B9A\u65F6\u4EFB\u52A1" }));
    };
  }

  // src/ui/operations.jsx
  function operations(React, ui) {
    const { Icon, Action, SearchBox, Notice, Blank, RichText } = ui;
    function Approval({ item, ctx }) {
      const [busy, setBusy] = React.useState(false), [reason, edit] = React.useState(""), [denying, deny] = React.useState(false), [error2, setError] = React.useState("");
      const decide = async (decision) => {
        if (busy) return;
        setBusy(true);
        setError("");
        try {
          await apiAction("decideApproval", {
            toolUseId: item.toolUseId,
            remoteSessionId: item.remoteSessionId,
            decision,
            denyMessage: decision === "deny" ? reason.trim() || void 0 : void 0
          });
          ctx.notify("ok", decision === "allow" ? "\u5DF2\u63D0\u4EA4\u6279\u51C6\u51B3\u5B9A" : "\u5DF2\u63D0\u4EA4\u62D2\u7EDD\u51B3\u5B9A");
          await ctx.retry();
        } catch (err) {
          setError(err.message);
          await ctx.retry();
          setBusy(false);
        }
      };
      return /* @__PURE__ */ React.createElement("section", { className: "qb-approval", "data-testid": "qoder-approval-card" }, /* @__PURE__ */ React.createElement("div", { className: "qb-between" }, /* @__PURE__ */ React.createElement("strong", null, /* @__PURE__ */ React.createElement(Icon, { name: "ShieldCheck" }), " ", item.botName, " \u8BF7\u6C42\u6267\u884C ", item.toolName), /* @__PURE__ */ React.createElement("small", null, formatTimeAgo(item.createdAt))), /* @__PURE__ */ React.createElement("pre", null, item.inputSummary || JSON.stringify(item.rawInput, null, 2) || "\u672A\u63D0\u4F9B\u53C2\u6570"), item.rawInput != null && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "\u5B8C\u6574\u53C2\u6570"), /* @__PURE__ */ React.createElement("pre", null, JSON.stringify(item.rawInput, null, 2))), error2 && /* @__PURE__ */ React.createElement(Notice, { error: true }, error2), denying && /* @__PURE__ */ React.createElement(
        "input",
        {
          autoFocus: true,
          "aria-label": "\u62D2\u7EDD\u539F\u56E0",
          value: reason,
          onChange: (e) => edit(e.target.value),
          placeholder: "\u62D2\u7EDD\u539F\u56E0\u6216\u66FF\u4EE3\u6307\u4EE4\uFF08\u53EF\u9009\uFF09"
        }
      ), /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, !denying ? /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "qb-primary",
          "data-testid": "qoder-approve-allow-btn",
          disabled: busy,
          onClick: () => decide("allow")
        },
        "\u6279\u51C6\u672C\u6B21\u64CD\u4F5C"
      ) : /* @__PURE__ */ React.createElement("button", { disabled: busy, onClick: () => deny(false) }, "\u53D6\u6D88"), /* @__PURE__ */ React.createElement(
        "button",
        {
          "data-testid": "qoder-approve-deny-btn",
          className: "qb-danger",
          disabled: busy,
          onClick: () => denying ? decide("deny") : deny(true)
        },
        denying ? "\u786E\u8BA4\u62D2\u7EDD" : "\u62D2\u7EDD"
      )));
    }
    function Report({ run, ctx }) {
      const [report, setReport] = React.useState(null), [open, toggle] = React.useState(false), [busy, setBusy] = React.useState(false), [error2, setError] = React.useState("");
      const handled = ctx.done.has(run.id);
      const load = async () => {
        setBusy(true);
        setError("");
        toggle(true);
        try {
          const res = await apiAction("inspectRunReport", { runId: run.id });
          setReport(res.report);
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
      };
      return /* @__PURE__ */ React.createElement("article", { className: "qb-report", "data-testid": "qoder-inbox-run-card" }, /* @__PURE__ */ React.createElement("div", { className: "qb-between" }, /* @__PURE__ */ React.createElement("strong", null, run.routineName), /* @__PURE__ */ React.createElement("span", { className: "qb-dot", "data-state": run.error ? "failed" : handled ? "idle" : "running" }, run.error ? "\u89E6\u53D1\u5F02\u5E38" : handled ? "\u5DF2\u5904\u7406" : "\u672A\u8BFB")), /* @__PURE__ */ React.createElement("small", null, run.botName, " \xB7 ", formatDate(run.created_at), run.trigger_context?.type === "manual" ? " \xB7 \u624B\u52A8\u89E6\u53D1" : ""), run.error && /* @__PURE__ */ React.createElement("p", { className: "qb-danger" }, run.error.message || run.error.type || "\u4EFB\u52A1\u672A\u80FD\u542F\u52A8"), /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, run.session_id && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: "FileText",
          "aria-expanded": open,
          onClick: () => open ? toggle(false) : report ? toggle(true) : load(),
          disabled: busy
        },
        open ? "\u6536\u8D77\u62A5\u544A" : "\u67E5\u770B\u62A5\u544A"
      ), /* @__PURE__ */ React.createElement(
        Action,
        {
          icon: "MessageSquare",
          disabled: !ctx.dash.bots.some((b2) => b2.id === run.agent?.id),
          "data-testid": "qoder-inbox-resume-btn",
          onClick: () => ctx.openTask(run.session_id, run.agent.id)
        },
        "\u63A5\u7EED\u5BF9\u8BDD"
      )), /* @__PURE__ */ React.createElement(
        Action,
        {
          className: "qb-quiet",
          onClick: () => {
            const next = new Set(ctx.done);
            handled ? next.delete(run.id) : next.add(run.id);
            ctx.saveProcessed([...next].slice(-500).join(","));
          }
        },
        handled ? "\u6807\u4E3A\u672A\u8BFB" : "\u6807\u4E3A\u5DF2\u5904\u7406"
      )), open && /* @__PURE__ */ React.createElement("div", { className: "qb-report-body" }, error2 && /* @__PURE__ */ React.createElement(Notice, { error: true, onRetry: load }, error2), busy && /* @__PURE__ */ React.createElement("small", { role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"), report && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "qb-between" }, /* @__PURE__ */ React.createElement("small", null, statusText[report.sessionStatus] || "\u72B6\u6001\u672A\u77E5", " \xB7 ", credits(report.usage?.total_credits)), /* @__PURE__ */ React.createElement(Action, { icon: "RefreshCw", label: "\u5237\u65B0\u62A5\u544A", disabled: busy, onClick: load })), report.finalMessage ? /* @__PURE__ */ React.createElement(RichText, { text: report.finalMessage }) : /* @__PURE__ */ React.createElement("p", null, "\u5C1A\u65E0\u6700\u7EC8\u56DE\u590D"), report.artifacts?.map((a) => /* @__PURE__ */ React.createElement("a", { key: a.fileId, href: fileUrl(a.fileId, a.name, false), download: a.name }, /* @__PURE__ */ React.createElement(Icon, { name: "Download" }), " ", a.name)))));
    }
    function Inbox2(ctx) {
      const { dash, done, pending, refresh } = ctx;
      const [filter, setFilter] = React.useState("\u5168\u90E8"), [query, search] = React.useState("");
      const runs = filterInbox(dash.inboxRuns || [], done, filter, query);
      const approvals = ["\u5168\u90E8", "\u5F85\u5BA1\u6279"].includes(filter) ? pending.filter(
        (p2) => (p2.botName + " " + p2.toolName).toLowerCase().includes(query.trim().toLowerCase())
      ) : [];
      return /* @__PURE__ */ React.createElement("div", { className: "qb-page" }, /* @__PURE__ */ React.createElement("header", { className: "qb-page-heading" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, "\u6536\u4EF6\u7BB1"), /* @__PURE__ */ React.createElement("p", null, "\u5168\u90E8 Bot \u7684\u5F85\u5BA1\u6279\u64CD\u4F5C\u548C\u6700\u8FD1 20 \u6761\u4EFB\u52A1\u62A5\u544A\u3002\u5904\u7406\u6807\u8BB0\u4EC5\u4FDD\u5B58\u5728\u672C\u6807\u7B7E\u9875\u3002")), /* @__PURE__ */ React.createElement(Action, { icon: "RefreshCw", onClick: refresh }, "\u5237\u65B0")), /* @__PURE__ */ React.createElement("div", { className: "qb-tabs", role: "group", "aria-label": "\u6536\u4EF6\u7BB1\u7B5B\u9009" }, ["\u5168\u90E8", "\u5F85\u5BA1\u6279", "\u672A\u8BFB", "\u5F02\u5E38", "\u5DF2\u5904\u7406"].map((name) => /* @__PURE__ */ React.createElement("button", { key: name, "aria-pressed": name === filter, onClick: () => setFilter(name) }, name))), /* @__PURE__ */ React.createElement("div", { className: "qb-between qb-filter" }, /* @__PURE__ */ React.createElement(SearchBox, { label: "\u641C\u7D22\u6536\u4EF6\u7BB1", placeholder: "\u641C\u7D22 Bot\u3001\u4EFB\u52A1\u6216\u5DE5\u5177", value: query, onChange: search }), /* @__PURE__ */ React.createElement("small", null, approvals.length + runs.length, " \u6761")), approvals.map((item) => /* @__PURE__ */ React.createElement(Approval, { key: item.toolUseId, item, ctx })), !approvals.length && !runs.length ? /* @__PURE__ */ React.createElement(
        Blank,
        {
          title: query ? "\u6CA1\u6709\u5339\u914D\u7684\u8BB0\u5F55" : filter === "\u5F85\u5BA1\u6279" ? ctx.missingApproval ? "\u672C\u673A\u6682\u65E0\u53EF\u5904\u7406\u7684\u5BA1\u6279" : "\u6CA1\u6709\u5F85\u5BA1\u6279\u64CD\u4F5C" : "\u6682\u65E0\u8BB0\u5F55"
        },
        query ? "\u53EF\u66F4\u6362\u5173\u952E\u8BCD\u6216\u6E05\u9664\u641C\u7D22\u3002" : "\u6536\u5230\u65B0\u62A5\u544A\u6216\u5BA1\u6279\u8BF7\u6C42\u65F6\uFF0C\u4F1A\u5728\u8FD9\u91CC\u663E\u793A\u3002"
      ) : /* @__PURE__ */ React.createElement("div", null, runs.map((r) => /* @__PURE__ */ React.createElement(Report, { key: r.id, run: r, ctx }))));
    }
    return { Approval, Inbox: Inbox2, Routines: routinePanel(React, ui) };
  }

  // src/ui/bot-dialogs.jsx
  function initial(bot) {
    return {
      name: bot?.name || "",
      description: bot?.description || "",
      model: bot?.model || "",
      browserEnabled: bot?.browserEnabled ?? true,
      approvalMode: bot?.approvalMode || "gated",
      skillIds: bot?.skillIds || [],
      vaultIds: bot?.vaultIds || [],
      dedicatedEnvId: bot?.dedicatedEnvId || ""
    };
  }
  function botDialogs(React, { Icon, Action, Dialog, Notice }) {
    function ResourceList({ title, items, selected, onChange }) {
      if (!items.length && !selected.length) return null;
      const missing = selected.filter((id) => !items.some((i) => i.id === id)).map((id) => ({ id, title: id + "\uFF08\u5F53\u524D\u4E0D\u53EF\u89C1\uFF09" }));
      return /* @__PURE__ */ React.createElement("details", { className: "qb-resource" }, /* @__PURE__ */ React.createElement("summary", null, title, " \xB7 \u5DF2\u9009 ", selected.length), /* @__PURE__ */ React.createElement("div", { className: "qb-choices" }, [...items, ...missing].map(({ id, title: title2 }) => /* @__PURE__ */ React.createElement("label", { key: id }, /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "checkbox",
          checked: selected.includes(id),
          onChange: (e) => onChange(e.target.checked ? [...selected, id] : selected.filter((v2) => v2 !== id))
        }
      ), /* @__PURE__ */ React.createElement("span", null, title2)))));
    }
    return function BotDialog({ type, dash, bot, notify, onClose, onChange, tasks, status, adopted, Portal }) {
      const editing = type === "settings", team = type === "team";
      const [original] = React.useState(() => editing ? bot : null);
      const [form, set2] = React.useState(() => initial(original));
      const [members, pick] = React.useState([]);
      const [tpl, select] = React.useState("web-operator");
      const template = dash.templates?.find((t) => t.id === tpl);
      const base2 = team ? "dsh-super-squad" : template?.defaultName || "dsh-bot-" + tpl;
      const suggested = editing ? "" : availableName(base2, dash.bots || []);
      const name = form.name.trim() || suggested;
      const duplicate = dash.bots?.some(
        (b2) => b2.id !== original?.id && b2.name.toLowerCase() === name.toLowerCase()
      );
      const submitting = React.useRef(false);
      const [busy, setBusy] = React.useState(false), [error2, fail] = React.useState("");
      const change = (field, value) => set2((prev) => ({ ...prev, [field]: value }));
      const before = initial(original);
      const patch = Object.fromEntries(
        Object.entries(form).filter(([key, value]) => JSON.stringify(before[key]) !== JSON.stringify(value))
      );
      const modified = Object.keys(patch).length > 0;
      const enabled = editing ? modified && form.name.trim() && (!original?.model || form.model.trim()) : team ? members.length > 0 : !!template;
      const active = (t) => ["running", "rescheduling", "needs_approval"].includes(t);
      const primaryBusy = !adopted && active(status) || tasks.some((t) => t.id === bot?.primarySessionId && active(t.status));
      const anyBusy = primaryBusy || active(status) || tasks.some((t) => active(t.status));
      const submit = async (e) => {
        e.preventDefault();
        if (!dash.configured || !enabled || busy || submitting.current || duplicate) return;
        if (editing && patch.approvalMode === "auto" && !await confirmAction("\u5173\u95ED\u654F\u611F\u64CD\u4F5C\u5BA1\u6279\uFF1F", "\u4E4B\u540E\u7684\u654F\u611F\u64CD\u4F5C\u5C06\u7531 Bot \u81EA\u52A8\u6267\u884C\u3002", "\u6539\u4E3A\u81EA\u52A8\u6267\u884C"))
          return;
        submitting.current = true;
        setBusy(true);
        fail("");
        try {
          let next;
          if (editing) {
            await apiAction("updateBot", { botId: original.id, expectedVersion: original.version, ...patch });
          } else if (team) {
            next = (await apiAction("createTeam", {
              name,
              description: form.description.trim() || void 0,
              ...form.model.trim() ? { model: form.model.trim() } : {},
              members
            })).team;
          } else {
            const { model: rawModel, ...restForm } = form;
            next = (await apiAction("createBot", {
              ...restForm,
              ...rawModel.trim() ? { model: rawModel.trim() } : {},
              name,
              description: form.description.trim() || void 0,
              templateId: tpl,
              defaultRuntime: "cloud"
            })).bot;
          }
          await onChange(next);
          notify("ok", editing ? "\u8BBE\u7F6E\u5DF2\u4FDD\u5B58" : "\u5DF2\u521B\u5EFA " + next.name);
        } catch (err) {
          fail(err.message);
        } finally {
          submitting.current = false;
          setBusy(false);
        }
      };
      const destructive = async (reset) => {
        if (busy || !await confirmAction(
          reset ? "\u91CD\u7F6E\u4E3B\u4EFB\u52A1\uFF1F" : "\u5F52\u6863 " + original.name + "\uFF1F",
          reset ? "\u5F53\u524D\u4E3B\u4F1A\u8BDD\u5C06\u88AB\u5F52\u6863\uFF0C\u672A\u4FDD\u5B58\u7684\u5DE5\u4F5C\u53EF\u80FD\u4E22\u5931\uFF1B\u72EC\u7ACB\u4EFB\u52A1\u548C\u957F\u671F\u8BB0\u5FC6\u4E0D\u53D7\u5F71\u54CD\u3002\u91CD\u7F6E\u540E\u65B0\u5F00\u542F\u7684\u4E3B\u4EFB\u52A1\u5C06\u6309\u5B9E\u9645\u8FD0\u884C\u6D88\u8017 Qoder Credits\u3002" : archiveBotWarningText(
            original,
            dash.bots,
            dash.environments,
            dash.activeSelection?.environmentId
          ),
          reset ? "\u91CD\u7F6E\u4E3B\u4EFB\u52A1" : "\u5F52\u6863 Bot"
        ))
          return;
        setBusy(true);
        fail("");
        try {
          await apiAction(reset ? "openBotComputer" : "archiveBot", { botId: original.id, reset });
          await onChange(reset ? original : null, true);
          notify("ok", reset ? "\u5DF2\u91CD\u7F6E\u4E3B\u4EFB\u52A1\uFF0C\u957F\u671F\u8BB0\u5FC6\u5DF2\u4FDD\u7559" : "\u5DF2\u5F52\u6863 " + original.name);
        } catch (err) {
          fail(err.message);
        } finally {
          setBusy(false);
        }
      };
      return /* @__PURE__ */ React.createElement(
        Dialog,
        {
          className: "qb-bot-dialog",
          Portal,
          "data-testid": editing ? "qoder-bot-settings-modal" : team ? "qoder-create-team-modal" : "qoder-create-bot-modal",
          title: editing ? "Bot \u8BBE\u7F6E" : team ? "\u7EC4\u5EFA\u534F\u4F5C\u7EC4" : "\u65B0\u5EFA Bot",
          busy,
          onClose
        },
        /* @__PURE__ */ React.createElement("form", { onSubmit: submit }, /* @__PURE__ */ React.createElement("div", { className: "qb-modal-body" }, /* @__PURE__ */ React.createElement("fieldset", { disabled: busy }, !editing && !team && /* @__PURE__ */ React.createElement("div", { className: "qb-field" }, /* @__PURE__ */ React.createElement("span", null, "\u9009\u62E9\u6A21\u677F"), /* @__PURE__ */ React.createElement("div", { className: "qb-templates" }, dash.templates?.map((t) => /* @__PURE__ */ React.createElement(
          "button",
          {
            key: t.id,
            type: "button",
            "data-testid": "qoder-tpl-" + t.id,
            "aria-pressed": tpl === t.id,
            onClick: () => select(t.id)
          },
          /* @__PURE__ */ React.createElement(Icon, { name: botIcon({ templateId: t.id }) }),
          templateLabel(t.id)
        ))), /* @__PURE__ */ React.createElement("small", null, template?.description || "\u6682\u65E0\u53EF\u7528\u6A21\u677F\uFF0C\u8BF7\u5237\u65B0\u5DE5\u4F5C\u53F0\u3002")), /* @__PURE__ */ React.createElement("div", { className: "qb-fields" }, /* @__PURE__ */ React.createElement("label", null, team ? "\u534F\u4F5C\u7EC4\u540D\u79F0" : "Bot \u540D\u79F0", /* @__PURE__ */ React.createElement(
          "input",
          {
            "data-initial": "",
            "data-testid": team ? "qoder-team-name-input" : "qoder-create-name-input",
            value: form.name,
            maxLength: 64,
            required: editing,
            "aria-invalid": !!duplicate,
            onChange: (e) => {
              fail("");
              change("name", e.target.value);
            },
            placeholder: editing ? "\u8F93\u5165\u540D\u79F0" : "\u7559\u7A7A\u4F7F\u7528 " + suggested
          }
        )), dash.models?.length > 0 ? /* @__PURE__ */ React.createElement("label", null, "\u6A21\u578B", /* @__PURE__ */ React.createElement(
          "select",
          {
            "data-testid": "qoder-bot-model-select",
            value: form.model,
            onChange: (e) => change("model", e.target.value)
          },
          !editing && /* @__PURE__ */ React.createElement("option", { value: "" }, "Auto\uFF08\u6309\u4EFB\u52A1\u81EA\u52A8\u8DEF\u7531\uFF0C\u63A8\u8350\uFF09"),
          editing && form.model && form.model !== "auto" && !dash.models.some((m2) => m2.id === form.model) && /* @__PURE__ */ React.createElement("option", { value: form.model }, form.model, "\uFF08\u5F53\u524D\uFF09"),
          editing && !dash.models.some((m2) => m2.id === "auto") && /* @__PURE__ */ React.createElement("option", { value: "auto" }, "Auto\uFF08\u6309\u4EFB\u52A1\u81EA\u52A8\u8DEF\u7531\uFF0C\u63A8\u8350\uFF09"),
          dash.models.filter((m2) => editing || m2.id !== "auto").map((m2) => /* @__PURE__ */ React.createElement("option", { key: m2.id, value: m2.id }, m2.id === "auto" ? "Auto\uFF08\u6309\u4EFB\u52A1\u81EA\u52A8\u8DEF\u7531\uFF0C\u63A8\u8350\uFF09" : m2.display_name && m2.display_name !== m2.id ? m2.display_name + " (" + m2.id + ")" : m2.id))
        )) : editing && /* @__PURE__ */ React.createElement("label", null, "\u6A21\u578B ID", /* @__PURE__ */ React.createElement(
          "input",
          {
            value: form.model,
            onChange: (e) => change("model", e.target.value),
            placeholder: "\u9ED8\u8BA4 Auto\uFF08\u81EA\u52A8\u9009\u6A21\uFF09"
          }
        ))), duplicate && /* @__PURE__ */ React.createElement(Notice, { error: true }, "\u540D\u79F0\u5DF2\u88AB\u4F7F\u7528\uFF0C\u8BF7\u6362\u4E00\u4E2A\u540D\u79F0\u6216\u6253\u5F00\u73B0\u6709 Bot\u3002"), /* @__PURE__ */ React.createElement("label", { className: "qb-field" }, "\u804C\u8D23\u8BF4\u660E", /* @__PURE__ */ React.createElement(
          "textarea",
          {
            value: form.description,
            rows: 2,
            onChange: (e) => change("description", e.target.value),
            placeholder: editing || team ? "\u63CF\u8FF0\u5206\u5DE5\u6216\u7528\u9014\uFF08\u53EF\u9009\uFF09" : template?.description
          }
        )), team ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("p", { className: "qb-help" }, "\u534F\u4F5C\u7EC4\u7531\u4E00\u540D\u300C\u7EDF\u7B79\u8D1F\u8D23\u4EBA\u300D\u81EA\u52A8\u62C6\u89E3\u76EE\u6807\u3001\u5E76\u884C\u5206\u6D3E\u7ED9\u6240\u9009\u6210\u5458\u6267\u884C\u5E76\u6C47\u603B\u7ED3\u8BBA\u3002\u9002\u5408\u300C\u4EE3\u7801\u8BC4\u5BA1 + \u5B89\u5168\u68C0\u67E5\u300D\u300C\u591A\u6E90\u68C0\u7D22 + \u62A5\u544A\u64B0\u5199\u300D\u7B49\u590D\u5408\u4EFB\u52A1\u3002"), /* @__PURE__ */ React.createElement(
          ResourceList,
          {
            title: "\u5DF2\u6709 Bot",
            items: dash.bots.filter((b2) => !b2.isTeam).map((b2) => ({ id: b2.id, title: b2.name })),
            selected: members.filter((id) => dash.bots.some((b2) => b2.id === id)),
            onChange: (ids) => pick([...ids, ...members.filter((id) => !dash.bots.some((b2) => b2.id === id))])
          }
        ), /* @__PURE__ */ React.createElement("div", { className: "qb-field" }, "\u6210\u5458\u6A21\u677F", /* @__PURE__ */ React.createElement("div", { className: "qb-choices" }, dash.templates?.map((t) => /* @__PURE__ */ React.createElement("label", { key: t.id }, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "checkbox",
            checked: members.includes(t.id),
            onChange: (e) => pick(
              e.target.checked ? [...members, t.id] : members.filter((id) => id !== t.id)
            )
          }
        ), templateLabel(t.id)))), /* @__PURE__ */ React.createElement("small", null, "\u5DF2\u9009 ", members.length, " \u4E2A\u6210\u5458\uFF0C\u81F3\u5C11\u9700\u8981 1 \u4E2A\u3002"))) : /* @__PURE__ */ React.createElement(React.Fragment, null, !original?.isTeam && /* @__PURE__ */ React.createElement("section", { className: "qb-switches" }, /* @__PURE__ */ React.createElement("label", { "data-testid": "qoder-create-gated-toggle" }, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "checkbox",
            checked: form.approvalMode === "gated",
            onChange: (e) => change("approvalMode", e.target.checked ? "gated" : "auto")
          }
        ), /* @__PURE__ */ React.createElement("span", null, "\u654F\u611F\u64CD\u4F5C\u9700\u5BA1\u6279", /* @__PURE__ */ React.createElement("small", null, form.approvalMode === "gated" ? "\u6536\u5230\u8BF7\u6C42\u540E\uFF0C\u5728\u5BF9\u8BDD\u6216\u6536\u4EF6\u7BB1\u4E2D\u5904\u7406\u3002" : "\u654F\u611F\u64CD\u4F5C\u5C06\u81EA\u52A8\u6267\u884C\u3002"))), /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "checkbox",
            checked: form.browserEnabled,
            onChange: (e) => change("browserEnabled", e.target.checked)
          }
        ), /* @__PURE__ */ React.createElement("span", null, "\u542F\u7528\u4E91\u7AEF\u6D4F\u89C8\u5668", /* @__PURE__ */ React.createElement("small", null, "\u5141\u8BB8 Bot \u6D4F\u89C8\u7F51\u9875\u3001\u83B7\u53D6\u5185\u5BB9\u5E76\u4EA4\u4ED8\u622A\u56FE\u3002")))), editing && /* @__PURE__ */ React.createElement("label", { className: "qb-field" }, "\u4E13\u7528\u73AF\u5883", /* @__PURE__ */ React.createElement(
          "select",
          {
            value: form.dedicatedEnvId,
            onChange: (e) => change("dedicatedEnvId", e.target.value)
          },
          /* @__PURE__ */ React.createElement("option", { value: "" }, "\u8DDF\u968F\u5DE5\u4F5C\u53F0\u9ED8\u8BA4\u73AF\u5883"),
          form.dedicatedEnvId && !dash.environments?.some((e) => e.id === form.dedicatedEnvId) && /* @__PURE__ */ React.createElement("option", { value: form.dedicatedEnvId }, form.dedicatedEnvId, "\uFF08\u4E0D\u53EF\u7528\uFF09"),
          dash.environments?.map((e) => /* @__PURE__ */ React.createElement("option", { key: e.id, value: e.id }, e.name, " \xB7 ", e.id.slice(-6)))
        ), /* @__PURE__ */ React.createElement("small", null, "\u73AF\u5883\u548C\u51ED\u8BC1\u5E93\u53D8\u66F4\u4EC5\u5F71\u54CD\u4E4B\u540E\u521B\u5EFA\u7684\u4F1A\u8BDD\u3002")), /* @__PURE__ */ React.createElement(
          ResourceList,
          {
            title: "\u6280\u80FD",
            items: (dash.skills || []).map((s) => ({ id: s.id, title: s.display_title || s.id })),
            selected: form.skillIds,
            onChange: (ids) => change("skillIds", ids)
          }
        ), /* @__PURE__ */ React.createElement(
          ResourceList,
          {
            title: "\u51ED\u8BC1\u5E93",
            items: (dash.vaults || []).map((v2) => ({ id: v2.id, title: v2.display_name || v2.id })),
            selected: form.vaultIds,
            onChange: (ids) => change("vaultIds", ids)
          }
        )), editing && /* @__PURE__ */ React.createElement("details", { className: "qb-danger-zone" }, /* @__PURE__ */ React.createElement("summary", null, "\u91CD\u7F6E\u4E0E\u5F52\u6863"), /* @__PURE__ */ React.createElement("p", { className: "qb-help" }, anyBusy ? "\u8BF7\u5148\u7B49\u5F85\u76F8\u5173\u4EFB\u52A1\u7ED3\u675F\u3002" : "\u91CD\u7F6E\u4F1A\u5F52\u6863\u4E3B\u4F1A\u8BDD\uFF0C\u4FDD\u7559\u8BB0\u5FC6\u3002\u5F52\u6863\u4F1A\u5C06 Bot \u79FB\u51FA\u5DE5\u4F5C\u53F0\u3002"), /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement(Action, { icon: "RefreshCw", disabled: primaryBusy, onClick: () => destructive(true) }, "\u91CD\u7F6E\u4E3B\u4EFB\u52A1"), /* @__PURE__ */ React.createElement(
          Action,
          {
            icon: "Archive",
            className: "qb-danger",
            disabled: anyBusy,
            onClick: () => destructive(false)
          },
          "\u5F52\u6863 Bot"
        ))))), !dash.configured && /* @__PURE__ */ React.createElement(Notice, { error: true, "data-testid": "qoder-modal-unconfigured-warning" }, "\u8BF7\u5148\u914D\u7F6E QODER_PAT \u5E76\u91CD\u542F\u670D\u52A1\u3002"), error2 && /* @__PURE__ */ React.createElement(Notice, { error: true, "data-testid": "qoder-modal-error" }, error2), /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement("button", { type: "button", disabled: busy, onClick: onClose }, "\u53D6\u6D88"), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "submit",
            className: "qb-primary",
            "data-testid": editing ? "qoder-save-bot" : team ? "qoder-submit-create-team" : "qoder-submit-create-bot",
            disabled: !dash.configured || busy || !enabled || duplicate
          },
          busy ? "\u6B63\u5728\u63D0\u4EA4\u2026" : editing ? "\u4FDD\u5B58\u8BBE\u7F6E" : team ? "\u7EC4\u5EFA\u534F\u4F5C\u7EC4" : "\u521B\u5EFA Bot"
        )))
      );
    };
  }

  // src/ui/preview.jsx
  var import_papaparse = __toESM(require_papaparse_min(), 1);

  // src/ui/file-types.js
  var formats = {
    image: ["png", "jpg", "jpeg", "gif", "webp"],
    table: ["csv", "tsv"],
    diff: ["diff", "patch"],
    markdown: ["md", "markdown"],
    json: ["json"],
    text: [
      "txt",
      "log",
      "js",
      "ts",
      "jsx",
      "tsx",
      "css",
      "html",
      "py",
      "go",
      "yaml",
      "yml",
      "sh",
      "rs",
      "java",
      "toml",
      "sql",
      "xml",
      "ini",
      "jsonl",
      "ndjson"
    ]
  };
  var lookup = new Map(Object.entries(formats).flatMap(([kind, exts]) => exts.map((ext) => [ext, kind])));
  function fileKind(filename, contentType) {
    const ext = filename.toLowerCase().split(".").at(-1);
    if (lookup.has(ext)) return lookup.get(ext);
    if (!filename.includes(".") && /^image\/(?:png|jpeg|gif|webp)$/i.test(contentType)) return "image";
    return "download";
  }
  function previewText(kind, value) {
    if (kind === "json" && value.length <= 32e3 && !/\d{16}|\d[eE][+-]?\d/.test(value)) {
      try {
        return JSON.stringify(JSON.parse(value), null, 2);
      } catch {
      }
    }
    return value;
  }

  // src/ui/preview.jsx
  var maxBytes = 1024 * 1024;
  function makePreview(React, fileUrl2, RichText) {
    function CsvPreview({ text: text2, name }) {
      const table2 = React.useRef(null);
      const [copyLabel, setCopy] = React.useState("\u590D\u5236\u8868\u683C");
      const data = React.useMemo(
        () => import_papaparse.default.parse(text2, {
          skipEmptyLines: true,
          delimiter: /\.tsv$/i.test(name) ? "	" : ",",
          preview: 102
        }),
        [text2, name]
      );
      React.useLayoutEffect(() => {
        if (table2.current) decorateTable(table2.current);
      }, [data]);
      if (data.errors.length || !data.data.length) return /* @__PURE__ */ React.createElement("small", null, "\u65E0\u6CD5\u89E3\u6790\u8868\u683C\uFF0C\u8BF7\u4E0B\u8F7D\u539F\u6587\u4EF6\u3002");
      const [header, ...rows] = data.data;
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement("small", null, rows.length > 100 ? "\u4EC5\u663E\u793A\u524D 100 \u884C" : rows.length + " \u884C\u6570\u636E", data.data.some((r) => r.length > 32) ? " \xB7 \u524D 32 \u5217" : ""), /* @__PURE__ */ React.createElement("div", { className: "qb-table-tools" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(table2.current.innerText);
              setCopy("\u5DF2\u590D\u5236");
            } catch {
              setCopy("\u8BF7\u624B\u52A8\u590D\u5236");
            }
          }
        },
        copyLabel
      ), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => enlargeTable(table2.current) }, "\u5C55\u5F00\u8868\u683C"))), /* @__PURE__ */ React.createElement("div", { className: "qb-table-wrap", tabIndex: 0, role: "region", "aria-label": name }, /* @__PURE__ */ React.createElement("table", { ref: table2 }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, header.slice(0, 32).map((v2, i) => /* @__PURE__ */ React.createElement("th", { key: i }, v2)))), /* @__PURE__ */ React.createElement("tbody", null, rows.slice(0, 100).map((row, i) => /* @__PURE__ */ React.createElement("tr", { key: i }, row.slice(0, 32).map((v2, j) => /* @__PURE__ */ React.createElement("td", { key: j }, v2))))))));
    }
    function FileBody({ item }) {
      const src = fileUrl2(item.fileId, item.filename, true);
      const kind = fileKind(item.filename, item.contentType);
      const dialog = React.useRef(null);
      const [text2, setText] = React.useState(null);
      const [error2, fail] = React.useState(false);
      const [attempt, retry] = React.useReducer((n2) => n2 + 1, 0);
      const large = item.size > maxBytes;
      React.useEffect(() => {
        if (kind === "image" || kind === "download" || large) return;
        const controller = new AbortController();
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(2e4)]);
        (async () => {
          const res = await fetch(src, { signal, credentials: "same-origin" });
          if (!res.ok) throw Error("preview");
          if (Number(res.headers.get("content-length")) > maxBytes) {
            await res.body?.cancel();
            if (!controller.signal.aborted) fail("large");
            return;
          }
          let content;
          if (res.body?.getReader) {
            const reader = res.body.getReader();
            const chunks = [];
            let bytes = 0;
            for (; ; ) {
              const { done, value } = await reader.read();
              if (done) break;
              bytes += value.byteLength;
              if (bytes > maxBytes) {
                await reader.cancel();
                if (!controller.signal.aborted) fail("large");
                return;
              }
              chunks.push(value);
            }
            content = await new Blob(chunks).text();
          } else {
            const data = await res.blob();
            if (data.size > maxBytes) {
              if (!controller.signal.aborted) fail("large");
              return;
            }
            content = await data.text();
          }
          if (!controller.signal.aborted) setText(content);
        })().catch(() => {
          if (!controller.signal.aborted) fail(true);
        });
        return () => controller.abort();
      }, [src, attempt, large, kind]);
      if (error2 === "large") return /* @__PURE__ */ React.createElement("small", null, "\u6587\u4EF6\u8D85\u8FC7 1 MB\uFF0C\u8BF7\u4E0B\u8F7D\u67E5\u770B\u3002");
      if (error2)
        return /* @__PURE__ */ React.createElement("div", { role: "alert" }, "\u9884\u89C8\u5931\u8D25\uFF0C\u8BF7\u4E0B\u8F7D\u539F\u6587\u4EF6\u6216", " ", /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => {
              fail(false);
              retry();
            }
          },
          "\u91CD\u8BD5"
        ));
      if (kind === "image")
        return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "qb-frame",
            "aria-label": item.isBrowserFrame ? "\u653E\u5927\u622A\u56FE" : "\u653E\u5927\u56FE\u7247",
            onClick: () => dialog.current.showModal()
          },
          /* @__PURE__ */ React.createElement(
            "img",
            {
              "data-testid": item.isBrowserFrame ? "qoder-live-browser-frame" : "qoder-image-preview",
              src,
              alt: item.filename,
              onError: () => fail(true)
            }
          )
        ), /* @__PURE__ */ React.createElement(
          "dialog",
          {
            ref: dialog,
            "data-window-drag-exclude": "",
            "aria-label": "\u56FE\u7247\u9884\u89C8",
            onKeyDown: (e) => trapDialogTab(dialog.current, e)
          },
          /* @__PURE__ */ React.createElement("button", { type: "button", autoFocus: true, onClick: () => dialog.current.close() }, "\u5173\u95ED"),
          /* @__PURE__ */ React.createElement("img", { alt: item.filename, src })
        ));
      if (kind === "download" || large)
        return /* @__PURE__ */ React.createElement("small", null, large ? "\u6587\u4EF6\u8D85\u8FC7 1 MB\uFF0C" : "\u6B64\u683C\u5F0F\u6682\u4E0D\u652F\u6301\u9884\u89C8\uFF0C", "\u8BF7\u4E0B\u8F7D\u67E5\u770B\u3002");
      if (text2 === null) return /* @__PURE__ */ React.createElement("small", { role: "status" }, "\u8BFB\u53D6\u6587\u4EF6\u4E2D\u2026");
      if (kind === "table") return /* @__PURE__ */ React.createElement(CsvPreview, { text: text2, name: item.filename });
      if (!text2) return /* @__PURE__ */ React.createElement("small", null, "\u6587\u4EF6\u5185\u5BB9\u4E3A\u7A7A");
      const formatted = previewText(kind, text2);
      const sample = formatted.slice(0, 32e3);
      return /* @__PURE__ */ React.createElement(React.Fragment, null, formatted.length > sample.length && /* @__PURE__ */ React.createElement("small", null, "\u4EC5\u663E\u793A\u524D 32000 \u4E2A\u5B57\u7B26\uFF0C\u4E0B\u8F7D\u53EF\u67E5\u770B\u5168\u6587\u3002"), kind === "markdown" ? /* @__PURE__ */ React.createElement(RichText, { text: sample }) : /* @__PURE__ */ React.createElement("pre", null, kind === "diff" ? sample.split(/(?<=\n)/).map((line, i) => /* @__PURE__ */ React.createElement(
        "span",
        {
          key: i,
          className: line.startsWith("+") ? "qb-added" : line.startsWith("-") ? "qb-removed" : ""
        },
        line
      )) : sample));
    }
    return function Preview({ artifacts, url, selected, onSelect }) {
      const items = [...artifacts].sort((a, b2) => Date.parse(b2.timestamp) - Date.parse(a.timestamp));
      const item = items.find((a) => a.fileId === selected) || items[0];
      if (!item && !url) return null;
      const stamp = (f2) => new Date(f2.timestamp).toLocaleString();
      return /* @__PURE__ */ React.createElement("section", { className: "qb-shots", tabIndex: -1, "aria-label": "\u4EFB\u52A1\u9884\u89C8" }, url && (item?.isBrowserFrame || !item) && /* @__PURE__ */ React.createElement("span", { title: url }, "\u6700\u8FD1\u8BBF\u95EE \xB7 ", url), item ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement("strong", null, item.isBrowserFrame ? "\u6D4F\u89C8\u5668\u622A\u56FE" : "\u6587\u4EF6\u9884\u89C8", " \xB7 ", item.filename), /* @__PURE__ */ React.createElement("a", { download: item.filename, href: fileUrl2(item.fileId, item.filename, false) }, "\u4E0B\u8F7D")), /* @__PURE__ */ React.createElement(FileBody, { key: item.fileId, item }), /* @__PURE__ */ React.createElement("small", null, stamp(item), item.isBrowserFrame ? " \xB7 \u9759\u6001\u622A\u56FE" : ""), items.length > 1 && /* @__PURE__ */ React.createElement(
        "select",
        {
          "aria-label": "\u5386\u53F2\u622A\u56FE\u4E0E\u6587\u4EF6",
          value: item.fileId === items[0].fileId && !selected ? "" : item.fileId,
          onChange: (e) => onSelect(e.target.value)
        },
        /* @__PURE__ */ React.createElement("option", { value: "" }, "\u8DDF\u968F\u6700\u65B0\u4EA7\u7269"),
        items.map((f2) => /* @__PURE__ */ React.createElement("option", { key: f2.fileId, value: f2.fileId }, f2.filename, " \xB7 ", stamp(f2)))
      )) : /* @__PURE__ */ React.createElement("small", null, "\u5C1A\u672A\u6536\u5230\u622A\u56FE"));
    };
  }

  // src/ui/computer.jsx
  function computerPanel(React, { Icon, Action, RichText, Blank, SearchBox }) {
    const Preview = makePreview(React, fileUrl, RichText);
    const { ActivityList } = conversationComponents(React);
    function Divider({ split, setSplit }) {
      const change = (n2) => setSplit(Math.min(65, Math.max(32, Math.round(n2))));
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "qb-sizer",
          tabIndex: 0,
          role: "separator",
          "aria-label": "\u8C03\u6574\u4E91\u7535\u8111\u5BBD\u5EA6",
          "aria-orientation": "vertical",
          "aria-valuemin": 32,
          "aria-valuemax": 65,
          "aria-valuenow": split,
          onDoubleClick: () => change(42),
          title: "\u62D6\u52A8\u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6062\u590D\u9ED8\u8BA4",
          onKeyDown: (e) => {
            const values = { ArrowLeft: split + 2, ArrowRight: split - 2, Home: 32, End: 65 };
            if (Object.hasOwn(values, e.key)) {
              e.preventDefault();
              change(values[e.key]);
            }
          },
          onPointerDown: (e) => e.currentTarget.setPointerCapture(e.pointerId),
          onPointerMove: (e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const box = e.currentTarget.parentElement.getBoundingClientRect();
            change(100 * (box.right - e.clientX) / box.width);
          }
        }
      );
    }
    function Computer({
      workspace,
      problem,
      label,
      openFile,
      panel,
      panelId,
      width,
      selected,
      onSelect,
      bot,
      show,
      resizeComputer
    }) {
      const [tab, pick] = React.useState("events"), [query, search] = React.useState("");
      const comp = workspace?.computer, env = workspace?.environment, files = comp?.artifacts || [], threads = workspace?.threads || [];
      const events = React.useMemo(
        () => comp?.activities?.length ? comp.activities : (workspace?.messages || []).flatMap((m2) => (m2.steps || []).map((s) => ({ ...s, timestamp: s.timestamp || m2.timestamp }))).reverse(),
        [workspace]
      );
      const url = workspace?.takeoverUrl;
      const matches = (...values) => values.some((v2) => v2?.toLowerCase().includes(query.toLowerCase().trim()));
      const filtered = events.filter((e) => matches(e.title, e.detail)), filteredThreads = threads.filter((t) => matches(t.agent?.name, t.id, t.task, t.result)), artifacts = files.filter((a) => matches(a.filename));
      return /* @__PURE__ */ React.createElement(
        "aside",
        {
          ref: panel,
          id: panelId,
          "aria-label": "\u4E91\u7535\u8111",
          className: "qb-computer",
          "data-testid": "qoder-live-computer-panel",
          style: { width: width === 100 ? "100%" : "clamp(300px," + width + "%,100% - 382px)" }
        },
        /* @__PURE__ */ React.createElement("div", { className: "qb-computer-head" }, /* @__PURE__ */ React.createElement(Icon, { name: "Cloud", size: 18 }), /* @__PURE__ */ React.createElement("strong", { title: env?.name }, env?.name || "\u4E91\u7535\u8111"), !problem && url?.startsWith("https://") && /* @__PURE__ */ React.createElement(
          "a",
          {
            "data-testid": "qoder-take-control-btn",
            target: "_blank",
            href: url,
            rel: "noreferrer",
            title: "\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\uFF0C\u4EFB\u52A1\u7EE7\u7EED\u8FD0\u884C"
          },
          "\u5916\u90E8\u63A5\u7BA1 ",
          /* @__PURE__ */ React.createElement(Icon, { name: "ExternalLink", size: 13 })
        ), resizeComputer && /* @__PURE__ */ React.createElement(
          Action,
          {
            "data-testid": "qoder-resize-computer",
            icon: width === 100 ? "Minimize2" : "Maximize2",
            label: width === 100 ? "\u6062\u590D\u5E76\u6392\u663E\u793A" : "\u653E\u5927\u4E91\u7535\u8111",
            onClick: resizeComputer
          }
        ), /* @__PURE__ */ React.createElement("small", null, width === 100 && workspace?.remoteSession?.title && workspace.remoteSession.title + " \xB7 ", label, env?.config?.idle_timeout_seconds > 0 && " \xB7 \u95F2\u7F6E " + Math.round(env.config.idle_timeout_seconds / 60) + " \u5206\u949F\u540E\u4F11\u7720", label === "\u6267\u884C\u4E2D" && url && " \xB7 \u63A5\u7BA1\u4E0D\u4F1A\u6682\u505C\u4EFB\u52A1"), !env && !workspace?.remoteSession && bot && /* @__PURE__ */ React.createElement(Action, { onClick: () => show("env") }, "\u9009\u62E9\u4E91\u7535\u8111")),
        /* @__PURE__ */ React.createElement(Preview, { artifacts: files, selected, onSelect, url: comp?.currentBrowserUrl }),
        /* @__PURE__ */ React.createElement("div", { className: "qb-tabs", role: "group", "aria-label": "\u4E91\u7535\u8111\u8BE6\u60C5" }, [
          ["events", "\u4E8B\u4EF6", events.length],
          ["workers", "\u5B50\u7EBF\u7A0B", threads.length],
          ["artifacts", "\u4EA7\u7269", files.length]
        ].map(([id, name, total]) => /* @__PURE__ */ React.createElement(
          "button",
          {
            key: id,
            "aria-pressed": tab === id,
            onClick: () => {
              search("");
              pick(id);
            }
          },
          name,
          " (",
          total,
          ")"
        ))),
        (tab === "events" && events.length > 10 || tab === "workers" && threads.length > 3 || tab === "artifacts" && files.length > 5 || query) && /* @__PURE__ */ React.createElement(
          SearchBox,
          {
            label: tab === "events" ? "\u67E5\u627E\u4E8B\u4EF6\u6216\u5DE5\u5177\u53C2\u6570" : tab === "workers" ? "\u67E5\u627E\u534F\u4F5C\u6210\u5458\u3001\u4EFB\u52A1\u6216\u7ED3\u679C" : "\u67E5\u627E\u4EA7\u7269",
            value: query,
            onChange: search
          }
        ),
        tab === "events" && (query && !filtered.length ? /* @__PURE__ */ React.createElement("small", null, "\u6CA1\u6709\u5339\u914D\u7684\u4E8B\u4EF6") : /* @__PURE__ */ React.createElement(ActivityList, { activities: filtered, formatTime: formatTimeAgo })),
        tab === "workers" && (threads.length ? query && !filteredThreads.length ? /* @__PURE__ */ React.createElement("small", null, "\u6CA1\u6709\u5339\u914D\u7684\u6210\u5458\u8BB0\u5F55") : /* @__PURE__ */ React.createElement("div", { className: "qb-workers" }, filteredThreads.map((t) => {
          const preview = (t.result || t.task || "").replace(/[*_`#>]+/g, "").replace(/\s+/g, " ").trim();
          return /* @__PURE__ */ React.createElement(
            "details",
            {
              key: t.id,
              className: "qb-worker",
              "data-testid": "qoder-worker-card-" + t.id,
              open: threads.length <= 3 || t.status === "running" || void 0
            },
            /* @__PURE__ */ React.createElement("summary", null, /* @__PURE__ */ React.createElement("span", { className: "qb-worker-head" }, /* @__PURE__ */ React.createElement("strong", null, t.agent?.name || "\u534F\u4F5C\u6210\u5458"), /* @__PURE__ */ React.createElement("small", null, "\xB7 ", t.id.slice(-6)), /* @__PURE__ */ React.createElement("span", { className: "qb-dot", "data-state": t.status }, statusText[t.status] || t.status || "\u72B6\u6001\u672A\u77E5")), preview && /* @__PURE__ */ React.createElement("small", { className: "qb-worker-preview" }, t.result ? "\u7ED3\u679C \xB7 " : "\u4EFB\u52A1 \xB7 ", preview.length > 120 ? preview.slice(0, 117) + "\u2026" : preview)),
            /* @__PURE__ */ React.createElement("div", { className: "qb-worker-body" }, /* @__PURE__ */ React.createElement("div", { className: "qb-worker-section" }, /* @__PURE__ */ React.createElement("small", null, "\u5206\u6D3E\u4EFB\u52A1"), /* @__PURE__ */ React.createElement("p", null, t.task || "\u5C1A\u672A\u8BB0\u5F55\u5206\u6D3E\u6307\u4EE4")), /* @__PURE__ */ React.createElement("div", { className: "qb-worker-section" }, /* @__PURE__ */ React.createElement("small", null, "\u6267\u884C\u7ED3\u679C"), t.result ? /* @__PURE__ */ React.createElement(RichText, { text: t.result }) : /* @__PURE__ */ React.createElement("p", { className: "qb-muted" }, t.status === "running" ? "\u6210\u5458\u6B63\u5728\u5E76\u884C\u6267\u884C\u4E2D\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u5728\u6B64\u6C47\u603B\u7ED3\u679C\u2026" : "\u6682\u65E0\u6C47\u62A5\u5185\u5BB9")))
          );
        })) : /* @__PURE__ */ React.createElement(Blank, { icon: "Users", title: "\u6682\u65E0\u534F\u4F5C\u5B50\u7EBF\u7A0B" }, "\u5F53\u534F\u4F5C\u7EC4\u6216 Bot \u62C6\u89E3\u76EE\u6807\u5E76\u5E76\u884C\u5206\u6D3E\u7ED9\u7EC4\u5185\u6210\u5458\u65F6\uFF0C\u5404\u6210\u5458\u7684\u5177\u4F53\u4EFB\u52A1\u4E0E\u6267\u884C\u7ED3\u679C\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002")),
        tab === "artifacts" && /* @__PURE__ */ React.createElement("div", { className: "qb-files" }, !artifacts.length && /* @__PURE__ */ React.createElement("small", null, query ? "\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6" : "\u5C1A\u672A\u4EA4\u4ED8\u6587\u4EF6"), artifacts.map((a) => /* @__PURE__ */ React.createElement("div", { key: a.fileId, className: "qb-file-row" }, /* @__PURE__ */ React.createElement("button", { onClick: () => openFile(a.fileId) }, /* @__PURE__ */ React.createElement(Icon, { name: "File" }), a.filename), /* @__PURE__ */ React.createElement("a", { download: a.filename, href: fileUrl(a.fileId, a.filename, false) }, "\u4E0B\u8F7D"))))
      );
    }
    return { Computer, Divider };
  }

  // src/ui/studio.jsx
  window.__ModuleLoader__.load({
    id: "@qoder-ai/dsh-qoder-bots",
    factory(require2) {
      const React = require2("react"), h2 = React.createElement;
      const NS = "qoderBots", PANEL_ID = "qoder-bots-studio";
      const zh = { navLabel: "Bots" }, en = zh;
      function BotsNavIcon(props) {
        const size = props && props.size || 18;
        return h2(
          "svg",
          {
            width: size,
            height: size,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.8,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true"
          },
          h2("rect", { x: 3, y: 6, width: 18, height: 13, rx: 3.5 }),
          h2("path", { d: "M12 2v4" }),
          h2("circle", { cx: 12, cy: 2, r: 1, fill: "currentColor" }),
          h2("circle", { cx: 9, cy: 12.2, r: 1.3, fill: "currentColor", stroke: "none" }),
          h2("circle", { cx: 15, cy: 12.2, r: 1.3, fill: "currentColor", stroke: "none" }),
          h2("path", { d: "M9.5 15.8h5" })
        );
      }
      const ui = { ...controls(React), ...makeHooks(React), ...outputComponents(React) };
      const { useDraft, usePolling, Notice, Environment, AuthDialog, Blank, Action, Icon } = ui;
      const { Toolbar, Navigation, Roster, QuickFind } = navigation(React, ui);
      const { Inbox: Inbox2, Routines, Approval } = operations(React, ui);
      const { Computer, Divider } = computerPanel(React, ui);
      const BotDialog = botDialogs(React, ui);
      const panels = createPanelRegistry([
        {
          id: "workspace",
          label: "\u5BF9\u8BDD",
          icon: "MessageSquare",
          render: chatPanel(React, { ...ui, Approval })
        },
        { id: "tasks", label: "\u4EFB\u52A1", icon: "ListTodo", render: taskPanel(React, ui) },
        { id: "inbox", label: "\u6536\u4EF6\u7BB1", icon: "Inbox", global: true, render: Inbox2 },
        {
          id: "memory",
          label: "\u8BB0\u5FC6",
          icon: "BookOpen",
          render: memoryPanel(React, apiAction, useDraft, usePolling, confirmAction, ui)
        },
        { id: "routines", label: "\u5B9A\u65F6\u4EFB\u52A1", icon: "CalendarClock", render: Routines }
      ]);
      function BotsStudioApp({ useDocumentPortal = () => null } = {}) {
        const Portal = useDocumentPortal();
        const root = React.useRef(null), panel = React.useRef(null), selectQueue = React.useRef(Promise.resolve());
        const panelId = React.useId();
        const [width, resize] = React.useState(0);
        const [online, setOnline] = React.useState(() => typeof navigator === "undefined" || navigator.onLine !== false);
        React.useEffect(() => {
          const onUp = () => setOnline(true);
          const onDown = () => setOnline(false);
          window.addEventListener("online", onUp);
          window.addEventListener("offline", onDown);
          return () => {
            window.removeEventListener("online", onUp);
            window.removeEventListener("offline", onDown);
          };
        }, []);
        React.useLayoutEffect(() => {
          const ro = new ResizeObserver(([e]) => resize(e.contentRect.width));
          ro.observe(root.current);
          return () => ro.disconnect();
        }, []);
        const [dash, refresh, dashError] = usePolling(
          "dashboard",
          (signal) => apiGet("/dashboard", null, signal),
          () => 3e4
        );
        const bots = dash?.bots || [];
        const [choice, setChoice] = useDraft("active-bot");
        const [submitted, setSubmitted] = React.useState(null);
        const listed = bots.find((b2) => b2.id === (choice || dash?.activeSelection?.botId)) || bots[0];
        const selected = latestBot(listed, submitted?.bot);
        const botId = selected?.id || "";
        const [task, setTask] = useDraft("active-task." + botId);
        const adopted = task && task !== selected?.primarySessionId ? task : "";
        const scope = botId + "/" + (adopted || "primary");
        const [section, selectSection] = React.useState("workspace");
        const activePanel = panels.find((p2) => p2.id === section);
        const [mode, setMode] = useDraft("layout", "chat");
        const [split, setSplit] = useDraft("split", "42");
        const [visible, setVisible] = React.useState(null);
        const [drawer, setDrawer] = React.useState(false);
        const [modal, setModal] = React.useState("");
        const [notice, announce] = React.useState(null);
        const [newTask, focusNew] = React.useState(0);
        const [preview, setPreview] = React.useState(null);
        const [uploads, setUploads] = React.useState({});
        const [timeoutMinutes, setTimeoutMinutes] = useDraft("timeout." + botId);
        const [budget, setBudget] = useDraft("budget." + botId);
        const [pins, savePins] = useDraft("pinned." + botId);
        const [pinnedBots, savePinnedBots] = useDraft("pinned-bots");
        const [pausing, setPausing] = React.useState(false);
        const [processed, saveProcessed] = useDraft("processed");
        const done = React.useMemo(() => new Set(processed.split(",").filter(Boolean)), [processed]);
        const [workspace, poll, workspaceError, syncedAt] = usePolling(
          botId && scope,
          (signal) => apiGet(
            "/computer",
            { botId, includeMemories: 0, ...adopted ? { remoteSessionId: adopted } : {} },
            signal
          ),
          (data) => ["running", "rescheduling"].includes(taskStatus(data)) ? 1800 : 15e3
        );
        const [taskData, reloadTasks, taskError] = usePolling(
          botId,
          (signal) => apiAction("listTasks", { botId }, signal),
          () => 6e4
        );
        const bot = latestBot(selected, workspace?.bot);
        const taskId = adopted || workspace?.remoteSessionId || bot?.primarySessionId;
        const status = taskStatus(workspace);
        const tasks = React.useMemo(
          () => taskItems(
            (taskData?.tasks || []).map((t) => t.id === taskId && status ? { ...t, status } : t),
            pins
          ),
          [taskData, pins, taskId, status]
        );
        const pending = mergeApprovals(dash, workspace);
        const missingApproval = status === "needs_approval" && !workspace?.pendingApprovals?.length;
        const counts = {
          inbox: pending.length + (dash?.inboxRuns || []).filter((r) => !done.has(r.id)).length,
          routines: dash?.routines?.filter((r) => r.agent?.id === botId).length
        };
        const problem = dashError || workspaceError;
        const warnings = [...dash?.warnings || [], ...workspace?.warnings || []];
        const submitting = React.useRef(/* @__PURE__ */ new Set()).current;
        const [, repaint] = React.useReducer((i) => i + 1, 0);
        const sending = submitting.has(scope);
        const label = connectionLabel(dash, bot, workspace, problem, sending, online);
        const tone = connectionTone(dash, workspace, status, problem, online, bot);
        const compact = width < 740;
        const view = !bot || section !== "workspace" || compact && mode === "split" ? "chat" : mode;
        const overlay = view === "desktop" || compact || view === "split" && width < 1e3;
        const roster = overlay ? drawer : visible ?? width >= 960;
        React.useEffect(() => {
          if (!overlay) setDrawer(false);
        }, [overlay]);
        const retry = () => Promise.all([refresh(), poll(), reloadTasks()]);
        function notify(type, text2) {
          announce({ type, text: text2 });
        }
        React.useEffect(() => {
          if (notice?.type === "ok") {
            const timer = setTimeout(() => announce(null), 4e3);
            return () => clearTimeout(timer);
          }
        }, [notice]);
        function show(name) {
          setDrawer(false);
          setModal(name);
        }
        const close = () => setModal("");
        function go(id, create = false) {
          selectSection(id);
          setDrawer(false);
          if (view === "desktop") setMode("chat");
          focusNew(create ? Date.now() : 0);
        }
        function toggleComputer() {
          setMode(view === "chat" ? compact ? "desktop" : "split" : "chat");
        }
        function resizeComputer() {
          setMode(view === "desktop" ? "split" : "desktop");
        }
        function dismissComputer(e) {
          if (e.key !== "Escape" || e.defaultPrevented || e.nativeEvent.isComposing || view === "chat" || drawer || modal || document.querySelector("dialog[open]"))
            return;
          e.preventDefault();
          e.stopPropagation();
          if (view === "desktop" && !compact) resizeComputer();
          else toggleComputer();
          if (panel.current?.contains(e.target) || e.target.classList.contains("qb-sizer")) {
            root.current?.querySelector(".qb-computer-toggle")?.focus({ preventScroll: true });
          }
        }
        function toggleBotPin(targetBot) {
          if (!targetBot?.id) return;
          const current = pinnedBots.split(",").filter(Boolean);
          const isPinned = current.includes(targetBot.id);
          const nextList = isPinned ? current.filter((id) => id !== targetBot.id) : [targetBot.id, ...current].slice(0, 50);
          savePinnedBots(nextList.join(","));
        }
        async function togglePause(targetBot) {
          if (!targetBot?.id || pausing) return;
          const nextPaused = !targetBot.paused;
          if (nextPaused && !await confirmAction(
            "\u6682\u505C " + targetBot.name + "\uFF1F",
            "\u6682\u505C\u540E\u4ECD\u53EF\u67E5\u770B\u5BF9\u8BDD\u5386\u53F2\u5E76\u4FDD\u7559\u8F93\u5165\u8349\u7A3F\uFF0C\u8FDB\u884C\u4E2D\u7684\u4EFB\u52A1\u4E0E 7\xD724 \u5B9A\u65F6\u8DDF\u8FDB\u5C06\u540C\u6B65\u6682\u505C\uFF1B\u968F\u65F6\u53EF\u70B9\u51FB\u300C\u6062\u590D\u300D\u7EE7\u7EED\u5DE5\u4F5C\u3002",
            "\u6682\u505C Bot"
          ))
            return;
          setPausing(true);
          try {
            const res = await apiAction(nextPaused ? "pauseBot" : "resumeBot", { botId: targetBot.id });
            setSubmitted({ scope, id: Date.now(), bot: res.bot });
            await retry();
            notify("ok", (nextPaused ? "\u5DF2\u6682\u505C " : "\u5DF2\u6062\u590D ") + targetBot.name);
          } catch (err) {
            notify("err", err.message);
          } finally {
            setPausing(false);
          }
        }
        function choose(next) {
          setChoice(next.id);
          go("workspace");
          announce(null);
          if (next.id !== botId)
            selectQueue.current = selectQueue.current.then(() => apiAction("selectBot", { botId: next.id })).catch((err) => notify("err", "\u9ED8\u8BA4 Bot \u4FDD\u5B58\u5931\u8D25 \xB7 " + err.message));
        }
        function openTask(id, owner = botId) {
          const target = owner === botId ? bot : bots.find((b2) => b2.id === owner);
          if (!target) return notify("err", "\u8BE5 Bot \u5DF2\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5237\u65B0\u5217\u8868");
          const value = target.primarySessionId === id ? null : id || null;
          if (owner === botId) setTask(value);
          else {
            ui.writeDraft("active-task." + owner, value);
            setChoice(owner);
          }
          go("workspace");
          announce(null);
          setPreview(null);
        }
        function locate(id) {
          go("workspace");
          requestAnimationFrame(() => {
            const target = root.current?.querySelector('[data-message-id="' + CSS.escape(id) + '"]');
            if (!target) return notify("err", "\u6D88\u606F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u67E5\u627E");
            target.focus({ preventScroll: true });
            target.scrollIntoView({ block: "start", inline: "nearest" });
          });
        }
        function openFile(fileId) {
          setPreview({ scope, fileId });
          if (view === "chat") toggleComputer();
          requestAnimationFrame(() => {
            if (panel.current) {
              panel.current.scrollTop = 0;
              panel.current.querySelector(".qb-shots")?.focus({ preventScroll: true });
            }
          });
        }
        React.useEffect(() => {
          function shortcut(e) {
            if (e.key.toLowerCase() !== "k" || !e.metaKey && !e.ctrlKey || e.isComposing || e.altKey || !root.current?.getClientRects().length || document.querySelector("dialog[open]"))
              return;
            if (!root.current.contains(e.target) && e.target !== document.body) return;
            e.preventDefault();
            e.stopPropagation();
            show("quick");
          }
          document.addEventListener("keydown", shortcut, true);
          return () => document.removeEventListener("keydown", shortcut, true);
        }, [overlay]);
        const context = {
          dash,
          bot,
          scope,
          workspace,
          taskId,
          adopted,
          status,
          label,
          syncedAt,
          problem,
          pending,
          missingApproval,
          notify,
          refresh,
          poll,
          retry,
          openTask,
          openFile,
          go,
          show,
          done,
          saveProcessed,
          tasks,
          taskError,
          reloadTasks,
          loading: !taskData && !taskError,
          pins,
          savePins,
          newTask,
          timeoutMinutes,
          setTimeoutMinutes,
          budget,
          setBudget,
          togglePause,
          pausing,
          files: uploads[scope] || [],
          setFiles: (list2) => setUploads((prev) => ({ ...prev, [scope]: list2 })),
          sending,
          submitting,
          repaint,
          submitted: submitted?.scope === scope ? submitted.id : null,
          onSubmit: (sent) => setSubmitted({ scope, id: sent.userEventId || Date.now(), bot: sent.bot })
        };
        const Page = activePanel.render;
        const canDisplay = bot || activePanel.global;
        return /* @__PURE__ */ React.createElement(
          "div",
          {
            ref: root,
            className: "qb",
            "data-testid": "qoder-bots-studio-page",
            "data-window-drag-controls": "",
            lang: "zh-CN",
            onKeyDown: dismissComputer
          },
          /* @__PURE__ */ React.createElement("style", null, studio_default, chat_default, panels_default),
          /* @__PURE__ */ React.createElement(
            Toolbar,
            {
              ...{ bot, panelId, toggleComputer, roster, label },
              status: tone,
              view: section === "workspace" ? view : "",
              openMenu: () => overlay ? setDrawer(!roster) : setVisible(!roster),
              openSearch: () => show("quick")
            }
          ),
          /* @__PURE__ */ React.createElement("div", { className: "qb-body" }, roster && /* @__PURE__ */ React.createElement(
            Roster,
            {
              ...{ dash, bot, choose, go, show, label, taskId, openTask, taskError, overlay, Portal },
              view: workspace,
              attention: counts.inbox,
              items: tasks,
              loading: context.loading,
              pinnedBots,
              toggleBotPin,
              close: () => setDrawer(false)
            }
          ), /* @__PURE__ */ React.createElement("div", { className: "qb-sheet" }, view !== "desktop" && /* @__PURE__ */ React.createElement(
            Navigation,
            {
              panels,
              current: section,
              go,
              bot,
              counts,
              togglePause,
              pausing,
              settings: () => show("settings")
            }
          ), (!online || problem || warnings.length > 0) && /* @__PURE__ */ React.createElement(Notice, { error: true, onRetry: retry }, !online ? "\u5F53\u524D\u7F51\u7EDC\u5DF2\u65AD\u5F00\uFF0C\u6062\u590D\u8FDE\u63A5\u540E\u5C06\u81EA\u52A8\u540C\u6B65" : problem ? label === "\u51ED\u8BC1\u5931\u6548" ? "\u51ED\u8BC1\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u914D\u7F6E\u8BBF\u95EE\u51ED\u8BC1\u6216\u66F4\u65B0 QODER_PAT" : "\u672A\u80FD\u540C\u6B65 \xB7 " + problem : warnings.join("\u3001") + "\u52A0\u8F7D\u5931\u8D25", " ", syncedAt && "\u4E0A\u6B21\u540C\u6B65 " + new Date(syncedAt).toLocaleTimeString(), label === "\u51ED\u8BC1\u5931\u6548" && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => show("auth") }, "\u914D\u7F6E\u51ED\u8BC1"), adopted && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => openTask(null) }, "\u8FD4\u56DE\u4E3B\u4EFB\u52A1")), missingApproval && !problem && ["workspace", "inbox"].includes(section) && /* @__PURE__ */ React.createElement("div", { className: "qb-notice", role: "status" }, /* @__PURE__ */ React.createElement(Icon, { name: "ShieldCheck" }), /* @__PURE__ */ React.createElement("span", null, "\u672C\u673A\u7F3A\u5C11\u5BA1\u6279\u8BE6\u60C5\u3002\u53EF\u5728\u539F\u5BA2\u6237\u7AEF\u5904\u7406\u540E\u91CD\u65B0\u540C\u6B65\uFF0C\u6216\u5728\u5BF9\u8BDD\u4E2D\u505C\u6B62\u672C\u6B21\u6267\u884C\u3002"), /* @__PURE__ */ React.createElement(Action, { onClick: retry }, "\u91CD\u65B0\u540C\u6B65")), notice && /* @__PURE__ */ React.createElement(Notice, { error: notice.type === "err", onClose: () => announce(null) }, notice.text), /* @__PURE__ */ React.createElement("div", { className: "qb-content", "data-layout": view }, /* @__PURE__ */ React.createElement(
            "main",
            {
              key: section,
              "data-testid": "qoder-bots-center-stream",
              "aria-label": activePanel.label,
              hidden: view === "desktop"
            },
            !dash ? /* @__PURE__ */ React.createElement(Blank, { title: problem ? "\u8FDE\u63A5\u5DE5\u4F5C\u53F0\u5931\u8D25" : "\u6B63\u5728\u8FDE\u63A5\u5DE5\u4F5C\u53F0\u2026" }) : !dash.configured ? /* @__PURE__ */ React.createElement(
              Blank,
              {
                icon: "KeyRound",
                title: "\u8FDE\u63A5 Qoder Cloud",
                action: /* @__PURE__ */ React.createElement("div", { className: "qb-row" }, /* @__PURE__ */ React.createElement(
                  "a",
                  {
                    className: "qb-link-btn qb-primary",
                    "data-testid": "qoder-goto-pat-page-btn",
                    href: patConsoleUrl(dash?.baseURL),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    onClick: () => show("auth")
                  },
                  /* @__PURE__ */ React.createElement(Icon, { name: "ExternalLink", size: 15 }),
                  "\u524D\u5F80 Qoder \u751F\u6210\u4EE4\u724C"
                ), /* @__PURE__ */ React.createElement(
                  Action,
                  {
                    icon: "KeyRound",
                    "data-testid": "qoder-open-auth-modal-btn",
                    onClick: () => show("auth")
                  },
                  "\u586B\u5199\u5DF2\u6709\u4EE4\u724C"
                ), /* @__PURE__ */ React.createElement(Action, { icon: "RefreshCw", onClick: retry }, "\u91CD\u65B0\u68C0\u67E5"))
              },
              "\u70B9\u51FB\u300C\u524D\u5F80 Qoder \u751F\u6210\u4EE4\u724C\u300D\u521B\u5EFA\u5E76\u590D\u5236 Personal Access Token\uFF0C\u5207\u56DE\u7A97\u53E3\u4E00\u952E\u7C98\u8D34\u5373\u53EF\u8FDE\u63A5\uFF08\u4E5F\u81EA\u52A8\u8BC6\u522B\u672C\u673A QODER_PAT / QODER_PERSONAL_ACCESS_TOKEN\uFF09\u3002"
            ) : canDisplay ? /* @__PURE__ */ React.createElement(Page, { key: activePanel.global ? section : botId, ...context }) : /* @__PURE__ */ React.createElement(
              Blank,
              {
                icon: "Bot",
                title: "\u521B\u5EFA\u7B2C\u4E00\u4E2A Bot",
                action: /* @__PURE__ */ React.createElement(Action, { className: "qb-primary", icon: "Plus", onClick: () => show("create") }, "\u521B\u5EFA Bot")
              },
              "\u9009\u62E9\u6A21\u677F\u540E\u5373\u53EF\u5728\u4E91\u7535\u8111\u4E0A\u5206\u914D\u4EFB\u52A1\u3002"
            )
          ), view === "split" && /* @__PURE__ */ React.createElement(Divider, { split: Number(split), setSplit: (v2) => setSplit(String(v2)) }), view !== "chat" && /* @__PURE__ */ React.createElement(
            Computer,
            {
              key: scope,
              ...context,
              panel,
              panelId,
              resizeComputer: compact ? void 0 : resizeComputer,
              width: view === "split" ? Number(split) : 100,
              selected: preview?.scope === scope ? preview.fileId : "",
              onSelect: (fileId) => setPreview({ scope, fileId })
            }
          )))),
          modal === "quick" && /* @__PURE__ */ React.createElement(
            QuickFind,
            {
              ...{ panels, go, bots, bot, openTask, choose, show, Portal },
              items: tasks,
              messages: workspace?.messages || [],
              locate,
              togglePause,
              toggleBotPin,
              pinnedBots,
              configured: dash?.configured,
              onClose: close
            }
          ),
          modal === "env" && /* @__PURE__ */ React.createElement(Environment, { Portal, dash, refresh: retry, useDraft, notify, onClose: close }),
          modal === "auth" && /* @__PURE__ */ React.createElement(
            AuthDialog,
            {
              Portal,
              baseURL: dash?.baseURL,
              refresh: retry,
              notify,
              onClose: close
            }
          ),
          ["create", "team", "settings"].includes(modal) && /* @__PURE__ */ React.createElement(
            BotDialog,
            {
              key: modal + botId,
              Portal,
              ...context,
              type: modal,
              onClose: close,
              onChange: async (next, reset) => {
                close();
                if (reset) setTask(null);
                await refresh();
                if (next !== void 0) {
                  setChoice(next?.id || "");
                  go("workspace");
                  if (reset) await Promise.all([poll(), reloadTasks()]);
                } else await poll();
              }
            }
          )
        );
      }
      return {
        inject: ["slots", "locale"],
        apply(ctx) {
          ctx.effect(() => ctx.locale.register(NS, { en, zh }));
          const tBound = ctx.locale.bind(NS);
          ctx.slots.inject(
            "main",
            () => ctx.slots.register(
              {
                name: "main",
                key: PANEL_ID,
                locale: NS
              },
              BotsStudioApp
            )
          );
          ctx.slots.inject(
            "sidebar.panellist",
            () => ctx.slots.register(
              {
                name: "sidebar.panellist",
                id: PANEL_ID,
                order: 15,
                locale: NS,
                label: () => tBound("navLabel")
              },
              BotsNavIcon
            )
          );
        }
      };
    }
  });
})();
/*! Bundled license information:

papaparse/papaparse.min.js:
  (* @license
  Papa Parse
  v5.5.3
  https://github.com/mholt/PapaParse
  License: MIT
  *)

lucide/dist/esm/icons/archive.js:
lucide/dist/esm/icons/arrow-left.js:
lucide/dist/esm/icons/arrow-up.js:
lucide/dist/esm/icons/at-sign.js:
lucide/dist/esm/icons/book-open.js:
lucide/dist/esm/icons/bot.js:
lucide/dist/esm/icons/calendar-clock.js:
lucide/dist/esm/icons/chart-no-axes-column.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/chevron-down.js:
lucide/dist/esm/icons/chevron-right.js:
lucide/dist/esm/icons/circle-alert.js:
lucide/dist/esm/icons/clipboard-paste.js:
lucide/dist/esm/icons/clock.js:
lucide/dist/esm/icons/cloud.js:
lucide/dist/esm/icons/code.js:
lucide/dist/esm/icons/copy.js:
lucide/dist/esm/icons/corner-down-left.js:
lucide/dist/esm/icons/download.js:
lucide/dist/esm/icons/external-link.js:
lucide/dist/esm/icons/eye-off.js:
lucide/dist/esm/icons/eye.js:
lucide/dist/esm/icons/file-text.js:
lucide/dist/esm/icons/file.js:
lucide/dist/esm/icons/globe.js:
lucide/dist/esm/icons/history.js:
lucide/dist/esm/icons/inbox.js:
lucide/dist/esm/icons/key-round.js:
lucide/dist/esm/icons/list-todo.js:
lucide/dist/esm/icons/maximize-2.js:
lucide/dist/esm/icons/message-square.js:
lucide/dist/esm/icons/minimize-2.js:
lucide/dist/esm/icons/monitor.js:
lucide/dist/esm/icons/panel-left.js:
lucide/dist/esm/icons/panel-right-close.js:
lucide/dist/esm/icons/paperclip.js:
lucide/dist/esm/icons/pause.js:
lucide/dist/esm/icons/pencil.js:
lucide/dist/esm/icons/pin-off.js:
lucide/dist/esm/icons/pin.js:
lucide/dist/esm/icons/play.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/radio.js:
lucide/dist/esm/icons/refresh-cw.js:
lucide/dist/esm/icons/scan-text.js:
lucide/dist/esm/icons/search.js:
lucide/dist/esm/icons/settings-2.js:
lucide/dist/esm/icons/shield-check.js:
lucide/dist/esm/icons/square.js:
lucide/dist/esm/icons/terminal.js:
lucide/dist/esm/icons/trash-2.js:
lucide/dist/esm/icons/users.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.525.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
