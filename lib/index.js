// dsh-imbot host plugin bundle (DeepSeek Harness)

var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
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

// node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// src/shared/defaults.ts
var PLATFORM_DESCRIPTORS = [
  {
    id: "wechat",
    name: "WeChat",
    nameZh: "\u5FAE\u4FE1",
    region: "cn",
    modes: [
      { value: "ilink", label: "Personal QR (iLink / ClawBot)", labelZh: "\u4E2A\u4EBA\u5FAE\u4FE1\u626B\u7801 (iLink \u957F\u8F6E\u8BE2)" },
      { value: "webhook", label: "Official Account / KF Webhook", labelZh: "\u516C\u4F17\u53F7 / \u5FAE\u4FE1\u5BA2\u670D Webhook" }
    ],
    supportsQr: true,
    supportsStreamingEdit: false,
    supportsButtons: false,
    webhookPath: "/api/imbot/webhook/wechat",
    docsHintZh: "\u63A8\u8350\u4F7F\u7528 iLink \u6A21\u5F0F\uFF0C\u65E0\u9700\u516C\u7F51 IP\uFF0C\u70B9\u51FB\u300C\u751F\u6210\u626B\u7801\u4E8C\u7EF4\u7801\u300D\u540E\u5FAE\u4FE1\u626B\u4E00\u626B\u5373\u53EF\u5B8C\u6210\u7ED1\u5B9A\u3002"
  },
  {
    id: "feishu",
    name: "Feishu / Lark",
    nameZh: "\u98DE\u4E66 / Lark",
    region: "cn",
    modes: [
      { value: "ws", label: "WebSocket Long Connection", labelZh: "WebSocket \u957F\u8FDE\u63A5 (\u514D\u516C\u7F51 IP)" },
      { value: "webhook", label: "Event Callback Webhook", labelZh: "\u4E8B\u4EF6\u8BA2\u9605 Webhook" }
    ],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    webhookPath: "/api/imbot/webhook/feishu",
    docsHintZh: "\u5728\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u521B\u5EFA\u4F01\u4E1A\u81EA\u5EFA\u5E94\u7528\uFF0C\u5F00\u542F\u673A\u5668\u4EBA\u80FD\u529B\u4E0E\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u4E8B\u4EF6\u300D\uFF0C\u586B\u5165 App ID \u4E0E App Secret \u5373\u53EF\u3002"
  },
  {
    id: "wecom",
    name: "WeCom",
    nameZh: "\u4F01\u4E1A\u5FAE\u4FE1",
    region: "cn",
    modes: [
      { value: "aibot_ws", label: "Smart Bot WebSocket", labelZh: "\u667A\u80FD\u673A\u5668\u4EBA\u957F\u8FDE\u63A5 (\u514D\u516C\u7F51 IP + \u539F\u751F\u6D41\u5F0F)" },
      { value: "app_webhook", label: "Self-Built App Webhook (AES)", labelZh: "\u4F20\u7EDF\u81EA\u5EFA\u5E94\u7528\u56DE\u8C03 Webhook" }
    ],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: false,
    webhookPath: "/api/imbot/webhook/wecom",
    docsHintZh: "\u63A8\u8350\u4F7F\u7528\u4F01\u4E1A\u5FAE\u4FE1\u300C\u667A\u80FD\u673A\u5668\u4EBA -> \u957F\u8FDE\u63A5\u6A21\u5F0F\u300D\uFF0C\u586B\u5199 Bot ID \u4E0E Secret\uFF0C\u514D\u52A0\u89E3\u5BC6\u4E14\u539F\u751F\u652F\u6301\u6D41\u5F0F\u6253\u5B57\u673A\u56DE\u590D\u3002"
  },
  {
    id: "dingtalk",
    name: "DingTalk",
    nameZh: "\u9489\u9489",
    region: "cn",
    modes: [{ value: "stream", label: "Stream Mode WebSocket", labelZh: "Stream \u6A21\u5F0F\u957F\u8FDE\u63A5 (\u514D\u516C\u7F51 IP)" }],
    supportsQr: false,
    supportsStreamingEdit: false,
    supportsButtons: false,
    docsHintZh: "\u5728\u9489\u9489\u5F00\u653E\u5E73\u53F0\u521B\u5EFA\u4F01\u4E1A\u5185\u90E8\u673A\u5668\u4EBA\uFF0C\u6D88\u606F\u63A5\u6536\u6A21\u5F0F\u9009\u62E9\u300CStream \u6A21\u5F0F\u300D\uFF0C\u586B\u5165 Client ID \u4E0E Client Secret\u3002"
  },
  {
    id: "qq",
    name: "QQ",
    nameZh: "QQ",
    region: "cn",
    modes: [
      { value: "official", label: "Official QQ Bot Gateway", labelZh: "QQ \u5B98\u65B9\u673A\u5668\u4EBA (WebSocket)" },
      { value: "onebot11", label: "OneBot v11 (NapCat / Lagrange)", labelZh: "OneBot v11 \u534F\u8BAE (\u6B63\u5411/\u53CD\u5411 WS)" }
    ],
    supportsQr: false,
    supportsStreamingEdit: false,
    supportsButtons: false,
    webhookPath: "/api/imbot/onebot",
    docsHintZh: "\u652F\u6301 QQ \u5F00\u653E\u5E73\u53F0\u5B98\u65B9\u673A\u5668\u4EBA\uFF08AppID + AppSecret\uFF09\uFF0C\u4E5F\u652F\u6301 NapCat / Lagrange / LLOneBot \u7B49 OneBot v11 \u5B9E\u73B0\u3002"
  },
  {
    id: "telegram",
    name: "Telegram",
    nameZh: "Telegram",
    region: "global",
    modes: [
      { value: "polling", label: "Long Polling", labelZh: "Long Polling \u957F\u8F6E\u8BE2 (\u514D\u516C\u7F51 IP)" },
      { value: "webhook", label: "Webhook Callback", labelZh: "Webhook \u56DE\u8C03" }
    ],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    webhookPath: "/api/imbot/webhook/telegram",
    docsHintZh: "\u5411 @BotFather \u7533\u8BF7 Bot Token\uFF1B\u652F\u6301\u6D41\u5F0F\u6D88\u606F\u7F16\u8F91\u4E0E Inline \u6309\u94AE\u8FDC\u7A0B\u5BA1\u6279\uFF0C\u652F\u6301\u81EA\u5B9A\u4E49 API \u53CD\u4EE3\u5730\u5740\u3002"
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    nameZh: "WhatsApp",
    region: "global",
    modes: [
      { value: "baileys", label: "Multi-Device QR (Baileys)", labelZh: "\u591A\u8BBE\u5907\u626B\u7801\u76F4\u8FDE (Baileys)" },
      { value: "cloud_api", label: "WhatsApp Business Cloud API", labelZh: "\u5B98\u65B9 Cloud API Webhook" }
    ],
    supportsQr: true,
    supportsStreamingEdit: false,
    supportsButtons: true,
    webhookPath: "/api/imbot/webhook/whatsapp",
    docsHintZh: "Cloud API \u6A21\u5F0F\u96F6\u5916\u90E8\u4F9D\u8D56\uFF0C\u586B\u5165 Phone Number ID \u4E0E Access Token \u5373\u53EF\uFF1B\u626B\u7801\u76F4\u8FDE\u6A21\u5F0F\u9700\u53EF\u9009\u5B89\u88C5 @whiskeysockets/baileys\u3002"
  },
  {
    id: "slack",
    name: "Slack",
    nameZh: "Slack",
    region: "global",
    modes: [{ value: "socket", label: "Socket Mode WebSocket", labelZh: "Socket Mode \u957F\u8FDE\u63A5 (\u514D\u516C\u7F51 IP)" }],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    docsHintZh: "\u5728 Slack App \u5F00\u542F Socket Mode \u5E76\u751F\u6210 App Token (xapp-...) \u4E0E Bot Token (xoxb-...)\uFF0C\u652F\u6301\u6D41\u5F0F\u66F4\u65B0\u548C Block Kit \u5BA1\u6279\u6309\u94AE\u3002"
  },
  {
    id: "discord",
    name: "Discord",
    nameZh: "Discord",
    region: "global",
    modes: [{ value: "gateway", label: "Gateway v10 WebSocket", labelZh: "Gateway v10 \u957F\u8FDE\u63A5" }],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: true,
    docsHintZh: "\u5728 Discord Developer Portal \u521B\u5EFA Bot \u5E76\u5F00\u542F MESSAGE CONTENT INTENT\uFF0C\u652F\u6301\u6D41\u5F0F\u7F16\u8F91\u548C\u6309\u94AE\u5BA1\u6279\u3002"
  },
  {
    id: "matrix",
    name: "Matrix",
    nameZh: "Matrix",
    region: "global",
    modes: [{ value: "sync", label: "Client-Server /sync", labelZh: "Client-Server /sync \u957F\u8F6E\u8BE2" }],
    supportsQr: false,
    supportsStreamingEdit: true,
    supportsButtons: false,
    docsHintZh: "\u517C\u5BB9 matrix.org \u53CA\u4EFB\u610F\u81EA\u5EFA Synapse / Conduit / Dendrite \u670D\u52A1\u5668\uFF0C\u586B\u5165 Homeserver URL\u3001User ID \u548C Access Token\u3002"
  }
];
var PLATFORM_MAP = Object.fromEntries(
  PLATFORM_DESCRIPTORS.map((d) => [d.id, d])
);
function createBaseChannelConfig(overrides) {
  return {
    enabled: false,
    dmPolicy: "open",
    groupPolicy: "mention",
    allowUsers: [],
    allowGroups: [],
    streaming: true,
    streamIntervalMs: 1200,
    showReasoning: false,
    showToolCalls: true,
    ...overrides
  };
}
function createDefaultConfig() {
  return {
    global: {
      defaultWorkspace: "",
      defaultPreset: "",
      approvalTimeoutSec: 120,
      remoteApprovalEnabled: true,
      maxChunkChars: 3500,
      adminToken: ""
    },
    channels: {
      wechat: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: "ilink",
        ilinkBaseUrl: "https://ilinkai.weixin.qq.com",
        ilinkCdnBaseUrl: "https://novac2c.cdn.weixin.qq.com/c2c",
        botToken: "",
        botAccountId: "",
        appId: "",
        appSecret: "",
        webhookToken: "",
        encodingAesKey: ""
      },
      feishu: {
        ...createBaseChannelConfig(),
        mode: "ws",
        domain: "feishu",
        appId: "",
        appSecret: "",
        verificationToken: "",
        encryptKey: ""
      },
      wecom: {
        ...createBaseChannelConfig({ streamIntervalMs: 800 }),
        mode: "aibot_ws",
        wsUrl: "wss://openws.work.weixin.qq.com",
        botId: "",
        botSecret: "",
        corpId: "",
        agentId: "",
        corpSecret: "",
        callbackToken: "",
        encodingAesKey: ""
      },
      dingtalk: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: "stream",
        clientId: "",
        clientSecret: "",
        robotCode: ""
      },
      qq: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: "official",
        appId: "",
        appSecret: "",
        sandbox: false,
        onebotMode: "forward",
        onebotWsUrl: "ws://127.0.0.1:3001",
        onebotToken: ""
      },
      telegram: {
        ...createBaseChannelConfig({ streamIntervalMs: 1e3 }),
        mode: "polling",
        botToken: "",
        apiBaseUrl: "https://api.telegram.org",
        webhookSecret: "",
        proxyUrl: ""
      },
      whatsapp: {
        ...createBaseChannelConfig({ streaming: false }),
        mode: "cloud_api",
        accessToken: "",
        phoneNumberId: "",
        verifyToken: "",
        appSecret: "",
        apiVersion: "v21.0"
      },
      slack: {
        ...createBaseChannelConfig({ streamIntervalMs: 1200 }),
        mode: "socket",
        botToken: "",
        appToken: "",
        signingSecret: ""
      },
      discord: {
        ...createBaseChannelConfig({ streamIntervalMs: 1200 }),
        mode: "gateway",
        botToken: "",
        applicationId: "",
        intents: 1 << 0 | 1 << 9 | 1 << 12 | 1 << 15
        // GUILDS | GUILD_MESSAGES | DIRECT_MESSAGES | MESSAGE_CONTENT
      },
      matrix: {
        ...createBaseChannelConfig({ streamIntervalMs: 1500 }),
        mode: "sync",
        homeserverUrl: "https://matrix.org",
        userId: "",
        accessToken: "",
        autoJoin: true
      }
    }
  };
}
function mergeConfig(partial) {
  const base = createDefaultConfig();
  if (!partial || typeof partial !== "object") return base;
  if (partial.global && typeof partial.global === "object") {
    base.global = { ...base.global, ...partial.global };
  }
  if (partial.channels && typeof partial.channels === "object") {
    for (const key of Object.keys(base.channels)) {
      const incoming = partial.channels[key];
      if (incoming && typeof incoming === "object") {
        base.channels[key] = {
          ...base.channels[key],
          ...incoming,
          allowUsers: Array.isArray(incoming.allowUsers) ? incoming.allowUsers.map(String).filter(Boolean) : base.channels[key].allowUsers,
          allowGroups: Array.isArray(incoming.allowGroups) ? incoming.allowGroups.map(String).filter(Boolean) : base.channels[key].allowGroups
        };
      }
    }
  }
  return base;
}

// src/shared/types.ts
var PLATFORMS = [
  "wechat",
  "feishu",
  "wecom",
  "dingtalk",
  "qq",
  "telegram",
  "whatsapp",
  "slack",
  "discord",
  "matrix"
];

// src/core/utils.ts
var import_qrcode = __toESM(require_qrcode(), 1);
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
function sleep(ms, signal) {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve4) => {
    if (signal?.aborted) {
      resolve4();
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve4();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      resolve4();
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
function backoffMs(attempt, baseMs = 1e3, maxMs = 6e4) {
  const exp = Math.min(maxMs, baseMs * Math.pow(2, Math.max(0, attempt)));
  const jitter = exp * 0.25 * Math.random();
  return Math.round(exp * 0.75 + jitter);
}
function splitMessageChunks(text, maxChars = 3500) {
  const trimmed = text.trim();
  if (!trimmed) return [""];
  const limit = Math.max(200, maxChars);
  if (trimmed.length <= limit) return [trimmed];
  const chunks = [];
  let remaining = trimmed;
  while (remaining.length > limit) {
    let splitAt = remaining.lastIndexOf("\n\n", limit);
    if (splitAt < limit * 0.35) {
      splitAt = remaining.lastIndexOf("\n", limit);
    }
    if (splitAt < limit * 0.35) {
      splitAt = remaining.lastIndexOf(" ", limit);
    }
    if (splitAt < limit * 0.2) {
      splitAt = limit;
    }
    const part = remaining.slice(0, splitAt).trimEnd();
    if (part) chunks.push(part);
    remaining = remaining.slice(splitAt).trimStart();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}
async function generateQrDataUrl(text) {
  const qr = (0, import_qrcode.create)(text, { errorCorrectionLevel: "M" });
  const size = qr.modules.size;
  const margin = 2;
  const dim = size + margin * 2;
  let paths = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (qr.modules.get(r, c)) {
        paths += `M${c + margin},${r + margin}h1v1h-1z`;
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="260" height="260" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#ffffff"/><path d="${paths}" fill="#000000"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;
}
async function readHttpBody(req, maxBytes = 4 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error("Request payload too large");
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}
function wxSignature(parts) {
  return createHash("sha1").update([...parts].sort().join("")).digest("hex");
}
function safeStringEqual(a, b) {
  const ba = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}
function verifyHmacSha256(rawBody, secret, signatureHeader) {
  if (!signatureHeader.startsWith("sha256=")) return false;
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeStringEqual(expected, signatureHeader);
}
function wxAesDecrypt(encryptedBase64, encodingAesKey) {
  const aesKey = Buffer.from(encodingAesKey + "=", "base64");
  if (aesKey.length !== 32) {
    throw new Error("Invalid EncodingAESKey: decoded key must be 32 bytes");
  }
  const iv = aesKey.subarray(0, 16);
  const decipher = createDecipheriv("aes-256-cbc", aesKey, iv);
  decipher.setAutoPadding(false);
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedBase64, "base64")),
    decipher.final()
  ]);
  const pad = decrypted[decrypted.length - 1] ?? 0;
  const unpadded = pad > 0 && pad <= 32 ? decrypted.subarray(0, decrypted.length - pad) : decrypted;
  const msgLen = unpadded.readUInt32BE(16);
  const message = unpadded.subarray(20, 20 + msgLen).toString("utf8");
  const receiveId = unpadded.subarray(20 + msgLen).toString("utf8");
  return { message, receiveId };
}
function extractXmlTag(xml, tag) {
  const cdataRe = new RegExp(`<${tag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tag}>`);
  const cdataMatch = xml.match(cdataRe);
  if (cdataMatch) return cdataMatch[1];
  const plainRe = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`);
  const plainMatch = xml.match(plainRe);
  return plainMatch ? plainMatch[1].trim() : "";
}
function escapeHtml(input) {
  return input.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function writeVarint(value) {
  let v = BigInt.asUintN(64, value);
  const out = [];
  while (v >= 0x80n) {
    out.push(Number(v & 0x7fn | 0x80n));
    v >>= 7n;
  }
  out.push(Number(v));
  return out;
}
function readVarint(buf, offset) {
  let result = 0n;
  let shift = 0n;
  let pos = offset;
  while (pos < buf.length) {
    const byte = buf[pos++];
    result |= BigInt(byte & 127) << shift;
    if ((byte & 128) === 0) return { value: result, next: pos };
    shift += 7n;
    if (shift > 64n) throw new Error("Protobuf varint overflow");
  }
  throw new Error("Truncated protobuf varint");
}
function writeTag(fieldNumber, wireType) {
  return writeVarint(BigInt(fieldNumber << 3 | wireType));
}
function writeLengthDelimited(fieldNumber, data) {
  const tag = writeTag(fieldNumber, 2);
  const len = writeVarint(BigInt(data.length));
  const out = new Uint8Array(tag.length + len.length + data.length);
  out.set(tag, 0);
  out.set(len, tag.length);
  out.set(data, tag.length + len.length);
  return out;
}
function concatBytes(parts) {
  const total = parts.reduce((sum, p) => sum + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.length;
  }
  return out;
}
function encodeFeishuFrame(frame) {
  const parts = [];
  const te = new TextEncoder();
  if (frame.seqId !== 0n) {
    parts.push(new Uint8Array([...writeTag(1, 0), ...writeVarint(frame.seqId)]));
  }
  if (frame.logId !== 0n) {
    parts.push(new Uint8Array([...writeTag(2, 0), ...writeVarint(frame.logId)]));
  }
  if (frame.service !== 0) {
    parts.push(new Uint8Array([...writeTag(3, 0), ...writeVarint(BigInt(frame.service))]));
  }
  if (frame.method !== 0) {
    parts.push(new Uint8Array([...writeTag(4, 0), ...writeVarint(BigInt(frame.method))]));
  }
  for (const h of frame.headers) {
    const hParts = [];
    if (h.key) hParts.push(writeLengthDelimited(1, te.encode(h.key)));
    if (h.value) hParts.push(writeLengthDelimited(2, te.encode(h.value)));
    parts.push(writeLengthDelimited(5, concatBytes(hParts)));
  }
  if (frame.payloadEncoding) {
    parts.push(writeLengthDelimited(6, te.encode(frame.payloadEncoding)));
  }
  if (frame.payloadType) {
    parts.push(writeLengthDelimited(7, te.encode(frame.payloadType)));
  }
  if (frame.payload && frame.payload.length > 0) {
    parts.push(writeLengthDelimited(8, frame.payload));
  }
  if (frame.logIdNew) {
    parts.push(writeLengthDelimited(9, te.encode(frame.logIdNew)));
  }
  return concatBytes(parts);
}
function decodeFeishuHeader(buf) {
  const td = new TextDecoder();
  let key = "";
  let value = "";
  let pos = 0;
  while (pos < buf.length) {
    const tag = readVarint(buf, pos);
    pos = tag.next;
    const field = Number(tag.value >> 3n);
    const wire = Number(tag.value & 7n);
    if (wire === 2) {
      const len = readVarint(buf, pos);
      pos = len.next;
      const slice = buf.subarray(pos, pos + Number(len.value));
      pos += Number(len.value);
      if (field === 1) key = td.decode(slice);
      else if (field === 2) value = td.decode(slice);
    } else if (wire === 0) {
      pos = readVarint(buf, pos).next;
    } else if (wire === 1) {
      pos += 8;
    } else if (wire === 5) {
      pos += 4;
    } else {
      break;
    }
  }
  return { key, value };
}
function decodeFeishuFrame(buf) {
  const td = new TextDecoder();
  const frame = {
    seqId: 0n,
    logId: 0n,
    service: 0,
    method: 0,
    headers: []
  };
  let pos = 0;
  while (pos < buf.length) {
    const tag = readVarint(buf, pos);
    pos = tag.next;
    const field = Number(tag.value >> 3n);
    const wire = Number(tag.value & 7n);
    if (wire === 0) {
      const val = readVarint(buf, pos);
      pos = val.next;
      if (field === 1) frame.seqId = val.value;
      else if (field === 2) frame.logId = val.value;
      else if (field === 3) frame.service = Number(val.value);
      else if (field === 4) frame.method = Number(val.value);
    } else if (wire === 2) {
      const len = readVarint(buf, pos);
      pos = len.next;
      const slice = buf.subarray(pos, pos + Number(len.value));
      pos += Number(len.value);
      if (field === 5) frame.headers.push(decodeFeishuHeader(slice));
      else if (field === 6) frame.payloadEncoding = td.decode(slice);
      else if (field === 7) frame.payloadType = td.decode(slice);
      else if (field === 8) frame.payload = new Uint8Array(slice);
      else if (field === 9) frame.logIdNew = td.decode(slice);
    } else if (wire === 1) {
      pos += 8;
    } else if (wire === 5) {
      pos += 4;
    } else {
      break;
    }
  }
  return frame;
}
function stripMentions(text) {
  return text.replace(/<at[^>]*>.*?<\/at>/gi, "").replace(/<@[A-Z0-9_]+>/gi, "").replace(/@_user_\d+/g, "").trim();
}
function getOptionalService(ctx, name2) {
  if (typeof ctx.get === "function") {
    return ctx.get(name2);
  }
  try {
    return ctx[name2];
  } catch {
    return void 0;
  }
}
function getWorkspaceService(ctx) {
  return getOptionalService(ctx, "workspaceRegistry") ?? getOptionalService(ctx, "workspace");
}
function escapeTgHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function markdownToTelegramHtml(markdown) {
  if (!markdown) return "";
  const normalized = markdown.replace(/\r\n?/g, "\n");
  const codeBlocks = [];
  const inlineCodes = [];
  const links = [];
  const putCodeBlock = (html2) => {
    const idx = codeBlocks.length;
    codeBlocks.push(html2);
    return `\0CB${idx}\0`;
  };
  const putInlineCode = (html2) => {
    const idx = inlineCodes.length;
    inlineCodes.push(html2);
    return `\0IC${idx}\0`;
  };
  const putLink = (html2) => {
    const idx = links.length;
    links.push(html2);
    return `\0LK${idx}\0`;
  };
  let work = normalized.replace(/```([^\n`]*)\n([\s\S]*?)(?:\n```[ \t]*(?=\n|$)|$)/g, (_m, rawLang, code) => {
    const lang = rawLang.trim();
    const body = code.replace(/\n$/, "");
    if (lang && /^[a-zA-Z0-9_+#.-]+$/.test(lang)) {
      return putCodeBlock(`<pre><code class="language-${escapeHtml(lang)}">${escapeTgHtml(body)}</code></pre>`);
    }
    return putCodeBlock(`<pre>${escapeTgHtml(body)}</pre>`);
  });
  const formatInlineText = (rawLine) => {
    let line = rawLine.replace(/``([^`\n]+?)``/g, (_m, code) => putInlineCode(`<code>${escapeTgHtml(code)}</code>`));
    line = line.replace(/`([^`\n]+?)`/g, (_m, code) => putInlineCode(`<code>${escapeTgHtml(code)}</code>`));
    line = line.replace(/\[([^\]\n]+)\]\(((?:https?:\/\/|tg:\/\/|mailto:)[^\s)\n]+)\)/g, (_m, label, url) => {
      const formattedLabel = applyInlineStyles(escapeTgHtml(label));
      return putLink(`<a href="${escapeHtml(url)}">${formattedLabel}</a>`);
    });
    return applyInlineStyles(escapeTgHtml(line));
  };
  const applyInlineStyles = (escaped) => {
    let out = escaped;
    out = out.replace(/\*\*\*(?!\s)([^*\n]+?)(?<!\s)\*\*\*/g, "<b><i>$1</i></b>");
    out = out.replace(/\*\*(?!\s)((?:(?!\*\*).)+?)(?<!\s)\*\*/g, "<b>$1</b>");
    out = out.replace(/(?<![\p{L}\p{N}_])__(?!\s)([^_\n]+?)(?<!\s)__(?![\p{L}\p{N}_])/gu, "<b>$1</b>");
    out = out.replace(/~~(?!\s)([^~\n]+?)(?<!\s)~~/g, "<s>$1</s>");
    out = out.replace(/(?<!\*)\*(?!\s)([^*\n]+?)(?<!\s)\*(?!\*)/g, "<i>$1</i>");
    out = out.replace(/(?<![\p{L}\p{N}_])_(?!\s)([^_\n]+?)(?<!\s)_(?![\p{L}\p{N}_])/gu, "<i>$1</i>");
    return out;
  };
  const lines = work.split("\n");
  const outLines = [];
  const isTableSeparator = (line) => /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
  const isTableRow = (line) => line.includes("|") && !/^\s*\u0000CB\d+\u0000\s*$/.test(line);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*\u0000CB\d+\u0000\s*$/.test(line)) {
      outLines.push(line.trim());
      i += 1;
      continue;
    }
    if (i + 1 < lines.length && isTableRow(line) && isTableSeparator(lines[i + 1])) {
      const tableRows = [line, lines[i + 1]];
      i += 2;
      while (i < lines.length && lines[i].trim() !== "" && isTableRow(lines[i])) {
        tableRows.push(lines[i]);
        i += 1;
      }
      const cleaned = tableRows.map(
        (row) => row.trim().replace(/^\||\|$/g, "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1")
      ).join("\n");
      outLines.push(putCodeBlock(`<pre>${escapeTgHtml(cleaned)}</pre>`));
      continue;
    }
    if (/^\s*>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(formatInlineText(lines[i].replace(/^\s*>\s?/, "")));
        i += 1;
      }
      outLines.push(`<blockquote>${quoteLines.join("\n")}</blockquote>`);
      continue;
    }
    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
      outLines.push("\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500");
      i += 1;
      continue;
    }
    const headingMatch = line.match(/^\s*#{1,6}\s+(.+?)\s*#*$/);
    if (headingMatch) {
      const inner = formatInlineText(headingMatch[1]).replace(/<\/?b>/g, "");
      outLines.push(`<b>${inner}</b>`);
      i += 1;
      continue;
    }
    const listMatch = line.match(/^(\s*)[-*+]\s+(.+)$/);
    if (listMatch) {
      outLines.push(`${listMatch[1]}\u2022 ${formatInlineText(listMatch[2])}`);
      i += 1;
      continue;
    }
    outLines.push(formatInlineText(line));
    i += 1;
  }
  let html = outLines.join("\n");
  html = html.replace(/\u0000LK(\d+)\u0000/g, (_m, idx) => links[Number(idx)] ?? "");
  html = html.replace(/\u0000IC(\d+)\u0000/g, (_m, idx) => inlineCodes[Number(idx)] ?? "");
  html = html.replace(/\u0000CB(\d+)\u0000/g, (_m, idx) => codeBlocks[Number(idx)] ?? "");
  return html;
}

// src/core/api.ts
function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  res.end(payload);
}
function isPlatformId(value) {
  return PLATFORMS.includes(value);
}
function registerImBotHttpRoutes(params) {
  const { ctx, store, approvals, controller, getLogs, ensureReady } = params;
  const prefix = params.prefix.replace(/\/+$/, "") || "/api/imbot";
  const httpServer = getOptionalService(ctx, "webServer") ?? getOptionalService(ctx, "httpServer");
  if (!httpServer) {
    ctx.logger.warn("[dsh-imbot] ctx.webServer / ctx.httpServer unavailable; Web UI API and Webhook routes disabled.");
    return () => {
    };
  }
  const disposers = [];
  const checkAdminAuth = (req) => {
    const adminToken = store.getConfig().global.adminToken.trim();
    if (adminToken) {
      const auth = String(req.headers.authorization ?? "");
      const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : String(req.headers["x-imbot-token"] ?? "");
      if (!token || !safeStringEqual(token, adminToken)) return false;
    }
    const secFetchSite = String(req.headers["sec-fetch-site"] ?? "");
    if (secFetchSite === "cross-site") return false;
    return true;
  };
  disposers.push(
    httpServer.register({
      kind: "prefix",
      path: prefix,
      // On DSH 0.3.0+, WebServer defaults to `required` auth; allow external IM platforms to hit signed webhooks
      auth: (req) => req.url.pathname.startsWith(`${prefix}/webhook/`) ? "anonymous" : "required",
      handler: async (req, res) => {
        if (ensureReady) {
          await ensureReady();
        }
        const url = new URL(req.url ?? "/", "http://127.0.0.1");
        const subPath = url.pathname.slice(prefix.length) || "/";
        const method = (req.method ?? "GET").toUpperCase();
        const webhookMatch = subPath.match(/^\/webhook\/([a-z0-9_-]+)\/?$/i);
        if (webhookMatch) {
          const platform = webhookMatch[1].toLowerCase();
          if (!isPlatformId(platform)) {
            sendJson(res, 404, { ok: false, error: `Unknown platform: ${platform}` });
            return;
          }
          try {
            await controller.handleWebhook(platform, req, res);
          } catch (err) {
            ctx.logger.error(`[dsh-imbot] Webhook error (${platform}):`, err);
            if (!res.headersSent) {
              sendJson(res, 500, { ok: false, error: err instanceof Error ? err.message : String(err) });
            }
          }
          return;
        }
        if (!checkAdminAuth(req)) {
          sendJson(res, 403, { ok: false, error: "Forbidden" });
          return;
        }
        try {
          if (method === "GET" && subPath === "/state") {
            const agentPresetsSvc = getOptionalService(ctx, "agentPresets");
            const workspaceSvc = getWorkspaceService(ctx);
            const defaultModelSvc = getOptionalService(ctx, "agentDefaultModel");
            const presets = await agentPresetsSvc?.list().catch(() => []) ?? [];
            const workspaces = workspaceSvc?.list() ?? [];
            const defaultModel = defaultModelSvc?.currentSelection();
            sendJson(res, 200, {
              ok: true,
              data: {
                config: store.getConfig(),
                statuses: controller.getStatuses(),
                bindings: store.listBindings(),
                approvals: approvals.listPending(),
                descriptors: PLATFORM_DESCRIPTORS,
                workspaces,
                presets,
                defaultModel,
                logs: getLogs ? getLogs() : []
              }
            });
            return;
          }
          if (method === "GET" && subPath === "/logs") {
            sendJson(res, 200, { ok: true, data: getLogs ? getLogs() : [] });
            return;
          }
          if (method === "PUT" && subPath === "/config/global") {
            const raw = await readHttpBody(req);
            const body = JSON.parse(raw.toString("utf8"));
            const updated = await store.updateConfig({ global: body });
            sendJson(res, 200, { ok: true, data: updated.global });
            return;
          }
          const chanMatch = subPath.match(/^\/channels\/([a-z0-9_-]+)(?:\/([a-z0-9_-]+))?\/?$/i);
          if (chanMatch) {
            const platform = chanMatch[1].toLowerCase();
            const action = chanMatch[2]?.toLowerCase();
            if (!isPlatformId(platform)) {
              sendJson(res, 404, { ok: false, error: `Unknown platform: ${platform}` });
              return;
            }
            if (method === "PUT" && !action) {
              const raw = await readHttpBody(req);
              const patch = JSON.parse(raw.toString("utf8"));
              const saved = await store.updateChannelConfig(platform, patch);
              if (saved.enabled) {
                await controller.restartChannel(platform);
              } else {
                await controller.stopChannel(platform);
              }
              sendJson(res, 200, {
                ok: true,
                data: {
                  config: saved,
                  status: controller.getStatuses()[platform]
                }
              });
              return;
            }
            if (method === "POST" && action === "start") {
              await store.updateChannelConfig(platform, { enabled: true });
              await controller.startChannel(platform);
              sendJson(res, 200, { ok: true, data: controller.getStatuses()[platform] });
              return;
            }
            if (method === "POST" && action === "stop") {
              await store.updateChannelConfig(platform, { enabled: false });
              await controller.stopChannel(platform);
              sendJson(res, 200, { ok: true, data: controller.getStatuses()[platform] });
              return;
            }
            if (method === "POST" && action === "qr") {
              const qr = await controller.startQrLogin(platform);
              sendJson(res, 200, { ok: true, data: qr });
              return;
            }
            if (method === "POST" && action === "test") {
              const raw = await readHttpBody(req);
              const body = JSON.parse(raw.toString("utf8"));
              if (!body.chatId) {
                sendJson(res, 400, { ok: false, error: "chatId is required" });
                return;
              }
              await controller.sendTestMessage(
                platform,
                body.chatId,
                body.text || "\u{1F44B} Hello from DeepSeek Harness (dsh-imbot)!"
              );
              sendJson(res, 200, { ok: true });
              return;
            }
            if (method === "POST" && action === "media") {
              const raw = await readHttpBody(req, 30 * 1024 * 1024);
              const body = JSON.parse(raw.toString("utf8"));
              if (!body.chatId || !body.localPath && !body.url && !body.base64) {
                sendJson(res, 400, { ok: false, error: "chatId and one of localPath/url/base64 are required" });
                return;
              }
              await controller.sendMediaMessage(
                platform,
                body.chatId,
                {
                  kind: body.kind || "file",
                  localPath: body.localPath,
                  url: body.url,
                  data: body.base64 ? new Uint8Array(Buffer.from(body.base64, "base64")) : void 0,
                  filename: body.filename,
                  mimeType: body.mimeType,
                  caption: body.caption
                },
                body.caption
              );
              sendJson(res, 200, { ok: true });
              return;
            }
          }
          const bindMatch = subPath.match(/^\/bindings\/([a-z0-9_-]+)\/(.+)$/i);
          if (method === "DELETE" && bindMatch) {
            const platform = bindMatch[1].toLowerCase();
            const chatId = decodeURIComponent(bindMatch[2]);
            if (!isPlatformId(platform)) {
              sendJson(res, 404, { ok: false, error: `Unknown platform: ${platform}` });
              return;
            }
            const deleted = await store.deleteBinding(platform, chatId);
            sendJson(res, 200, { ok: true, data: { deleted } });
            return;
          }
          const approveMatch = subPath.match(/^\/approvals\/([a-z0-9_-]+)\/decide\/?$/i);
          if (method === "POST" && approveMatch) {
            const raw = await readHttpBody(req);
            const body = JSON.parse(raw.toString("utf8"));
            if (body.decision !== "approved" && body.decision !== "rejected") {
              sendJson(res, 400, { ok: false, error: "decision must be approved or rejected" });
              return;
            }
            const result = approvals.decide(approveMatch[1], body.decision);
            sendJson(res, result.ok ? 200 : 404, { ok: result.ok, message: result.message });
            return;
          }
          sendJson(res, 404, { ok: false, error: `Not found: ${method} ${subPath}` });
        } catch (err) {
          ctx.logger.error(`[dsh-imbot] API error (${method} ${subPath}):`, err);
          sendJson(res, 500, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
      }
    })
  );
  if (httpServer.registerUpgrade && controller.handleUpgrade) {
    const onebotPath = `${prefix}/onebot`;
    disposers.push(
      httpServer.registerUpgrade({
        path: onebotPath,
        auth: "anonymous",
        handler: async (req, socket, head) => {
          await controller.handleUpgrade(onebotPath, req, socket, head);
        }
      })
    );
  }
  return () => {
    for (const d of disposers) {
      try {
        d();
      } catch {
      }
    }
  };
}

// src/core/bridge.ts
import { randomUUID } from "node:crypto";
import { existsSync as existsSync2 } from "node:fs";
import { mkdir as mkdir2, readFile as readFile2 } from "node:fs/promises";
import { basename as basename2, resolve as resolve2 } from "node:path";

// src/core/access.ts
function evaluateAccess(msg, config) {
  const allowUsers = new Set(config.allowUsers.map((x) => x.trim()).filter(Boolean));
  const allowGroups = new Set(config.allowGroups.map((x) => x.trim()).filter(Boolean));
  if (msg.chatType === "dm") {
    if (config.dmPolicy === "disabled") {
      return { allowed: false, reason: "dm-disabled" };
    }
    if (config.dmPolicy === "allowlist") {
      if (allowUsers.size === 0 || !allowUsers.has(msg.senderId)) {
        return { allowed: false, reason: "user-not-in-allowlist" };
      }
    }
    return { allowed: true };
  }
  if (config.groupPolicy === "disabled") {
    return { allowed: false, reason: "group-disabled" };
  }
  if (config.groupPolicy === "allowlist") {
    if (allowGroups.size === 0 || !allowGroups.has(msg.chatId)) {
      return { allowed: false, reason: "group-not-in-allowlist" };
    }
  }
  if (config.groupPolicy === "mention") {
    const isDirectCommand = /^\/(approve|reject|dsh|imbot|stop|status|new|reset|workspace|model|help)\b/i.test(
      msg.text.trim()
    );
    if (!msg.mentionedBot && !isDirectCommand) {
      return { allowed: false, reason: "group-mention-required" };
    }
  }
  if (allowUsers.size > 0 && config.dmPolicy === "allowlist" && !allowUsers.has(msg.senderId)) {
    return { allowed: false, reason: "sender-not-in-allowlist" };
  }
  return { allowed: true };
}

// src/core/approval.ts
import { randomBytes as randomBytes2 } from "node:crypto";
var ApprovalBridge = class {
  constructor(ctx, store, sender) {
    this.ctx = ctx;
    this.store = store;
    this.sender = sender;
  }
  pending = /* @__PURE__ */ new Map();
  lastMetaByChat = /* @__PURE__ */ new Map();
  /** Remember recent reply metadata (e.g. WeChat context_token, DingTalk sessionWebhook) for proactive approval messages. */
  rememberChatMeta(platform, chatId, meta) {
    if (!meta) return;
    this.lastMetaByChat.set(`${platform}:${chatId}`, meta);
  }
  /** Register Cordis waterfall listener on `approval/request`. */
  install() {
    return this.ctx.on(
      "approval/request",
      async (req, next) => {
        const cfg = this.store.getConfig().global;
        if (!cfg.remoteApprovalEnabled) {
          return next();
        }
        const sessionId = req.agent?.id ?? req.agent?.session?.id;
        if (!sessionId) return next();
        const binding = this.store.findBindingBySessionId(sessionId);
        if (!binding) {
          return next();
        }
        const id = randomBytes2(4).toString("hex");
        const timeoutMs = Math.max(15, cfg.approvalTimeoutSec) * 1e3;
        const now = Date.now();
        const summary = {
          id,
          platform: binding.platform,
          chatId: binding.chatId,
          sessionId,
          toolName: req.toolName,
          reason: req.reason,
          createdAt: now,
          expiresAt: now + timeoutMs
        };
        const meta = this.lastMetaByChat.get(`${binding.platform}:${binding.chatId}`);
        return new Promise((resolve4) => {
          const cleanup = () => {
            const entry = this.pending.get(id);
            if (!entry) return;
            clearTimeout(entry.timer);
            this.pending.delete(id);
            req.signal?.removeEventListener("abort", onAbort);
          };
          const finish = (outcome) => {
            cleanup();
            resolve4(outcome);
          };
          const onAbort = () => {
            finish("cancelled");
          };
          const timer = setTimeout(() => {
            this.ctx.logger.warn(`[dsh-imbot] Approval ${id} timed out (${req.toolName})`);
            void this.sender.sendNotice({
              platform: binding.platform,
              chatId: binding.chatId,
              text: `\u23F1\uFE0F \u5BA1\u6279 #${id}\uFF08\u5DE5\u5177 \`${req.toolName}\`\uFF09\u5DF2\u8D85\u65F6\uFF0C\u5DF2\u81EA\u52A8\u62D2\u7EDD\u3002`,
              meta
            }).catch(() => {
            });
            finish("rejected");
          }, timeoutMs);
          this.pending.set(id, { summary, resolve: finish, timer, meta });
          req.signal?.addEventListener("abort", onAbort, { once: true });
          void this.sender.sendApprovalPrompt({
            platform: binding.platform,
            chatId: binding.chatId,
            approval: summary,
            meta
          }).catch((err) => {
            this.ctx.logger.error(`[dsh-imbot] Failed to deliver approval prompt ${id}:`, err);
            finish("unavailable");
          });
        });
      }
    );
  }
  /** Resolve a pending approval by ID (or the latest pending approval for a chat when ID is omitted). */
  decide(approvalId, decision, scope) {
    let target;
    if (approvalId) {
      target = this.pending.get(approvalId.trim());
      if (target && scope && (target.summary.platform !== scope.platform || target.summary.chatId !== scope.chatId)) {
        return { ok: false, message: `\u5BA1\u6279 #${approvalId} \u4E0D\u5C5E\u4E8E\u5F53\u524D\u4F1A\u8BDD\u3002` };
      }
    } else if (scope) {
      const matches = [...this.pending.values()].filter((e) => e.summary.platform === scope.platform && e.summary.chatId === scope.chatId).sort((a, b) => b.summary.createdAt - a.summary.createdAt);
      target = matches[0];
    }
    if (!target) {
      return {
        ok: false,
        message: approvalId ? `\u672A\u627E\u5230\u5F85\u5904\u7406\u7684\u5BA1\u6279 #${approvalId}\uFF08\u53EF\u80FD\u5DF2\u5904\u7406\u6216\u5DF2\u8D85\u65F6\uFF09\u3002` : "\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u5F85\u5904\u7406\u7684\u5DE5\u5177\u5BA1\u6279\u8BF7\u6C42\u3002"
      };
    }
    const summary = target.summary;
    const outcome = decision === "approved" ? "allowed-once" : "rejected";
    target.resolve(outcome);
    return {
      ok: true,
      entry: summary,
      message: decision === "approved" ? `\u2705 \u5DF2\u6279\u51C6\u5DE5\u5177\u8C03\u7528 \`${summary.toolName}\`\uFF08#${summary.id}\uFF09\u3002` : `\u274C \u5DF2\u62D2\u7EDD\u5DE5\u5177\u8C03\u7528 \`${summary.toolName}\`\uFF08#${summary.id}\uFF09\u3002`
    };
  }
  /** Handle interactive button callback from an IM adapter. */
  async handleCallback(event) {
    const res = this.decide(event.approvalId, event.decision, {
      platform: event.platform,
      chatId: event.chatId
    });
    return res.message;
  }
  listPending() {
    return [...this.pending.values()].map((e) => ({ ...e.summary })).sort((a, b) => b.createdAt - a.createdAt);
  }
  dispose() {
    for (const entry of this.pending.values()) {
      clearTimeout(entry.timer);
      entry.resolve("cancelled");
    }
    this.pending.clear();
  }
};

// src/core/commands.ts
var HELP_TEXT = [
  "\u{1F916} **DeepSeek Harness IM Bot \u6307\u4EE4\u5217\u8868**",
  "\u2022 `/help` \u2014 \u67E5\u770B\u5E2E\u52A9",
  "\u2022 `/new` \u6216 `/reset` \u2014 \u5F00\u542F\u5168\u65B0\u4F1A\u8BDD\uFF08\u6E05\u7A7A\u5F53\u524D\u4E0A\u4E0B\u6587\uFF09",
  "\u2022 `/stop` \u2014 \u4E2D\u6B62\u5F53\u524D\u6B63\u5728\u8FD0\u884C\u7684\u4EFB\u52A1",
  "\u2022 `/status` \u2014 \u67E5\u770B\u5F53\u524D\u4F1A\u8BDD\u3001\u5DE5\u4F5C\u533A\u3001\u6A21\u578B\u4E0E\u5F85\u5BA1\u6279\u72B6\u6001",
  "\u2022 `/workspace` \u2014 \u5217\u51FA\u53EF\u7528\u5DE5\u4F5C\u533A\uFF1B`/workspace <\u5E8F\u53F7\u6216\u8DEF\u5F84>` \u5207\u6362\u5DE5\u4F5C\u533A",
  "\u2022 `/model` \u2014 \u67E5\u770B\u5F53\u524D\u6A21\u578B\uFF1B`/model <provider/model>` \u5207\u6362\u6A21\u578B",
  "\u2022 `/preset` \u2014 \u5217\u51FA\u9884\u8BBE\uFF1B`/preset <\u9884\u8BBE\u540D>` \u5207\u6362 Agent \u9884\u8BBE",
  "\u2022 `/send <image|voice|file> <\u8DEF\u5F84\u6216URL>` \u2014 \u53D1\u9001\u56FE\u7247\u3001\u8BED\u97F3\u6216\u6587\u4EF6\u5230\u5F53\u524D\u804A\u5929",
  "\u2022 `/approve [\u5BA1\u6279ID]` \u2014 \u6279\u51C6\u5F85\u786E\u8BA4\u7684\u5DE5\u5177\u8C03\u7528",
  "\u2022 `/reject [\u5BA1\u6279ID]` \u2014 \u62D2\u7EDD\u5F85\u786E\u8BA4\u7684\u5DE5\u5177\u8C03\u7528"
].join("\n");
async function tryHandleSlashCommand(msg, ctx, store, approvals, host) {
  const raw = msg.text.trim();
  if (!raw.startsWith("/")) {
    return { handled: false };
  }
  const spaceIdx = raw.search(/\s/);
  const head = (spaceIdx === -1 ? raw : raw.slice(0, spaceIdx)).toLowerCase();
  const cmd = head.split("@")[0];
  const arg = spaceIdx === -1 ? "" : raw.slice(spaceIdx + 1).trim();
  switch (cmd) {
    case "/help":
    case "/start":
      return { handled: true, reply: HELP_TEXT };
    case "/new":
    case "/reset":
      return { handled: true, reply: await host.resetChatSession(msg) };
    case "/stop":
    case "/cancel":
      return { handled: true, reply: await host.stopChatAgent(msg) };
    case "/status":
      return { handled: true, reply: await host.getChatStatus(msg) };
    case "/workspace":
    case "/ws": {
      if (!arg) {
        const wsSvc = getWorkspaceService(ctx);
        const list = wsSvc?.list() ?? [];
        const binding = store.getBinding(msg.platform, msg.chatId);
        const lines = ["\u{1F4C1} **\u5DE5\u4F5C\u533A\u5217\u8868**"];
        if (binding?.workspacePath) {
          lines.push(`\u5F53\u524D\u7ED1\u5B9A\uFF1A\`${binding.workspacePath}\``);
        }
        if (list.length === 0) {
          lines.push("\u6682\u65E0\u5DF2\u6CE8\u518C\u5DE5\u4F5C\u533A\uFF0C\u53EF\u76F4\u63A5\u53D1\u9001 `/workspace /\u7EDD\u5BF9/\u8DEF\u5F84` \u7ED1\u5B9A\u76EE\u5F55\u3002");
        } else {
          list.forEach((ws, idx) => {
            const label = ws.title ? `${ws.title} (${ws.path})` : ws.path;
            lines.push(`${idx + 1}. \`${label}\``);
          });
          lines.push("\u53D1\u9001 `/workspace <\u5E8F\u53F7\u6216\u8DEF\u5F84>` \u8FDB\u884C\u5207\u6362\u3002");
        }
        return { handled: true, reply: lines.join("\n") };
      }
      return { handled: true, reply: await host.switchWorkspace(msg, arg) };
    }
    case "/model": {
      if (!arg) {
        const binding = store.getBinding(msg.platform, msg.chatId);
        const defSvc = getOptionalService(ctx, "agentDefaultModel");
        const def = defSvc?.currentSelection();
        const curProvider = binding?.provider || def?.provider || "(DSH\u9ED8\u8BA4)";
        const curModel = binding?.model || def?.model || "(DSH\u9ED8\u8BA4)";
        return {
          handled: true,
          reply: `\u{1F9E0} \u5F53\u524D\u6A21\u578B\uFF1A\`${curProvider}/${curModel}\`
\u53D1\u9001 \`/model <provider/model>\` \u6216 \`/model <model>\` \u5207\u6362\uFF08\u4E0B\u6B21\u65B0\u4F1A\u8BDD\u6216\u7ACB\u5373\u751F\u6548\uFF09\u3002`
        };
      }
      return { handled: true, reply: await host.switchModel(msg, arg) };
    }
    case "/preset": {
      if (!arg) {
        const presetSvc = getOptionalService(ctx, "agentPresets");
        const presets = await presetSvc?.list().catch(() => []) ?? [];
        const lines = ["\u{1F9E9} **Agent \u9884\u8BBE\u5217\u8868**"];
        if (presets.length === 0) {
          lines.push("\u5F53\u524D DSH \u672A\u914D\u7F6E\u9884\u8BBE\u5217\u8868\u3002");
        } else {
          for (const p of presets) {
            lines.push(`\u2022 \`${p.id}\`${p.name ? ` \u2014 ${p.name}` : ""}`);
          }
          lines.push("\u53D1\u9001 `/preset <\u9884\u8BBEID>` \u5207\u6362\u9884\u8BBE\u3002");
        }
        return { handled: true, reply: lines.join("\n") };
      }
      return { handled: true, reply: await host.switchPreset(msg, arg) };
    }
    case "/send": {
      const m = arg.match(/^(image|voice|audio|file|video)\s+(.+)$/i);
      if (!m) {
        return {
          handled: true,
          reply: "\u7528\u6CD5\uFF1A`/send <image|voice|audio|file> <\u672C\u5730\u7EDD\u5BF9\u8DEF\u5F84\u6216URL>`\n\u793A\u4F8B\uFF1A`/send image /tmp/chart.png`"
        };
      }
      const kind = m[1].toLowerCase();
      return { handled: true, reply: await host.sendLocalMedia(msg, kind, m[2].trim()) };
    }
    case "/approve":
    case "/allow":
    case "/yes": {
      const res = approvals.decide(arg || void 0, "approved", {
        platform: msg.platform,
        chatId: msg.chatId
      });
      return { handled: true, reply: res.message };
    }
    case "/reject":
    case "/deny":
    case "/no": {
      const res = approvals.decide(arg || void 0, "rejected", {
        platform: msg.platform,
        chatId: msg.chatId
      });
      return { handled: true, reply: res.message };
    }
    default:
      return { handled: false };
  }
}

// src/core/media.ts
import { createCipheriv as createCipheriv2, createDecipheriv as createDecipheriv2, createHash as createHash2, randomBytes as randomBytes3 } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname, join, resolve } from "node:path";
var MAX_MEDIA_BYTES = 25 * 1024 * 1024;
var EXT_TO_MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".bmp": "image/bmp",
  ".ogg": "audio/ogg",
  ".oga": "audio/ogg",
  ".opus": "audio/opus",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".amr": "audio/amr",
  ".silk": "audio/silk",
  ".slk": "audio/silk",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".pdf": "application/pdf",
  ".txt": "text/plain",
  ".md": "text/markdown",
  ".json": "application/json",
  ".zip": "application/zip",
  ".tar": "application/x-tar",
  ".gz": "application/gzip",
  ".csv": "text/csv",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation"
};
var MIME_TO_EXT = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/gif": ".gif",
  "image/webp": ".webp",
  "image/bmp": ".bmp",
  "audio/ogg": ".ogg",
  "audio/opus": ".ogg",
  "audio/mpeg": ".mp3",
  "audio/wav": ".wav",
  "audio/mp4": ".m4a",
  "audio/amr": ".amr",
  "audio/silk": ".silk",
  "video/mp4": ".mp4",
  "application/pdf": ".pdf",
  "text/plain": ".txt",
  "application/json": ".json",
  "application/zip": ".zip"
};
function detectMimeType(bytes, filename, fallback = "application/octet-stream") {
  if (bytes && bytes.length >= 12) {
    if (bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) return "image/png";
    if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "image/jpeg";
    if (bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56) return "image/gif";
    if (bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) {
      return "image/webp";
    }
    if (bytes[0] === 79 && bytes[1] === 103 && bytes[2] === 103 && bytes[3] === 83) return "audio/ogg";
    if (bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 65 && bytes[10] === 86 && bytes[11] === 69) {
      return "audio/wav";
    }
    if (bytes[0] === 73 && bytes[1] === 68 && bytes[2] === 51 || bytes[0] === 255 && (bytes[1] & 224) === 224) {
      return "audio/mpeg";
    }
    if (bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70) return "application/pdf";
    if (bytes[0] === 35 && bytes[1] === 33 && bytes[2] === 65 && bytes[3] === 77 && bytes[4] === 82) {
      return "audio/amr";
    }
    const headStr = Buffer.from(bytes.subarray(0, 10)).toString("ascii");
    if (headStr.includes("#!SILK")) return "audio/silk";
  }
  if (filename) {
    const ext = extname(filename).toLowerCase();
    if (ext && EXT_TO_MIME[ext]) return EXT_TO_MIME[ext];
  }
  return fallback;
}
function inferMediaKind(mimeType, filename) {
  const mime = (mimeType || detectMimeType(void 0, filename)).toLowerCase();
  if (mime.startsWith("image/")) return "image";
  if (mime === "audio/ogg" || mime === "audio/opus" || mime === "audio/amr" || mime === "audio/silk") return "voice";
  if (mime.startsWith("audio/")) return "audio";
  if (mime.startsWith("video/")) return "video";
  return "file";
}
function extensionForMime(mimeType, fallbackExt = ".bin") {
  if (!mimeType) return fallbackExt;
  const clean = mimeType.split(";")[0].trim().toLowerCase();
  return MIME_TO_EXT[clean] || fallbackExt;
}
function sanitizeFilename(raw, fallback = "attachment.bin") {
  const base = basename(raw || fallback).replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").trim();
  return base || fallback;
}
async function saveMediaFile(params) {
  const mimeType = params.mimeType || detectMimeType(params.bytes, params.filename);
  const defaultExt = extensionForMime(
    mimeType,
    params.kind === "image" ? ".jpg" : params.kind === "voice" ? ".ogg" : ".bin"
  );
  const rawName = params.filename ? sanitizeFilename(params.filename) : `${params.kind}_${Date.now()}${defaultExt}`;
  const finalName = extname(rawName) ? rawName : `${rawName}${defaultExt}`;
  const dir = join(params.dataDir, "media", params.platform);
  await mkdir(dir, { recursive: true });
  const uniqueName = `${Date.now()}_${randomBytes3(3).toString("hex")}_${finalName}`;
  const localPath = join(dir, uniqueName);
  await writeFile(localPath, params.bytes);
  return {
    localPath,
    filename: finalName,
    mimeType,
    size: params.bytes.byteLength
  };
}
async function downloadMediaToFile(params) {
  const maxBytes = params.maxBytes ?? MAX_MEDIA_BYTES;
  const res = await fetch(params.url, {
    headers: params.headers,
    signal: params.signal
  });
  if (!res.ok) {
    throw new Error(`Media download failed (${res.status}) from ${params.url}`);
  }
  const declaredLen = Number(res.headers.get("content-length") || "0");
  if (declaredLen > maxBytes) {
    throw new Error(`Media exceeds max size limit (${declaredLen} > ${maxBytes} bytes)`);
  }
  const arrayBuf = await res.arrayBuffer();
  const bytes = new Uint8Array(arrayBuf);
  if (bytes.byteLength > maxBytes) {
    throw new Error(`Media exceeds max size limit (${bytes.byteLength} > ${maxBytes} bytes)`);
  }
  const headerMime = res.headers.get("content-type")?.split(";")[0]?.trim();
  const mimeType = headerMime && headerMime !== "application/octet-stream" ? headerMime : detectMimeType(bytes, params.filename);
  const kind = params.kind ?? inferMediaKind(mimeType, params.filename);
  const saved = await saveMediaFile({
    dataDir: params.dataDir,
    platform: params.platform,
    bytes,
    filename: params.filename,
    mimeType,
    kind
  });
  return {
    kind,
    filename: saved.filename,
    mimeType: saved.mimeType,
    size: saved.size,
    localPath: saved.localPath,
    url: params.url,
    data: bytes
  };
}
async function resolveOutboundMedia(attachment, maxBytes = MAX_MEDIA_BYTES) {
  let bytes;
  let filename = attachment.filename;
  if (attachment.data && attachment.data.byteLength > 0) {
    bytes = attachment.data;
  } else if (attachment.localPath) {
    const abs = resolve(attachment.localPath);
    const buf = await readFile(abs);
    if (buf.byteLength > maxBytes) {
      throw new Error(`Outbound media too large (${buf.byteLength} > ${maxBytes} bytes): ${abs}`);
    }
    bytes = new Uint8Array(buf);
    if (!filename) filename = basename(abs);
  } else if (attachment.url) {
    const res = await fetch(attachment.url);
    if (!res.ok) throw new Error(`Failed to fetch outbound media URL (${res.status}): ${attachment.url}`);
    const arr = await res.arrayBuffer();
    if (arr.byteLength > maxBytes) {
      throw new Error(`Outbound media too large (${arr.byteLength} > ${maxBytes} bytes)`);
    }
    bytes = new Uint8Array(arr);
    if (!filename) {
      try {
        filename = basename(new URL(attachment.url).pathname) || void 0;
      } catch {
      }
    }
  } else {
    throw new Error("Outbound media attachment requires data, localPath, or url");
  }
  const mimeType = attachment.mimeType || detectMimeType(bytes, filename);
  const kind = attachment.kind || inferMediaKind(mimeType, filename);
  const ext = extensionForMime(mimeType, kind === "image" ? ".png" : kind === "voice" ? ".ogg" : ".bin");
  const finalName = sanitizeFilename(filename || `${kind}_${Date.now()}${ext}`);
  return {
    bytes,
    filename: extname(finalName) ? finalName : `${finalName}${ext}`,
    mimeType,
    kind,
    localPath: attachment.localPath
  };
}
function parseAes128Key(keyInput) {
  if (Buffer.isBuffer(keyInput)) {
    if (keyInput.length === 16) return keyInput;
    throw new Error(`AES-128 key must be 16 bytes (got ${keyInput.length})`);
  }
  const trimmed = keyInput.trim();
  if (/^[0-9a-fA-F]{32}$/.test(trimmed)) {
    return Buffer.from(trimmed, "hex");
  }
  const b64 = Buffer.from(trimmed, "base64");
  if (b64.length === 16) return b64;
  if (b64.length === 32 && /^[0-9a-fA-F]{32}$/.test(b64.toString("ascii"))) {
    return Buffer.from(b64.toString("ascii"), "hex");
  }
  throw new Error(`Unsupported AES-128 key encoding (decoded ${b64.length} bytes)`);
}
function aes128EcbEncrypt(plaintext, key) {
  const cipher = createCipheriv2("aes-128-ecb", key, null);
  cipher.setAutoPadding(true);
  return Buffer.concat([cipher.update(plaintext), cipher.final()]);
}
function aes128EcbDecrypt(ciphertext, key) {
  const decipher = createDecipheriv2("aes-128-ecb", key, null);
  decipher.setAutoPadding(true);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}
function md5Hex(bytes) {
  return createHash2("md5").update(bytes).digest("hex");
}
function extractOutboundMediaDirectives(text) {
  const attachments = [];
  const seenPaths = /* @__PURE__ */ new Set();
  const directiveRe = /\[IM_(IMAGE|VOICE|AUDIO|FILE|VIDEO):([^\]]+)\]/gi;
  let cleanText = text.replace(directiveRe, (_match, rawKind, rawTarget) => {
    const kind = rawKind.toLowerCase();
    const target = rawTarget.trim().replace(/^["']|["']$/g, "");
    if (!target) return "";
    if (/^https?:\/\//i.test(target)) {
      if (!seenPaths.has(target)) {
        seenPaths.add(target);
        attachments.push({ kind, url: target });
      }
      return "";
    }
    const abs = resolve(target);
    if (existsSync(abs) && !seenPaths.has(abs)) {
      seenPaths.add(abs);
      attachments.push({
        kind,
        localPath: abs,
        filename: basename(abs),
        mimeType: detectMimeType(void 0, abs)
      });
      return "";
    }
    return "";
  });
  const mdImageRe = /!\[([^\]]*)\]\(([^)\s]+)\)/g;
  cleanText = cleanText.replace(mdImageRe, (full, alt, rawPath) => {
    if (/^https?:\/\//i.test(rawPath)) return full;
    const normalized = rawPath.startsWith("file:///") ? decodeURIComponent(rawPath.replace(/^file:\/\/\//, "").replace(/^([A-Za-z]:)/, "$1")) : rawPath;
    const abs = resolve(normalized);
    if (!existsSync(abs)) return full;
    if (!seenPaths.has(abs)) {
      seenPaths.add(abs);
      attachments.push({
        kind: "image",
        localPath: abs,
        filename: basename(abs),
        mimeType: detectMimeType(void 0, abs),
        caption: alt || void 0
      });
    }
    return "";
  });
  return {
    cleanText: cleanText.replace(/\n{3,}/g, "\n\n").trim(),
    attachments
  };
}

// src/core/bridge.ts
var DshImBridge = class {
  constructor(ctx, store, port) {
    this.ctx = ctx;
    this.store = store;
    this.port = port;
    this.approvals = new ApprovalBridge(ctx, store, {
      sendApprovalPrompt: async ({ platform, chatId, approval, meta }) => {
        await this.deliverApprovalPrompt(platform, chatId, approval, meta);
      },
      sendNotice: async ({ platform, chatId, text, meta }) => {
        await this.port.sendMessage(platform, { chatId, text, format: "markdown", meta });
      }
    });
  }
  approvals;
  ownedHandles = /* @__PURE__ */ new Map();
  agentListenerDisposers = /* @__PURE__ */ new Map();
  activeDeliveries = /* @__PURE__ */ new Map();
  lastMetaByChat = /* @__PURE__ */ new Map();
  lastHandledSeqBySession = /* @__PURE__ */ new Map();
  lastStreamRevision = /* @__PURE__ */ new Map();
  seenMessageIds = /* @__PURE__ */ new Map();
  disposers = [];
  logs = [];
  recordLog(level, scope, message) {
    this.logs.push({ time: Date.now(), level, scope, message });
    if (this.logs.length > 120) {
      this.logs.splice(0, this.logs.length - 120);
    }
    if (level === "error") this.ctx.logger.error(`[dsh-imbot:${scope}] ${message}`);
    else if (level === "warn") this.ctx.logger.warn(`[dsh-imbot:${scope}] ${message}`);
    else this.ctx.logger.info(`[dsh-imbot:${scope}] ${message}`);
  }
  getLogs() {
    return [...this.logs].reverse();
  }
  install() {
    this.disposers.push(this.approvals.install());
    this.disposers.push(
      this.ctx.on("session/event", (session, event) => {
        this.onSessionEvent(session, event);
      })
    );
    this.disposers.push(
      this.ctx.on("agent/assistant-stream", (payload) => {
        this.onAssistantStreamFrame(void 0, payload?.frame);
      })
    );
    this.disposers.push(
      this.ctx.on("agent/error", (payload) => {
        const sid = payload?.agent?.id ?? payload?.agent?.session?.id;
        if (sid) this.onAgentError(sid, payload?.error);
      })
    );
    this.disposers.push(
      this.ctx.on("agent/created", (payload) => {
        const agent = payload?.agent;
        if (agent && this.store.findBindingBySessionId(agent.id)) {
          this.attachAgentListeners(agent);
        }
      })
    );
    this.disposers.push(
      this.ctx.on("agent/disposed", (payload) => {
        const sid = payload?.agent?.id;
        if (sid) this.detachAgentListeners(sid);
      })
    );
    const attachExistingBoundAgents = () => {
      const agents = this.getAgents();
      if (!agents || typeof agents.list !== "function") return;
      for (const agent of agents.list()) {
        if (this.store.findBindingBySessionId(agent.id)) {
          this.attachAgentListeners(agent);
        }
      }
    };
    attachExistingBoundAgents();
    if (typeof this.ctx.inject === "function") {
      const injectDisposer = this.ctx.inject(["agents"], () => {
        attachExistingBoundAgents();
      });
      if (typeof injectDisposer === "function") {
        this.disposers.push(injectDisposer);
      }
    }
  }
  attachAgentListeners(agent) {
    if (this.agentListenerDisposers.has(agent.id)) return;
    const agentCtx = agent.ctx;
    if (!agentCtx || typeof agentCtx.on !== "function" || agentCtx === this.ctx) return;
    const list = [];
    try {
      list.push(
        agentCtx.on("session/event", (session, event) => {
          this.onSessionEvent(session, event);
        })
      );
      list.push(
        agentCtx.on("agent/assistant-stream", (payload) => {
          this.onAssistantStreamFrame(agent.id, payload?.frame);
        })
      );
      list.push(
        agentCtx.on("agent/error", (payload) => {
          this.onAgentError(agent.id, payload?.error);
        })
      );
    } catch {
    }
    this.agentListenerDisposers.set(agent.id, list);
  }
  detachAgentListeners(sessionId) {
    const list = this.agentListenerDisposers.get(sessionId);
    if (!list) return;
    this.agentListenerDisposers.delete(sessionId);
    for (const d of list) {
      try {
        d();
      } catch {
      }
    }
  }
  async dispose() {
    this.approvals.dispose();
    for (const d of this.disposers.splice(0)) {
      try {
        d();
      } catch {
      }
    }
    for (const sid of [...this.agentListenerDisposers.keys()]) {
      this.detachAgentListeners(sid);
    }
    for (const delivery of this.activeDeliveries.values()) {
      if (delivery.flushTimer) clearTimeout(delivery.flushTimer);
    }
    this.activeDeliveries.clear();
    this.lastHandledSeqBySession.clear();
    this.lastStreamRevision.clear();
    const handles = [...this.ownedHandles.values()];
    this.ownedHandles.clear();
    await Promise.allSettled(handles.map((h) => h.dispose()));
  }
  /** Deduplicate redelivered IM webhook/socket events using a bounded sliding window. */
  isDuplicate(msg) {
    if (!msg.messageId) return false;
    const key = `${msg.platform}:${msg.messageId}`;
    const now = Date.now();
    if (this.seenMessageIds.has(key)) return true;
    this.seenMessageIds.set(key, now);
    if (this.seenMessageIds.size > 4e3) {
      const cutoff = now - 10 * 6e4;
      for (const [k, ts] of this.seenMessageIds) {
        if (ts < cutoff) this.seenMessageIds.delete(k);
      }
    }
    return false;
  }
  async handleInboundMessage(msg) {
    if (this.isDuplicate(msg)) return;
    const text = msg.text.trim();
    const hasAttachments = Array.isArray(msg.attachments) && msg.attachments.length > 0;
    if (!text && !hasAttachments) return;
    const channelCfg = this.store.getChannelConfig(msg.platform);
    if (!channelCfg.enabled) return;
    const access = evaluateAccess(msg, channelCfg);
    if (!access.allowed) {
      this.recordLog("warn", msg.platform, `\u5DF2\u62E6\u622A\u6D88\u606F chat=${msg.chatId} sender=${msg.senderId}: ${access.reason}`);
      return;
    }
    this.recordLog(
      "info",
      msg.platform,
      `\u6536\u5230\u6D88\u606F chat=${msg.chatId} sender=${msg.senderId} len=${text.length} attachments=${msg.attachments?.length ?? 0}`
    );
    this.approvals.rememberChatMeta(msg.platform, msg.chatId, msg.meta);
    if (msg.meta) {
      this.lastMetaByChat.set(`${msg.platform}:${msg.chatId}`, msg.meta);
    }
    const cmdResult = await tryHandleSlashCommand(msg, this.ctx, this.store, this.approvals, this);
    if (cmdResult.handled) {
      if (cmdResult.reply) {
        await this.sendChunked(msg.platform, msg.chatId, cmdResult.reply, msg.messageId, msg.meta);
      }
      return;
    }
    try {
      void this.port.sendTyping?.(msg.platform, msg.chatId, msg.meta).catch(() => {
      });
      const { agent, binding } = await this.ensureAgentForChat(msg, channelCfg);
      this.attachAgentListeners(agent);
      const delivery = this.createDelivery(msg, channelCfg);
      this.activeDeliveries.set(binding.sessionId, delivery);
      const userMessage = await this.buildUserMessage(msg);
      this.recordLog("info", msg.platform, `\u6D3E\u53D1\u81F3 DSH session=${binding.sessionId} status=${agent.status}`);
      if (agent.status === "running") {
        agent.steer(userMessage);
      } else {
        agent.followup(userMessage);
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      this.recordLog("error", msg.platform, `\u6D3E\u53D1 DSH \u4F1A\u8BDD\u5931\u8D25: ${errMsg}`);
      await this.sendChunked(
        msg.platform,
        msg.chatId,
        `\u26A0\uFE0F DeepSeek Harness \u5904\u7406\u5931\u8D25\uFF1A${errMsg}`,
        msg.messageId,
        msg.meta
      ).catch((sendErr) => {
        this.recordLog("error", msg.platform, `\u9519\u8BEF\u63D0\u793A\u56DE\u4F20\u5931\u8D25: ${String(sendErr)}`);
      });
    }
  }
  async handleApprovalCallback(event) {
    const channelCfg = this.store.getChannelConfig(event.platform);
    if (channelCfg.dmPolicy === "allowlist" && channelCfg.allowUsers.length > 0) {
      if (!channelCfg.allowUsers.includes(event.senderId)) {
        return "\u26D4 \u4F60\u6CA1\u6709\u6743\u9650\u6267\u884C\u6B64\u5BA1\u6279\u64CD\u4F5C\u3002";
      }
    }
    const text = await this.approvals.handleCallback(event);
    await this.port.sendMessage(event.platform, {
      chatId: event.chatId,
      text,
      format: "markdown",
      meta: event.meta
    }).catch(() => {
    });
    return text;
  }
  async deliverApprovalPrompt(platform, chatId, approval, meta) {
    const reasonLine = approval.reason ? `
\u8BF4\u660E\uFF1A${approval.reason}` : "";
    const text = [
      `\u{1F510} **\u5DE5\u5177\u6267\u884C\u5BA1\u6279\u8BF7\u6C42** (#${approval.id})`,
      `\u5DE5\u5177\uFF1A\`${approval.toolName}\`${reasonLine}`,
      `\u8BF7\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\uFF0C\u6216\u56DE\u590D \`/approve ${approval.id}\` / \`/reject ${approval.id}\`\u3002`
    ].join("\n");
    await this.port.sendMessage(platform, {
      chatId,
      text,
      format: "markdown",
      meta,
      buttons: [
        { id: `imbot:approve:${approval.id}`, label: "\u2705 \u6279\u51C6\u6267\u884C", style: "primary" },
        { id: `imbot:reject:${approval.id}`, label: "\u274C \u62D2\u7EDD\u6267\u884C", style: "danger" }
      ]
    });
  }
  createDelivery(msg, cfg) {
    return {
      platform: msg.platform,
      chatId: msg.chatId,
      replyToMessageId: msg.messageId,
      meta: msg.meta,
      proactive: false,
      streaming: cfg.streaming,
      streamIntervalMs: Math.max(400, cfg.streamIntervalMs || 1200),
      showReasoning: cfg.showReasoning,
      showToolCalls: cfg.showToolCalls,
      textBuffer: "",
      stepReceivedDelta: false,
      reasoningBuffer: "",
      toolNotes: [],
      seenSeqs: /* @__PURE__ */ new Set(),
      lastFlushAt: 0,
      flushChain: Promise.resolve(),
      finished: false
    };
  }
  createProactiveDelivery(binding, cfg) {
    const cachedMeta = this.lastMetaByChat.get(binding.key);
    return {
      platform: binding.platform,
      chatId: binding.chatId,
      meta: cachedMeta ? { ...cachedMeta, proactive: true } : { proactive: true },
      proactive: true,
      streaming: cfg.streaming,
      streamIntervalMs: Math.max(400, cfg.streamIntervalMs || 1200),
      showReasoning: cfg.showReasoning,
      showToolCalls: cfg.showToolCalls,
      textBuffer: "",
      stepReceivedDelta: false,
      reasoningBuffer: "",
      toolNotes: [],
      seenSeqs: /* @__PURE__ */ new Set(),
      lastFlushAt: 0,
      flushChain: Promise.resolve(),
      finished: false
    };
  }
  /**
   * Return the active delivery for a session, or lazily create a proactive delivery
   * when a bound IM session produces output without an inbound IM message (e.g. cron / scheduled tasks / Web UI).
   */
  ensureDeliveryForSession(sessionId) {
    const existing = this.activeDeliveries.get(sessionId);
    if (existing) {
      return existing.finished ? void 0 : existing;
    }
    const binding = this.store.findBindingBySessionId(sessionId);
    if (!binding) return void 0;
    const channelCfg = this.store.getChannelConfig(binding.platform);
    if (!channelCfg?.enabled) return void 0;
    const delivery = this.createProactiveDelivery(binding, channelCfg);
    this.activeDeliveries.set(sessionId, delivery);
    this.recordLog(
      "info",
      binding.platform,
      `\u68C0\u6D4B\u5230\u4F1A\u8BDD\u4E3B\u52A8\u8F93\u51FA session=${sessionId}\uFF0C\u81EA\u52A8\u5EFA\u7ACB\u6295\u9012 chat=${binding.chatId}`
    );
    return delivery;
  }
  /** Handle DSH 0.2.2+ live streaming deltas emitted on `agent/assistant-stream`. */
  onAssistantStreamFrame(scopedSessionId, frame) {
    if (!frame || frame.type !== "chunk" || !frame.chunk) return;
    let sessionId = scopedSessionId;
    if (!sessionId && typeof frame.attemptId === "string") {
      const colon = frame.attemptId.lastIndexOf(":");
      sessionId = colon > 0 ? frame.attemptId.slice(0, colon) : frame.attemptId;
    }
    if (!sessionId) return;
    const chunk = frame.chunk;
    if (chunk.type !== "text-delta" && chunk.type !== "reasoning-delta" || typeof chunk.text !== "string") {
      return;
    }
    if (typeof frame.attemptId === "string" && typeof frame.revision === "number") {
      const prevRev = this.lastStreamRevision.get(frame.attemptId);
      if (prevRev !== void 0 && frame.revision <= prevRev) return;
      this.lastStreamRevision.set(frame.attemptId, frame.revision);
      if (this.lastStreamRevision.size > 500) {
        const oldestKey = this.lastStreamRevision.keys().next().value;
        if (oldestKey !== void 0) this.lastStreamRevision.delete(oldestKey);
      }
    }
    const delivery = this.ensureDeliveryForSession(sessionId);
    if (!delivery || delivery.finished) return;
    if (chunk.type === "text-delta") {
      delivery.stepReceivedDelta = true;
      delivery.textBuffer += chunk.text;
      this.scheduleStreamFlush(delivery);
    } else if (chunk.type === "reasoning-delta") {
      delivery.reasoningBuffer += chunk.text;
      if (delivery.showReasoning) {
        this.scheduleStreamFlush(delivery);
      }
    }
  }
  onAgentError(sessionId, error) {
    const delivery = this.activeDeliveries.get(sessionId);
    if (!delivery || delivery.finished) return;
    const msg = error instanceof Error ? error.message : String(error ?? "\u672A\u77E5\u9519\u8BEF");
    this.recordLog("error", delivery.platform, `DSH agent/error (${sessionId}): ${msg}`);
    delivery.finished = true;
    if (delivery.flushTimer) {
      clearTimeout(delivery.flushTimer);
      delivery.flushTimer = void 0;
    }
    this.activeDeliveries.delete(sessionId);
    delivery.flushChain = delivery.flushChain.then(() => this.finalizeDelivery(delivery, `\u26A0\uFE0F DeepSeek Harness \u6267\u884C\u5F02\u5E38\uFF1A${msg}`)).catch((err) => {
      this.recordLog("error", delivery.platform, `\u53D1\u9001\u5F02\u5E38\u63D0\u793A\u5931\u8D25: ${String(err)}`);
    });
  }
  onSessionEvent(session, event) {
    const hasActive = this.activeDeliveries.has(session.id);
    if (!hasActive && !this.store.findBindingBySessionId(session.id)) {
      return;
    }
    if (typeof event.seq === "number") {
      const prevSeq = this.lastHandledSeqBySession.get(session.id);
      if (prevSeq !== void 0 && event.seq <= prevSeq) return;
      this.lastHandledSeqBySession.set(session.id, event.seq);
    }
    const delivery = event.type === "turn/end" ? this.activeDeliveries.get(session.id) : event.type === "step/start" || event.type === "assistant/chunk" || event.type === "tool/call" || event.type === "assistant/message" ? this.ensureDeliveryForSession(session.id) : this.activeDeliveries.get(session.id);
    if (!delivery || delivery.finished) return;
    const data = event.data ?? event;
    switch (event.type) {
      case "step/start": {
        delivery.stepReceivedDelta = false;
        if (delivery.textBuffer.length > 0 && !delivery.textBuffer.endsWith("\n\n")) {
          delivery.textBuffer += "\n\n";
        }
        break;
      }
      case "assistant/chunk": {
        const chunk = data.chunk;
        if (!chunk) return;
        if (chunk.type === "text-delta" && typeof chunk.text === "string") {
          delivery.stepReceivedDelta = true;
          delivery.textBuffer += chunk.text;
          this.scheduleStreamFlush(delivery);
        } else if (chunk.type === "reasoning-delta" && typeof chunk.text === "string") {
          delivery.reasoningBuffer += chunk.text;
          if (delivery.showReasoning) {
            this.scheduleStreamFlush(delivery);
          }
        }
        break;
      }
      case "tool/call": {
        if (delivery.showToolCalls && data.name) {
          delivery.toolNotes.push(data.name);
          this.scheduleStreamFlush(delivery);
        }
        break;
      }
      case "assistant/message": {
        const blocks = data.message?.content ?? [];
        if (delivery.showToolCalls) {
          let added = false;
          for (const b of blocks) {
            if (b.type === "tool-call" && typeof b.name === "string") {
              delivery.toolNotes.push(b.name);
              added = true;
            }
          }
          if (added) {
            this.scheduleStreamFlush(delivery);
          }
        }
        if (!delivery.stepReceivedDelta) {
          const texts = blocks.filter((b) => b.type === "text" && typeof b.text === "string").map((b) => b.text).filter(Boolean);
          if (texts.length > 0) {
            if (delivery.textBuffer.length > 0 && !delivery.textBuffer.endsWith("\n\n")) {
              delivery.textBuffer += "\n\n";
            }
            delivery.textBuffer += texts.join("\n");
          }
        }
        break;
      }
      case "turn/end": {
        delivery.finished = true;
        if (delivery.flushTimer) {
          clearTimeout(delivery.flushTimer);
          delivery.flushTimer = void 0;
        }
        this.activeDeliveries.delete(session.id);
        const reason = data.reason;
        let suffix = "";
        if (reason?.kind === "error") {
          const code = reason.error?.code ? ` [${reason.error.code}]` : "";
          suffix = `

\u26A0\uFE0F \u6A21\u578B\u8C03\u7528\u5931\u8D25${code}\uFF1A${reason.error?.message || "\u672A\u77E5\u9519\u8BEF"}`;
        } else if (reason?.kind === "aborted") {
          suffix = "\n\n\u23F9\uFE0F \u4EFB\u52A1\u5DF2\u4E2D\u6B62\u3002";
        } else if (reason?.kind === "max-tokens") {
          suffix = "\n\n\u26A0\uFE0F \u5DF2\u8FBE\u5230\u6700\u5927\u8F93\u51FA\u957F\u5EA6\u9650\u5236\u3002";
        } else if (reason?.kind === "blocked") {
          suffix = "\n\n\u26A0\uFE0F \u8BF7\u6C42\u88AB\u62E6\u622A\u6216\u62D2\u7EDD\u3002";
        }
        const finalText = this.renderDeliveryContent(delivery, true) + suffix;
        if (delivery.proactive && !finalText.trim() && !delivery.handle && reason?.kind === "completed") {
          this.recordLog("info", delivery.platform, `\u4E3B\u52A8\u56DE\u5408\u65E0\u8F93\u51FA\u5185\u5BB9\uFF0C\u8DF3\u8FC7\u63A8\u9001 session=${session.id}`);
          break;
        }
        const output = finalText.trim() || (reason?.kind === "completed" ? "\u2705 \u5DF2\u5B8C\u6210\u3002" : suffix.trim() || "\u2705 \u5DF2\u7ED3\u675F\u3002");
        this.recordLog(
          "info",
          delivery.platform,
          `\u56DE\u5408\u7ED3\u675F session=${session.id} reason=${reason?.kind ?? "unknown"} replyLen=${output.length}`
        );
        delivery.flushChain = delivery.flushChain.then(async () => {
          await this.finalizeDelivery(delivery, output);
          this.recordLog("info", delivery.platform, `\u56DE\u590D\u5DF2\u9001\u8FBE chat=${delivery.chatId} len=${output.length}`);
        }).catch((err) => {
          this.recordLog("error", delivery.platform, `\u56DE\u4F20\u6700\u7EC8\u6D88\u606F\u5931\u8D25: ${err instanceof Error ? err.message : String(err)}`);
        });
        break;
      }
    }
  }
  formatToolProgress(toolNames) {
    const counts = /* @__PURE__ */ new Map();
    for (const name2 of toolNames) {
      counts.set(name2, (counts.get(name2) ?? 0) + 1);
    }
    const items = [...counts.entries()].map(([name2, n]) => n > 1 ? `\`${name2}\` \xD7${n}` : `\`${name2}\``);
    return `\u23F3 \u6B63\u5728\u6267\u884C\u5DE5\u5177\uFF1A${items.join("\u3001")}`;
  }
  renderDeliveryContent(delivery, isFinal) {
    if (isFinal) {
      return delivery.textBuffer.trim();
    }
    const parts = [];
    if (delivery.showReasoning && delivery.reasoningBuffer.trim()) {
      const r = delivery.reasoningBuffer.trim();
      const preview = r.length > 500 ? "\u2026" + r.slice(-500) : r;
      parts.push(`> \u{1F4AD} \u601D\u8003\u4E2D\uFF1A
> ${preview.replaceAll("\n", "\n> ")}`);
    }
    if (delivery.showToolCalls && delivery.toolNotes.length > 0) {
      parts.push(this.formatToolProgress(delivery.toolNotes));
    }
    if (delivery.textBuffer.trim()) {
      parts.push(delivery.textBuffer.trim());
    } else if (parts.length === 0) {
      parts.push("\u23F3 \u6B63\u5728\u601D\u8003\u5904\u7406\u4E2D\u2026");
    }
    return parts.join("\n\n");
  }
  scheduleStreamFlush(delivery) {
    if (!delivery.streaming || !this.port.editMessage) return;
    const elapsed = Date.now() - delivery.lastFlushAt;
    if (elapsed >= delivery.streamIntervalMs) {
      if (delivery.flushTimer) {
        clearTimeout(delivery.flushTimer);
        delivery.flushTimer = void 0;
      }
      this.enqueueStreamFlush(delivery);
      return;
    }
    if (!delivery.flushTimer) {
      delivery.flushTimer = setTimeout(() => {
        delivery.flushTimer = void 0;
        if (!delivery.finished) {
          this.enqueueStreamFlush(delivery);
        }
      }, delivery.streamIntervalMs - elapsed);
    }
  }
  enqueueStreamFlush(delivery) {
    delivery.lastFlushAt = Date.now();
    const preview = this.renderDeliveryContent(delivery, false);
    const maxLen = Math.min(this.store.getConfig().global.maxChunkChars, 3500);
    const clipped = preview.length > maxLen ? preview.slice(0, maxLen - 20) + "\n\u2026(\u751F\u6210\u4E2D)" : preview;
    delivery.flushChain = delivery.flushChain.then(async () => {
      if (delivery.finished) return;
      try {
        if (!delivery.handle) {
          delivery.handle = await this.port.sendMessage(delivery.platform, {
            chatId: delivery.chatId,
            text: clipped,
            replyToMessageId: delivery.replyToMessageId,
            format: "markdown",
            meta: { ...delivery.meta, streaming: true, streamFinish: false }
          });
        } else if (this.port.editMessage) {
          await this.port.editMessage(delivery.platform, delivery.handle, {
            chatId: delivery.chatId,
            text: clipped,
            replyToMessageId: delivery.replyToMessageId,
            format: "markdown",
            meta: { ...delivery.meta, ...delivery.handle.meta, streaming: true, streamFinish: false }
          });
        }
      } catch (err) {
        this.ctx.logger.debug?.(`[dsh-imbot] Stream update ignored on ${delivery.platform}:`, err);
      }
    });
  }
  async finalizeDelivery(delivery, finalText) {
    const { cleanText, attachments } = extractOutboundMediaDirectives(finalText);
    const maxChars = this.store.getConfig().global.maxChunkChars;
    const textToSend = cleanText || (attachments.length > 0 ? "" : finalText);
    const chunks = textToSend ? splitMessageChunks(textToSend, maxChars) : [];
    try {
      if (delivery.handle && this.port.editMessage) {
        await this.port.editMessage(delivery.platform, delivery.handle, {
          chatId: delivery.chatId,
          text: chunks[0] || (attachments.length > 0 ? `\u{1F4CE} \u5DF2\u53D1\u9001 ${attachments.length} \u4E2A\u9644\u4EF6` : "\u2705 \u5DF2\u5B8C\u6210\u3002"),
          replyToMessageId: delivery.replyToMessageId,
          format: "markdown",
          meta: { ...delivery.meta, ...delivery.handle.meta, streaming: false, streamFinish: true }
        });
        for (let i = 1; i < chunks.length; i++) {
          await this.port.sendMessage(delivery.platform, {
            chatId: delivery.chatId,
            text: chunks[i],
            format: "markdown",
            meta: { ...delivery.meta, streaming: false, streamFinish: true }
          });
        }
        if (attachments.length > 0) {
          await this.port.sendMessage(delivery.platform, {
            chatId: delivery.chatId,
            text: "",
            attachments,
            replyToMessageId: delivery.replyToMessageId,
            format: "markdown",
            meta: { ...delivery.meta, streaming: false, streamFinish: true }
          });
        }
        return;
      }
    } catch (err) {
      this.ctx.logger.warn(`[dsh-imbot] Failed final edit on ${delivery.platform}, falling back to send:`, err);
    }
    if (chunks.length > 0) {
      await this.sendChunked(delivery.platform, delivery.chatId, textToSend, delivery.replyToMessageId, {
        ...delivery.meta,
        streaming: false,
        streamFinish: true
      });
    }
    if (attachments.length > 0) {
      await this.port.sendMessage(delivery.platform, {
        chatId: delivery.chatId,
        text: "",
        attachments,
        replyToMessageId: delivery.replyToMessageId,
        format: "markdown",
        meta: { ...delivery.meta, streaming: false, streamFinish: true }
      });
    }
  }
  async sendChunked(platform, chatId, text, replyToMessageId, meta) {
    const maxChars = this.store.getConfig().global.maxChunkChars;
    const chunks = splitMessageChunks(text, maxChars);
    for (let i = 0; i < chunks.length; i++) {
      await this.port.sendMessage(platform, {
        chatId,
        text: chunks[i],
        replyToMessageId: i === 0 ? replyToMessageId : void 0,
        format: "markdown",
        meta
      });
    }
  }
  async buildUserMessage(msg) {
    const prefix = msg.chatType === "group" && msg.senderName ? `[${msg.senderName}]: ` : "";
    const content = [];
    const textLines = [];
    if (msg.text.trim()) {
      textLines.push(`${prefix}${msg.text.trim()}`);
    }
    const attachmentStore = this.getAttachments();
    const supportedRaster = /* @__PURE__ */ new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
    if (msg.attachments && msg.attachments.length > 0) {
      const summaryLines = [];
      for (const att of msg.attachments) {
        const mime = att.mimeType || detectMimeType(att.data, att.filename || att.localPath);
        const parts = [`[${att.kind.toUpperCase()}]`];
        if (att.filename) parts.push(`\u6587\u4EF6\u540D: ${att.filename}`);
        if (mime) parts.push(`\u7C7B\u578B: ${mime}`);
        if (att.size) parts.push(`\u5927\u5C0F: ${att.size}B`);
        if (att.durationSec) parts.push(`\u65F6\u957F: ${att.durationSec}s`);
        if (att.localPath) parts.push(`\u672C\u5730\u8DEF\u5F84: ${att.localPath}`);
        if (att.url && !att.localPath) parts.push(`URL: ${att.url}`);
        if (att.transcript) parts.push(`\u8BED\u97F3\u8F6C\u6587\u5B57: ${att.transcript}`);
        summaryLines.push(parts.join(" | "));
        if (att.kind === "image" && attachmentStore && supportedRaster.has(mime)) {
          try {
            const bytes = att.data ?? (att.localPath && existsSync2(att.localPath) ? new Uint8Array(await readFile2(att.localPath)) : void 0);
            if (bytes && bytes.byteLength > 0) {
              const ref = await attachmentStore.saveImage({
                data: bytes,
                mediaType: mime,
                name: att.filename
              });
              content.push({ type: "image", attachment: ref });
            }
          } catch (err) {
            this.ctx.logger.warn("[dsh-imbot] Failed to commit inbound image to ctx.attachments:", err);
          }
        }
      }
      if (!msg.text.trim()) {
        textLines.push(`${prefix}\u7528\u6237\u53D1\u9001\u4E86 ${msg.attachments.length} \u4E2A\u591A\u5A92\u4F53\u9644\u4EF6\uFF1A`);
      } else {
        textLines.push("\n\u9644\u5E26\u591A\u5A92\u4F53\u6587\u4EF6\uFF1A");
      }
      textLines.push(...summaryLines);
    }
    const finalPrompt = textLines.join("\n").trim() || "(\u7A7A\u6D88\u606F)";
    content.unshift({ type: "text", text: finalPrompt });
    return Object.freeze({
      id: `im-${randomUUID()}`,
      role: "user",
      content,
      source: {
        kind: "user"
      }
    });
  }
  getAgents() {
    return getOptionalService(this.ctx, "agents");
  }
  getWorkspace() {
    return getWorkspaceService(this.ctx);
  }
  getAgentPresets() {
    return getOptionalService(this.ctx, "agentPresets");
  }
  getDefaultModel() {
    return getOptionalService(this.ctx, "agentDefaultModel");
  }
  getAttachments() {
    return getOptionalService(this.ctx, "attachments");
  }
  resolveWorkspacePath(binding, channelCfg) {
    const candidates = [
      binding?.workspacePath,
      channelCfg?.defaultWorkspace,
      this.store.getConfig().global.defaultWorkspace,
      this.getWorkspace()?.list()?.[0]?.path,
      process.cwd()
    ];
    for (const c of candidates) {
      if (c && c.trim()) return resolve2(c.trim());
    }
    return process.cwd();
  }
  async composePresetSetup(presetId) {
    const presets = this.getAgentPresets();
    if (!presets) return {};
    try {
      const resolved = await presets.resolve(presetId || void 0);
      return {
        agentPreset: resolved.id,
        setup: async (agentCtx) => {
          await presets.mount(agentCtx, resolved.id);
        }
      };
    } catch (err) {
      this.ctx.logger.warn("[dsh-imbot] Failed to resolve agent preset, continuing with host composition:", err);
      return {};
    }
  }
  async ensureAgentForChat(msg, channelCfg) {
    const agents = this.getAgents();
    if (!agents) {
      throw new Error("DSH agents \u670D\u52A1\u4E0D\u53EF\u7528\uFF08ctx.agents \u672A\u6302\u8F7D\uFF09");
    }
    let binding = this.store.getBinding(msg.platform, msg.chatId);
    const cwd = this.resolveWorkspacePath(binding, channelCfg);
    const presetId = binding?.presetId || channelCfg.defaultPreset || this.store.getConfig().global.defaultPreset || void 0;
    const defaultSelection = this.getDefaultModel()?.currentSelection();
    const provider = binding?.provider || defaultSelection?.provider;
    const model = binding?.model || defaultSelection?.model;
    const agentOptions = {
      ...provider ? { provider } : {},
      ...model ? { model } : {}
    };
    if (binding) {
      const live = agents.get(binding.sessionId);
      if (live) {
        return { agent: live, binding };
      }
      try {
        const composed2 = await this.composePresetSetup(presetId);
        const handle2 = await agents.resume({
          resumeSessionId: binding.sessionId,
          agentOptions,
          setup: composed2.setup
        });
        this.ownedHandles.set(binding.sessionId, handle2);
        return { agent: handle2.agent, binding };
      } catch (err) {
        this.ctx.logger.warn(
          `[dsh-imbot] Could not resume session ${binding.sessionId}, creating fresh session:`,
          err
        );
      }
    }
    if (!existsSync2(cwd)) {
      await mkdir2(cwd, { recursive: true });
    }
    const wsSvc = this.getWorkspace();
    let workspaceEntity;
    if (wsSvc) {
      try {
        workspaceEntity = await wsSvc.create(cwd);
      } catch {
      }
    }
    const effectiveCwd = workspaceEntity?.path || cwd;
    const sessionId = `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`;
    const composed = await this.composePresetSetup(presetId);
    const handle = await agents.create({
      sessionId,
      meta: {
        cwd: effectiveCwd,
        ...composed.agentPreset ? { agentPreset: composed.agentPreset } : {}
      },
      agentOptions,
      setup: composed.setup
    });
    this.ownedHandles.set(sessionId, handle);
    if (workspaceEntity && typeof workspaceEntity.attachSession === "function") {
      try {
        await workspaceEntity.attachSession(sessionId);
      } catch (err) {
        this.ctx.logger.warn(
          `[dsh-imbot] Failed to attach session ${sessionId} to workspace ${workspaceEntity.id}:`,
          err
        );
      }
    }
    binding = await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId,
      workspacePath: effectiveCwd,
      presetId: composed.agentPreset ?? presetId,
      provider: binding?.provider,
      model: binding?.model
    });
    return { agent: handle.agent, binding };
  }
  // ── CommandHost implementation ─────────────────────────────────────────────
  async resetChatSession(msg) {
    const existing = this.store.getBinding(msg.platform, msg.chatId);
    if (existing) {
      const handle = this.ownedHandles.get(existing.sessionId);
      this.ownedHandles.delete(existing.sessionId);
      this.detachAgentListeners(existing.sessionId);
      this.activeDeliveries.delete(existing.sessionId);
      this.lastHandledSeqBySession.delete(existing.sessionId);
      if (handle) {
        await handle.dispose().catch(() => {
        });
      }
      await this.store.deleteBinding(msg.platform, msg.chatId);
    }
    return "\u{1F195} \u5DF2\u91CD\u7F6E\u5F53\u524D\u5BF9\u8BDD\u4F1A\u8BDD\uFF0C\u4E0B\u4E00\u6761\u6D88\u606F\u5C06\u5728\u5168\u65B0\u4E0A\u4E0B\u6587\u4E2D\u5F00\u59CB\u3002";
  }
  async stopChatAgent(msg) {
    const binding = this.store.getBinding(msg.platform, msg.chatId);
    if (!binding) return "\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u8FD0\u884C\u7684\u4F1A\u8BDD\u3002";
    const live = this.getAgents()?.get(binding.sessionId);
    if (!live || live.status !== "running") {
      return "\u5F53\u524D\u4F1A\u8BDD\u5904\u4E8E\u7A7A\u95F2\u72B6\u6001\uFF0C\u65E0\u9700\u4E2D\u6B62\u3002";
    }
    live.cancel({ kind: "user" });
    return "\u23F9\uFE0F \u5DF2\u53D1\u9001\u4E2D\u6B62\u4FE1\u53F7\u3002";
  }
  async switchWorkspace(msg, target) {
    const wsSvc = this.getWorkspace();
    const list = wsSvc?.list() ?? [];
    let resolvedPath = target;
    const num = Number(target);
    if (Number.isInteger(num) && num >= 1 && num <= list.length) {
      resolvedPath = list[num - 1].path;
    } else {
      resolvedPath = resolve2(target);
    }
    if (!existsSync2(resolvedPath)) {
      return `\u274C \u76EE\u5F55\u4E0D\u5B58\u5728\uFF1A\`${resolvedPath}\``;
    }
    if (wsSvc) {
      await wsSvc.create(resolvedPath).catch(() => {
      });
    }
    const prev = this.store.getBinding(msg.platform, msg.chatId);
    if (prev) {
      const handle = this.ownedHandles.get(prev.sessionId);
      this.ownedHandles.delete(prev.sessionId);
      if (handle) await handle.dispose().catch(() => {
      });
    }
    await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId: `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`,
      workspacePath: resolvedPath,
      presetId: prev?.presetId,
      provider: prev?.provider,
      model: prev?.model
    });
    return `\u{1F4C1} \u5DE5\u4F5C\u533A\u5DF2\u5207\u6362\u4E3A \`${resolvedPath}\`\uFF08\u65B0\u5BF9\u8BDD\u5C06\u5728\u6B64\u76EE\u5F55\u8FD0\u884C\uFF09\u3002`;
  }
  async switchModel(msg, target) {
    const prev = this.store.getBinding(msg.platform, msg.chatId);
    const channelCfg = this.store.getChannelConfig(msg.platform);
    const def = this.getDefaultModel()?.currentSelection();
    let provider = prev?.provider || def?.provider;
    let model = target.trim();
    if (target.includes("/")) {
      const idx = target.indexOf("/");
      provider = target.slice(0, idx).trim();
      model = target.slice(idx + 1).trim();
    }
    if (!model) return "\u274C \u8BF7\u63D0\u4F9B\u6A21\u578B\u540D\u79F0\uFF0C\u4F8B\u5982 `/model deepseek/deepseek-chat`\u3002";
    if (prev) {
      const handle = this.ownedHandles.get(prev.sessionId);
      this.ownedHandles.delete(prev.sessionId);
      if (handle) await handle.dispose().catch(() => {
      });
    }
    await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId: prev?.sessionId || `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`,
      workspacePath: this.resolveWorkspacePath(prev, channelCfg),
      presetId: prev?.presetId,
      provider,
      model
    });
    return `\u{1F9E0} \u6A21\u578B\u5DF2\u5207\u6362\u4E3A \`${provider ? `${provider}/` : ""}${model}\`\u3002`;
  }
  async switchPreset(msg, target) {
    const prev = this.store.getBinding(msg.platform, msg.chatId);
    const channelCfg = this.store.getChannelConfig(msg.platform);
    if (prev) {
      const handle = this.ownedHandles.get(prev.sessionId);
      this.ownedHandles.delete(prev.sessionId);
      if (handle) await handle.dispose().catch(() => {
      });
    }
    await this.store.upsertBinding({
      platform: msg.platform,
      chatId: msg.chatId,
      chatType: msg.chatType,
      sessionId: `imbot-${msg.platform}-${randomUUID().slice(0, 12)}`,
      workspacePath: this.resolveWorkspacePath(prev, channelCfg),
      presetId: target.trim(),
      provider: prev?.provider,
      model: prev?.model
    });
    return `\u{1F9E9} Agent \u9884\u8BBE\u5DF2\u5207\u6362\u4E3A \`${target.trim()}\`\u3002`;
  }
  async sendLocalMedia(msg, kind, target) {
    const isUrl = /^https?:\/\//i.test(target);
    let attachment;
    if (isUrl) {
      attachment = { kind, url: target };
    } else {
      const abs = resolve2(target);
      if (!existsSync2(abs)) {
        return `\u274C \u6587\u4EF6\u4E0D\u5B58\u5728\uFF1A\`${abs}\``;
      }
      attachment = {
        kind,
        localPath: abs,
        filename: basename2(abs),
        mimeType: detectMimeType(void 0, abs)
      };
    }
    await this.port.sendMessage(msg.platform, {
      chatId: msg.chatId,
      text: "",
      attachments: [attachment],
      replyToMessageId: msg.messageId,
      meta: msg.meta
    });
    return `\u2705 \u5DF2\u53D1\u9001 ${kind} \u9644\u4EF6\uFF1A\`${attachment.filename || target}\``;
  }
  async getChatStatus(msg) {
    const binding = this.store.getBinding(msg.platform, msg.chatId);
    const live = binding ? this.getAgents()?.get(binding.sessionId) : void 0;
    const def = this.getDefaultModel()?.currentSelection();
    const pending = this.approvals.listPending().filter((a) => a.platform === msg.platform && a.chatId === msg.chatId);
    return [
      "\u{1F4CA} **DeepSeek Harness \u4F1A\u8BDD\u72B6\u6001**",
      `\u2022 \u6E20\u9053\uFF1A\`${msg.platform}\` | \u4F1A\u8BDD\u952E\uFF1A\`${msg.chatId}\``,
      `\u2022 Session ID\uFF1A\`${binding?.sessionId ?? "(\u5C1A\u672A\u521B\u5EFA)"}\``,
      `\u2022 \u8FD0\u884C\u72B6\u6001\uFF1A\`${live ? live.status : "\u672A\u6FC0\u6D3B"}\``,
      `\u2022 \u5DE5\u4F5C\u533A\uFF1A\`${binding?.workspacePath ?? this.resolveWorkspacePath(binding, this.store.getChannelConfig(msg.platform))}\``,
      `\u2022 \u6A21\u578B\uFF1A\`${binding?.provider ?? def?.provider ?? "\u9ED8\u8BA4"}/${binding?.model ?? def?.model ?? "\u9ED8\u8BA4"}\``,
      `\u2022 \u9884\u8BBE\uFF1A\`${binding?.presetId ?? "\u9ED8\u8BA4"}\``,
      `\u2022 \u5F85\u5BA1\u6279\u5DE5\u5177\uFF1A${pending.length === 0 ? "\u65E0" : pending.map((p) => `#${p.id}(${p.toolName})`).join(", ")}`
    ].join("\n");
  }
};

// src/core/rpc.ts
function isPlatformId2(value) {
  return typeof value === "string" && PLATFORMS.includes(value);
}
function ok(value) {
  return { ok: true, value };
}
function fail(message, code = "internal") {
  return { ok: false, error: { code, message, details: {} } };
}
async function dispatchImBotRpc(params) {
  const { ctx, store, approvals, controller, getLogs, ensureReady, endpoint } = params;
  const body = params.payload && typeof params.payload === "object" ? params.payload : {};
  try {
    await ensureReady();
    switch (endpoint) {
      case "state": {
        const agentPresetsSvc = getOptionalService(ctx, "agentPresets");
        const workspaceSvc = getWorkspaceService(ctx);
        const defaultModelSvc = getOptionalService(ctx, "agentDefaultModel");
        const presets = await agentPresetsSvc?.list().catch(() => []) ?? [];
        const workspaces = workspaceSvc?.list() ?? [];
        const defaultModel = defaultModelSvc?.currentSelection();
        return ok({
          config: store.getConfig(),
          statuses: controller.getStatuses(),
          bindings: store.listBindings(),
          approvals: approvals.listPending(),
          descriptors: PLATFORM_DESCRIPTORS,
          workspaces,
          presets,
          defaultModel,
          logs: getLogs?.() ?? []
        });
      }
      case "config.global.update": {
        const updated = await store.updateConfig({ global: body });
        return ok(updated.global);
      }
      case "channel.update": {
        if (!isPlatformId2(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, "bad-request");
        const patch = body.patch && typeof body.patch === "object" ? body.patch : {};
        const saved = await store.updateChannelConfig(body.platform, patch);
        if (saved.enabled) {
          await controller.restartChannel(body.platform);
        } else {
          await controller.stopChannel(body.platform);
        }
        return ok({
          config: saved,
          status: controller.getStatuses()[body.platform]
        });
      }
      case "channel.start": {
        if (!isPlatformId2(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, "bad-request");
        await store.updateChannelConfig(body.platform, { enabled: true });
        await controller.startChannel(body.platform);
        return ok(controller.getStatuses()[body.platform]);
      }
      case "channel.stop": {
        if (!isPlatformId2(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, "bad-request");
        await store.updateChannelConfig(body.platform, { enabled: false });
        await controller.stopChannel(body.platform);
        return ok(controller.getStatuses()[body.platform]);
      }
      case "channel.qr": {
        if (!isPlatformId2(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, "bad-request");
        const qr = await controller.startQrLogin(body.platform);
        return ok(qr);
      }
      case "channel.test": {
        if (!isPlatformId2(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, "bad-request");
        if (!body.chatId) return fail("chatId is required", "bad-request");
        await controller.sendTestMessage(
          body.platform,
          String(body.chatId),
          String(body.text || "\u{1F44B} Hello from DeepSeek Harness (dsh-imbot)!")
        );
        return ok({ sent: true });
      }
      case "channel.media": {
        if (!isPlatformId2(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, "bad-request");
        if (!body.chatId || !body.localPath && !body.url && !body.base64) {
          return fail("chatId and one of localPath/url/base64 are required", "bad-request");
        }
        await controller.sendMediaMessage(
          body.platform,
          String(body.chatId),
          {
            kind: body.kind || "file",
            localPath: body.localPath ? String(body.localPath) : void 0,
            url: body.url ? String(body.url) : void 0,
            data: body.base64 ? new Uint8Array(Buffer.from(String(body.base64), "base64")) : void 0,
            filename: body.filename ? String(body.filename) : void 0,
            mimeType: body.mimeType ? String(body.mimeType) : void 0,
            caption: body.caption ? String(body.caption) : void 0
          },
          body.caption ? String(body.caption) : void 0
        );
        return ok({ sent: true });
      }
      case "binding.delete": {
        if (!isPlatformId2(body.platform)) return fail(`Unknown platform: ${String(body.platform)}`, "bad-request");
        if (!body.chatId) return fail("chatId is required", "bad-request");
        const deleted = await store.deleteBinding(body.platform, String(body.chatId));
        return ok({ deleted });
      }
      case "approval.decide": {
        if (!body.id || body.decision !== "approved" && body.decision !== "rejected") {
          return fail("id and decision (approved|rejected) are required", "bad-request");
        }
        const res = approvals.decide(String(body.id), body.decision);
        if (!res.ok) return fail(res.message, "bad-request");
        return ok({ message: res.message });
      }
      default:
        return fail(`Unknown RPC endpoint: ${endpoint}`, "bad-request");
    }
  } catch (err) {
    ctx.logger.error(`[dsh-imbot] RPC error (${endpoint}):`, err);
    return fail(err instanceof Error ? err.message : String(err), "internal");
  }
}

// src/core/store.ts
import { mkdir as mkdir3, readFile as readFile3, rename, writeFile as writeFile2 } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join as join2, resolve as resolve3 } from "node:path";
function resolveImBotDataDir(customDir) {
  if (customDir && customDir.trim()) {
    return resolve3(customDir.trim());
  }
  const dshHome = process.env.DSH_HOME?.trim() ? resolve3(process.env.DSH_HOME.trim()) : join2(homedir(), ".dsh");
  return join2(dshHome, "storages", "imbot");
}
var ImBotStore = class _ImBotStore {
  dataDir;
  stateFile;
  state;
  writeQueue = Promise.resolve();
  constructor(dataDir) {
    this.dataDir = resolveImBotDataDir(dataDir);
    this.stateFile = join2(this.dataDir, "state.json");
    this.state = {
      version: 1,
      config: mergeConfig(null),
      bindings: {},
      cursors: {}
    };
  }
  async load() {
    await mkdir3(this.dataDir, { recursive: true });
    try {
      const raw = await readFile3(this.stateFile, "utf8");
      const parsed = JSON.parse(raw);
      this.state = {
        version: 1,
        config: mergeConfig(parsed.config),
        bindings: parsed.bindings && typeof parsed.bindings === "object" ? parsed.bindings : {},
        cursors: parsed.cursors && typeof parsed.cursors === "object" ? parsed.cursors : {}
      };
    } catch (err) {
      const code = err?.code;
      if (code !== "ENOENT") {
        throw err;
      }
      await this.save();
    }
    return this.state;
  }
  getConfig() {
    return structuredClone(this.state.config);
  }
  getChannelConfig(platform) {
    return structuredClone(this.state.config.channels[platform]);
  }
  async updateConfig(next) {
    this.state.config = mergeConfig({
      global: { ...this.state.config.global, ...next.global ?? {} },
      channels: {
        ...this.state.config.channels,
        ...next.channels ?? {}
      }
    });
    await this.save();
    return this.getConfig();
  }
  async updateChannelConfig(platform, patch) {
    const merged = mergeConfig({
      global: this.state.config.global,
      channels: {
        ...this.state.config.channels,
        [platform]: {
          ...this.state.config.channels[platform],
          ...patch
        }
      }
    });
    this.state.config = merged;
    await this.save();
    return this.getChannelConfig(platform);
  }
  static bindingKey(platform, chatId) {
    return `${platform}:${chatId}`;
  }
  getBinding(platform, chatId) {
    const item = this.state.bindings[_ImBotStore.bindingKey(platform, chatId)];
    return item ? { ...item } : void 0;
  }
  findBindingBySessionId(sessionId) {
    for (const binding of Object.values(this.state.bindings)) {
      if (binding.sessionId === sessionId) return { ...binding };
    }
    return void 0;
  }
  listBindings() {
    return Object.values(this.state.bindings).map((b) => ({ ...b })).sort((a, b) => b.updatedAt - a.updatedAt);
  }
  async upsertBinding(binding) {
    const key = _ImBotStore.bindingKey(binding.platform, binding.chatId);
    const full = {
      ...binding,
      key,
      updatedAt: Date.now()
    };
    this.state.bindings[key] = full;
    await this.save();
    return { ...full };
  }
  async deleteBinding(platform, chatId) {
    const key = _ImBotStore.bindingKey(platform, chatId);
    if (!(key in this.state.bindings)) return false;
    delete this.state.bindings[key];
    await this.save();
    return true;
  }
  getCursor(key) {
    return this.state.cursors[key];
  }
  async setCursor(key, value) {
    if (this.state.cursors[key] === value) return;
    this.state.cursors[key] = value;
    await this.save();
  }
  async save() {
    const payload = JSON.stringify(this.state, null, 2) + "\n";
    this.writeQueue = this.writeQueue.then(async () => {
      await mkdir3(dirname(this.stateFile), { recursive: true });
      const tmp = `${this.stateFile}.${process.pid}.${Date.now()}.tmp`;
      await writeFile2(tmp, payload, { encoding: "utf8", mode: 384 });
      await rename(tmp, this.stateFile);
    });
    return this.writeQueue;
  }
};

// src/adapters/dingtalk.ts
import WebSocket from "ws";

// src/adapters/base.ts
var BaseChannelAdapter = class {
  constructor(adapterCtx) {
    this.adapterCtx = adapterCtx;
  }
  state = "disabled";
  connectedAt;
  lastError;
  lastMessageAt;
  botName;
  botId;
  messagesIn = 0;
  messagesOut = 0;
  qr;
  abortController = null;
  get logger() {
    return this.adapterCtx.logger;
  }
  get store() {
    return this.adapterCtx.store;
  }
  getConfig() {
    return this.store.getChannelConfig(this.platform);
  }
  get webhookPath() {
    return void 0;
  }
  getStatus() {
    const cfg = this.getConfig();
    return {
      platform: this.platform,
      enabled: cfg.enabled,
      mode: cfg.mode,
      state: cfg.enabled ? this.state : "disabled",
      connectedAt: this.connectedAt,
      lastError: this.lastError,
      lastMessageAt: this.lastMessageAt,
      botName: this.botName,
      botId: this.botId,
      messagesIn: this.messagesIn,
      messagesOut: this.messagesOut,
      qr: this.qr ? { ...this.qr } : void 0,
      webhookPath: this.webhookPath
    };
  }
  setState(state, error) {
    this.state = state;
    if (state === "connected") {
      this.connectedAt = Date.now();
      this.lastError = void 0;
    } else if (error !== void 0) {
      this.lastError = error;
    }
  }
  setQr(qr) {
    this.qr = { ...qr, updatedAt: Date.now() };
    if (qr.status === "waiting" || qr.status === "scanned") {
      this.state = "qr_required";
    }
  }
  async emitInbound(msg) {
    this.messagesIn += 1;
    this.lastMessageAt = Date.now();
    await this.adapterCtx.callbacks.onMessage(msg);
  }
  async emitApprovalCallback(event) {
    this.lastMessageAt = Date.now();
    return this.adapterCtx.callbacks.onApprovalCallback(event);
  }
  recordOutbound() {
    this.messagesOut += 1;
    this.lastMessageAt = Date.now();
  }
  async start() {
    await this.stop();
    const cfg = this.getConfig();
    if (!cfg.enabled) {
      this.setState("disabled");
      return;
    }
    this.abortController = new AbortController();
    this.lastError = void 0;
    this.setState("connecting");
    try {
      await this.onStart(cfg, this.abortController.signal);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.error(`[dsh-imbot:${this.platform}] Start failed:`, err);
      this.setState("error", msg);
    }
  }
  async stop() {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    try {
      await this.onStop();
    } catch (err) {
      this.logger.warn(`[dsh-imbot:${this.platform}] Error during stop:`, err);
    }
    const cfg = this.getConfig();
    this.setState(cfg.enabled ? "disconnected" : "disabled");
  }
  async startQrLogin() {
    throw new Error(`${this.platform} does not support QR code login.`);
  }
  async handleWebhook(_req, res) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: `${this.platform} does not accept webhooks in current mode.` }));
  }
  async handleUpgrade(_req, socket, _head) {
    socket.destroy();
  }
  async editMessage(_handle, _message) {
  }
  async sendTyping(_chatId, _meta) {
  }
};

// src/adapters/dingtalk.ts
var DingTalkAdapter = class extends BaseChannelAdapter {
  platform = "dingtalk";
  ws = null;
  sessionWebhooks = /* @__PURE__ */ new Map();
  accessToken = "";
  accessTokenExp = 0;
  async onStart(config, signal) {
    if (!config.clientId || !config.clientSecret) {
      throw new Error("\u9489\u9489 Stream \u6A21\u5F0F\u9700\u8981\u914D\u7F6E clientId \u548C clientSecret");
    }
    this.botId = config.clientId;
    this.botName = "\u9489\u9489\u673A\u5668\u4EBA (Stream)";
    void this.runStreamLoop(config, signal);
  }
  async onStop() {
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
      }
      this.ws = null;
    }
  }
  async openStreamConnection(cfg, signal) {
    const res = await fetch("https://api.dingtalk.com/v1.0/gateway/connections/open", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json"
      },
      body: JSON.stringify({
        clientId: cfg.clientId,
        clientSecret: cfg.clientSecret,
        subscriptions: [
          {
            type: "CALLBACK",
            topic: "/v1.0/im/bot/messages/get"
          }
        ],
        ua: "dsh-imbot/0.1.0"
      }),
      signal
    });
    if (!res.ok) {
      throw new Error(`\u9489\u9489 Stream \u5EFA\u8FDE\u5931\u8D25 (${res.status}): ${await res.text()}`);
    }
    const data = await res.json();
    if (!data.endpoint || !data.ticket) {
      throw new Error(`\u9489\u9489 Stream \u8FD4\u56DE\u65E0\u6548\u7AEF\u70B9: ${data.message || JSON.stringify(data)}`);
    }
    return { endpoint: data.endpoint, ticket: data.ticket };
  }
  async runStreamLoop(config, signal) {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const { endpoint, ticket } = await this.openStreamConnection(config, signal);
        const wsUrl = `${endpoint}${endpoint.includes("?") ? "&" : "?"}ticket=${encodeURIComponent(ticket)}`;
        await new Promise((resolve4, reject) => {
          const ws = new WebSocket(wsUrl);
          this.ws = ws;
          let settled = false;
          const finish = (err) => {
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve4();
            }
          };
          const onAbort = () => {
            ws.close();
            finish();
          };
          signal.addEventListener("abort", onAbort, { once: true });
          ws.on("open", () => {
            attempt = 0;
            this.setState("connected");
            this.logger.info("[dsh-imbot:dingtalk] Stream WebSocket connected.");
          });
          ws.on("message", (raw) => {
            try {
              const frame = JSON.parse(raw.toString());
              this.handleStreamFrame(ws, frame);
            } catch (err) {
              this.logger.warn("[dsh-imbot:dingtalk] Frame parse error:", err);
            }
          });
          ws.on("error", (err) => {
            signal.removeEventListener("abort", onAbort);
            finish(err);
          });
          ws.on("close", () => {
            signal.removeEventListener("abort", onAbort);
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:dingtalk] Reconnecting (#${attempt}): ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 1500, 6e4), signal);
      }
    }
  }
  sendAck(ws, messageId, data = { response: null }) {
    if (ws.readyState !== WebSocket.OPEN) return;
    ws.send(
      JSON.stringify({
        code: 200,
        headers: {
          contentType: "application/json",
          messageId
        },
        message: "OK",
        data: typeof data === "string" ? data : JSON.stringify(data)
      })
    );
  }
  handleStreamFrame(ws, frame) {
    const messageId = frame.headers?.messageId || "";
    const topic = frame.headers?.topic || "";
    if (frame.type === "SYSTEM") {
      if (topic === "ping") {
        this.sendAck(ws, messageId, frame.data || "");
      } else if (topic === "disconnect") {
        ws.close();
      }
      return;
    }
    if (frame.type === "CALLBACK") {
      this.sendAck(ws, messageId);
      if (!frame.data) return;
      const body = JSON.parse(frame.data);
      const chatType = body.conversationType === "2" ? "group" : "dm";
      const senderId = String(body.senderStaffId || body.senderId || "");
      const chatId = chatType === "group" ? String(body.conversationId || "") : senderId || String(body.conversationId || "");
      const rawText = String(body.text?.content || "");
      const text = stripMentions(rawText);
      if (!chatId || !text) return;
      if (body.sessionWebhook) {
        this.sessionWebhooks.set(chatId, {
          url: String(body.sessionWebhook),
          expiresAt: Number(body.sessionWebhookExpiredTime || Date.now() + 36e5),
          chatType
        });
      }
      void this.emitInbound({
        platform: "dingtalk",
        messageId: String(body.msgId || messageId || `dt-${Date.now()}`),
        chatId,
        chatType,
        senderId,
        senderName: body.senderNick ? String(body.senderNick) : void 0,
        text,
        mentionedBot: true,
        timestamp: body.createAt ? Number(body.createAt) : Date.now(),
        meta: {
          sessionWebhook: body.sessionWebhook,
          conversationId: body.conversationId,
          chatType
        }
      });
    }
  }
  async getAccessToken(cfg) {
    if (this.accessToken && Date.now() < this.accessTokenExp - 12e4) {
      return this.accessToken;
    }
    const res = await fetch("https://api.dingtalk.com/v1.0/oauth2/accessToken", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ appKey: cfg.clientId, appSecret: cfg.clientSecret })
    });
    const data = await res.json();
    if (!data.accessToken) {
      throw new Error(`\u83B7\u53D6\u9489\u9489 accessToken \u5931\u8D25: ${data.message || JSON.stringify(data)}`);
    }
    this.accessToken = data.accessToken;
    this.accessTokenExp = Date.now() + (data.expireIn ?? 7200) * 1e3;
    return this.accessToken;
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    const cached = this.sessionWebhooks.get(message.chatId);
    const webhookUrl = message.meta?.sessionWebhook || (cached && cached.expiresAt > Date.now() + 5e3 ? cached.url : void 0);
    if (webhookUrl) {
      const res2 = await fetch(webhookUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          msgtype: "markdown",
          markdown: {
            title: "DeepSeek Harness",
            text: message.text
          }
        })
      });
      if (!res2.ok) {
        throw new Error(`\u9489\u9489 sessionWebhook \u56DE\u590D\u5931\u8D25 (${res2.status}): ${await res2.text()}`);
      }
      this.recordOutbound();
      return {};
    }
    const token = await this.getAccessToken(cfg);
    const robotCode = cfg.robotCode || cfg.clientId;
    const isGroup = cached?.chatType === "group" || message.meta?.chatType === "group";
    const endpoint = isGroup ? "https://api.dingtalk.com/v1.0/robot/groupMessages/send" : "https://api.dingtalk.com/v1.0/robot/oToMessages/batchSend";
    const payload = isGroup ? {
      robotCode,
      openConversationId: message.chatId,
      msgKey: "sampleMarkdown",
      msgParam: JSON.stringify({ title: "DeepSeek Harness", text: message.text })
    } : {
      robotCode,
      userIds: [message.chatId],
      msgKey: "sampleMarkdown",
      msgParam: JSON.stringify({ title: "DeepSeek Harness", text: message.text })
    };
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-acs-dingtalk-access-token": token
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`\u9489\u9489 OpenAPI \u53D1\u9001\u5931\u8D25 (${res.status}): ${await res.text()}`);
    }
    this.recordOutbound();
    return {};
  }
};

// src/adapters/discord.ts
import WebSocket2 from "ws";
var DISCORD_API = "https://discord.com/api/v10";
var DiscordAdapter = class extends BaseChannelAdapter {
  platform = "discord";
  ws = null;
  heartbeatTimer = null;
  lastSeq = null;
  sessionId = null;
  resumeGatewayUrl = null;
  async discordRest(token, method, path, body, signal) {
    const res = await fetch(`${DISCORD_API}${path}`, {
      method,
      headers: {
        authorization: `Bot ${token}`,
        "content-type": "application/json",
        "user-agent": "DiscordBot (https://github.com/deepseek-ai/deepseek-harness, 0.1.0)"
      },
      ...body !== void 0 ? { body: JSON.stringify(body) } : {},
      signal
    });
    if (!res.ok) {
      throw new Error(`Discord ${method} ${path} failed (${res.status}): ${await res.text()}`);
    }
    if (res.status === 204) return void 0;
    return await res.json();
  }
  async onStart(config, signal) {
    if (!config.botToken) {
      throw new Error("Discord \u6E20\u9053\u9700\u8981\u914D\u7F6E Bot Token");
    }
    const me = await this.discordRest(
      config.botToken,
      "GET",
      "/users/@me",
      void 0,
      signal
    );
    this.botId = me.id;
    this.botName = me.username;
    void this.runGatewayLoop(config, signal);
  }
  async onStop() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close(1e3);
      } catch {
      }
      this.ws = null;
    }
  }
  async runGatewayLoop(config, signal) {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        let gwUrl = this.resumeGatewayUrl;
        if (!gwUrl) {
          const gw = await this.discordRest(
            config.botToken,
            "GET",
            "/gateway/bot",
            void 0,
            signal
          );
          gwUrl = gw.url;
        }
        const wsUrl = `${gwUrl.replace(/\/+$/, "")}/?v=10&encoding=json`;
        await new Promise((resolve4, reject) => {
          const ws = new WebSocket2(wsUrl);
          this.ws = ws;
          let settled = false;
          const finish = (err) => {
            if (this.heartbeatTimer) {
              clearInterval(this.heartbeatTimer);
              this.heartbeatTimer = null;
            }
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve4();
            }
          };
          const onAbort = () => {
            ws.close(1e3);
            finish();
          };
          signal.addEventListener("abort", onAbort, { once: true });
          ws.on("message", (raw) => {
            try {
              const payload = JSON.parse(raw.toString());
              if (typeof payload.s === "number") this.lastSeq = payload.s;
              switch (payload.op) {
                case 10: {
                  const interval = Number(payload.d?.heartbeat_interval ?? 41250);
                  this.heartbeatTimer = setInterval(() => {
                    if (ws.readyState === WebSocket2.OPEN) {
                      ws.send(JSON.stringify({ op: 1, d: this.lastSeq }));
                    }
                  }, interval);
                  if (this.sessionId && this.lastSeq !== null) {
                    ws.send(
                      JSON.stringify({
                        op: 6,
                        d: {
                          token: config.botToken,
                          session_id: this.sessionId,
                          seq: this.lastSeq
                        }
                      })
                    );
                  } else {
                    ws.send(
                      JSON.stringify({
                        op: 2,
                        d: {
                          token: config.botToken,
                          intents: config.intents || 1 << 0 | 1 << 9 | 1 << 12 | 1 << 15,
                          properties: {
                            os: process.platform,
                            browser: "dsh-imbot",
                            device: "dsh-imbot"
                          }
                        }
                      })
                    );
                  }
                  break;
                }
                case 1:
                  ws.send(JSON.stringify({ op: 1, d: this.lastSeq }));
                  break;
                case 7:
                  ws.close(4e3);
                  break;
                case 9:
                  if (!payload.d) {
                    this.sessionId = null;
                    this.resumeGatewayUrl = null;
                    this.lastSeq = null;
                  }
                  ws.close(4e3);
                  break;
                case 0:
                  if (payload.t === "READY") {
                    attempt = 0;
                    this.sessionId = payload.d?.session_id || null;
                    this.resumeGatewayUrl = payload.d?.resume_gateway_url || null;
                    this.setState("connected");
                    this.logger.info("[dsh-imbot:discord] Gateway v10 READY.");
                  } else if (payload.t === "RESUMED") {
                    attempt = 0;
                    this.setState("connected");
                  } else if (payload.t === "MESSAGE_CREATE") {
                    void this.handleMessageCreate(payload.d);
                  } else if (payload.t === "INTERACTION_CREATE") {
                    void this.handleInteractionCreate(config, payload.d);
                  }
                  break;
              }
            } catch (err) {
              this.logger.warn("[dsh-imbot:discord] Gateway payload error:", err);
            }
          });
          ws.on("error", (err) => {
            signal.removeEventListener("abort", onAbort);
            finish(err);
          });
          ws.on("close", (code) => {
            signal.removeEventListener("abort", onAbort);
            if (code === 4004 || code === 4013 || code === 4014) {
              finish(new Error(`Discord Gateway fatal close code ${code} (check Bot Token / Message Content Intent)`));
              return;
            }
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:discord] Reconnecting (#${attempt}): ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 2e3, 6e4), signal);
      }
    }
  }
  async handleMessageCreate(d) {
    if (!d || d.author?.bot || d.author?.id === this.botId) return;
    const content = String(d.content || "");
    if (!content.trim()) return;
    const isDm = !d.guild_id;
    const mentionedBot = isDm || Array.isArray(d.mentions) && d.mentions.some((m) => String(m.id) === this.botId) || (this.botId ? content.includes(`<@${this.botId}>`) || content.includes(`<@!${this.botId}>`) : false);
    const text = stripMentions(content.replace(/<@!?\d+>/g, ""));
    if (!text) return;
    await this.emitInbound({
      platform: "discord",
      messageId: String(d.id),
      chatId: String(d.channel_id),
      chatType: isDm ? "dm" : "group",
      senderId: String(d.author?.id || ""),
      senderName: d.author?.global_name || d.author?.username,
      text,
      mentionedBot,
      timestamp: d.timestamp ? Date.parse(d.timestamp) : Date.now()
    });
  }
  async handleInteractionCreate(config, d) {
    if (!d || d.type !== 3) return;
    const customId = String(d.data?.custom_id || "");
    const match = customId.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
    if (!match) return;
    const senderId = String(d.member?.user?.id || d.user?.id || "");
    const chatId = String(d.channel_id || "");
    const notice = await this.emitApprovalCallback({
      platform: "discord",
      chatId,
      senderId,
      approvalId: match[2],
      decision: match[1].toLowerCase() === "approve" ? "approved" : "rejected",
      messageId: d.message?.id ? String(d.message.id) : void 0
    });
    await this.discordRest(config.botToken, "POST", `/interactions/${d.id}/${d.token}/callback`, {
      type: 4,
      data: { content: notice, flags: 64 }
    }).catch(() => {
    });
  }
  async sendTyping(chatId) {
    const cfg = this.getConfig();
    if (!cfg.botToken) return;
    await this.discordRest(cfg.botToken, "POST", `/channels/${encodeURIComponent(chatId)}/typing`).catch(() => {
    });
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    const content = message.text.length > 1990 ? message.text.slice(0, 1987) + "\u2026" : message.text;
    const body = {
      content,
      ...message.replyToMessageId ? { message_reference: { message_id: message.replyToMessageId, fail_if_not_exists: false } } : {}
    };
    if (message.buttons && message.buttons.length > 0) {
      body.components = [
        {
          type: 1,
          // ActionRow
          components: message.buttons.slice(0, 5).map((b) => ({
            type: 2,
            // Button
            style: b.style === "primary" ? 3 : b.style === "danger" ? 4 : 2,
            // Success / Danger / Secondary
            label: b.label.slice(0, 80),
            custom_id: b.id
          }))
        }
      ];
    }
    const sent = await this.discordRest(
      cfg.botToken,
      "POST",
      `/channels/${encodeURIComponent(message.chatId)}/messages`,
      body
    );
    this.recordOutbound();
    return { messageId: sent.id };
  }
  async editMessage(handle, message) {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    const content = message.text.length > 1990 ? message.text.slice(0, 1987) + "\u2026" : message.text;
    await this.discordRest(
      cfg.botToken,
      "PATCH",
      `/channels/${encodeURIComponent(message.chatId)}/messages/${encodeURIComponent(handle.messageId)}`,
      { content }
    );
  }
};

// src/adapters/feishu.ts
import WebSocket3 from "ws";
var FRAME_METHOD_CONTROL = 0;
var FRAME_METHOD_DATA = 1;
var FeishuAdapter = class extends BaseChannelAdapter {
  platform = "feishu";
  ws = null;
  pingTimer = null;
  tenantToken = "";
  tenantTokenExp = 0;
  seqCounter = 1n;
  get webhookPath() {
    return "/api/imbot/webhook/feishu";
  }
  apiBase(cfg) {
    return cfg.domain === "lark" ? "https://open.larksuite.com" : "https://open.feishu.cn";
  }
  async onStart(config, signal) {
    if (!config.appId || !config.appSecret) {
      throw new Error("\u98DE\u4E66\u6E20\u9053\u9700\u8981\u914D\u7F6E App ID \u548C App Secret");
    }
    this.botId = config.appId;
    this.botName = config.domain === "lark" ? "Lark Bot" : "\u98DE\u4E66\u673A\u5668\u4EBA";
    await this.getTenantAccessToken(config);
    if (config.mode === "webhook") {
      this.setState("connected");
      return;
    }
    void this.runWsLoop(config, signal);
  }
  async onStop() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
      }
      this.ws = null;
    }
  }
  async getTenantAccessToken(cfg) {
    if (this.tenantToken && Date.now() < this.tenantTokenExp - 12e4) {
      return this.tenantToken;
    }
    const res = await fetch(`${this.apiBase(cfg)}/open-apis/auth/v3/tenant_access_token/internal`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ app_id: cfg.appId, app_secret: cfg.appSecret })
    });
    const data = await res.json();
    if (data.code !== 0 || !data.tenant_access_token) {
      throw new Error(`\u83B7\u53D6\u98DE\u4E66 tenant_access_token \u5931\u8D25: ${data.msg || JSON.stringify(data)}`);
    }
    this.tenantToken = data.tenant_access_token;
    this.tenantTokenExp = Date.now() + (data.expire ?? 7200) * 1e3;
    return this.tenantToken;
  }
  async fetchWsEndpoint(cfg, signal) {
    const res = await fetch(`${this.apiBase(cfg)}/open-apis/callback/ws/endpoint`, {
      method: "POST",
      headers: { "content-type": "application/json", locale: "zh" },
      body: JSON.stringify({ AppID: cfg.appId, AppSecret: cfg.appSecret }),
      signal
    });
    const data = await res.json();
    if (data.code !== 0 || !data.data?.URL) {
      throw new Error(`\u83B7\u53D6\u98DE\u4E66\u957F\u8FDE\u63A5\u5730\u5740\u5931\u8D25 (${data.code}): ${data.msg || ""}`);
    }
    return {
      url: data.data.URL,
      pingIntervalSec: data.data.ClientConfig?.PingInterval ?? 120
    };
  }
  async runWsLoop(config, signal) {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const { url, pingIntervalSec } = await this.fetchWsEndpoint(config, signal);
        const parsed = new URL(url);
        const serviceId = Number(parsed.searchParams.get("service_id") || "0");
        await new Promise((resolve4, reject) => {
          const ws = new WebSocket3(url);
          this.ws = ws;
          let settled = false;
          const finish = (err) => {
            if (this.pingTimer) {
              clearInterval(this.pingTimer);
              this.pingTimer = null;
            }
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve4();
            }
          };
          const onAbort = () => {
            ws.close();
            finish();
          };
          signal.addEventListener("abort", onAbort, { once: true });
          ws.on("open", () => {
            attempt = 0;
            this.setState("connected");
            this.logger.info("[dsh-imbot:feishu] WebSocket long connection established.");
            this.pingTimer = setInterval(() => {
              if (ws.readyState !== WebSocket3.OPEN) return;
              const pingFrame = {
                seqId: this.seqCounter++,
                logId: 0n,
                service: serviceId,
                method: FRAME_METHOD_CONTROL,
                headers: [{ key: "type", value: "ping" }]
              };
              ws.send(encodeFeishuFrame(pingFrame));
            }, Math.max(15, pingIntervalSec) * 1e3);
          });
          ws.on("message", (raw) => {
            const buf = Buffer.isBuffer(raw) ? raw : Buffer.from(raw);
            try {
              const frame = decodeFeishuFrame(new Uint8Array(buf));
              void this.handlePbFrame(ws, frame);
            } catch (err) {
              this.logger.warn("[dsh-imbot:feishu] Failed to decode pbbp2 frame:", err);
            }
          });
          ws.on("error", (err) => {
            signal.removeEventListener("abort", onAbort);
            finish(err);
          });
          ws.on("close", () => {
            signal.removeEventListener("abort", onAbort);
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:feishu] Reconnecting (#${attempt}): ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 1500, 6e4), signal);
      }
    }
  }
  async handlePbFrame(ws, frame) {
    const headerMap = new Map(frame.headers.map((h) => [h.key, h.value]));
    const frameType = headerMap.get("type") || "";
    if (frame.method === FRAME_METHOD_CONTROL) {
      return;
    }
    if (frame.method === FRAME_METHOD_DATA && frame.payload) {
      const startMs = Date.now();
      const payloadStr = Buffer.from(frame.payload).toString("utf8");
      const ackHeaders = [
        ...frame.headers,
        { key: "biz_rt", value: String(Date.now() - startMs) }
      ];
      const ackPayload = Buffer.from(JSON.stringify({ code: 200, headers: {}, data: "" }), "utf8");
      if (ws.readyState === WebSocket3.OPEN) {
        ws.send(
          encodeFeishuFrame({
            ...frame,
            headers: ackHeaders,
            payload: new Uint8Array(ackPayload)
          })
        );
      }
      if (frameType === "event" || frameType === "card" || payloadStr.startsWith("{")) {
        try {
          const eventJson = JSON.parse(payloadStr);
          await this.dispatchFeishuEvent(eventJson);
        } catch (err) {
          this.logger.warn("[dsh-imbot:feishu] Event parse error:", err);
        }
      }
    }
  }
  async dispatchFeishuEvent(body) {
    const eventType = body.header?.event_type || body.type;
    if (eventType === "card.action.trigger" || body.action?.value?.imbot_action) {
      const actionVal = body.event?.action?.value || body.action?.value || {};
      if (actionVal.imbot_action === "approve" || actionVal.imbot_action === "reject") {
        await this.emitApprovalCallback({
          platform: "feishu",
          chatId: String(body.event?.context?.open_chat_id || actionVal.chat_id || ""),
          senderId: String(body.event?.operator?.open_id || body.open_id || ""),
          approvalId: String(actionVal.approval_id || ""),
          decision: actionVal.imbot_action === "approve" ? "approved" : "rejected"
        });
      }
      return;
    }
    if (eventType !== "im.message.receive_v1") return;
    const ev = body.event;
    const msg = ev?.message;
    const sender = ev?.sender;
    if (!msg || sender?.sender_type === "app") return;
    const chatId = String(msg.chat_id || "");
    const chatType = msg.chat_type === "p2p" ? "dm" : "group";
    const senderId = String(sender?.sender_id?.open_id || sender?.sender_id?.user_id || "");
    const msgType = String(msg.message_type || "text");
    let text = "";
    try {
      const parsed = JSON.parse(String(msg.content || "{}"));
      if (msgType === "text") {
        text = String(parsed.text || "");
      } else if (msgType === "post") {
        const blocks = [];
        for (const row of parsed.content ?? []) {
          if (Array.isArray(row)) {
            blocks.push(row.map((el) => el?.text || "").join(""));
          }
        }
        text = blocks.join("\n");
      }
    } catch {
      text = String(msg.content || "");
    }
    const mentions = Array.isArray(msg.mentions) ? msg.mentions : [];
    const mentionedBot = chatType === "dm" || mentions.length > 0;
    const cleanText = stripMentions(text);
    if (!cleanText) return;
    await this.emitInbound({
      platform: "feishu",
      messageId: String(msg.message_id || `fs-${Date.now()}`),
      chatId,
      chatType,
      senderId,
      text: cleanText,
      mentionedBot,
      timestamp: msg.create_time ? Number(msg.create_time) : Date.now()
    });
  }
  buildCardContent(message) {
    const elements = [
      {
        tag: "markdown",
        content: message.text
      }
    ];
    if (message.buttons && message.buttons.length > 0) {
      elements.push({
        tag: "action",
        actions: message.buttons.map((btn) => {
          const [, action, approvalId] = btn.id.split(":");
          return {
            tag: "button",
            text: { tag: "plain_text", content: btn.label },
            type: btn.style === "primary" ? "primary" : btn.style === "danger" ? "danger" : "default",
            value: {
              imbot_action: action,
              approval_id: approvalId,
              chat_id: message.chatId
            }
          };
        })
      });
    }
    return JSON.stringify({
      config: { wide_screen_mode: true },
      elements
    });
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    const token = await this.getTenantAccessToken(cfg);
    const useCard = Boolean(message.buttons?.length || message.meta?.streaming);
    const msgType = useCard ? "interactive" : "text";
    const content = useCard ? this.buildCardContent(message) : JSON.stringify({ text: message.text });
    const url = message.replyToMessageId ? `${this.apiBase(cfg)}/open-apis/im/v1/messages/${encodeURIComponent(message.replyToMessageId)}/reply` : `${this.apiBase(cfg)}/open-apis/im/v1/messages?receive_id_type=chat_id`;
    const payload = message.replyToMessageId ? { msg_type: msgType, content } : { receive_id: message.chatId, msg_type: msgType, content };
    const res = await fetch(url, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.code !== 0) {
      throw new Error(`\u98DE\u4E66\u53D1\u9001\u6D88\u606F\u5931\u8D25 (${data.code}): ${data.msg || ""}`);
    }
    this.recordOutbound();
    return { messageId: data.data?.message_id, meta: { useCard } };
  }
  async editMessage(handle, message) {
    if (!handle.messageId || !handle.meta?.useCard) return;
    const cfg = this.getConfig();
    const token = await this.getTenantAccessToken(cfg);
    const res = await fetch(
      `${this.apiBase(cfg)}/open-apis/im/v1/messages/${encodeURIComponent(handle.messageId)}`,
      {
        method: "PATCH",
        headers: {
          authorization: `Bearer ${token}`,
          "content-type": "application/json"
        },
        body: JSON.stringify({ content: this.buildCardContent(message) })
      }
    );
    if (!res.ok) {
      throw new Error(`\u98DE\u4E66\u66F4\u65B0\u5361\u7247\u5931\u8D25 (${res.status})`);
    }
  }
  async handleWebhook(req, res) {
    const cfg = this.getConfig();
    const raw = (await readHttpBody(req)).toString("utf8");
    const body = JSON.parse(raw);
    if (cfg.verificationToken) {
      const token = body.token || body.header?.token || "";
      if (token !== cfg.verificationToken) {
        res.writeHead(403, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "invalid verification token" }));
        return;
      }
    }
    if (body.type === "url_verification" && body.challenge) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ challenge: body.challenge }));
      return;
    }
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ code: 0 }));
    void this.dispatchFeishuEvent(body);
  }
};

// src/adapters/matrix.ts
import { randomUUID as randomUUID2 } from "node:crypto";
var MatrixAdapter = class extends BaseChannelAdapter {
  platform = "matrix";
  roomMemberCounts = /* @__PURE__ */ new Map();
  apiBase(cfg) {
    return (cfg.homeserverUrl || "https://matrix.org").replace(/\/+$/, "");
  }
  async matrixApi(cfg, method, path, body, signal) {
    const res = await fetch(`${this.apiBase(cfg)}${path}`, {
      method,
      headers: {
        authorization: `Bearer ${cfg.accessToken}`,
        "content-type": "application/json"
      },
      ...body !== void 0 ? { body: JSON.stringify(body) } : {},
      signal
    });
    if (!res.ok) {
      throw new Error(`Matrix ${method} ${path} failed (${res.status}): ${await res.text()}`);
    }
    return await res.json();
  }
  async onStart(config, signal) {
    if (!config.homeserverUrl || !config.accessToken) {
      throw new Error("Matrix \u6E20\u9053\u9700\u8981\u914D\u7F6E Homeserver URL \u548C Access Token");
    }
    const whoami = await this.matrixApi(
      config,
      "GET",
      "/_matrix/client/v3/account/whoami",
      void 0,
      signal
    );
    this.botId = whoami.user_id || config.userId;
    this.botName = this.botId || "Matrix Bot";
    this.setState("connected");
    void this.runSyncLoop(config, signal);
  }
  async onStop() {
  }
  async runSyncLoop(config, signal) {
    let since = this.store.getCursor("matrix:since") || "";
    const initialBoot = !since;
    let skipInitialBacklog = initialBoot;
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const qs = new URLSearchParams({ timeout: "30000" });
        if (since) qs.set("since", since);
        const data = await this.matrixApi(
          config,
          "GET",
          `/_matrix/client/v3/sync?${qs.toString()}`,
          void 0,
          signal
        );
        attempt = 0;
        if (this.state !== "connected") this.setState("connected");
        if (typeof data.next_batch === "string" && data.next_batch !== since) {
          since = data.next_batch;
          await this.store.setCursor("matrix:since", since);
        }
        if (config.autoJoin && data.rooms?.invite) {
          for (const roomId of Object.keys(data.rooms.invite)) {
            await this.matrixApi(
              config,
              "POST",
              `/_matrix/client/v3/join/${encodeURIComponent(roomId)}`,
              {},
              signal
            ).catch((err) => {
              this.logger.warn(`[dsh-imbot:matrix] Failed to auto-join ${roomId}:`, err);
            });
          }
        }
        if (skipInitialBacklog) {
          skipInitialBacklog = false;
          continue;
        }
        const joined = data.rooms?.join ?? {};
        for (const [roomId, roomData] of Object.entries(joined)) {
          const joinedCount = roomData.summary?.["m.joined_member_count"];
          if (typeof joinedCount === "number") {
            this.roomMemberCounts.set(roomId, joinedCount);
          }
          for (const ev of roomData.timeline?.events ?? []) {
            if (ev.type !== "m.room.message") continue;
            if (ev.sender === this.botId || ev.sender === config.userId) continue;
            const body = String(ev.content?.body || "").trim();
            if (!body) continue;
            if (ev.content?.["m.relates_to"]?.rel_type === "m.replace") continue;
            const memberCount = this.roomMemberCounts.get(roomId) ?? 2;
            const isDm = memberCount <= 2;
            const localpart = (this.botId || config.userId || "").split(":")[0].replace(/^@/, "");
            const mentionedBot = isDm || (this.botId ? body.includes(this.botId) : false) || (localpart ? body.toLowerCase().includes(localpart.toLowerCase()) : false);
            const cleanText = this.botId ? body.replaceAll(this.botId, "").trim() : body;
            if (!cleanText) continue;
            await this.emitInbound({
              platform: "matrix",
              messageId: String(ev.event_id || `mx-${Date.now()}`),
              chatId: roomId,
              chatType: isDm ? "dm" : "group",
              senderId: String(ev.sender || ""),
              text: cleanText,
              mentionedBot,
              timestamp: ev.origin_server_ts ? Number(ev.origin_server_ts) : Date.now()
            });
          }
        }
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:matrix] Sync retry #${attempt}: ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 1500, 3e4), signal);
      }
    }
  }
  async sendTyping(chatId) {
    const cfg = this.getConfig();
    const userId = this.botId || cfg.userId;
    if (!userId || !cfg.accessToken) return;
    await this.matrixApi(
      cfg,
      "PUT",
      `/_matrix/client/v3/rooms/${encodeURIComponent(chatId)}/typing/${encodeURIComponent(userId)}`,
      { typing: true, timeout: 15e3 }
    ).catch(() => {
    });
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    const txnId = `imbot-${randomUUID2()}`;
    const res = await this.matrixApi(
      cfg,
      "PUT",
      `/_matrix/client/v3/rooms/${encodeURIComponent(message.chatId)}/send/m.room.message/${encodeURIComponent(txnId)}`,
      {
        msgtype: "m.text",
        body: message.text,
        format: "org.matrix.custom.html",
        formatted_body: escapeHtml(message.text).replaceAll("\n", "<br/>")
      }
    );
    this.recordOutbound();
    return { messageId: res.event_id };
  }
  async editMessage(handle, message) {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    const txnId = `imbot-edit-${randomUUID2()}`;
    await this.matrixApi(
      cfg,
      "PUT",
      `/_matrix/client/v3/rooms/${encodeURIComponent(message.chatId)}/send/m.room.message/${encodeURIComponent(txnId)}`,
      {
        msgtype: "m.text",
        body: `* ${message.text}`,
        "m.new_content": {
          msgtype: "m.text",
          body: message.text,
          format: "org.matrix.custom.html",
          formatted_body: escapeHtml(message.text).replaceAll("\n", "<br/>")
        },
        "m.relates_to": {
          rel_type: "m.replace",
          event_id: handle.messageId
        }
      }
    );
  }
};

// src/adapters/qq.ts
import WebSocket4, { WebSocketServer } from "ws";
function unescapeCqValue(val) {
  return val.replaceAll("&amp;", "&").replaceAll("&#91;", "[").replaceAll("&#93;", "]").replaceAll("&#44;", ",");
}
function parseCqSegments(raw) {
  const segments = [];
  const re = /\[CQ:([a-z0-9_-]+)((?:,[^\]]*)?)\]/gi;
  let lastIdx = 0;
  let match;
  while ((match = re.exec(raw)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: "text", data: { text: unescapeCqValue(raw.slice(lastIdx, match.index)) } });
    }
    const type = match[1].toLowerCase();
    const data = {};
    const paramStr = match[2] ? match[2].slice(1) : "";
    if (paramStr) {
      for (const pair of paramStr.split(",")) {
        const eq = pair.indexOf("=");
        if (eq > 0) {
          data[pair.slice(0, eq).trim()] = unescapeCqValue(pair.slice(eq + 1));
        }
      }
    }
    segments.push({ type, data });
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < raw.length) {
    segments.push({ type: "text", data: { text: unescapeCqValue(raw.slice(lastIdx)) } });
  }
  return segments;
}
var QQAdapter = class extends BaseChannelAdapter {
  platform = "qq";
  ws = null;
  reverseWss = null;
  reverseClient = null;
  heartbeatTimer = null;
  accessToken = "";
  accessTokenExp = 0;
  lastSeq = null;
  msgSeqCounter = 1;
  get webhookPath() {
    return "/api/imbot/onebot";
  }
  officialApiBase(cfg) {
    return cfg.sandbox ? "https://sandbox.api.sgroup.qq.com" : "https://api.sgroup.qq.com";
  }
  async onStart(config, signal) {
    if (config.mode === "onebot11") {
      if (config.onebotMode === "reverse") {
        this.reverseWss = new WebSocketServer({ noServer: true });
        this.botName = "QQ (OneBot v11 \u53CD\u5411WS)";
        this.setState("connecting");
        this.logger.info("[dsh-imbot:qq] OneBot v11 Reverse WS ready at /api/imbot/onebot");
        return;
      }
      if (!config.onebotWsUrl) {
        throw new Error("OneBot v11 \u6B63\u5411\u6A21\u5F0F\u9700\u8981\u914D\u7F6E WebSocket \u5730\u5740\uFF08\u4F8B\u5982 ws://127.0.0.1:3001\uFF09");
      }
      this.botName = "QQ (OneBot v11)";
      void this.runOneBotForwardLoop(config, signal);
      return;
    }
    if (!config.appId || !config.appSecret) {
      throw new Error("QQ \u5B98\u65B9\u673A\u5668\u4EBA\u6A21\u5F0F\u9700\u8981\u914D\u7F6E appId \u548C appSecret");
    }
    this.botId = config.appId;
    this.botName = "QQ \u5B98\u65B9\u673A\u5668\u4EBA";
    void this.runOfficialGatewayLoop(config, signal);
  }
  async onStop() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
      }
      this.ws = null;
    }
    if (this.reverseClient) {
      try {
        this.reverseClient.close();
      } catch {
      }
      this.reverseClient = null;
    }
    if (this.reverseWss) {
      try {
        this.reverseWss.close();
      } catch {
      }
      this.reverseWss = null;
    }
  }
  // ── Mode 1: Official QQ Bot Gateway v2 ────────────────────────────────────
  async getOfficialAccessToken(cfg) {
    if (this.accessToken && Date.now() < this.accessTokenExp - 6e4) {
      return this.accessToken;
    }
    const res = await fetch("https://bots.qq.com/app/getAppAccessToken", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ appId: cfg.appId, clientSecret: cfg.appSecret })
    });
    const data = await res.json();
    if (!data.access_token) {
      throw new Error(`\u83B7\u53D6 QQ Bot AccessToken \u5931\u8D25: ${data.message || JSON.stringify(data)}`);
    }
    this.accessToken = data.access_token;
    this.accessTokenExp = Date.now() + Number(data.expires_in ?? 7200) * 1e3;
    return this.accessToken;
  }
  async runOfficialGatewayLoop(config, signal) {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const token = await this.getOfficialAccessToken(config);
        const gwRes = await fetch(`${this.officialApiBase(config)}/gateway`, {
          headers: { authorization: `QQBot ${token}` },
          signal
        });
        const gwData = await gwRes.json();
        if (!gwData.url) {
          throw new Error(`\u83B7\u53D6 QQ Gateway \u5931\u8D25: ${gwData.message || JSON.stringify(gwData)}`);
        }
        await new Promise((resolve4, reject) => {
          const ws = new WebSocket4(gwData.url);
          this.ws = ws;
          let settled = false;
          const finish = (err) => {
            if (this.heartbeatTimer) {
              clearInterval(this.heartbeatTimer);
              this.heartbeatTimer = null;
            }
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve4();
            }
          };
          const onAbort = () => {
            ws.close();
            finish();
          };
          signal.addEventListener("abort", onAbort, { once: true });
          ws.on("message", (raw) => {
            try {
              const payload = JSON.parse(raw.toString());
              if (typeof payload.s === "number") this.lastSeq = payload.s;
              if (payload.op === 10) {
                const interval = Number(payload.d?.heartbeat_interval ?? 3e4);
                this.heartbeatTimer = setInterval(() => {
                  if (ws.readyState === WebSocket4.OPEN) {
                    ws.send(JSON.stringify({ op: 1, d: this.lastSeq }));
                  }
                }, interval);
                const intents = 1 << 25 | 1 << 30;
                ws.send(
                  JSON.stringify({
                    op: 2,
                    d: {
                      token: `QQBot ${token}`,
                      intents,
                      shard: [0, 1]
                    }
                  })
                );
              } else if (payload.op === 0) {
                if (payload.t === "READY") {
                  attempt = 0;
                  this.botName = payload.d?.user?.username || "QQ \u5B98\u65B9\u673A\u5668\u4EBA";
                  this.botId = payload.d?.user?.id || config.appId;
                  this.setState("connected");
                } else {
                  void this.handleOfficialDispatch(payload.t || "", payload.d);
                }
              } else if (payload.op === 7 || payload.op === 9) {
                ws.close();
              }
            } catch (err) {
              this.logger.warn("[dsh-imbot:qq] Gateway parse error:", err);
            }
          });
          ws.on("error", (err) => {
            signal.removeEventListener("abort", onAbort);
            finish(err);
          });
          ws.on("close", () => {
            signal.removeEventListener("abort", onAbort);
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:qq] Official gateway reconnecting (#${attempt}): ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 2e3, 6e4), signal);
      }
    }
  }
  async downloadOfficialAttachments(rawAttachments) {
    const out = [];
    for (const item of rawAttachments ?? []) {
      let url = String(item.url || "").trim();
      if (!url) continue;
      if (url.startsWith("//")) url = `https:${url}`;
      const mimeType = item.content_type ? String(item.content_type) : void 0;
      const filename = item.filename ? String(item.filename) : void 0;
      const kind = inferMediaKind(mimeType, filename);
      try {
        const downloaded = await downloadMediaToFile({
          url,
          dataDir: this.store.dataDir,
          platform: "qq",
          kind,
          filename
        });
        out.push(downloaded);
      } catch (err) {
        this.logger.warn("[dsh-imbot:qq] Failed to download official attachment:", err);
        out.push({ kind, filename, mimeType, url, size: item.size ? Number(item.size) : void 0 });
      }
    }
    return out;
  }
  async handleOfficialDispatch(eventType, d) {
    if (!d) return;
    const text = String(d.content || "").replace(/<@!\d+>/g, "").trim();
    const attachments = Array.isArray(d.attachments) && d.attachments.length > 0 ? await this.downloadOfficialAttachments(d.attachments) : [];
    if (!text && attachments.length === 0) return;
    if (eventType === "C2C_MESSAGE_CREATE") {
      const openid = String(d.author?.user_openid || d.author?.id || "");
      if (!openid) return;
      await this.emitInbound({
        platform: "qq",
        messageId: String(d.id || `qq-${Date.now()}`),
        chatId: `c2c:${openid}`,
        chatType: "dm",
        senderId: openid,
        text,
        attachments: attachments.length > 0 ? attachments : void 0,
        mentionedBot: true,
        timestamp: Date.now(),
        meta: { qqScope: "c2c", targetId: openid, msgId: d.id }
      });
    } else if (eventType === "GROUP_AT_MESSAGE_CREATE") {
      const groupOpenid = String(d.group_openid || "");
      const memberOpenid = String(d.author?.member_openid || "");
      if (!groupOpenid) return;
      await this.emitInbound({
        platform: "qq",
        messageId: String(d.id || `qqg-${Date.now()}`),
        chatId: `group:${groupOpenid}`,
        chatType: "group",
        senderId: memberOpenid,
        text,
        attachments: attachments.length > 0 ? attachments : void 0,
        mentionedBot: true,
        timestamp: Date.now(),
        meta: { qqScope: "group", targetId: groupOpenid, msgId: d.id }
      });
    } else if (eventType === "AT_MESSAGE_CREATE") {
      const channelId = String(d.channel_id || "");
      if (!channelId) return;
      await this.emitInbound({
        platform: "qq",
        messageId: String(d.id || `qqch-${Date.now()}`),
        chatId: `channel:${channelId}`,
        chatType: "group",
        senderId: String(d.author?.id || ""),
        senderName: d.author?.username,
        text,
        attachments: attachments.length > 0 ? attachments : void 0,
        mentionedBot: true,
        timestamp: Date.now(),
        meta: { qqScope: "channel", targetId: channelId, msgId: d.id }
      });
    }
  }
  async uploadOfficialRichMedia(params) {
    const { base, token, scope, targetId, attachment } = params;
    const resolved = await resolveOutboundMedia(attachment);
    const fileType = resolved.kind === "image" ? 1 : resolved.kind === "video" ? 2 : resolved.kind === "voice" || resolved.kind === "audio" ? 3 : 4;
    const uploadPath = scope === "group" ? `/v2/groups/${encodeURIComponent(targetId)}/files` : `/v2/users/${encodeURIComponent(targetId)}/files`;
    const body = {
      file_type: fileType,
      srv_send_msg: false,
      file_data: Buffer.from(resolved.bytes).toString("base64")
    };
    if (attachment.url && !attachment.localPath && !attachment.data) {
      delete body.file_data;
      body.url = attachment.url;
    }
    const res = await fetch(`${base}${uploadPath}`, {
      method: "POST",
      headers: {
        authorization: `QQBot ${token}`,
        "content-type": "application/json"
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      throw new Error(`QQ \u5BCC\u5A92\u4F53\u4E0A\u4F20\u5931\u8D25 (${res.status}): ${await res.text()}`);
    }
    const data = await res.json();
    if (!data.file_info) {
      throw new Error(`QQ \u5BCC\u5A92\u4F53\u4E0A\u4F20\u672A\u8FD4\u56DE file_info: ${data.message || JSON.stringify(data)}`);
    }
    return data.file_info;
  }
  // ── Mode 2: OneBot v11 (Forward & Reverse WS) ──────────────────────────────
  async runOneBotForwardLoop(config, signal) {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const headers = {};
        if (config.onebotToken) {
          headers.authorization = `Bearer ${config.onebotToken}`;
        }
        await new Promise((resolve4, reject) => {
          const ws = new WebSocket4(config.onebotWsUrl, { headers });
          this.ws = ws;
          let settled = false;
          const finish = (err) => {
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve4();
            }
          };
          const onAbort = () => {
            ws.close();
            finish();
          };
          signal.addEventListener("abort", onAbort, { once: true });
          ws.on("open", () => {
            attempt = 0;
            this.setState("connected");
            this.logger.info("[dsh-imbot:qq] OneBot v11 Forward WS connected.");
          });
          ws.on("message", (raw) => {
            void this.handleOneBotPayload(raw.toString());
          });
          ws.on("error", (err) => {
            signal.removeEventListener("abort", onAbort);
            finish(err);
          });
          ws.on("close", () => {
            signal.removeEventListener("abort", onAbort);
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:qq] OneBot v11 reconnecting (#${attempt}): ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 1500, 3e4), signal);
      }
    }
  }
  async handleUpgrade(req, socket, head) {
    const cfg = this.getConfig();
    if (cfg.mode !== "onebot11" || cfg.onebotMode !== "reverse" || !this.reverseWss) {
      socket.write("HTTP/1.1 404 Not Found\r\n\r\n");
      socket.destroy();
      return;
    }
    if (cfg.onebotToken) {
      const auth = String(req.headers.authorization || "");
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      const token = auth.startsWith("Bearer ") ? auth.slice(7) : url.searchParams.get("access_token") || "";
      if (token !== cfg.onebotToken) {
        socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
        socket.destroy();
        return;
      }
    }
    this.reverseWss.handleUpgrade(req, socket, head, (ws) => {
      this.reverseClient = ws;
      this.setState("connected");
      this.logger.info("[dsh-imbot:qq] OneBot v11 Reverse WS client connected.");
      ws.on("message", (raw) => {
        void this.handleOneBotPayload(raw.toString());
      });
      ws.on("close", () => {
        if (this.reverseClient === ws) {
          this.reverseClient = null;
          this.setState("connecting", "OneBot v11 \u53CD\u5411\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u7B49\u5F85\u91CD\u8FDE");
        }
      });
    });
  }
  async handleOneBotPayload(raw) {
    try {
      const ev = JSON.parse(raw);
      if (ev.self_id) this.botId = String(ev.self_id);
      if (ev.post_type === "notice" && (ev.notice_type === "group_upload" || ev.notice_type === "offline_file")) {
        const fileObj = ev.file ?? {};
        const isGroup2 = ev.notice_type === "group_upload";
        const url = fileObj.url ? String(fileObj.url) : "";
        const name2 = fileObj.name ? String(fileObj.name) : `qq_file_${Date.now()}`;
        const attachments2 = [];
        if (url && /^https?:\/\//i.test(url)) {
          try {
            attachments2.push(
              await downloadMediaToFile({
                url,
                dataDir: this.store.dataDir,
                platform: "qq",
                kind: "file",
                filename: name2
              })
            );
          } catch {
            attachments2.push({ kind: "file", filename: name2, url, size: fileObj.size ? Number(fileObj.size) : void 0 });
          }
        } else {
          attachments2.push({ kind: "file", filename: name2, size: fileObj.size ? Number(fileObj.size) : void 0 });
        }
        await this.emitInbound({
          platform: "qq",
          messageId: `ob-file-${ev.time || Date.now()}-${fileObj.id || name2}`,
          chatId: isGroup2 ? `ob-group:${ev.group_id}` : `ob-private:${ev.user_id}`,
          chatType: isGroup2 ? "group" : "dm",
          senderId: String(ev.user_id || ""),
          text: "",
          attachments: attachments2,
          mentionedBot: !isGroup2,
          timestamp: ev.time ? Number(ev.time) * 1e3 : Date.now(),
          meta: {
            onebotType: isGroup2 ? "group" : "private",
            targetId: isGroup2 ? Number(ev.group_id) : Number(ev.user_id)
          }
        });
        return;
      }
      if (ev.post_type !== "message") return;
      const isGroup = ev.message_type === "group";
      const selfId = String(ev.self_id || this.botId || "");
      const segments = Array.isArray(ev.message) ? ev.message : parseCqSegments(typeof ev.raw_message === "string" ? ev.raw_message : String(ev.message || ""));
      const textParts = [];
      const attachments = [];
      let mentionedBot = !isGroup;
      for (const seg of segments) {
        const type = String(seg.type || "").toLowerCase();
        const data = seg.data ?? {};
        if (type === "text" && data.text) {
          textParts.push(String(data.text));
        } else if (type === "at") {
          if (selfId && String(data.qq) === selfId) mentionedBot = true;
        } else if (type === "image" || type === "record" || type === "file" || type === "video") {
          const kind = type === "image" ? "image" : type === "record" ? "voice" : type === "video" ? "video" : "file";
          const mediaUrl = String(data.url || (typeof data.file === "string" && /^https?:\/\//i.test(data.file) ? data.file : ""));
          const filename = String(data.name || data.file || "").replace(/^https?:\/\/.*\//, "") || void 0;
          if (mediaUrl) {
            try {
              const downloaded = await downloadMediaToFile({
                url: mediaUrl,
                dataDir: this.store.dataDir,
                platform: "qq",
                kind,
                filename
              });
              attachments.push(downloaded);
            } catch (err) {
              this.logger.warn(`[dsh-imbot:qq] Failed to download OneBot ${type}:`, err);
              attachments.push({ kind, filename, url: mediaUrl });
            }
          } else if (data.path || data.file) {
            attachments.push({ kind, filename, localPath: data.path ? String(data.path) : void 0 });
          }
        }
      }
      const cleanText = textParts.join("").trim();
      if (!cleanText && attachments.length === 0) return;
      const chatId = isGroup ? `ob-group:${ev.group_id}` : `ob-private:${ev.user_id}`;
      await this.emitInbound({
        platform: "qq",
        messageId: String(ev.message_id || `ob-${Date.now()}`),
        chatId,
        chatType: isGroup ? "group" : "dm",
        senderId: String(ev.user_id || ""),
        senderName: ev.sender?.card || ev.sender?.nickname,
        text: cleanText,
        attachments: attachments.length > 0 ? attachments : void 0,
        mentionedBot,
        timestamp: ev.time ? Number(ev.time) * 1e3 : Date.now(),
        meta: {
          onebotType: isGroup ? "group" : "private",
          targetId: isGroup ? Number(ev.group_id) : Number(ev.user_id)
        }
      });
    } catch (err) {
      this.logger.warn("[dsh-imbot:qq] OneBot event error:", err);
    }
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    if (cfg.mode === "onebot11") {
      const sock = cfg.onebotMode === "reverse" ? this.reverseClient : this.ws;
      if (!sock || sock.readyState !== WebSocket4.OPEN) {
        throw new Error("OneBot v11 WebSocket \u5C1A\u672A\u8FDE\u63A5");
      }
      const isGroup2 = message.chatId.startsWith("ob-group:");
      const targetId2 = Number(message.chatId.replace(/^ob-(group|private):/, ""));
      const sendAction = isGroup2 ? "send_group_msg" : "send_private_msg";
      const targetKey = isGroup2 ? "group_id" : "user_id";
      const msgSegments = [];
      if (message.text.trim()) {
        msgSegments.push({ type: "text", data: { text: message.text } });
      }
      const fileAttachments = [];
      for (const att of message.attachments ?? []) {
        if (att.kind === "file") {
          fileAttachments.push(att);
          continue;
        }
        const resolved = await resolveOutboundMedia(att);
        const fileSpec = att.url && !att.localPath && !att.data ? att.url : `base64://${Buffer.from(resolved.bytes).toString("base64")}`;
        if (resolved.kind === "image") {
          msgSegments.push({ type: "image", data: { file: fileSpec } });
        } else if (resolved.kind === "voice" || resolved.kind === "audio") {
          sock.send(
            JSON.stringify({
              action: sendAction,
              params: { [targetKey]: targetId2, message: [{ type: "record", data: { file: fileSpec } }] },
              echo: `imbot_rec_${Date.now()}`
            })
          );
        } else if (resolved.kind === "video") {
          sock.send(
            JSON.stringify({
              action: sendAction,
              params: { [targetKey]: targetId2, message: [{ type: "video", data: { file: fileSpec } }] },
              echo: `imbot_vid_${Date.now()}`
            })
          );
        }
      }
      if (msgSegments.length > 0) {
        sock.send(
          JSON.stringify({
            action: sendAction,
            params: {
              [targetKey]: targetId2,
              message: msgSegments
            },
            echo: `imbot_${Date.now()}`
          })
        );
      }
      for (const fileAtt of fileAttachments) {
        const resolved = await resolveOutboundMedia(fileAtt);
        let localPath = resolved.localPath;
        if (!localPath) {
          const saved = await saveMediaFile({
            dataDir: this.store.dataDir,
            platform: "qq",
            bytes: resolved.bytes,
            filename: resolved.filename,
            mimeType: resolved.mimeType,
            kind: "file"
          });
          localPath = saved.localPath;
        }
        sock.send(
          JSON.stringify({
            action: isGroup2 ? "upload_group_file" : "upload_private_file",
            params: {
              [targetKey]: targetId2,
              file: localPath,
              name: resolved.filename
            },
            echo: `imbot_file_${Date.now()}`
          })
        );
      }
      this.recordOutbound();
      return {};
    }
    const token = await this.getOfficialAccessToken(cfg);
    const base = this.officialApiBase(cfg);
    const isProactive = Boolean(message.meta?.proactive);
    const msgId = isProactive ? message.replyToMessageId : message.meta?.msgId || message.replyToMessageId;
    const isGroup = message.chatId.startsWith("group:");
    const isChannel = message.chatId.startsWith("channel:");
    const targetId = message.chatId.replace(/^(group|channel|c2c):/, "");
    const msgUrl = isGroup ? `${base}/v2/groups/${encodeURIComponent(targetId)}/messages` : isChannel ? `${base}/channels/${encodeURIComponent(targetId)}/messages` : `${base}/v2/users/${encodeURIComponent(targetId)}/messages`;
    if (message.text.trim()) {
      const res = await fetch(msgUrl, {
        method: "POST",
        headers: {
          authorization: `QQBot ${token}`,
          "content-type": "application/json"
        },
        body: JSON.stringify({
          content: message.text,
          msg_type: 0,
          msg_seq: this.msgSeqCounter++,
          ...msgId ? { msg_id: msgId } : {}
        })
      });
      if (!res.ok) {
        throw new Error(`QQ \u5B98\u65B9\u673A\u5668\u4EBA\u53D1\u9001\u6587\u672C\u5931\u8D25 (${res.status}): ${await res.text()}`);
      }
    }
    for (const att of message.attachments ?? []) {
      if (isChannel) {
        const resolved = await resolveOutboundMedia(att);
        if (resolved.kind === "image") {
          const form = new FormData();
          if (msgId) form.append("msg_id", msgId);
          if (att.caption) form.append("content", att.caption);
          form.append("file_image", new Blob([Buffer.from(resolved.bytes)], { type: resolved.mimeType }), resolved.filename);
          const res2 = await fetch(msgUrl, {
            method: "POST",
            headers: { authorization: `QQBot ${token}` },
            body: form
          });
          if (!res2.ok) {
            throw new Error(`QQ \u9891\u9053\u53D1\u9001\u56FE\u7247\u5931\u8D25 (${res2.status}): ${await res2.text()}`);
          }
        }
        continue;
      }
      const fileInfo = await this.uploadOfficialRichMedia({
        base,
        token,
        scope: isGroup ? "group" : "c2c",
        targetId,
        attachment: att
      });
      const res = await fetch(msgUrl, {
        method: "POST",
        headers: {
          authorization: `QQBot ${token}`,
          "content-type": "application/json"
        },
        body: JSON.stringify({
          content: att.caption || " ",
          msg_type: 7,
          media: { file_info: fileInfo },
          msg_seq: this.msgSeqCounter++,
          ...msgId ? { msg_id: msgId } : {}
        })
      });
      if (!res.ok) {
        throw new Error(`QQ \u5B98\u65B9\u673A\u5668\u4EBA\u53D1\u9001\u5BCC\u5A92\u4F53\u5931\u8D25 (${res.status}): ${await res.text()}`);
      }
    }
    this.recordOutbound();
    return {};
  }
};

// src/adapters/slack.ts
import WebSocket5 from "ws";
var SlackAdapter = class extends BaseChannelAdapter {
  platform = "slack";
  ws = null;
  botUserId = "";
  async slackApi(token, method, payload, signal) {
    const res = await fetch(`https://slack.com/api/${method}`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json; charset=utf-8"
      },
      body: JSON.stringify(payload ?? {}),
      signal
    });
    const data = await res.json();
    if (!data.ok) {
      throw new Error(`Slack ${method} failed: ${data.error || res.status}`);
    }
    return data;
  }
  async onStart(config, signal) {
    if (!config.botToken || !config.appToken) {
      throw new Error("Slack Socket Mode \u9700\u8981\u914D\u7F6E Bot Token (xoxb-...) \u548C App Token (xapp-...)");
    }
    const auth = await this.slackApi(
      config.botToken,
      "auth.test",
      {},
      signal
    );
    this.botUserId = auth.user_id || "";
    this.botId = this.botUserId;
    this.botName = auth.user ? `${auth.user} (${auth.team || "Slack"})` : "Slack Bot";
    void this.runSocketLoop(config, signal);
  }
  async onStop() {
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
      }
      this.ws = null;
    }
  }
  async runSocketLoop(config, signal) {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const opened = await this.slackApi(
          config.appToken,
          "apps.connections.open",
          {},
          signal
        );
        await new Promise((resolve4, reject) => {
          const ws = new WebSocket5(opened.url);
          this.ws = ws;
          let settled = false;
          const finish = (err) => {
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve4();
            }
          };
          const onAbort = () => {
            ws.close();
            finish();
          };
          signal.addEventListener("abort", onAbort, { once: true });
          ws.on("open", () => {
            attempt = 0;
            this.setState("connected");
            this.logger.info("[dsh-imbot:slack] Socket Mode connected.");
          });
          ws.on("message", (raw) => {
            try {
              const envelope = JSON.parse(raw.toString());
              if (envelope.envelope_id && ws.readyState === WebSocket5.OPEN) {
                ws.send(JSON.stringify({ envelope_id: envelope.envelope_id }));
              }
              if (envelope.type === "disconnect") {
                ws.close();
                return;
              }
              if (envelope.type === "events_api") {
                void this.handleEvent(envelope.payload?.event);
              } else if (envelope.type === "interactive") {
                void this.handleInteractive(envelope.payload);
              }
            } catch (err) {
              this.logger.warn("[dsh-imbot:slack] Envelope parse error:", err);
            }
          });
          ws.on("error", (err) => {
            signal.removeEventListener("abort", onAbort);
            finish(err);
          });
          ws.on("close", () => {
            signal.removeEventListener("abort", onAbort);
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:slack] Reconnecting (#${attempt}): ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 1500, 6e4), signal);
      }
    }
  }
  async handleEvent(ev) {
    if (!ev) return;
    if (ev.bot_id || ev.subtype || ev.user === this.botUserId) return;
    if (ev.type !== "message" && ev.type !== "app_mention") return;
    const channel = String(ev.channel || "");
    const user = String(ev.user || "");
    const rawText = String(ev.text || "");
    if (!channel || !user || !rawText) return;
    const isDm = ev.channel_type === "im" || channel.startsWith("D");
    const mentionedBot = isDm || ev.type === "app_mention" || this.botUserId !== "" && rawText.includes(`<@${this.botUserId}>`);
    const text = stripMentions(rawText);
    if (!text) return;
    await this.emitInbound({
      platform: "slack",
      messageId: String(ev.ts || `slk-${Date.now()}`),
      chatId: channel,
      chatType: isDm ? "dm" : "group",
      senderId: user,
      text,
      mentionedBot,
      timestamp: ev.ts ? Math.round(Number(ev.ts) * 1e3) : Date.now(),
      meta: { threadTs: ev.thread_ts || (isDm ? void 0 : ev.ts) }
    });
  }
  async handleInteractive(payload) {
    if (!payload || payload.type !== "block_actions") return;
    const action = payload.actions?.[0];
    const value = String(action?.value || action?.action_id || "");
    const match = value.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
    if (!match) return;
    await this.emitApprovalCallback({
      platform: "slack",
      chatId: String(payload.channel?.id || ""),
      senderId: String(payload.user?.id || ""),
      approvalId: match[2],
      decision: match[1].toLowerCase() === "approve" ? "approved" : "rejected",
      messageId: payload.message?.ts ? String(payload.message.ts) : void 0,
      meta: { threadTs: payload.message?.thread_ts }
    });
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    const payload = {
      channel: message.chatId,
      text: message.text,
      ...message.meta?.threadTs ? { thread_ts: message.meta.threadTs } : {}
    };
    if (message.buttons && message.buttons.length > 0) {
      payload.blocks = [
        {
          type: "section",
          text: { type: "mrkdwn", text: message.text }
        },
        {
          type: "actions",
          elements: message.buttons.map((b) => ({
            type: "button",
            text: { type: "plain_text", text: b.label },
            action_id: b.id,
            value: b.id,
            ...b.style === "primary" ? { style: "primary" } : b.style === "danger" ? { style: "danger" } : {}
          }))
        }
      ];
    }
    const res = await this.slackApi(cfg.botToken, "chat.postMessage", payload);
    this.recordOutbound();
    return { messageId: res.ts, meta: { threadTs: message.meta?.threadTs } };
  }
  async editMessage(handle, message) {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    await this.slackApi(cfg.botToken, "chat.update", {
      channel: message.chatId,
      ts: handle.messageId,
      text: message.text
    });
  }
};

// src/adapters/telegram.ts
var TelegramApiError = class extends Error {
  constructor(message, errorCode, retryAfterSec) {
    super(message);
    this.errorCode = errorCode;
    this.retryAfterSec = retryAfterSec;
    this.name = "TelegramApiError";
  }
};
function formatNetworkError(err) {
  if (!(err instanceof Error)) return String(err);
  const parts = [err.message || err.name || "Error"];
  const cause = err.cause;
  if (cause && typeof cause === "object") {
    const c = cause;
    if (Array.isArray(c.errors) && c.errors.length > 0) {
      const sub = c.errors.map((e) => {
        const item = e;
        return item.code || item.message || String(e);
      }).filter(Boolean).slice(0, 2).join(", ");
      if (sub) parts.push(`(${sub})`);
    } else {
      const detail = [c.code, c.message].filter(Boolean).join(": ");
      if (detail && !err.message.includes(detail)) {
        parts.push(`(${detail})`);
      }
    }
  }
  return parts.join(" ");
}
function isTelegramParseError(err) {
  if (!(err instanceof TelegramApiError) || err.errorCode !== 400) return false;
  const msg = err.message.toLowerCase();
  return msg.includes("can't parse entities") || msg.includes("parse entities") || msg.includes("unsupported start tag") || msg.includes("unexpected end tag");
}
function isTransientTelegramError(err) {
  if (err instanceof TelegramApiError) {
    const code = err.errorCode ?? 0;
    if (code === 429 || code >= 500) return true;
    return false;
  }
  const text = formatNetworkError(err).toLowerCase();
  return text.includes("fetch failed") || text.includes("timeout") || text.includes("timed out") || text.includes("econnreset") || text.includes("econnrefused") || text.includes("etimedout") || text.includes("epipe") || text.includes("enotfound") || text.includes("eai_again") || text.includes("ehostunreach") || text.includes("enetunreach") || text.includes("und_err_") || text.includes("other side closed") || text.includes("socket") || text.includes("network");
}
var TelegramAdapter = class extends BaseChannelAdapter {
  platform = "telegram";
  botUsername = "";
  get webhookPath() {
    return "/api/imbot/webhook/telegram";
  }
  apiBase(cfg) {
    return (cfg.apiBaseUrl || "https://api.telegram.org").replace(/\/+$/, "");
  }
  apiUrl(cfg, method) {
    return `${this.apiBase(cfg)}/bot${cfg.botToken}/${method}`;
  }
  createRequestSignal(parentSignal, timeoutMs) {
    const controller = new AbortController();
    let timedOut = false;
    const onParentAbort = () => controller.abort(parentSignal?.reason);
    if (parentSignal) {
      if (parentSignal.aborted) {
        controller.abort(parentSignal.reason);
      } else {
        parentSignal.addEventListener("abort", onParentAbort, { once: true });
      }
    }
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort(new Error(`Telegram request timeout after ${timeoutMs}ms`));
    }, timeoutMs);
    timer.unref?.();
    return {
      signal: controller.signal,
      isTimedOut: () => timedOut,
      cleanup: () => {
        clearTimeout(timer);
        if (parentSignal) parentSignal.removeEventListener("abort", onParentAbort);
      }
    };
  }
  async parseTelegramResponse(method, res) {
    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : void 0;
    } catch {
      throw new TelegramApiError(
        `Telegram ${method} HTTP ${res.status}: ${text.slice(0, 160) || res.statusText || "non-JSON response"}`,
        res.status
      );
    }
    if (!data?.ok) {
      const code = data?.error_code ?? res.status;
      const retryAfter = typeof data?.parameters?.retry_after === "number" && data.parameters.retry_after > 0 ? data.parameters.retry_after : void 0;
      throw new TelegramApiError(
        `Telegram ${method} failed (${code}): ${data?.description || res.statusText || ""}`.trim(),
        code,
        retryAfter
      );
    }
    return data.result;
  }
  async callApi(cfg, method, payload, signal, options) {
    const timeoutMs = options?.timeoutMs ?? 2e4;
    const maxRetries = options?.maxRetries ?? 2;
    let attempt = 0;
    while (true) {
      const reqSig = this.createRequestSignal(signal, timeoutMs);
      try {
        const headers = { "content-type": "application/json" };
        if (options?.closeConnection || attempt > 0) {
          headers.connection = "close";
        }
        const res = await fetch(this.apiUrl(cfg, method), {
          method: "POST",
          headers,
          body: JSON.stringify(payload ?? {}),
          signal: reqSig.signal
        });
        return await this.parseTelegramResponse(method, res);
      } catch (err) {
        if (signal?.aborted) throw err;
        const normalizedErr = reqSig.isTimedOut() ? new Error(`Telegram ${method} timed out after ${Math.round(timeoutMs / 1e3)}s`) : err;
        if (attempt < maxRetries && isTransientTelegramError(normalizedErr)) {
          attempt += 1;
          const delayMs = normalizedErr instanceof TelegramApiError && normalizedErr.retryAfterSec ? normalizedErr.retryAfterSec * 1e3 : 400 * attempt;
          this.logger.warn(
            `[dsh-imbot:telegram] ${method} transient error (retry ${attempt}/${maxRetries}): ${formatNetworkError(normalizedErr)}`
          );
          await sleep(delayMs, signal);
          continue;
        }
        throw normalizedErr;
      } finally {
        reqSig.cleanup();
      }
    }
  }
  async callMultipartApi(cfg, method, form, signal, options) {
    const timeoutMs = options?.timeoutMs ?? 6e4;
    const maxRetries = options?.maxRetries ?? 1;
    let attempt = 0;
    while (true) {
      const reqSig = this.createRequestSignal(signal, timeoutMs);
      try {
        const res = await fetch(this.apiUrl(cfg, method), {
          method: "POST",
          headers: attempt > 0 ? { connection: "close" } : void 0,
          body: form,
          signal: reqSig.signal
        });
        return await this.parseTelegramResponse(method, res);
      } catch (err) {
        if (signal?.aborted) throw err;
        const normalizedErr = reqSig.isTimedOut() ? new Error(`Telegram ${method} upload timed out after ${Math.round(timeoutMs / 1e3)}s`) : err;
        if (attempt < maxRetries && isTransientTelegramError(normalizedErr)) {
          attempt += 1;
          await sleep(500 * attempt, signal);
          continue;
        }
        throw normalizedErr;
      } finally {
        reqSig.cleanup();
      }
    }
  }
  async onStart(config, signal) {
    if (!config.botToken) {
      throw new Error("Telegram \u6E20\u9053\u9700\u8981\u914D\u7F6E Bot Token");
    }
    const me = await this.callApi(config, "getMe", {}, signal, {
      timeoutMs: 15e3,
      maxRetries: 2
    });
    this.botId = String(me.id);
    this.botUsername = me.username || "";
    this.botName = me.username ? `@${me.username}` : me.first_name || "Telegram Bot";
    if (config.mode === "webhook") {
      this.setState("connected");
      return;
    }
    await this.callApi(config, "deleteWebhook", { drop_pending_updates: false }, signal, {
      timeoutMs: 5e3,
      closeConnection: true,
      maxRetries: 0
    }).catch(() => {
    });
    this.setState("connected");
    void this.runPollingLoop(config, signal);
  }
  async onStop() {
  }
  async runPollingLoop(config, signal) {
    let offset = Number(this.store.getCursor("telegram:offset") || "0");
    let attempt = 0;
    while (!signal.aborted) {
      const pollTimeoutSec = this.state === "connected" ? 15 : 5;
      try {
        const updates = await this.callApi(
          config,
          "getUpdates",
          {
            offset: offset > 0 ? offset : void 0,
            timeout: pollTimeoutSec,
            allowed_updates: ["message", "callback_query"]
          },
          signal,
          {
            timeoutMs: (pollTimeoutSec + 15) * 1e3,
            closeConnection: true,
            maxRetries: 0
          }
        );
        attempt = 0;
        if (this.state !== "connected") this.setState("connected");
        for (const update of updates) {
          if (typeof update.update_id === "number" && update.update_id >= offset) {
            offset = update.update_id + 1;
            await this.store.setCursor("telegram:offset", String(offset));
          }
          await this.handleUpdate(config, update);
        }
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const rawMsg = formatNetworkError(err);
        const isConflict = err instanceof TelegramApiError ? err.errorCode === 409 : rawMsg.includes("(409)");
        const transient = !isConflict && isTransientTelegramError(err);
        const msg = isConflict ? "409 \u51B2\u7A81\uFF1A\u8BE5 Bot Token \u6B63\u88AB\u5176\u4ED6\u7A0B\u5E8F/\u8BBE\u5907\uFF08\u5982 OpenClaw \u6216\u65E7\u8FDB\u7A0B\uFF09\u540C\u65F6\u8F6E\u8BE2\uFF0C\u8BF7\u505C\u6389\u53E6\u4E00\u5904\u6216\u7528 @BotFather \u65B0\u5EFA\u4E13\u7528 Bot\u3002" : rawMsg;
        if (transient && attempt <= 2) {
          this.logger.debug?.(`[dsh-imbot:telegram] Transient polling hiccup #${attempt}, retrying: ${msg}`);
          await sleep(attempt === 1 ? 400 : 1200, signal);
          continue;
        }
        this.logger.warn(`[dsh-imbot:telegram] Polling retry #${attempt}: ${msg}`);
        this.setState("error", msg);
        const retryAfterMs = err instanceof TelegramApiError && err.retryAfterSec ? err.retryAfterSec * 1e3 : void 0;
        await sleep(retryAfterMs ?? backoffMs(attempt, 1500, 3e4), signal);
      }
    }
  }
  async downloadTelegramFile(config, fileId, kind, filename, durationSec) {
    const fileInfo = await this.callApi(config, "getFile", {
      file_id: fileId
    });
    if (!fileInfo.file_path) {
      throw new Error(`Telegram getFile did not return file_path for ${fileId}`);
    }
    const downloadUrl = `${this.apiBase(config)}/file/bot${config.botToken}/${fileInfo.file_path}`;
    const resolvedName = filename || fileInfo.file_path.split("/").pop() || `tg_${kind}_${Date.now()}`;
    const att = await downloadMediaToFile({
      url: downloadUrl,
      dataDir: this.store.dataDir,
      platform: "telegram",
      kind,
      filename: resolvedName
    });
    if (durationSec) att.durationSec = durationSec;
    return att;
  }
  async extractInboundAttachments(config, msg) {
    const attachments = [];
    try {
      if (Array.isArray(msg.photo) && msg.photo.length > 0) {
        const best = msg.photo[msg.photo.length - 1];
        if (best?.file_id) {
          attachments.push(
            await this.downloadTelegramFile(config, String(best.file_id), "image", `tg_photo_${msg.message_id}.jpg`)
          );
        }
      }
      if (msg.voice?.file_id) {
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.voice.file_id),
            "voice",
            `tg_voice_${msg.message_id}.ogg`,
            msg.voice.duration ? Number(msg.voice.duration) : void 0
          )
        );
      }
      if (msg.audio?.file_id) {
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.audio.file_id),
            "audio",
            msg.audio.file_name ? String(msg.audio.file_name) : `tg_audio_${msg.message_id}.mp3`,
            msg.audio.duration ? Number(msg.audio.duration) : void 0
          )
        );
      }
      if (msg.document?.file_id) {
        const mime = String(msg.document.mime_type || "");
        const kind = mime.startsWith("image/") ? "image" : mime.startsWith("audio/") ? "audio" : "file";
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.document.file_id),
            kind,
            msg.document.file_name ? String(msg.document.file_name) : `tg_doc_${msg.message_id}`
          )
        );
      }
      if (msg.video?.file_id) {
        attachments.push(
          await this.downloadTelegramFile(
            config,
            String(msg.video.file_id),
            "video",
            msg.video.file_name ? String(msg.video.file_name) : `tg_video_${msg.message_id}.mp4`,
            msg.video.duration ? Number(msg.video.duration) : void 0
          )
        );
      }
    } catch (err) {
      this.logger.warn("[dsh-imbot:telegram] Failed to download inbound media:", err);
    }
    return attachments;
  }
  async handleUpdate(config, update) {
    if (update.callback_query) {
      const cq = update.callback_query;
      const dataStr = String(cq.data || "");
      const match = dataStr.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
      if (match) {
        const decision = match[1].toLowerCase() === "approve" ? "approved" : "rejected";
        const approvalId = match[2];
        const chatId2 = String(cq.message?.chat?.id || "");
        const senderId2 = String(cq.from?.id || "");
        const notice = await this.emitApprovalCallback({
          platform: "telegram",
          chatId: chatId2,
          senderId: senderId2,
          approvalId,
          decision,
          callbackId: String(cq.id),
          messageId: cq.message?.message_id ? String(cq.message.message_id) : void 0
        });
        await this.callApi(config, "answerCallbackQuery", {
          callback_query_id: cq.id,
          text: notice.slice(0, 180)
        }).catch(() => {
        });
      }
      return;
    }
    const msg = update.message;
    if (!msg) return;
    const rawText = String(msg.text || msg.caption || "");
    const attachments = await this.extractInboundAttachments(config, msg);
    if (!rawText.trim() && attachments.length === 0) return;
    const chatType = msg.chat?.type === "private" ? "dm" : "group";
    const chatId = String(msg.chat?.id || "");
    const senderId = String(msg.from?.id || "");
    const mentionToken = this.botUsername ? `@${this.botUsername}` : "";
    const isReplyToBot = Boolean(
      msg.reply_to_message?.from?.id && String(msg.reply_to_message.from.id) === this.botId
    );
    const mentionedBot = chatType === "dm" || isReplyToBot || mentionToken !== "" && rawText.toLowerCase().includes(mentionToken.toLowerCase());
    const text = mentionToken ? rawText.replace(new RegExp(mentionToken, "ig"), "").trim() : rawText.trim();
    if (!text && attachments.length === 0) return;
    const senderName = [msg.from?.first_name, msg.from?.last_name].filter(Boolean).join(" ") || msg.from?.username;
    await this.emitInbound({
      platform: "telegram",
      messageId: String(msg.message_id),
      chatId,
      chatType,
      senderId,
      senderName,
      text,
      attachments: attachments.length > 0 ? attachments : void 0,
      mentionedBot,
      timestamp: msg.date ? Number(msg.date) * 1e3 : Date.now()
    });
  }
  async sendTyping(chatId) {
    const cfg = this.getConfig();
    if (!cfg.botToken) return;
    await this.callApi(cfg, "sendChatAction", { chat_id: chatId, action: "typing" }, void 0, {
      timeoutMs: 8e3,
      maxRetries: 0
    }).catch(() => {
    });
  }
  buildReplyMarkup(buttons) {
    if (!buttons || buttons.length === 0) return void 0;
    return {
      inline_keyboard: [
        buttons.map((b) => ({
          text: b.label,
          callback_data: b.id
        }))
      ]
    };
  }
  async sendSingleMedia(cfg, chatId, attachment, options) {
    const resolved = await resolveOutboundMedia(attachment);
    const methodAndField = {
      image: { method: "sendPhoto", field: "photo" },
      voice: { method: "sendVoice", field: "voice" },
      audio: { method: "sendAudio", field: "audio" },
      video: { method: "sendVideo", field: "video" },
      file: { method: "sendDocument", field: "document" }
    };
    const { method, field } = methodAndField[resolved.kind] ?? methodAndField.file;
    const rawCaption = options.caption || attachment.caption;
    const useHtml = Boolean(rawCaption) && options.format !== "plain";
    const buildForm = (asHtml) => {
      const form = new FormData();
      form.append("chat_id", chatId);
      form.append(field, new Blob([Buffer.from(resolved.bytes)], { type: resolved.mimeType }), resolved.filename);
      if (rawCaption) {
        const clipped = rawCaption.slice(0, 1024);
        if (asHtml) {
          form.append("caption", markdownToTelegramHtml(clipped));
          form.append("parse_mode", "HTML");
        } else {
          form.append("caption", clipped);
        }
      }
      if (options.replyToMessageId) form.append("reply_to_message_id", options.replyToMessageId);
      if (options.replyMarkup) form.append("reply_markup", JSON.stringify(options.replyMarkup));
      return form;
    };
    let sent;
    try {
      sent = await this.callMultipartApi(cfg, method, buildForm(useHtml));
    } catch (err) {
      if (useHtml && isTelegramParseError(err)) {
        sent = await this.callMultipartApi(cfg, method, buildForm(false));
      } else {
        throw err;
      }
    }
    return sent?.message_id ? String(sent.message_id) : void 0;
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    const attachments = message.attachments ?? [];
    const markup = this.buildReplyMarkup(message.buttons);
    const useHtml = message.format !== "plain";
    let lastMsgId;
    if (attachments.length === 1 && message.text.trim().length <= 1e3) {
      lastMsgId = await this.sendSingleMedia(cfg, message.chatId, attachments[0], {
        caption: message.text.trim() || void 0,
        format: message.format,
        replyToMessageId: message.replyToMessageId,
        replyMarkup: markup
      });
      this.recordOutbound();
      return { messageId: lastMsgId };
    }
    if (message.text.trim()) {
      const payload = {
        chat_id: message.chatId,
        text: useHtml ? markdownToTelegramHtml(message.text) : message.text,
        ...useHtml ? { parse_mode: "HTML" } : {},
        ...message.replyToMessageId ? { reply_to_message_id: Number(message.replyToMessageId) } : {},
        ...markup ? { reply_markup: markup } : {}
      };
      let sent;
      try {
        sent = await this.callApi(cfg, "sendMessage", payload);
      } catch (err) {
        if (payload.parse_mode && isTelegramParseError(err)) {
          delete payload.parse_mode;
          payload.text = message.text;
          try {
            sent = await this.callApi(cfg, "sendMessage", payload);
          } catch (plainErr) {
            if (payload.reply_to_message_id) {
              delete payload.reply_to_message_id;
              sent = await this.callApi(cfg, "sendMessage", payload);
            } else {
              throw plainErr;
            }
          }
        } else if (payload.reply_to_message_id) {
          delete payload.reply_to_message_id;
          try {
            sent = await this.callApi(cfg, "sendMessage", payload);
          } catch (retryErr) {
            if (payload.parse_mode && isTelegramParseError(retryErr)) {
              delete payload.parse_mode;
              payload.text = message.text;
              sent = await this.callApi(cfg, "sendMessage", payload);
            } else {
              throw retryErr;
            }
          }
        } else {
          throw err;
        }
      }
      lastMsgId = String(sent.message_id);
    }
    for (let i = 0; i < attachments.length; i++) {
      lastMsgId = await this.sendSingleMedia(cfg, message.chatId, attachments[i], {
        format: message.format,
        replyToMessageId: i === 0 && !message.text.trim() ? message.replyToMessageId : void 0
      });
    }
    this.recordOutbound();
    return { messageId: lastMsgId };
  }
  async editMessage(handle, message) {
    if (!handle.messageId) return;
    const cfg = this.getConfig();
    const useHtml = message.format !== "plain";
    const payload = {
      chat_id: message.chatId,
      message_id: Number(handle.messageId),
      text: useHtml ? markdownToTelegramHtml(message.text) : message.text,
      ...useHtml ? { parse_mode: "HTML" } : {}
    };
    try {
      await this.callApi(cfg, "editMessageText", payload);
    } catch (err) {
      if (String(err).includes("message is not modified")) return;
      if (payload.parse_mode && isTelegramParseError(err)) {
        delete payload.parse_mode;
        payload.text = message.text;
        try {
          await this.callApi(cfg, "editMessageText", payload);
          return;
        } catch (plainErr) {
          if (String(plainErr).includes("message is not modified")) return;
          throw plainErr;
        }
      }
      throw err;
    }
  }
  async handleWebhook(req, res) {
    const cfg = this.getConfig();
    if (cfg.webhookSecret) {
      const header = String(req.headers["x-telegram-bot-api-secret-token"] || "");
      if (!safeStringEqual(header, cfg.webhookSecret)) {
        res.writeHead(403);
        res.end("invalid secret token");
        return;
      }
    }
    const body = JSON.parse((await readHttpBody(req)).toString("utf8"));
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    void this.handleUpdate(cfg, body);
  }
};

// src/adapters/wechat.ts
import { randomBytes as randomBytes4 } from "node:crypto";
var WeChatAdapter = class extends BaseChannelAdapter {
  platform = "wechat";
  contextTokens = /* @__PURE__ */ new Map();
  qrPollAbort = null;
  oaAccessToken = "";
  oaAccessTokenExp = 0;
  get webhookPath() {
    return "/api/imbot/webhook/wechat";
  }
  randomUinHeader() {
    const n = randomBytes4(4).readUInt32BE(0);
    return Buffer.from(String(n), "utf8").toString("base64");
  }
  ilinkHeaders(botToken) {
    return {
      "content-type": "application/json",
      AuthorizationType: "ilink_bot_token",
      Authorization: `Bearer ${botToken}`,
      "X-WECHAT-UIN": this.randomUinHeader()
    };
  }
  ilinkBaseUrl(cfg) {
    return (cfg.ilinkBaseUrl || "https://ilinkai.weixin.qq.com").replace(/\/+$/, "");
  }
  ilinkCdnBaseUrl(cfg) {
    return (cfg.ilinkCdnBaseUrl || "https://novac2c.cdn.weixin.qq.com/c2c").replace(/\/+$/, "");
  }
  contextTokenKey(chatId) {
    return `wechat:context_token:${chatId}`;
  }
  resolveContextToken(chatId, meta) {
    const fromMeta = typeof meta?.contextToken === "string" ? meta.contextToken : "";
    if (fromMeta) return fromMeta;
    const cached = this.contextTokens.get(chatId);
    if (cached) return cached;
    const persisted = this.store.getCursor(this.contextTokenKey(chatId)) || "";
    if (persisted) {
      this.contextTokens.set(chatId, persisted);
    }
    return persisted;
  }
  async onStart(config, signal) {
    if (config.mode === "webhook") {
      if (!config.webhookToken) {
        throw new Error("\u5FAE\u4FE1 Webhook \u6A21\u5F0F\u9700\u8981\u914D\u7F6E webhookToken");
      }
      this.botId = config.appId || "wechat-webhook";
      this.botName = "WeChat Webhook";
      this.setState("connected");
      return;
    }
    if (!config.botToken) {
      this.setState("qr_required");
      this.setQr({
        status: "idle",
        message: "\u8BF7\u70B9\u51FB\u300C\u751F\u6210\u5FAE\u4FE1\u626B\u7801\u4E8C\u7EF4\u7801\u300D\u5B8C\u6210 iLink \u767B\u5F55\u7ED1\u5B9A\u3002",
        updatedAt: Date.now()
      });
      return;
    }
    this.botId = config.botAccountId || "wechat-ilink";
    this.botName = "WeChat (iLink)";
    this.setState("connected");
    void this.runIlinkPollLoop(config, signal);
  }
  async onStop() {
    if (this.qrPollAbort) {
      this.qrPollAbort.abort();
      this.qrPollAbort = null;
    }
  }
  async startQrLogin() {
    const cfg = this.getConfig();
    if (cfg.mode !== "ilink") {
      throw new Error("\u626B\u7801\u767B\u5F55\u4EC5\u9002\u7528\u4E8E\u5FAE\u4FE1 iLink \u6A21\u5F0F");
    }
    if (this.qrPollAbort) {
      this.qrPollAbort.abort();
    }
    this.qrPollAbort = new AbortController();
    const signal = this.qrPollAbort.signal;
    const baseUrl = this.ilinkBaseUrl(cfg);
    const res = await fetch(`${baseUrl}/ilink/bot/get_bot_qrcode?bot_type=3`, {
      method: "GET",
      headers: { "X-WECHAT-UIN": this.randomUinHeader() },
      signal
    });
    if (!res.ok) {
      throw new Error(`\u83B7\u53D6\u5FAE\u4FE1\u4E8C\u7EF4\u7801\u5931\u8D25 (${res.status}): ${await res.text()}`);
    }
    const data = await res.json();
    if (!data.qrcode || !data.qrcode_img_content) {
      throw new Error(`\u5FAE\u4FE1\u8FD4\u56DE\u5F02\u5E38\uFF1A${data.errmsg || JSON.stringify(data)}`);
    }
    const qrDataUrl = await generateQrDataUrl(data.qrcode_img_content);
    const state = {
      status: "waiting",
      qrText: data.qrcode_img_content,
      qrDataUrl,
      message: "\u8BF7\u4F7F\u7528\u5FAE\u4FE1\u626B\u63CF\u4E8C\u7EF4\u7801\u5E76\u786E\u8BA4\u767B\u5F55",
      updatedAt: Date.now()
    };
    this.setQr(state);
    void this.pollIlinkQrStatus(baseUrl, data.qrcode, signal);
    return state;
  }
  async pollIlinkQrStatus(baseUrl, qrcode, signal) {
    const deadline = Date.now() + 5 * 6e4;
    while (!signal.aborted && Date.now() < deadline) {
      try {
        const res = await fetch(
          `${baseUrl}/ilink/bot/get_qrcode_status?qrcode=${encodeURIComponent(qrcode)}`,
          {
            method: "GET",
            headers: { "X-WECHAT-UIN": this.randomUinHeader() },
            signal
          }
        );
        if (res.ok) {
          const data = await res.json();
          if (data.status === "scaned" || data.status === "scanned") {
            this.setQr({
              ...this.qr,
              status: "scanned",
              message: "\u5DF2\u626B\u7801\uFF0C\u8BF7\u5728\u5FAE\u4FE1\u5BA2\u6237\u7AEF\u70B9\u51FB\u786E\u8BA4\u767B\u5F55",
              updatedAt: Date.now()
            });
          } else if (data.status === "confirmed" && data.bot_token) {
            this.setQr({
              status: "confirmed",
              message: "\u5FAE\u4FE1\u767B\u5F55\u6210\u529F\uFF0C\u6B63\u5728\u542F\u52A8\u957F\u8F6E\u8BE2\u2026",
              updatedAt: Date.now()
            });
            await this.store.updateChannelConfig("wechat", {
              enabled: true,
              mode: "ilink",
              botToken: data.bot_token,
              botAccountId: data.ilink_bot_id || data.account_id || "",
              ...data.baseurl ? { ilinkBaseUrl: data.baseurl } : {}
            });
            await this.start();
            return;
          } else if (data.status === "expired") {
            this.setQr({ status: "expired", message: "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210", updatedAt: Date.now() });
            return;
          }
        }
      } catch (err) {
        if (signal.aborted) return;
        this.logger.warn("[dsh-imbot:wechat] QR status poll error:", err);
      }
      await sleep(2e3, signal);
    }
    if (!signal.aborted) {
      this.setQr({ status: "expired", message: "\u4E8C\u7EF4\u7801\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210", updatedAt: Date.now() });
    }
  }
  async runIlinkPollLoop(config, signal) {
    const baseUrl = this.ilinkBaseUrl(config);
    let cursor = this.store.getCursor("wechat:ilink_buf") || "";
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const res = await fetch(`${baseUrl}/ilink/bot/getupdates`, {
          method: "POST",
          headers: this.ilinkHeaders(config.botToken),
          body: JSON.stringify({
            get_updates_buf: cursor,
            base_info: { channel_version: "1.0.0" }
          }),
          signal
        });
        if (res.status === 401 || res.status === 403) {
          this.setState("qr_required", "\u5FAE\u4FE1 iLink Token \u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801\u767B\u5F55");
          return;
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${await res.text()}`);
        }
        const data = await res.json();
        if (data.errcode && data.errcode !== 0) {
          if (data.errcode === -14) {
            this.setState("qr_required", "\u5FAE\u4FE1\u4F1A\u8BDD\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801");
            return;
          }
          throw new Error(`iLink error ${data.errcode}: ${data.errmsg || ""}`);
        }
        attempt = 0;
        if (this.state !== "connected") this.setState("connected");
        if (typeof data.get_updates_buf === "string" && data.get_updates_buf !== cursor) {
          cursor = data.get_updates_buf;
          await this.store.setCursor("wechat:ilink_buf", cursor);
        }
        for (const raw of data.msgs ?? []) {
          await this.handleIlinkMessage(config, raw);
        }
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:wechat] iLink poll retry #${attempt}: ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 1500, 3e4), signal);
      }
    }
  }
  /** Download and AES-128-ECB decrypt an inbound WeChat iLink CDN media object. */
  async downloadIlinkMedia(params) {
    const { cfg, media, fallbackAesKey, fallbackUrl, kind, filename } = params;
    const downloadUrl = media?.full_url || (media?.encrypt_query_param ? `${this.ilinkCdnBaseUrl(cfg)}/download?encrypted_query_param=${encodeURIComponent(media.encrypt_query_param)}` : fallbackUrl);
    if (!downloadUrl) return void 0;
    const res = await fetch(downloadUrl);
    if (!res.ok) {
      throw new Error(`\u5FAE\u4FE1 CDN \u4E0B\u8F7D\u5931\u8D25 (${res.status})`);
    }
    let bytes = new Uint8Array(await res.arrayBuffer());
    const aesKeyRaw = fallbackAesKey || media?.aes_key;
    if (aesKeyRaw) {
      const key = parseAes128Key(aesKeyRaw);
      bytes = new Uint8Array(aes128EcbDecrypt(bytes, key));
    }
    const mimeType = detectMimeType(bytes, filename);
    const saved = await saveMediaFile({
      dataDir: this.store.dataDir,
      platform: "wechat",
      bytes,
      filename,
      mimeType,
      kind
    });
    return {
      kind,
      filename: saved.filename,
      mimeType: saved.mimeType,
      size: saved.size,
      localPath: saved.localPath,
      data: bytes
    };
  }
  /** Encrypt and upload an outbound attachment to WeChat iLink CDN via `/ilink/bot/getuploadurl`. */
  async uploadIlinkMedia(cfg, toUserId, attachment) {
    const resolved = await resolveOutboundMedia(attachment);
    const aesKey = randomBytes4(16);
    const filekey = randomBytes4(16).toString("hex");
    const encrypted = aes128EcbEncrypt(resolved.bytes, aesKey);
    const rawsize = resolved.bytes.byteLength;
    const filesize = encrypted.byteLength;
    const rawfilemd5 = md5Hex(resolved.bytes);
    const mediaTypeNum = resolved.kind === "image" ? 1 : resolved.kind === "video" ? 2 : resolved.kind === "voice" || resolved.kind === "audio" ? 4 : 3;
    const urlRes = await fetch(`${this.ilinkBaseUrl(cfg)}/ilink/bot/getuploadurl`, {
      method: "POST",
      headers: this.ilinkHeaders(cfg.botToken),
      body: JSON.stringify({
        filekey,
        media_type: mediaTypeNum,
        to_user_id: toUserId,
        rawsize,
        rawfilemd5,
        filesize,
        aeskey: aesKey.toString("hex"),
        no_need_thumb: true,
        base_info: { channel_version: "1.0.0" }
      })
    });
    if (!urlRes.ok) {
      throw new Error(`\u5FAE\u4FE1 getuploadurl \u5931\u8D25 (${urlRes.status}): ${await urlRes.text()}`);
    }
    const uploadMeta = await urlRes.json();
    if (uploadMeta.errcode && uploadMeta.errcode !== 0) {
      throw new Error(`\u5FAE\u4FE1 getuploadurl \u9519\u8BEF (${uploadMeta.errcode}): ${uploadMeta.errmsg || ""}`);
    }
    const uploadUrl = uploadMeta.upload_full_url || (uploadMeta.upload_param ? `${this.ilinkCdnBaseUrl(cfg)}/upload?encrypted_query_param=${encodeURIComponent(uploadMeta.upload_param)}&filekey=${encodeURIComponent(filekey)}` : "");
    if (!uploadUrl) {
      throw new Error("\u5FAE\u4FE1 getuploadurl \u672A\u8FD4\u56DE\u4E0A\u4F20\u5730\u5740");
    }
    const cdnRes = await fetch(uploadUrl, {
      method: "POST",
      headers: { "content-type": "application/octet-stream" },
      body: new Uint8Array(encrypted)
    });
    if (!cdnRes.ok) {
      throw new Error(`\u5FAE\u4FE1 CDN \u4E0A\u4F20\u5931\u8D25 (${cdnRes.status}): ${await cdnRes.text()}`);
    }
    const downloadParam = cdnRes.headers.get("x-encrypted-param") || cdnRes.headers.get("x-download-param") || uploadMeta.upload_param || "";
    if (!downloadParam) {
      throw new Error("\u5FAE\u4FE1 CDN \u4E0A\u4F20\u54CD\u5E94\u7F3A\u5C11 x-encrypted-param");
    }
    return {
      kind: resolved.kind,
      encryptQueryParam: downloadParam,
      aesKeyBase64: aesKey.toString("base64"),
      rawSize: rawsize,
      cipherSize: filesize,
      filename: resolved.filename
    };
  }
  async handleIlinkMessage(cfg, raw) {
    if (raw.message_type === 2) return;
    const senderId = raw.from_user_id || "";
    if (!senderId) return;
    const chatId = raw.group_id || senderId;
    const chatType = raw.group_id ? "group" : "dm";
    if (raw.context_token) {
      this.contextTokens.set(chatId, raw.context_token);
      await this.store.setCursor(this.contextTokenKey(chatId), raw.context_token);
    }
    const textParts = [];
    if (raw.text) textParts.push(raw.text);
    const attachments = [];
    for (const item of raw.item_list ?? []) {
      try {
        if (item.type === 1 && item.text_item?.text) {
          textParts.push(item.text_item.text);
        } else if (item.type === 2 && item.image_item) {
          const att = await this.downloadIlinkMedia({
            cfg,
            media: item.image_item.media,
            fallbackAesKey: item.image_item.aeskey,
            fallbackUrl: item.image_item.url,
            kind: "image"
          });
          if (att) attachments.push(att);
        } else if (item.type === 3 && item.voice_item) {
          const transcript = item.voice_item.text?.trim() || void 0;
          const durationSec = item.voice_item.playtime ? Math.round(item.voice_item.playtime / 1e3) : void 0;
          let att;
          if (item.voice_item.media?.encrypt_query_param || item.voice_item.media?.full_url) {
            att = await this.downloadIlinkMedia({
              cfg,
              media: item.voice_item.media,
              kind: "voice",
              filename: `wechat_voice_${Date.now()}.silk`
            }).catch(() => void 0);
          }
          attachments.push({
            ...att ?? { kind: "voice", mimeType: "audio/silk" },
            durationSec,
            transcript
          });
          if (transcript) textParts.push(transcript);
        } else if (item.type === 4 && item.file_item) {
          const att = await this.downloadIlinkMedia({
            cfg,
            media: item.file_item.media,
            kind: "file",
            filename: item.file_item.file_name || `wechat_file_${Date.now()}.bin`
          });
          if (att) attachments.push(att);
        } else if (item.type === 5 && item.video_item) {
          const att = await this.downloadIlinkMedia({
            cfg,
            media: item.video_item.media,
            kind: "video",
            filename: `wechat_video_${Date.now()}.mp4`
          });
          if (att) attachments.push(att);
        }
      } catch (err) {
        this.logger.warn(`[dsh-imbot:wechat] Failed to process inbound item type=${item.type}:`, err);
      }
    }
    const text = textParts.join("\n").trim();
    if (!text && attachments.length === 0) return;
    await this.emitInbound({
      platform: "wechat",
      messageId: String(raw.message_id || raw.msg_id || `wx-${Date.now()}`),
      chatId,
      chatType,
      senderId,
      senderName: raw.from_user_name,
      text,
      attachments: attachments.length > 0 ? attachments : void 0,
      mentionedBot: chatType === "dm",
      timestamp: raw.create_time ? raw.create_time * 1e3 : Date.now(),
      meta: { contextToken: raw.context_token }
    });
  }
  async sendTyping(chatId, meta) {
    const cfg = this.getConfig();
    if (cfg.mode !== "ilink" || !cfg.botToken) return;
    const contextToken = this.resolveContextToken(chatId, meta);
    if (!contextToken) return;
    await fetch(`${this.ilinkBaseUrl(cfg)}/ilink/bot/sendtyping`, {
      method: "POST",
      headers: this.ilinkHeaders(cfg.botToken),
      body: JSON.stringify({
        ilink_user_id: chatId,
        context_token: contextToken,
        status: 1
      })
    }).catch(() => {
    });
  }
  async sendIlinkItem(cfg, toUserId, contextToken, item) {
    const clientId = `dsh-imbot-${Date.now()}-${randomBytes4(4).toString("hex")}`;
    const res = await fetch(`${this.ilinkBaseUrl(cfg)}/ilink/bot/sendmessage`, {
      method: "POST",
      headers: this.ilinkHeaders(cfg.botToken),
      body: JSON.stringify({
        msg: {
          from_user_id: "",
          to_user_id: toUserId,
          client_id: clientId,
          message_type: 2,
          message_state: 2,
          item_list: [item],
          ...contextToken ? { context_token: contextToken } : {}
        },
        base_info: { channel_version: "1.0.3" }
      })
    });
    const rawBody = await res.text();
    if (!res.ok) {
      throw new Error(`\u5FAE\u4FE1 iLink \u53D1\u9001\u5931\u8D25 (${res.status}): ${rawBody}`);
    }
    if (rawBody.trim()) {
      try {
        const data = JSON.parse(rawBody);
        const code = data.errcode ?? data.ret ?? 0;
        if (code !== 0) {
          throw new Error(`\u5FAE\u4FE1 iLink \u53D1\u9001\u4E1A\u52A1\u5931\u8D25 (${code}): ${data.errmsg || rawBody}`);
        }
      } catch (err) {
        if (err instanceof Error && err.message.startsWith("\u5FAE\u4FE1 iLink \u53D1\u9001\u4E1A\u52A1\u5931\u8D25")) {
          throw err;
        }
      }
    }
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    if (cfg.mode === "webhook") {
      if (message.text.trim()) {
        await this.sendOfficialAccountKfMessage(cfg, message.chatId, {
          msgtype: "text",
          text: { content: message.text }
        });
      }
      for (const att of message.attachments ?? []) {
        await this.sendOfficialAccountMedia(cfg, message.chatId, att);
      }
      this.recordOutbound();
      return {};
    }
    if (!cfg.botToken) {
      throw new Error("\u5FAE\u4FE1 iLink \u5C1A\u672A\u767B\u5F55\uFF0C\u8BF7\u5148\u626B\u7801\u83B7\u53D6 botToken");
    }
    const contextToken = this.resolveContextToken(message.chatId, message.meta);
    if (message.text.trim()) {
      await this.sendIlinkItem(cfg, message.chatId, contextToken, {
        type: 1,
        text_item: { text: message.text }
      });
    }
    for (const att of message.attachments ?? []) {
      const uploaded = await this.uploadIlinkMedia(cfg, message.chatId, att);
      const mediaRef = {
        encrypt_query_param: uploaded.encryptQueryParam,
        aes_key: uploaded.aesKeyBase64,
        encrypt_type: 1
      };
      if (uploaded.kind === "image") {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 2,
          image_item: { media: mediaRef, mid_size: uploaded.cipherSize }
        });
      } else if (uploaded.kind === "voice" || uploaded.kind === "audio") {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 3,
          voice_item: { media: mediaRef }
        });
      } else if (uploaded.kind === "video") {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 5,
          video_item: { media: mediaRef, video_size: uploaded.cipherSize }
        });
      } else {
        await this.sendIlinkItem(cfg, message.chatId, contextToken, {
          type: 4,
          file_item: {
            media: mediaRef,
            file_name: uploaded.filename,
            len: String(uploaded.rawSize)
          }
        });
      }
    }
    this.recordOutbound();
    return {};
  }
  // ── Official Account / Customer Service Webhook Mode ──────────────────────
  async getOfficialAccountToken(cfg) {
    if (this.oaAccessToken && Date.now() < this.oaAccessTokenExp - 6e4) {
      return this.oaAccessToken;
    }
    if (!cfg.appId || !cfg.appSecret) {
      throw new Error("\u5FAE\u4FE1\u516C\u4F17\u53F7\u6A21\u5F0F\u9700\u8981\u914D\u7F6E appId \u548C appSecret");
    }
    const url = `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${encodeURIComponent(cfg.appId)}&secret=${encodeURIComponent(cfg.appSecret)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.access_token) {
      throw new Error(`\u83B7\u53D6\u5FAE\u4FE1 access_token \u5931\u8D25\uFF1A${data.errmsg || JSON.stringify(data)}`);
    }
    this.oaAccessToken = data.access_token;
    this.oaAccessTokenExp = Date.now() + (data.expires_in ?? 7200) * 1e3;
    return this.oaAccessToken;
  }
  async sendOfficialAccountKfMessage(cfg, openId, payload) {
    const token = await this.getOfficialAccountToken(cfg);
    const res = await fetch(
      `https://api.weixin.qq.com/cgi-bin/message/custom/send?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ touser: openId, ...payload })
      }
    );
    const data = await res.json();
    if (data.errcode && data.errcode !== 0) {
      throw new Error(`\u5FAE\u4FE1\u5BA2\u670D\u53D1\u9001\u5931\u8D25 (${data.errcode}): ${data.errmsg || ""}`);
    }
  }
  async sendOfficialAccountMedia(cfg, openId, att) {
    const resolved = await resolveOutboundMedia(att);
    const wxType = resolved.kind === "image" ? "image" : resolved.kind === "voice" || resolved.kind === "audio" ? "voice" : null;
    if (!wxType) {
      await this.sendOfficialAccountKfMessage(cfg, openId, {
        msgtype: "text",
        text: { content: `\u{1F4CE} \u9644\u4EF6\u6587\u4EF6\uFF1A${resolved.filename}${att.url ? `
${att.url}` : ""}` }
      });
      return;
    }
    const token = await this.getOfficialAccountToken(cfg);
    const form = new FormData();
    form.append("media", new Blob([Buffer.from(resolved.bytes)], { type: resolved.mimeType }), resolved.filename);
    const uploadRes = await fetch(
      `https://api.weixin.qq.com/cgi-bin/media/upload?access_token=${encodeURIComponent(token)}&type=${wxType}`,
      { method: "POST", body: form }
    );
    const uploadData = await uploadRes.json();
    if (!uploadData.media_id) {
      throw new Error(`\u5FAE\u4FE1\u4E34\u65F6\u7D20\u6750\u4E0A\u4F20\u5931\u8D25: ${uploadData.errmsg || JSON.stringify(uploadData)}`);
    }
    await this.sendOfficialAccountKfMessage(cfg, openId, {
      msgtype: wxType,
      [wxType]: { media_id: uploadData.media_id }
    });
  }
  async handleWebhook(req, res) {
    const cfg = this.getConfig();
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const signature = url.searchParams.get("signature") || "";
    const msgSignature = url.searchParams.get("msg_signature") || "";
    const timestamp = url.searchParams.get("timestamp") || "";
    const nonce = url.searchParams.get("nonce") || "";
    const echostr = url.searchParams.get("echostr") || "";
    if ((req.method ?? "GET").toUpperCase() === "GET") {
      const expected = wxSignature([cfg.webhookToken, timestamp, nonce]);
      if (!cfg.webhookToken || !safeStringEqual(expected, signature)) {
        res.writeHead(403);
        res.end("invalid signature");
        return;
      }
      res.writeHead(200, { "content-type": "text/plain" });
      res.end(echostr);
      return;
    }
    const bodyStr = (await readHttpBody(req)).toString("utf8");
    let xml = bodyStr;
    const encrypt = extractXmlTag(bodyStr, "Encrypt");
    if (encrypt) {
      const expected = wxSignature([cfg.webhookToken, timestamp, nonce, encrypt]);
      if (!cfg.encodingAesKey || !safeStringEqual(expected, msgSignature)) {
        res.writeHead(403);
        res.end("invalid msg_signature");
        return;
      }
      xml = wxAesDecrypt(encrypt, cfg.encodingAesKey).message;
    } else {
      const expected = wxSignature([cfg.webhookToken, timestamp, nonce]);
      if (!cfg.webhookToken || !safeStringEqual(expected, signature)) {
        res.writeHead(403);
        res.end("invalid signature");
        return;
      }
    }
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("success");
    const msgType = extractXmlTag(xml, "MsgType");
    const fromUser = extractXmlTag(xml, "FromUserName");
    const msgId = extractXmlTag(xml, "MsgId") || `wxoa-${Date.now()}`;
    if (!fromUser) return;
    void this.processOfficialAccountXml(cfg, msgType, fromUser, msgId, xml).catch((err) => {
      this.logger.warn("[dsh-imbot:wechat] Webhook media processing error:", err);
    });
  }
  async processOfficialAccountXml(cfg, msgType, fromUser, msgId, xml) {
    let text = "";
    const attachments = [];
    if (msgType === "text") {
      text = extractXmlTag(xml, "Content");
    } else if (msgType === "image") {
      const picUrl = extractXmlTag(xml, "PicUrl");
      if (picUrl) {
        attachments.push(
          await downloadMediaToFile({
            url: picUrl,
            dataDir: this.store.dataDir,
            platform: "wechat",
            kind: "image"
          })
        );
      }
    } else if (msgType === "voice") {
      const recognition = extractXmlTag(xml, "Recognition");
      const mediaId = extractXmlTag(xml, "MediaId");
      const format = extractXmlTag(xml, "Format") || "amr";
      if (recognition) text = recognition;
      if (mediaId && cfg.appId && cfg.appSecret) {
        const token = await this.getOfficialAccountToken(cfg);
        const att = await downloadMediaToFile({
          url: `https://api.weixin.qq.com/cgi-bin/media/get?access_token=${encodeURIComponent(token)}&media_id=${encodeURIComponent(mediaId)}`,
          dataDir: this.store.dataDir,
          platform: "wechat",
          kind: "voice",
          filename: `wechat_voice_${msgId}.${format}`
        });
        att.transcript = recognition || void 0;
        attachments.push(att);
      } else if (recognition) {
        attachments.push({ kind: "voice", transcript: recognition });
      }
    } else if (msgType === "file" || msgType === "video") {
      const mediaId = extractXmlTag(xml, "MediaId");
      const title = extractXmlTag(xml, "Title") || `${msgType}_${msgId}`;
      if (mediaId && cfg.appId && cfg.appSecret) {
        const token = await this.getOfficialAccountToken(cfg);
        attachments.push(
          await downloadMediaToFile({
            url: `https://api.weixin.qq.com/cgi-bin/media/get?access_token=${encodeURIComponent(token)}&media_id=${encodeURIComponent(mediaId)}`,
            dataDir: this.store.dataDir,
            platform: "wechat",
            kind: msgType === "video" ? "video" : "file",
            filename: title
          })
        );
      }
    } else {
      return;
    }
    if (!text.trim() && attachments.length === 0) return;
    await this.emitInbound({
      platform: "wechat",
      messageId: msgId,
      chatId: fromUser,
      chatType: "dm",
      senderId: fromUser,
      text: text.trim(),
      attachments: attachments.length > 0 ? attachments : void 0,
      mentionedBot: true,
      timestamp: Date.now()
    });
  }
};

// src/adapters/wecom.ts
import { randomUUID as randomUUID3 } from "node:crypto";
import WebSocket6 from "ws";
var WeComAdapter = class extends BaseChannelAdapter {
  platform = "wecom";
  ws = null;
  pingTimer = null;
  latestReqIdByChat = /* @__PURE__ */ new Map();
  corpAccessToken = "";
  corpAccessTokenExp = 0;
  get webhookPath() {
    return "/api/imbot/webhook/wecom";
  }
  async onStart(config, signal) {
    if (config.mode === "app_webhook") {
      if (!config.corpId || !config.corpSecret || !config.agentId) {
        throw new Error("\u4F01\u4E1A\u5FAE\u4FE1\u81EA\u5EFA\u5E94\u7528\u6A21\u5F0F\u9700\u8981\u914D\u7F6E corpId\u3001agentId \u548C corpSecret");
      }
      this.botId = config.agentId;
      this.botName = "\u4F01\u4E1A\u5FAE\u4FE1\u81EA\u5EFA\u5E94\u7528";
      await this.getCorpAccessToken(config);
      this.setState("connected");
      return;
    }
    if (!config.botId || !config.botSecret) {
      throw new Error("\u4F01\u4E1A\u5FAE\u4FE1\u667A\u80FD\u673A\u5668\u4EBA\u957F\u8FDE\u63A5\u6A21\u5F0F\u9700\u8981\u914D\u7F6E botId \u548C botSecret");
    }
    this.botId = config.botId;
    this.botName = "\u4F01\u4E1A\u5FAE\u4FE1\u667A\u80FD\u673A\u5668\u4EBA";
    void this.runAiBotWsLoop(config, signal);
  }
  async onStop() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
      }
      this.ws = null;
    }
  }
  async runAiBotWsLoop(config, signal) {
    const wsUrl = config.wsUrl || "wss://openws.work.weixin.qq.com";
    let attempt = 0;
    while (!signal.aborted) {
      try {
        await new Promise((resolve4, reject) => {
          const ws = new WebSocket6(wsUrl);
          this.ws = ws;
          let settled = false;
          const finish = (err) => {
            if (this.pingTimer) {
              clearInterval(this.pingTimer);
              this.pingTimer = null;
            }
            if (this.ws === ws) this.ws = null;
            if (!settled) {
              settled = true;
              if (err) reject(err);
              else resolve4();
            }
          };
          const onAbort = () => {
            ws.close();
            finish();
          };
          signal.addEventListener("abort", onAbort, { once: true });
          ws.on("open", () => {
            ws.send(
              JSON.stringify({
                cmd: "aibot_subscribe",
                headers: { req_id: `sub_${randomUUID3().slice(0, 12)}` },
                body: {
                  bot_id: config.botId,
                  secret: config.botSecret
                }
              })
            );
            this.pingTimer = setInterval(() => {
              if (ws.readyState === WebSocket6.OPEN) {
                ws.send(
                  JSON.stringify({
                    cmd: "ping",
                    headers: { req_id: `ping_${Date.now()}` }
                  })
                );
              }
            }, 3e4);
          });
          ws.on("message", (raw) => {
            try {
              const frame = JSON.parse(raw.toString());
              this.handleAiBotFrame(frame, () => {
                attempt = 0;
                this.setState("connected");
              });
            } catch (err) {
              this.logger.warn("[dsh-imbot:wecom] Frame parse error:", err);
            }
          });
          ws.on("error", (err) => {
            signal.removeEventListener("abort", onAbort);
            finish(err);
          });
          ws.on("close", () => {
            signal.removeEventListener("abort", onAbort);
            finish();
          });
        });
      } catch (err) {
        if (signal.aborted) return;
        attempt += 1;
        const msg = err instanceof Error ? err.message : String(err);
        this.logger.warn(`[dsh-imbot:wecom] Reconnecting (#${attempt}): ${msg}`);
        this.setState("error", msg);
        await sleep(backoffMs(attempt, 1500, 6e4), signal);
      }
    }
  }
  handleAiBotFrame(frame, onSubscribed) {
    const cmd = String(frame.cmd || "");
    if (frame.errcode !== void 0 && !cmd) {
      if (frame.errcode === 0) {
        onSubscribed();
        this.logger.info("[dsh-imbot:wecom] Smart Bot WebSocket subscribed.");
      } else {
        this.setState("error", `\u4F01\u4E1A\u5FAE\u4FE1\u8BA2\u9605\u9274\u6743\u5931\u8D25 (${frame.errcode}): ${frame.errmsg || ""}`);
      }
      return;
    }
    if (cmd === "pong") return;
    if (cmd === "aibot_subscribe") {
      if ((frame.errcode ?? 0) === 0) {
        onSubscribed();
      } else {
        this.setState("error", `\u4F01\u4E1A\u5FAE\u4FE1\u8BA2\u9605\u5931\u8D25 (${frame.errcode}): ${frame.errmsg || ""}`);
      }
      return;
    }
    if (cmd === "aibot_msg_callback") {
      const reqId = String(frame.headers?.req_id || "");
      const body = frame.body ?? {};
      const chatType = body.chattype === "group" ? "group" : "dm";
      const senderId = String(body.from?.userid || "");
      const chatId = String(body.chatid || senderId);
      const rawText = String(body.text?.content || body.markdown?.content || "");
      const text = stripMentions(rawText);
      if (!chatId || !text) return;
      if (reqId) {
        this.latestReqIdByChat.set(chatId, reqId);
      }
      void this.emitInbound({
        platform: "wecom",
        messageId: String(body.msgid || reqId || `wecom-${Date.now()}`),
        chatId,
        chatType,
        senderId,
        text,
        mentionedBot: true,
        // WeCom Smart Bot only receives group messages when @mentioned
        timestamp: body.create_time ? Number(body.create_time) * 1e3 : Date.now(),
        meta: { reqId, chatType }
      });
    }
  }
  sendAiBotStreamFrame(reqId, streamId, content, finish) {
    if (!this.ws || this.ws.readyState !== WebSocket6.OPEN) {
      throw new Error("\u4F01\u4E1A\u5FAE\u4FE1\u667A\u80FD\u673A\u5668\u4EBA WebSocket \u672A\u8FDE\u63A5");
    }
    this.ws.send(
      JSON.stringify({
        cmd: "aibot_respond_msg",
        headers: { req_id: reqId },
        body: {
          msgtype: "stream",
          stream: {
            id: streamId,
            finish,
            content
          }
        }
      })
    );
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    if (cfg.mode === "aibot_ws") {
      const reqId = message.meta?.reqId || this.latestReqIdByChat.get(message.chatId);
      if (!reqId) {
        throw new Error("\u4F01\u4E1A\u5FAE\u4FE1\u667A\u80FD\u673A\u5668\u4EBA\u957F\u8FDE\u63A5\u7F3A\u5C11\u56DE\u590D\u4E0A\u4E0B\u6587 req_id");
      }
      const streamId = `stream_${randomUUID3().slice(0, 12)}`;
      const isStreaming = Boolean(message.meta?.streaming) && message.meta?.streamFinish !== true;
      this.sendAiBotStreamFrame(reqId, streamId, message.text, !isStreaming);
      this.recordOutbound();
      return { streamId, meta: { reqId, streamId } };
    }
    const token = await this.getCorpAccessToken(cfg);
    const res = await fetch(
      `https://qyapi.weixin.qq.com/cgi-bin/message/send?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          touser: message.chatId,
          msgtype: "markdown",
          agentid: Number(cfg.agentId),
          markdown: { content: message.text }
        })
      }
    );
    const data = await res.json();
    if (data.errcode && data.errcode !== 0) {
      throw new Error(`\u4F01\u4E1A\u5FAE\u4FE1\u53D1\u9001\u5931\u8D25 (${data.errcode}): ${data.errmsg || ""}`);
    }
    this.recordOutbound();
    return {};
  }
  async editMessage(handle, message) {
    const cfg = this.getConfig();
    if (cfg.mode !== "aibot_ws" || !handle.streamId) return;
    const reqId = handle.meta?.reqId || message.meta?.reqId;
    if (!reqId) return;
    const finish = message.meta?.streamFinish === true || message.meta?.streaming === false;
    this.sendAiBotStreamFrame(reqId, handle.streamId, message.text, finish);
  }
  // ── Traditional Self-Built App Webhook ────────────────────────────────────
  async getCorpAccessToken(cfg) {
    if (this.corpAccessToken && Date.now() < this.corpAccessTokenExp - 12e4) {
      return this.corpAccessToken;
    }
    const url = `https://qyapi.weixin.qq.com/cgi-bin/gettoken?corpid=${encodeURIComponent(cfg.corpId)}&corpsecret=${encodeURIComponent(cfg.corpSecret)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.errcode !== 0 || !data.access_token) {
      throw new Error(`\u83B7\u53D6\u4F01\u4E1A\u5FAE\u4FE1 access_token \u5931\u8D25: ${data.errmsg || JSON.stringify(data)}`);
    }
    this.corpAccessToken = data.access_token;
    this.corpAccessTokenExp = Date.now() + (data.expires_in ?? 7200) * 1e3;
    return this.corpAccessToken;
  }
  async handleWebhook(req, res) {
    const cfg = this.getConfig();
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const msgSignature = url.searchParams.get("msg_signature") || "";
    const timestamp = url.searchParams.get("timestamp") || "";
    const nonce = url.searchParams.get("nonce") || "";
    const echostr = url.searchParams.get("echostr") || "";
    if ((req.method ?? "GET").toUpperCase() === "GET") {
      const expected2 = wxSignature([cfg.callbackToken, timestamp, nonce, echostr]);
      if (!cfg.callbackToken || !cfg.encodingAesKey || !safeStringEqual(expected2, msgSignature)) {
        res.writeHead(403);
        res.end("invalid signature");
        return;
      }
      const { message } = wxAesDecrypt(echostr, cfg.encodingAesKey);
      res.writeHead(200, { "content-type": "text/plain" });
      res.end(message);
      return;
    }
    const bodyStr = (await readHttpBody(req)).toString("utf8");
    const encrypt = extractXmlTag(bodyStr, "Encrypt");
    const expected = wxSignature([cfg.callbackToken, timestamp, nonce, encrypt]);
    if (!encrypt || !cfg.callbackToken || !cfg.encodingAesKey || !safeStringEqual(expected, msgSignature)) {
      res.writeHead(403);
      res.end("invalid signature");
      return;
    }
    const { message: xml } = wxAesDecrypt(encrypt, cfg.encodingAesKey);
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("success");
    const msgType = extractXmlTag(xml, "MsgType");
    if (msgType !== "text") return;
    const fromUser = extractXmlTag(xml, "FromUserName");
    const content = extractXmlTag(xml, "Content");
    const msgId = extractXmlTag(xml, "MsgId") || `wecom-${Date.now()}`;
    if (!fromUser || !content) return;
    void this.emitInbound({
      platform: "wecom",
      messageId: msgId,
      chatId: fromUser,
      chatType: "dm",
      senderId: fromUser,
      text: content,
      mentionedBot: true,
      timestamp: Date.now()
    });
  }
};

// src/adapters/whatsapp.ts
import { join as join3 } from "node:path";
var WhatsAppAdapter = class extends BaseChannelAdapter {
  platform = "whatsapp";
  baileysSock = null;
  get webhookPath() {
    return "/api/imbot/webhook/whatsapp";
  }
  async onStart(config, signal) {
    if (config.mode === "baileys") {
      await this.startBaileys(signal);
      return;
    }
    if (!config.accessToken || !config.phoneNumberId) {
      throw new Error("WhatsApp Cloud API \u6A21\u5F0F\u9700\u8981\u914D\u7F6E Access Token \u548C Phone Number ID");
    }
    this.botId = config.phoneNumberId;
    this.botName = "WhatsApp Cloud API";
    this.setState("connected");
  }
  async onStop() {
    if (this.baileysSock) {
      try {
        this.baileysSock.end?.(void 0);
      } catch {
      }
      this.baileysSock = null;
    }
  }
  async startQrLogin() {
    const cfg = this.getConfig();
    if (cfg.mode !== "baileys") {
      throw new Error("\u8BF7\u5148\u5C06 WhatsApp \u6E20\u9053\u5207\u6362\u4E3A\u300C\u591A\u8BBE\u5907\u626B\u7801\u76F4\u8FDE (Baileys)\u300D\u6A21\u5F0F\u540E\u518D\u751F\u6210\u4E8C\u7EF4\u7801");
    }
    await this.store.updateChannelConfig("whatsapp", { enabled: true, mode: "baileys" });
    await this.start();
    return this.qr ?? {
      status: "waiting",
      message: "\u6B63\u5728\u521D\u59CB\u5316 Baileys \u8FDE\u63A5\u5E76\u7B49\u5F85\u4E8C\u7EF4\u7801\u2026",
      updatedAt: Date.now()
    };
  }
  async startBaileys(signal) {
    let baileys;
    try {
      const modName = "@whiskeysockets/baileys";
      baileys = await import(modName);
    } catch {
      const hint = "WhatsApp \u626B\u7801\u76F4\u8FDE\u6A21\u5F0F\u9700\u8981\u53EF\u9009\u4F9D\u8D56 @whiskeysockets/baileys\u3002\u8BF7\u5B89\u88C5\u8BE5\u5305\uFF0C\u6216\u6539\u7528\u96F6\u4F9D\u8D56\u7684 WhatsApp Cloud API \u6A21\u5F0F\u3002";
      this.setState("error", hint);
      this.setQr({ status: "error", message: hint, updatedAt: Date.now() });
      return;
    }
    const makeWASocket = baileys.default ?? baileys.makeWASocket;
    const useMultiFileAuthState = baileys.useMultiFileAuthState;
    const authDir = join3(this.store.dataDir, "whatsapp-auth");
    const { state, saveCreds } = await useMultiFileAuthState(authDir);
    const sock = makeWASocket({
      auth: state,
      printQRInTerminal: false,
      browser: ["DeepSeek Harness", "Chrome", "1.0.0"]
    });
    this.baileysSock = sock;
    signal.addEventListener(
      "abort",
      () => {
        try {
          sock.end?.(void 0);
        } catch {
        }
      },
      { once: true }
    );
    sock.ev.on("creds.update", saveCreds);
    sock.ev.on("connection.update", async (update) => {
      if (update.qr) {
        const qrDataUrl = await generateQrDataUrl(update.qr);
        this.setQr({
          status: "waiting",
          qrText: update.qr,
          qrDataUrl,
          message: "\u8BF7\u6253\u5F00\u624B\u673A WhatsApp \u2192 \u5DF2\u5173\u8054\u7684\u8BBE\u5907 \u2192 \u626B\u63CF\u6B64\u4E8C\u7EF4\u7801",
          updatedAt: Date.now()
        });
      }
      if (update.connection === "open") {
        this.botId = sock.user?.id || "whatsapp-baileys";
        this.botName = sock.user?.name || "WhatsApp (Baileys)";
        this.setQr({ status: "confirmed", message: "WhatsApp \u5DF2\u8FDE\u63A5", updatedAt: Date.now() });
        this.setState("connected");
      } else if (update.connection === "close" && !signal.aborted) {
        this.setState("disconnected", "WhatsApp \u8FDE\u63A5\u5DF2\u5173\u95ED");
      }
    });
    sock.ev.on("messages.upsert", async (upsert) => {
      for (const m of upsert.messages ?? []) {
        if (!m.message || m.key?.fromMe) continue;
        const jid = String(m.key?.remoteJid || "");
        const text = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || "";
        if (!jid || !text.trim()) continue;
        const isGroup = jid.endsWith("@g.us");
        const senderId = String(m.key?.participant || jid);
        await this.emitInbound({
          platform: "whatsapp",
          messageId: String(m.key?.id || `wa-${Date.now()}`),
          chatId: jid,
          chatType: isGroup ? "group" : "dm",
          senderId,
          senderName: m.pushName,
          text: text.trim(),
          mentionedBot: !isGroup,
          timestamp: m.messageTimestamp ? Number(m.messageTimestamp) * 1e3 : Date.now()
        });
      }
    });
  }
  async sendMessage(message) {
    const cfg = this.getConfig();
    if (cfg.mode === "baileys") {
      if (!this.baileysSock) {
        throw new Error("WhatsApp Baileys \u5C1A\u672A\u8FDE\u63A5");
      }
      const res2 = await this.baileysSock.sendMessage(message.chatId, { text: message.text });
      this.recordOutbound();
      return { messageId: res2?.key?.id };
    }
    const version = cfg.apiVersion || "v21.0";
    const url = `https://graph.facebook.com/${encodeURIComponent(version)}/${encodeURIComponent(cfg.phoneNumberId)}/messages`;
    let payload;
    if (message.buttons && message.buttons.length > 0) {
      payload = {
        messaging_product: "whatsapp",
        to: message.chatId,
        type: "interactive",
        interactive: {
          type: "button",
          body: { text: message.text.slice(0, 1024) },
          action: {
            buttons: message.buttons.slice(0, 3).map((b) => ({
              type: "reply",
              reply: { id: b.id, title: b.label.slice(0, 20) }
            }))
          }
        }
      };
    } else {
      payload = {
        messaging_product: "whatsapp",
        to: message.chatId,
        type: "text",
        text: { body: message.text }
      };
    }
    const res = await fetch(url, {
      method: "POST",
      headers: {
        authorization: `Bearer ${cfg.accessToken}`,
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`WhatsApp Cloud API \u53D1\u9001\u5931\u8D25 (${res.status}): ${await res.text()}`);
    }
    const data = await res.json();
    this.recordOutbound();
    return { messageId: data.messages?.[0]?.id };
  }
  async handleWebhook(req, res) {
    const cfg = this.getConfig();
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if ((req.method ?? "GET").toUpperCase() === "GET") {
      const mode = url.searchParams.get("hub.mode");
      const token = url.searchParams.get("hub.verify_token") || "";
      const challenge = url.searchParams.get("hub.challenge") || "";
      if (mode === "subscribe" && cfg.verifyToken && safeStringEqual(token, cfg.verifyToken)) {
        res.writeHead(200, { "content-type": "text/plain" });
        res.end(challenge);
        return;
      }
      res.writeHead(403);
      res.end("invalid verify token");
      return;
    }
    const rawBody = await readHttpBody(req);
    if (cfg.appSecret) {
      const sig = String(req.headers["x-hub-signature-256"] || "");
      if (!verifyHmacSha256(rawBody, cfg.appSecret, sig)) {
        res.writeHead(403);
        res.end("invalid signature");
        return;
      }
    }
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    const body = JSON.parse(rawBody.toString("utf8"));
    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        const value = change.value;
        const contacts = new Map(
          (value?.contacts ?? []).map((c) => [String(c.wa_id), String(c.profile?.name || "")])
        );
        for (const msg of value?.messages ?? []) {
          const from = String(msg.from || "");
          if (!from) continue;
          if (msg.type === "interactive" && msg.interactive?.button_reply?.id) {
            const btnId = String(msg.interactive.button_reply.id);
            const match = btnId.match(/^imbot:(approve|reject):([a-z0-9_-]+)$/i);
            if (match) {
              void this.emitApprovalCallback({
                platform: "whatsapp",
                chatId: from,
                senderId: from,
                approvalId: match[2],
                decision: match[1].toLowerCase() === "approve" ? "approved" : "rejected"
              });
              continue;
            }
          }
          if (msg.type === "text" && msg.text?.body) {
            void this.emitInbound({
              platform: "whatsapp",
              messageId: String(msg.id || `wac-${Date.now()}`),
              chatId: from,
              chatType: "dm",
              senderId: from,
              senderName: contacts.get(from) || void 0,
              text: String(msg.text.body).trim(),
              mentionedBot: true,
              timestamp: msg.timestamp ? Number(msg.timestamp) * 1e3 : Date.now()
            });
          }
        }
      }
    }
  }
};

// src/adapters/registry.ts
var ChannelRegistry = class {
  adapters;
  constructor(adapterCtx) {
    this.adapters = {
      wechat: new WeChatAdapter(adapterCtx),
      feishu: new FeishuAdapter(adapterCtx),
      wecom: new WeComAdapter(adapterCtx),
      dingtalk: new DingTalkAdapter(adapterCtx),
      qq: new QQAdapter(adapterCtx),
      telegram: new TelegramAdapter(adapterCtx),
      whatsapp: new WhatsAppAdapter(adapterCtx),
      slack: new SlackAdapter(adapterCtx),
      discord: new DiscordAdapter(adapterCtx),
      matrix: new MatrixAdapter(adapterCtx)
    };
  }
  getAdapter(platform) {
    return this.adapters[platform];
  }
  async startEnabled() {
    await Promise.allSettled(
      PLATFORMS.map(async (p) => {
        const status = this.adapters[p].getStatus();
        if (status.enabled) {
          await this.adapters[p].start();
        }
      })
    );
  }
  async stopAll() {
    await Promise.allSettled(PLATFORMS.map((p) => this.adapters[p].stop()));
  }
  getStatuses() {
    const out = {};
    for (const p of PLATFORMS) {
      out[p] = this.adapters[p].getStatus();
    }
    return out;
  }
  async startChannel(platform) {
    await this.adapters[platform].start();
  }
  async stopChannel(platform) {
    await this.adapters[platform].stop();
  }
  async restartChannel(platform) {
    await this.adapters[platform].stop();
    await this.adapters[platform].start();
  }
  async startQrLogin(platform) {
    return this.adapters[platform].startQrLogin();
  }
  async sendTestMessage(platform, chatId, text) {
    await this.adapters[platform].sendMessage({
      chatId,
      text,
      format: "markdown"
    });
  }
  async sendMediaMessage(platform, chatId, attachment, caption) {
    await this.adapters[platform].sendMessage({
      chatId,
      text: caption || "",
      attachments: [attachment],
      format: "markdown"
    });
  }
  async sendMessage(platform, message) {
    return this.adapters[platform].sendMessage(message);
  }
  async editMessage(platform, handle, message) {
    return this.adapters[platform].editMessage(handle, message);
  }
  async sendTyping(platform, chatId, meta) {
    return this.adapters[platform].sendTyping(chatId, meta);
  }
  async handleWebhook(platform, req, res) {
    return this.adapters[platform].handleWebhook(req, res);
  }
  async handleUpgrade(path, req, socket, head) {
    if (path.endsWith("/onebot")) {
      return this.adapters.qq.handleUpgrade(req, socket, head);
    }
    socket.destroy();
  }
};

// src/host/index.ts
var name = "dsh-imbot";
var inject = [];
var ImBotRuntime = class {
  constructor(ctx, config = {}) {
    this.ctx = ctx;
    this.config = config;
    this.store = new ImBotStore(config.dataDir);
    this.registry = new ChannelRegistry({
      logger: ctx.logger,
      store: this.store,
      callbacks: {
        onMessage: (msg) => this.bridge.handleInboundMessage(msg),
        onApprovalCallback: (ev) => this.bridge.handleApprovalCallback(ev)
      }
    });
    this.bridge = new DshImBridge(ctx, this.store, this.registry);
  }
  store;
  registry;
  bridge;
  started = false;
  startPromise = null;
  async ensureLoaded() {
    if (this.started) return;
    if (!this.startPromise) {
      this.startPromise = this.start();
    }
    return this.startPromise;
  }
  async start() {
    if (this.started) return;
    await this.store.load();
    this.bridge.install();
    if (this.config.autoStart !== false) {
      await this.registry.startEnabled();
    }
    this.started = true;
    this.ctx.logger.info(
      `[dsh-imbot] Ready (dataDir=${this.store.dataDir}, apiPrefix=${this.config.apiPrefix || "/api/imbot"}).`
    );
  }
  handleRpc(endpoint, payload) {
    return dispatchImBotRpc({
      ctx: this.ctx,
      store: this.store,
      approvals: this.bridge.approvals,
      controller: this.registry,
      getLogs: () => this.bridge.getLogs(),
      ensureReady: () => this.ensureLoaded(),
      endpoint,
      payload
    });
  }
  mountConnectionRpc(connCtx) {
    const conn = getOptionalService(connCtx, "connection");
    if (!conn) return () => {
    };
    const disposers = [];
    if (typeof conn.rpc?.handle === "function") {
      try {
        const dispose = conn.rpc.handle(
          "/imbot",
          async (endpoint, payload) => this.handleRpc(endpoint, payload),
          { authority: "trusted-host" }
        );
        if (typeof dispose === "function") {
          disposers.push(() => {
            void Promise.resolve(dispose()).catch(() => {
            });
          });
        }
        this.ctx.logger.info("[dsh-imbot] Mounted Connection RPC channel /imbot");
      } catch (err) {
        this.ctx.logger.warn("[dsh-imbot] Failed to mount Connection RPC /imbot:", err);
      }
    }
    if (typeof conn.fetch?.register === "function") {
      try {
        const dispose = conn.fetch.register({
          path: "/api/imbot.rpc",
          methods: ["POST"],
          requestBody: "buffered",
          fetch: async (request) => {
            try {
              const body = await request.json();
              const res = await this.handleRpc(String(body.endpoint || ""), body.payload);
              return Response.json(res);
            } catch (err) {
              return Response.json(
                { ok: false, error: { code: "bad-request", message: String(err), details: {} } },
                { status: 400 }
              );
            }
          }
        });
        if (typeof dispose === "function") disposers.push(dispose);
        this.ctx.logger.info("[dsh-imbot] Mounted Connection Fetch route /api/imbot.rpc");
      } catch (err) {
        this.ctx.logger.warn("[dsh-imbot] Failed to mount Connection Fetch /api/imbot.rpc:", err);
      }
    }
    return () => {
      for (const d of disposers) {
        try {
          d();
        } catch {
        }
      }
    };
  }
  mountHttpRoutes(httpCtx) {
    return registerImBotHttpRoutes({
      ctx: httpCtx,
      prefix: this.config.apiPrefix || "/api/imbot",
      store: this.store,
      approvals: this.bridge.approvals,
      controller: this.registry,
      getLogs: () => this.bridge.getLogs(),
      ensureReady: () => this.ensureLoaded()
    });
  }
  async dispose() {
    await this.registry.stopAll();
    await this.bridge.dispose();
    this.started = false;
    this.startPromise = null;
    this.ctx.logger.info("[dsh-imbot] Stopped.");
  }
};
function apply(ctx, config = {}) {
  const runtime = new ImBotRuntime(ctx, config);
  let connectionMounted = false;
  let httpRoutesMounted = false;
  ctx.effect(() => {
    void runtime.ensureLoaded().catch((err) => {
      ctx.logger.error("[dsh-imbot] Initialization failed:", err);
    });
    return () => {
      void runtime.dispose();
    };
  }, "dsh-imbot: runtime");
  if (typeof ctx.inject === "function") {
    const mountWebConnection = (webConnCtx, label) => {
      if (connectionMounted) return;
      connectionMounted = true;
      webConnCtx.effect(() => {
        const dispose = runtime.mountConnectionRpc(webConnCtx);
        return () => {
          connectionMounted = false;
          dispose();
        };
      }, `dsh-imbot: connection rpc (${label})`);
    };
    const mountWebHttpRoutes = (httpCtx, label) => {
      if (httpRoutesMounted) return;
      httpRoutesMounted = true;
      httpCtx.effect(() => {
        const dispose = runtime.mountHttpRoutes(httpCtx);
        return () => {
          httpRoutesMounted = false;
          dispose();
        };
      }, `dsh-imbot: http routes (${label})`);
    };
    ctx.inject(["connection", "webServer"], (webConnCtx) => mountWebConnection(webConnCtx, "webServer"));
    ctx.inject(["connection", "httpServer"], (webConnCtx) => mountWebConnection(webConnCtx, "httpServer"));
    ctx.inject(["connection"], (connCtx) => {
      if (connectionMounted) return;
      if (connCtx.get?.("webServer") !== void 0 || connCtx.get?.("httpServer") !== void 0) return;
      mountWebConnection(connCtx, "desktop");
    });
    ctx.inject(["webServer"], (httpCtx) => mountWebHttpRoutes(httpCtx, "webServer"));
    ctx.inject(["httpServer"], (httpCtx) => mountWebHttpRoutes(httpCtx, "httpServer"));
  } else if (getOptionalService(ctx, "webServer") || getOptionalService(ctx, "httpServer")) {
    ctx.effect(() => runtime.mountHttpRoutes(ctx), "dsh-imbot: http routes");
  }
}
var index_default = { name, inject, apply };
export {
  ApprovalBridge,
  ChannelRegistry,
  DshImBridge,
  ImBotRuntime,
  ImBotStore,
  PLATFORMS,
  PLATFORM_DESCRIPTORS,
  PLATFORM_MAP,
  apply,
  createBaseChannelConfig,
  createDefaultConfig,
  index_default as default,
  inject,
  mergeConfig,
  name
};
//# sourceMappingURL=index.js.map
