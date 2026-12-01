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

// js_tools/node_modules/gl-matrix/cjs/common.js
var require_common = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/common.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.RANDOM = exports2.EPSILON = exports2.ARRAY_TYPE = exports2.ANGLE_ORDER = void 0;
    exports2.equals = equals;
    exports2.round = round;
    exports2.setMatrixArrayType = setMatrixArrayType;
    exports2.toDegree = toDegree;
    exports2.toRadian = toRadian;
    var EPSILON = exports2.EPSILON = 1e-6;
    var ARRAY_TYPE = exports2.ARRAY_TYPE = typeof Float32Array !== "undefined" ? Float32Array : Array;
    var RANDOM = exports2.RANDOM = Math.random;
    var ANGLE_ORDER = exports2.ANGLE_ORDER = "zyx";
    function round(a) {
      if (a >= 0) return Math.round(a);
      return a % 0.5 === 0 ? Math.floor(a) : Math.round(a);
    }
    function setMatrixArrayType(type) {
      exports2.ARRAY_TYPE = ARRAY_TYPE = type;
    }
    var degree = Math.PI / 180;
    var radian = 180 / Math.PI;
    function toRadian(a) {
      return a * degree;
    }
    function toDegree(a) {
      return a * radian;
    }
    function equals(a, b2) {
      var tolerance = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : EPSILON;
      return Math.abs(a - b2) <= tolerance * Math.max(1, Math.abs(a), Math.abs(b2));
    }
  }
});

// js_tools/node_modules/gl-matrix/cjs/mat2.js
var require_mat2 = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/mat2.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.LDU = LDU;
    exports2.add = add;
    exports2.adjoint = adjoint;
    exports2.clone = clone;
    exports2.copy = copy;
    exports2.create = create;
    exports2.determinant = determinant;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.frob = frob;
    exports2.fromRotation = fromRotation;
    exports2.fromScaling = fromScaling;
    exports2.fromValues = fromValues;
    exports2.identity = identity;
    exports2.invert = invert;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.multiplyScalar = multiplyScalar;
    exports2.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports2.rotate = rotate;
    exports2.scale = scale;
    exports2.set = set;
    exports2.str = str;
    exports2.sub = void 0;
    exports2.subtract = subtract;
    exports2.transpose = transpose;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(4);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[1] = 0;
        out[2] = 0;
      }
      out[0] = 1;
      out[3] = 1;
      return out;
    }
    function clone(a) {
      var out = new glMatrix.ARRAY_TYPE(4);
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      return out;
    }
    function identity(out) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 1;
      return out;
    }
    function fromValues(m00, m01, m10, m11) {
      var out = new glMatrix.ARRAY_TYPE(4);
      out[0] = m00;
      out[1] = m01;
      out[2] = m10;
      out[3] = m11;
      return out;
    }
    function set(out, m00, m01, m10, m11) {
      out[0] = m00;
      out[1] = m01;
      out[2] = m10;
      out[3] = m11;
      return out;
    }
    function transpose(out, a) {
      if (out === a) {
        var a1 = a[1];
        out[1] = a[2];
        out[2] = a1;
      } else {
        out[0] = a[0];
        out[1] = a[2];
        out[2] = a[1];
        out[3] = a[3];
      }
      return out;
    }
    function invert(out, a) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var det = a0 * a3 - a2 * a1;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out[0] = a3 * det;
      out[1] = -a1 * det;
      out[2] = -a2 * det;
      out[3] = a0 * det;
      return out;
    }
    function adjoint(out, a) {
      var a0 = a[0];
      out[0] = a[3];
      out[1] = -a[1];
      out[2] = -a[2];
      out[3] = a0;
      return out;
    }
    function determinant(a) {
      return a[0] * a[3] - a[2] * a[1];
    }
    function multiply(out, a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      out[0] = a0 * b0 + a2 * b1;
      out[1] = a1 * b0 + a3 * b1;
      out[2] = a0 * b22 + a2 * b3;
      out[3] = a1 * b22 + a3 * b3;
      return out;
    }
    function rotate(out, a, rad) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out[0] = a0 * c + a2 * s;
      out[1] = a1 * c + a3 * s;
      out[2] = a0 * -s + a2 * c;
      out[3] = a1 * -s + a3 * c;
      return out;
    }
    function scale(out, a, v) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var v0 = v[0], v1 = v[1];
      out[0] = a0 * v0;
      out[1] = a1 * v0;
      out[2] = a2 * v1;
      out[3] = a3 * v1;
      return out;
    }
    function fromRotation(out, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out[0] = c;
      out[1] = s;
      out[2] = -s;
      out[3] = c;
      return out;
    }
    function fromScaling(out, v) {
      out[0] = v[0];
      out[1] = 0;
      out[2] = 0;
      out[3] = v[1];
      return out;
    }
    function str(a) {
      return "mat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3]);
    }
    function LDU(L, D, U, a) {
      L[2] = a[2] / a[0];
      U[0] = a[0];
      U[1] = a[1];
      U[3] = a[3] - L[2] * U[1];
      return [L, D, U];
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      out[2] = a[2] + b2[2];
      out[3] = a[3] + b2[3];
      return out;
    }
    function subtract(out, a, b2) {
      out[0] = a[0] - b2[0];
      out[1] = a[1] - b2[1];
      out[2] = a[2] - b2[2];
      out[3] = a[3] - b2[3];
      return out;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3));
    }
    function multiplyScalar(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      out[2] = a[2] * b2;
      out[3] = a[3] * b2;
      return out;
    }
    function multiplyScalarAndAdd(out, a, b2, scale2) {
      out[0] = a[0] + b2[0] * scale2;
      out[1] = a[1] + b2[1] * scale2;
      out[2] = a[2] + b2[2] * scale2;
      out[3] = a[3] + b2[3] * scale2;
      return out;
    }
    var mul = exports2.mul = multiply;
    var sub = exports2.sub = subtract;
  }
});

// js_tools/node_modules/gl-matrix/cjs/mat2d.js
var require_mat2d = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/mat2d.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = add;
    exports2.clone = clone;
    exports2.copy = copy;
    exports2.create = create;
    exports2.determinant = determinant;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.frob = frob;
    exports2.fromRotation = fromRotation;
    exports2.fromScaling = fromScaling;
    exports2.fromTranslation = fromTranslation;
    exports2.fromValues = fromValues;
    exports2.identity = identity;
    exports2.invert = invert;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.multiplyScalar = multiplyScalar;
    exports2.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports2.rotate = rotate;
    exports2.scale = scale;
    exports2.set = set;
    exports2.str = str;
    exports2.sub = void 0;
    exports2.subtract = subtract;
    exports2.translate = translate;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(6);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[1] = 0;
        out[2] = 0;
        out[4] = 0;
        out[5] = 0;
      }
      out[0] = 1;
      out[3] = 1;
      return out;
    }
    function clone(a) {
      var out = new glMatrix.ARRAY_TYPE(6);
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[4] = a[4];
      out[5] = a[5];
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[4] = a[4];
      out[5] = a[5];
      return out;
    }
    function identity(out) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 1;
      out[4] = 0;
      out[5] = 0;
      return out;
    }
    function fromValues(a, b2, c, d, tx, ty) {
      var out = new glMatrix.ARRAY_TYPE(6);
      out[0] = a;
      out[1] = b2;
      out[2] = c;
      out[3] = d;
      out[4] = tx;
      out[5] = ty;
      return out;
    }
    function set(out, a, b2, c, d, tx, ty) {
      out[0] = a;
      out[1] = b2;
      out[2] = c;
      out[3] = d;
      out[4] = tx;
      out[5] = ty;
      return out;
    }
    function invert(out, a) {
      var aa = a[0], ab = a[1], ac = a[2], ad = a[3];
      var atx = a[4], aty = a[5];
      var det = aa * ad - ab * ac;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out[0] = ad * det;
      out[1] = -ab * det;
      out[2] = -ac * det;
      out[3] = aa * det;
      out[4] = (ac * aty - ad * atx) * det;
      out[5] = (ab * atx - aa * aty) * det;
      return out;
    }
    function determinant(a) {
      return a[0] * a[3] - a[1] * a[2];
    }
    function multiply(out, a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5];
      out[0] = a0 * b0 + a2 * b1;
      out[1] = a1 * b0 + a3 * b1;
      out[2] = a0 * b22 + a2 * b3;
      out[3] = a1 * b22 + a3 * b3;
      out[4] = a0 * b4 + a2 * b5 + a4;
      out[5] = a1 * b4 + a3 * b5 + a5;
      return out;
    }
    function rotate(out, a, rad) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out[0] = a0 * c + a2 * s;
      out[1] = a1 * c + a3 * s;
      out[2] = a0 * -s + a2 * c;
      out[3] = a1 * -s + a3 * c;
      out[4] = a4;
      out[5] = a5;
      return out;
    }
    function scale(out, a, v) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var v0 = v[0], v1 = v[1];
      out[0] = a0 * v0;
      out[1] = a1 * v0;
      out[2] = a2 * v1;
      out[3] = a3 * v1;
      out[4] = a4;
      out[5] = a5;
      return out;
    }
    function translate(out, a, v) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var v0 = v[0], v1 = v[1];
      out[0] = a0;
      out[1] = a1;
      out[2] = a2;
      out[3] = a3;
      out[4] = a0 * v0 + a2 * v1 + a4;
      out[5] = a1 * v0 + a3 * v1 + a5;
      return out;
    }
    function fromRotation(out, rad) {
      var s = Math.sin(rad), c = Math.cos(rad);
      out[0] = c;
      out[1] = s;
      out[2] = -s;
      out[3] = c;
      out[4] = 0;
      out[5] = 0;
      return out;
    }
    function fromScaling(out, v) {
      out[0] = v[0];
      out[1] = 0;
      out[2] = 0;
      out[3] = v[1];
      out[4] = 0;
      out[5] = 0;
      return out;
    }
    function fromTranslation(out, v) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 1;
      out[4] = v[0];
      out[5] = v[1];
      return out;
    }
    function str(a) {
      return "mat2d(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + 1);
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      out[2] = a[2] + b2[2];
      out[3] = a[3] + b2[3];
      out[4] = a[4] + b2[4];
      out[5] = a[5] + b2[5];
      return out;
    }
    function subtract(out, a, b2) {
      out[0] = a[0] - b2[0];
      out[1] = a[1] - b2[1];
      out[2] = a[2] - b2[2];
      out[3] = a[3] - b2[3];
      out[4] = a[4] - b2[4];
      out[5] = a[5] - b2[5];
      return out;
    }
    function multiplyScalar(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      out[2] = a[2] * b2;
      out[3] = a[3] * b2;
      out[4] = a[4] * b2;
      out[5] = a[5] * b2;
      return out;
    }
    function multiplyScalarAndAdd(out, a, b2, scale2) {
      out[0] = a[0] + b2[0] * scale2;
      out[1] = a[1] + b2[1] * scale2;
      out[2] = a[2] + b2[2] * scale2;
      out[3] = a[3] + b2[3] * scale2;
      out[4] = a[4] + b2[4] * scale2;
      out[5] = a[5] + b2[5] * scale2;
      return out;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5));
    }
    var mul = exports2.mul = multiply;
    var sub = exports2.sub = subtract;
  }
});

// js_tools/node_modules/gl-matrix/cjs/mat3.js
var require_mat3 = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/mat3.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = add;
    exports2.adjoint = adjoint;
    exports2.clone = clone;
    exports2.copy = copy;
    exports2.create = create;
    exports2.determinant = determinant;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.frob = frob;
    exports2.fromMat2d = fromMat2d;
    exports2.fromMat4 = fromMat4;
    exports2.fromQuat = fromQuat;
    exports2.fromRotation = fromRotation;
    exports2.fromScaling = fromScaling;
    exports2.fromTranslation = fromTranslation;
    exports2.fromValues = fromValues;
    exports2.identity = identity;
    exports2.invert = invert;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.multiplyScalar = multiplyScalar;
    exports2.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports2.normalFromMat4 = normalFromMat4;
    exports2.projection = projection;
    exports2.rotate = rotate;
    exports2.scale = scale;
    exports2.set = set;
    exports2.str = str;
    exports2.sub = void 0;
    exports2.subtract = subtract;
    exports2.translate = translate;
    exports2.transpose = transpose;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(9);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[1] = 0;
        out[2] = 0;
        out[3] = 0;
        out[5] = 0;
        out[6] = 0;
        out[7] = 0;
      }
      out[0] = 1;
      out[4] = 1;
      out[8] = 1;
      return out;
    }
    function fromMat4(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[4];
      out[4] = a[5];
      out[5] = a[6];
      out[6] = a[8];
      out[7] = a[9];
      out[8] = a[10];
      return out;
    }
    function clone(a) {
      var out = new glMatrix.ARRAY_TYPE(9);
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[4] = a[4];
      out[5] = a[5];
      out[6] = a[6];
      out[7] = a[7];
      out[8] = a[8];
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[4] = a[4];
      out[5] = a[5];
      out[6] = a[6];
      out[7] = a[7];
      out[8] = a[8];
      return out;
    }
    function fromValues(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
      var out = new glMatrix.ARRAY_TYPE(9);
      out[0] = m00;
      out[1] = m01;
      out[2] = m02;
      out[3] = m10;
      out[4] = m11;
      out[5] = m12;
      out[6] = m20;
      out[7] = m21;
      out[8] = m22;
      return out;
    }
    function set(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
      out[0] = m00;
      out[1] = m01;
      out[2] = m02;
      out[3] = m10;
      out[4] = m11;
      out[5] = m12;
      out[6] = m20;
      out[7] = m21;
      out[8] = m22;
      return out;
    }
    function identity(out) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 1;
      out[5] = 0;
      out[6] = 0;
      out[7] = 0;
      out[8] = 1;
      return out;
    }
    function transpose(out, a) {
      if (out === a) {
        var a01 = a[1], a02 = a[2], a12 = a[5];
        out[1] = a[3];
        out[2] = a[6];
        out[3] = a01;
        out[5] = a[7];
        out[6] = a02;
        out[7] = a12;
      } else {
        out[0] = a[0];
        out[1] = a[3];
        out[2] = a[6];
        out[3] = a[1];
        out[4] = a[4];
        out[5] = a[7];
        out[6] = a[2];
        out[7] = a[5];
        out[8] = a[8];
      }
      return out;
    }
    function invert(out, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      var b01 = a22 * a11 - a12 * a21;
      var b11 = -a22 * a10 + a12 * a20;
      var b21 = a21 * a10 - a11 * a20;
      var det = a00 * b01 + a01 * b11 + a02 * b21;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out[0] = b01 * det;
      out[1] = (-a22 * a01 + a02 * a21) * det;
      out[2] = (a12 * a01 - a02 * a11) * det;
      out[3] = b11 * det;
      out[4] = (a22 * a00 - a02 * a20) * det;
      out[5] = (-a12 * a00 + a02 * a10) * det;
      out[6] = b21 * det;
      out[7] = (-a21 * a00 + a01 * a20) * det;
      out[8] = (a11 * a00 - a01 * a10) * det;
      return out;
    }
    function adjoint(out, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      out[0] = a11 * a22 - a12 * a21;
      out[1] = a02 * a21 - a01 * a22;
      out[2] = a01 * a12 - a02 * a11;
      out[3] = a12 * a20 - a10 * a22;
      out[4] = a00 * a22 - a02 * a20;
      out[5] = a02 * a10 - a00 * a12;
      out[6] = a10 * a21 - a11 * a20;
      out[7] = a01 * a20 - a00 * a21;
      out[8] = a00 * a11 - a01 * a10;
      return out;
    }
    function determinant(a) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      return a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20);
    }
    function multiply(out, a, b2) {
      var a00 = a[0], a01 = a[1], a02 = a[2];
      var a10 = a[3], a11 = a[4], a12 = a[5];
      var a20 = a[6], a21 = a[7], a22 = a[8];
      var b00 = b2[0], b01 = b2[1], b02 = b2[2];
      var b10 = b2[3], b11 = b2[4], b12 = b2[5];
      var b20 = b2[6], b21 = b2[7], b22 = b2[8];
      out[0] = b00 * a00 + b01 * a10 + b02 * a20;
      out[1] = b00 * a01 + b01 * a11 + b02 * a21;
      out[2] = b00 * a02 + b01 * a12 + b02 * a22;
      out[3] = b10 * a00 + b11 * a10 + b12 * a20;
      out[4] = b10 * a01 + b11 * a11 + b12 * a21;
      out[5] = b10 * a02 + b11 * a12 + b12 * a22;
      out[6] = b20 * a00 + b21 * a10 + b22 * a20;
      out[7] = b20 * a01 + b21 * a11 + b22 * a21;
      out[8] = b20 * a02 + b21 * a12 + b22 * a22;
      return out;
    }
    function translate(out, a, v) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], x = v[0], y = v[1];
      out[0] = a00;
      out[1] = a01;
      out[2] = a02;
      out[3] = a10;
      out[4] = a11;
      out[5] = a12;
      out[6] = x * a00 + y * a10 + a20;
      out[7] = x * a01 + y * a11 + a21;
      out[8] = x * a02 + y * a12 + a22;
      return out;
    }
    function rotate(out, a, rad) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], s = Math.sin(rad), c = Math.cos(rad);
      out[0] = c * a00 + s * a10;
      out[1] = c * a01 + s * a11;
      out[2] = c * a02 + s * a12;
      out[3] = c * a10 - s * a00;
      out[4] = c * a11 - s * a01;
      out[5] = c * a12 - s * a02;
      out[6] = a20;
      out[7] = a21;
      out[8] = a22;
      return out;
    }
    function scale(out, a, v) {
      var x = v[0], y = v[1];
      out[0] = x * a[0];
      out[1] = x * a[1];
      out[2] = x * a[2];
      out[3] = y * a[3];
      out[4] = y * a[4];
      out[5] = y * a[5];
      out[6] = a[6];
      out[7] = a[7];
      out[8] = a[8];
      return out;
    }
    function fromTranslation(out, v) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 1;
      out[5] = 0;
      out[6] = v[0];
      out[7] = v[1];
      out[8] = 1;
      return out;
    }
    function fromRotation(out, rad) {
      var s = Math.sin(rad), c = Math.cos(rad);
      out[0] = c;
      out[1] = s;
      out[2] = 0;
      out[3] = -s;
      out[4] = c;
      out[5] = 0;
      out[6] = 0;
      out[7] = 0;
      out[8] = 1;
      return out;
    }
    function fromScaling(out, v) {
      out[0] = v[0];
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = v[1];
      out[5] = 0;
      out[6] = 0;
      out[7] = 0;
      out[8] = 1;
      return out;
    }
    function fromMat2d(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = 0;
      out[3] = a[2];
      out[4] = a[3];
      out[5] = 0;
      out[6] = a[4];
      out[7] = a[5];
      out[8] = 1;
      return out;
    }
    function fromQuat(out, q) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var yx = y * x2;
      var yy = y * y2;
      var zx = z * x2;
      var zy = z * y2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      out[0] = 1 - yy - zz;
      out[3] = yx - wz;
      out[6] = zx + wy;
      out[1] = yx + wz;
      out[4] = 1 - xx - zz;
      out[7] = zy - wx;
      out[2] = zx - wy;
      out[5] = zy + wx;
      out[8] = 1 - xx - yy;
      return out;
    }
    function normalFromMat4(out, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b00 = a00 * a11 - a01 * a10;
      var b01 = a00 * a12 - a02 * a10;
      var b02 = a00 * a13 - a03 * a10;
      var b03 = a01 * a12 - a02 * a11;
      var b04 = a01 * a13 - a03 * a11;
      var b05 = a02 * a13 - a03 * a12;
      var b06 = a20 * a31 - a21 * a30;
      var b07 = a20 * a32 - a22 * a30;
      var b08 = a20 * a33 - a23 * a30;
      var b09 = a21 * a32 - a22 * a31;
      var b10 = a21 * a33 - a23 * a31;
      var b11 = a22 * a33 - a23 * a32;
      var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      return out;
    }
    function projection(out, width, height) {
      out[0] = 2 / width;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = -2 / height;
      out[5] = 0;
      out[6] = -1;
      out[7] = 1;
      out[8] = 1;
      return out;
    }
    function str(a) {
      return "mat3(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8]);
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      out[2] = a[2] + b2[2];
      out[3] = a[3] + b2[3];
      out[4] = a[4] + b2[4];
      out[5] = a[5] + b2[5];
      out[6] = a[6] + b2[6];
      out[7] = a[7] + b2[7];
      out[8] = a[8] + b2[8];
      return out;
    }
    function subtract(out, a, b2) {
      out[0] = a[0] - b2[0];
      out[1] = a[1] - b2[1];
      out[2] = a[2] - b2[2];
      out[3] = a[3] - b2[3];
      out[4] = a[4] - b2[4];
      out[5] = a[5] - b2[5];
      out[6] = a[6] - b2[6];
      out[7] = a[7] - b2[7];
      out[8] = a[8] - b2[8];
      return out;
    }
    function multiplyScalar(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      out[2] = a[2] * b2;
      out[3] = a[3] * b2;
      out[4] = a[4] * b2;
      out[5] = a[5] * b2;
      out[6] = a[6] * b2;
      out[7] = a[7] * b2;
      out[8] = a[8] * b2;
      return out;
    }
    function multiplyScalarAndAdd(out, a, b2, scale2) {
      out[0] = a[0] + b2[0] * scale2;
      out[1] = a[1] + b2[1] * scale2;
      out[2] = a[2] + b2[2] * scale2;
      out[3] = a[3] + b2[3] * scale2;
      out[4] = a[4] + b2[4] * scale2;
      out[5] = a[5] + b2[5] * scale2;
      out[6] = a[6] + b2[6] * scale2;
      out[7] = a[7] + b2[7] * scale2;
      out[8] = a[8] + b2[8] * scale2;
      return out;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5] && a[6] === b2[6] && a[7] === b2[7] && a[8] === b2[8];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7], a8 = a[8];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5], b6 = b2[6], b7 = b2[7], b8 = b2[8];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= glMatrix.EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= glMatrix.EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= glMatrix.EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8));
    }
    var mul = exports2.mul = multiply;
    var sub = exports2.sub = subtract;
  }
});

// js_tools/node_modules/gl-matrix/cjs/mat4.js
var require_mat4 = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/mat4.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = add;
    exports2.adjoint = adjoint;
    exports2.clone = clone;
    exports2.copy = copy;
    exports2.create = create;
    exports2.decompose = decompose;
    exports2.determinant = determinant;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.frob = frob;
    exports2.fromQuat = fromQuat;
    exports2.fromQuat2 = fromQuat2;
    exports2.fromRotation = fromRotation;
    exports2.fromRotationTranslation = fromRotationTranslation;
    exports2.fromRotationTranslationScale = fromRotationTranslationScale;
    exports2.fromRotationTranslationScaleOrigin = fromRotationTranslationScaleOrigin;
    exports2.fromScaling = fromScaling;
    exports2.fromTranslation = fromTranslation;
    exports2.fromValues = fromValues;
    exports2.fromXRotation = fromXRotation;
    exports2.fromYRotation = fromYRotation;
    exports2.fromZRotation = fromZRotation;
    exports2.frustum = frustum;
    exports2.getRotation = getRotation;
    exports2.getScaling = getScaling;
    exports2.getTranslation = getTranslation;
    exports2.identity = identity;
    exports2.invert = invert;
    exports2.lookAt = lookAt;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.multiplyScalar = multiplyScalar;
    exports2.multiplyScalarAndAdd = multiplyScalarAndAdd;
    exports2.ortho = void 0;
    exports2.orthoNO = orthoNO;
    exports2.orthoZO = orthoZO;
    exports2.perspective = void 0;
    exports2.perspectiveFromFieldOfView = perspectiveFromFieldOfView;
    exports2.perspectiveNO = perspectiveNO;
    exports2.perspectiveZO = perspectiveZO;
    exports2.rotate = rotate;
    exports2.rotateX = rotateX;
    exports2.rotateY = rotateY;
    exports2.rotateZ = rotateZ;
    exports2.scale = scale;
    exports2.set = set;
    exports2.str = str;
    exports2.sub = void 0;
    exports2.subtract = subtract;
    exports2.targetTo = targetTo;
    exports2.translate = translate;
    exports2.transpose = transpose;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(16);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[1] = 0;
        out[2] = 0;
        out[3] = 0;
        out[4] = 0;
        out[6] = 0;
        out[7] = 0;
        out[8] = 0;
        out[9] = 0;
        out[11] = 0;
        out[12] = 0;
        out[13] = 0;
        out[14] = 0;
      }
      out[0] = 1;
      out[5] = 1;
      out[10] = 1;
      out[15] = 1;
      return out;
    }
    function clone(a) {
      var out = new glMatrix.ARRAY_TYPE(16);
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[4] = a[4];
      out[5] = a[5];
      out[6] = a[6];
      out[7] = a[7];
      out[8] = a[8];
      out[9] = a[9];
      out[10] = a[10];
      out[11] = a[11];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[4] = a[4];
      out[5] = a[5];
      out[6] = a[6];
      out[7] = a[7];
      out[8] = a[8];
      out[9] = a[9];
      out[10] = a[10];
      out[11] = a[11];
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
      return out;
    }
    function fromValues(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
      var out = new glMatrix.ARRAY_TYPE(16);
      out[0] = m00;
      out[1] = m01;
      out[2] = m02;
      out[3] = m03;
      out[4] = m10;
      out[5] = m11;
      out[6] = m12;
      out[7] = m13;
      out[8] = m20;
      out[9] = m21;
      out[10] = m22;
      out[11] = m23;
      out[12] = m30;
      out[13] = m31;
      out[14] = m32;
      out[15] = m33;
      return out;
    }
    function set(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
      out[0] = m00;
      out[1] = m01;
      out[2] = m02;
      out[3] = m03;
      out[4] = m10;
      out[5] = m11;
      out[6] = m12;
      out[7] = m13;
      out[8] = m20;
      out[9] = m21;
      out[10] = m22;
      out[11] = m23;
      out[12] = m30;
      out[13] = m31;
      out[14] = m32;
      out[15] = m33;
      return out;
    }
    function identity(out) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = 1;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[10] = 1;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
      out[15] = 1;
      return out;
    }
    function transpose(out, a) {
      if (out === a) {
        var a01 = a[1], a02 = a[2], a03 = a[3];
        var a12 = a[6], a13 = a[7];
        var a23 = a[11];
        out[1] = a[4];
        out[2] = a[8];
        out[3] = a[12];
        out[4] = a01;
        out[6] = a[9];
        out[7] = a[13];
        out[8] = a02;
        out[9] = a12;
        out[11] = a[14];
        out[12] = a03;
        out[13] = a13;
        out[14] = a23;
      } else {
        out[0] = a[0];
        out[1] = a[4];
        out[2] = a[8];
        out[3] = a[12];
        out[4] = a[1];
        out[5] = a[5];
        out[6] = a[9];
        out[7] = a[13];
        out[8] = a[2];
        out[9] = a[6];
        out[10] = a[10];
        out[11] = a[14];
        out[12] = a[3];
        out[13] = a[7];
        out[14] = a[11];
        out[15] = a[15];
      }
      return out;
    }
    function invert(out, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b00 = a00 * a11 - a01 * a10;
      var b01 = a00 * a12 - a02 * a10;
      var b02 = a00 * a13 - a03 * a10;
      var b03 = a01 * a12 - a02 * a11;
      var b04 = a01 * a13 - a03 * a11;
      var b05 = a02 * a13 - a03 * a12;
      var b06 = a20 * a31 - a21 * a30;
      var b07 = a20 * a32 - a22 * a30;
      var b08 = a20 * a33 - a23 * a30;
      var b09 = a21 * a32 - a22 * a31;
      var b10 = a21 * a33 - a23 * a31;
      var b11 = a22 * a33 - a23 * a32;
      var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) {
        return null;
      }
      det = 1 / det;
      out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
      out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
      out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
      out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
      out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
      out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
      out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
      return out;
    }
    function adjoint(out, a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b00 = a00 * a11 - a01 * a10;
      var b01 = a00 * a12 - a02 * a10;
      var b02 = a00 * a13 - a03 * a10;
      var b03 = a01 * a12 - a02 * a11;
      var b04 = a01 * a13 - a03 * a11;
      var b05 = a02 * a13 - a03 * a12;
      var b06 = a20 * a31 - a21 * a30;
      var b07 = a20 * a32 - a22 * a30;
      var b08 = a20 * a33 - a23 * a30;
      var b09 = a21 * a32 - a22 * a31;
      var b10 = a21 * a33 - a23 * a31;
      var b11 = a22 * a33 - a23 * a32;
      out[0] = a11 * b11 - a12 * b10 + a13 * b09;
      out[1] = a02 * b10 - a01 * b11 - a03 * b09;
      out[2] = a31 * b05 - a32 * b04 + a33 * b03;
      out[3] = a22 * b04 - a21 * b05 - a23 * b03;
      out[4] = a12 * b08 - a10 * b11 - a13 * b07;
      out[5] = a00 * b11 - a02 * b08 + a03 * b07;
      out[6] = a32 * b02 - a30 * b05 - a33 * b01;
      out[7] = a20 * b05 - a22 * b02 + a23 * b01;
      out[8] = a10 * b10 - a11 * b08 + a13 * b06;
      out[9] = a01 * b08 - a00 * b10 - a03 * b06;
      out[10] = a30 * b04 - a31 * b02 + a33 * b00;
      out[11] = a21 * b02 - a20 * b04 - a23 * b00;
      out[12] = a11 * b07 - a10 * b09 - a12 * b06;
      out[13] = a00 * b09 - a01 * b07 + a02 * b06;
      out[14] = a31 * b01 - a30 * b03 - a32 * b00;
      out[15] = a20 * b03 - a21 * b01 + a22 * b00;
      return out;
    }
    function determinant(a) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b0 = a00 * a11 - a01 * a10;
      var b1 = a00 * a12 - a02 * a10;
      var b2 = a01 * a12 - a02 * a11;
      var b3 = a20 * a31 - a21 * a30;
      var b4 = a20 * a32 - a22 * a30;
      var b5 = a21 * a32 - a22 * a31;
      var b6 = a00 * b5 - a01 * b4 + a02 * b3;
      var b7 = a10 * b5 - a11 * b4 + a12 * b3;
      var b8 = a20 * b2 - a21 * b1 + a22 * b0;
      var b9 = a30 * b2 - a31 * b1 + a32 * b0;
      return a13 * b6 - a03 * b7 + a33 * b8 - a23 * b9;
    }
    function multiply(out, a, b2) {
      var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
      var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
      var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
      var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      out[0] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out[1] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out[2] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out[3] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      b0 = b2[4];
      b1 = b2[5];
      b22 = b2[6];
      b3 = b2[7];
      out[4] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out[5] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out[6] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out[7] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      b0 = b2[8];
      b1 = b2[9];
      b22 = b2[10];
      b3 = b2[11];
      out[8] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out[9] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out[10] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out[11] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      b0 = b2[12];
      b1 = b2[13];
      b22 = b2[14];
      b3 = b2[15];
      out[12] = b0 * a00 + b1 * a10 + b22 * a20 + b3 * a30;
      out[13] = b0 * a01 + b1 * a11 + b22 * a21 + b3 * a31;
      out[14] = b0 * a02 + b1 * a12 + b22 * a22 + b3 * a32;
      out[15] = b0 * a03 + b1 * a13 + b22 * a23 + b3 * a33;
      return out;
    }
    function translate(out, a, v) {
      var x = v[0], y = v[1], z = v[2];
      var a00, a01, a02, a03;
      var a10, a11, a12, a13;
      var a20, a21, a22, a23;
      if (a === out) {
        out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
        out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
        out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
        out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
      } else {
        a00 = a[0];
        a01 = a[1];
        a02 = a[2];
        a03 = a[3];
        a10 = a[4];
        a11 = a[5];
        a12 = a[6];
        a13 = a[7];
        a20 = a[8];
        a21 = a[9];
        a22 = a[10];
        a23 = a[11];
        out[0] = a00;
        out[1] = a01;
        out[2] = a02;
        out[3] = a03;
        out[4] = a10;
        out[5] = a11;
        out[6] = a12;
        out[7] = a13;
        out[8] = a20;
        out[9] = a21;
        out[10] = a22;
        out[11] = a23;
        out[12] = a00 * x + a10 * y + a20 * z + a[12];
        out[13] = a01 * x + a11 * y + a21 * z + a[13];
        out[14] = a02 * x + a12 * y + a22 * z + a[14];
        out[15] = a03 * x + a13 * y + a23 * z + a[15];
      }
      return out;
    }
    function scale(out, a, v) {
      var x = v[0], y = v[1], z = v[2];
      out[0] = a[0] * x;
      out[1] = a[1] * x;
      out[2] = a[2] * x;
      out[3] = a[3] * x;
      out[4] = a[4] * y;
      out[5] = a[5] * y;
      out[6] = a[6] * y;
      out[7] = a[7] * y;
      out[8] = a[8] * z;
      out[9] = a[9] * z;
      out[10] = a[10] * z;
      out[11] = a[11] * z;
      out[12] = a[12];
      out[13] = a[13];
      out[14] = a[14];
      out[15] = a[15];
      return out;
    }
    function rotate(out, a, rad, axis) {
      var x = axis[0], y = axis[1], z = axis[2];
      var len = Math.sqrt(x * x + y * y + z * z);
      var s, c, t;
      var a00, a01, a02, a03;
      var a10, a11, a12, a13;
      var a20, a21, a22, a23;
      var b00, b01, b02;
      var b10, b11, b12;
      var b20, b21, b22;
      if (len < glMatrix.EPSILON) {
        return null;
      }
      len = 1 / len;
      x *= len;
      y *= len;
      z *= len;
      s = Math.sin(rad);
      c = Math.cos(rad);
      t = 1 - c;
      a00 = a[0];
      a01 = a[1];
      a02 = a[2];
      a03 = a[3];
      a10 = a[4];
      a11 = a[5];
      a12 = a[6];
      a13 = a[7];
      a20 = a[8];
      a21 = a[9];
      a22 = a[10];
      a23 = a[11];
      b00 = x * x * t + c;
      b01 = y * x * t + z * s;
      b02 = z * x * t - y * s;
      b10 = x * y * t - z * s;
      b11 = y * y * t + c;
      b12 = z * y * t + x * s;
      b20 = x * z * t + y * s;
      b21 = y * z * t - x * s;
      b22 = z * z * t + c;
      out[0] = a00 * b00 + a10 * b01 + a20 * b02;
      out[1] = a01 * b00 + a11 * b01 + a21 * b02;
      out[2] = a02 * b00 + a12 * b01 + a22 * b02;
      out[3] = a03 * b00 + a13 * b01 + a23 * b02;
      out[4] = a00 * b10 + a10 * b11 + a20 * b12;
      out[5] = a01 * b10 + a11 * b11 + a21 * b12;
      out[6] = a02 * b10 + a12 * b11 + a22 * b12;
      out[7] = a03 * b10 + a13 * b11 + a23 * b12;
      out[8] = a00 * b20 + a10 * b21 + a20 * b22;
      out[9] = a01 * b20 + a11 * b21 + a21 * b22;
      out[10] = a02 * b20 + a12 * b21 + a22 * b22;
      out[11] = a03 * b20 + a13 * b21 + a23 * b22;
      if (a !== out) {
        out[12] = a[12];
        out[13] = a[13];
        out[14] = a[14];
        out[15] = a[15];
      }
      return out;
    }
    function rotateX(out, a, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      var a10 = a[4];
      var a11 = a[5];
      var a12 = a[6];
      var a13 = a[7];
      var a20 = a[8];
      var a21 = a[9];
      var a22 = a[10];
      var a23 = a[11];
      if (a !== out) {
        out[0] = a[0];
        out[1] = a[1];
        out[2] = a[2];
        out[3] = a[3];
        out[12] = a[12];
        out[13] = a[13];
        out[14] = a[14];
        out[15] = a[15];
      }
      out[4] = a10 * c + a20 * s;
      out[5] = a11 * c + a21 * s;
      out[6] = a12 * c + a22 * s;
      out[7] = a13 * c + a23 * s;
      out[8] = a20 * c - a10 * s;
      out[9] = a21 * c - a11 * s;
      out[10] = a22 * c - a12 * s;
      out[11] = a23 * c - a13 * s;
      return out;
    }
    function rotateY(out, a, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      var a00 = a[0];
      var a01 = a[1];
      var a02 = a[2];
      var a03 = a[3];
      var a20 = a[8];
      var a21 = a[9];
      var a22 = a[10];
      var a23 = a[11];
      if (a !== out) {
        out[4] = a[4];
        out[5] = a[5];
        out[6] = a[6];
        out[7] = a[7];
        out[12] = a[12];
        out[13] = a[13];
        out[14] = a[14];
        out[15] = a[15];
      }
      out[0] = a00 * c - a20 * s;
      out[1] = a01 * c - a21 * s;
      out[2] = a02 * c - a22 * s;
      out[3] = a03 * c - a23 * s;
      out[8] = a00 * s + a20 * c;
      out[9] = a01 * s + a21 * c;
      out[10] = a02 * s + a22 * c;
      out[11] = a03 * s + a23 * c;
      return out;
    }
    function rotateZ(out, a, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      var a00 = a[0];
      var a01 = a[1];
      var a02 = a[2];
      var a03 = a[3];
      var a10 = a[4];
      var a11 = a[5];
      var a12 = a[6];
      var a13 = a[7];
      if (a !== out) {
        out[8] = a[8];
        out[9] = a[9];
        out[10] = a[10];
        out[11] = a[11];
        out[12] = a[12];
        out[13] = a[13];
        out[14] = a[14];
        out[15] = a[15];
      }
      out[0] = a00 * c + a10 * s;
      out[1] = a01 * c + a11 * s;
      out[2] = a02 * c + a12 * s;
      out[3] = a03 * c + a13 * s;
      out[4] = a10 * c - a00 * s;
      out[5] = a11 * c - a01 * s;
      out[6] = a12 * c - a02 * s;
      out[7] = a13 * c - a03 * s;
      return out;
    }
    function fromTranslation(out, v) {
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = 1;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[10] = 1;
      out[11] = 0;
      out[12] = v[0];
      out[13] = v[1];
      out[14] = v[2];
      out[15] = 1;
      return out;
    }
    function fromScaling(out, v) {
      out[0] = v[0];
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = v[1];
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[10] = v[2];
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
      out[15] = 1;
      return out;
    }
    function fromRotation(out, rad, axis) {
      var x = axis[0], y = axis[1], z = axis[2];
      var len = Math.sqrt(x * x + y * y + z * z);
      var s, c, t;
      if (len < glMatrix.EPSILON) {
        return null;
      }
      len = 1 / len;
      x *= len;
      y *= len;
      z *= len;
      s = Math.sin(rad);
      c = Math.cos(rad);
      t = 1 - c;
      out[0] = x * x * t + c;
      out[1] = y * x * t + z * s;
      out[2] = z * x * t - y * s;
      out[3] = 0;
      out[4] = x * y * t - z * s;
      out[5] = y * y * t + c;
      out[6] = z * y * t + x * s;
      out[7] = 0;
      out[8] = x * z * t + y * s;
      out[9] = y * z * t - x * s;
      out[10] = z * z * t + c;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
      out[15] = 1;
      return out;
    }
    function fromXRotation(out, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out[0] = 1;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = c;
      out[6] = s;
      out[7] = 0;
      out[8] = 0;
      out[9] = -s;
      out[10] = c;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
      out[15] = 1;
      return out;
    }
    function fromYRotation(out, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out[0] = c;
      out[1] = 0;
      out[2] = -s;
      out[3] = 0;
      out[4] = 0;
      out[5] = 1;
      out[6] = 0;
      out[7] = 0;
      out[8] = s;
      out[9] = 0;
      out[10] = c;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
      out[15] = 1;
      return out;
    }
    function fromZRotation(out, rad) {
      var s = Math.sin(rad);
      var c = Math.cos(rad);
      out[0] = c;
      out[1] = s;
      out[2] = 0;
      out[3] = 0;
      out[4] = -s;
      out[5] = c;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[10] = 1;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
      out[15] = 1;
      return out;
    }
    function fromRotationTranslation(out, q, v) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var xy = x * y2;
      var xz = x * z2;
      var yy = y * y2;
      var yz = y * z2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      out[0] = 1 - (yy + zz);
      out[1] = xy + wz;
      out[2] = xz - wy;
      out[3] = 0;
      out[4] = xy - wz;
      out[5] = 1 - (xx + zz);
      out[6] = yz + wx;
      out[7] = 0;
      out[8] = xz + wy;
      out[9] = yz - wx;
      out[10] = 1 - (xx + yy);
      out[11] = 0;
      out[12] = v[0];
      out[13] = v[1];
      out[14] = v[2];
      out[15] = 1;
      return out;
    }
    function fromQuat2(out, a) {
      var translation = new glMatrix.ARRAY_TYPE(3);
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7];
      var magnitude = bx * bx + by * by + bz * bz + bw * bw;
      if (magnitude > 0) {
        translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2 / magnitude;
        translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2 / magnitude;
        translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2 / magnitude;
      } else {
        translation[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
        translation[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
        translation[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
      }
      fromRotationTranslation(out, a, translation);
      return out;
    }
    function getTranslation(out, mat) {
      out[0] = mat[12];
      out[1] = mat[13];
      out[2] = mat[14];
      return out;
    }
    function getScaling(out, mat) {
      var m11 = mat[0];
      var m12 = mat[1];
      var m13 = mat[2];
      var m21 = mat[4];
      var m22 = mat[5];
      var m23 = mat[6];
      var m31 = mat[8];
      var m32 = mat[9];
      var m33 = mat[10];
      out[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
      out[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
      out[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
      return out;
    }
    function getRotation(out, mat) {
      var scaling = new glMatrix.ARRAY_TYPE(3);
      getScaling(scaling, mat);
      var is1 = 1 / scaling[0];
      var is2 = 1 / scaling[1];
      var is3 = 1 / scaling[2];
      var sm11 = mat[0] * is1;
      var sm12 = mat[1] * is2;
      var sm13 = mat[2] * is3;
      var sm21 = mat[4] * is1;
      var sm22 = mat[5] * is2;
      var sm23 = mat[6] * is3;
      var sm31 = mat[8] * is1;
      var sm32 = mat[9] * is2;
      var sm33 = mat[10] * is3;
      var trace = sm11 + sm22 + sm33;
      var S = 0;
      if (trace > 0) {
        S = Math.sqrt(trace + 1) * 2;
        out[3] = 0.25 * S;
        out[0] = (sm23 - sm32) / S;
        out[1] = (sm31 - sm13) / S;
        out[2] = (sm12 - sm21) / S;
      } else if (sm11 > sm22 && sm11 > sm33) {
        S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
        out[3] = (sm23 - sm32) / S;
        out[0] = 0.25 * S;
        out[1] = (sm12 + sm21) / S;
        out[2] = (sm31 + sm13) / S;
      } else if (sm22 > sm33) {
        S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
        out[3] = (sm31 - sm13) / S;
        out[0] = (sm12 + sm21) / S;
        out[1] = 0.25 * S;
        out[2] = (sm23 + sm32) / S;
      } else {
        S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
        out[3] = (sm12 - sm21) / S;
        out[0] = (sm31 + sm13) / S;
        out[1] = (sm23 + sm32) / S;
        out[2] = 0.25 * S;
      }
      return out;
    }
    function decompose(out_r, out_t, out_s, mat) {
      out_t[0] = mat[12];
      out_t[1] = mat[13];
      out_t[2] = mat[14];
      var m11 = mat[0];
      var m12 = mat[1];
      var m13 = mat[2];
      var m21 = mat[4];
      var m22 = mat[5];
      var m23 = mat[6];
      var m31 = mat[8];
      var m32 = mat[9];
      var m33 = mat[10];
      out_s[0] = Math.sqrt(m11 * m11 + m12 * m12 + m13 * m13);
      out_s[1] = Math.sqrt(m21 * m21 + m22 * m22 + m23 * m23);
      out_s[2] = Math.sqrt(m31 * m31 + m32 * m32 + m33 * m33);
      var is1 = 1 / out_s[0];
      var is2 = 1 / out_s[1];
      var is3 = 1 / out_s[2];
      var sm11 = m11 * is1;
      var sm12 = m12 * is2;
      var sm13 = m13 * is3;
      var sm21 = m21 * is1;
      var sm22 = m22 * is2;
      var sm23 = m23 * is3;
      var sm31 = m31 * is1;
      var sm32 = m32 * is2;
      var sm33 = m33 * is3;
      var trace = sm11 + sm22 + sm33;
      var S = 0;
      if (trace > 0) {
        S = Math.sqrt(trace + 1) * 2;
        out_r[3] = 0.25 * S;
        out_r[0] = (sm23 - sm32) / S;
        out_r[1] = (sm31 - sm13) / S;
        out_r[2] = (sm12 - sm21) / S;
      } else if (sm11 > sm22 && sm11 > sm33) {
        S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
        out_r[3] = (sm23 - sm32) / S;
        out_r[0] = 0.25 * S;
        out_r[1] = (sm12 + sm21) / S;
        out_r[2] = (sm31 + sm13) / S;
      } else if (sm22 > sm33) {
        S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
        out_r[3] = (sm31 - sm13) / S;
        out_r[0] = (sm12 + sm21) / S;
        out_r[1] = 0.25 * S;
        out_r[2] = (sm23 + sm32) / S;
      } else {
        S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
        out_r[3] = (sm12 - sm21) / S;
        out_r[0] = (sm31 + sm13) / S;
        out_r[1] = (sm23 + sm32) / S;
        out_r[2] = 0.25 * S;
      }
      return out_r;
    }
    function fromRotationTranslationScale(out, q, v, s) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var xy = x * y2;
      var xz = x * z2;
      var yy = y * y2;
      var yz = y * z2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      var sx = s[0];
      var sy = s[1];
      var sz = s[2];
      out[0] = (1 - (yy + zz)) * sx;
      out[1] = (xy + wz) * sx;
      out[2] = (xz - wy) * sx;
      out[3] = 0;
      out[4] = (xy - wz) * sy;
      out[5] = (1 - (xx + zz)) * sy;
      out[6] = (yz + wx) * sy;
      out[7] = 0;
      out[8] = (xz + wy) * sz;
      out[9] = (yz - wx) * sz;
      out[10] = (1 - (xx + yy)) * sz;
      out[11] = 0;
      out[12] = v[0];
      out[13] = v[1];
      out[14] = v[2];
      out[15] = 1;
      return out;
    }
    function fromRotationTranslationScaleOrigin(out, q, v, s, o2) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var xy = x * y2;
      var xz = x * z2;
      var yy = y * y2;
      var yz = y * z2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      var sx = s[0];
      var sy = s[1];
      var sz = s[2];
      var ox = o2[0];
      var oy = o2[1];
      var oz = o2[2];
      var out0 = (1 - (yy + zz)) * sx;
      var out1 = (xy + wz) * sx;
      var out2 = (xz - wy) * sx;
      var out4 = (xy - wz) * sy;
      var out5 = (1 - (xx + zz)) * sy;
      var out6 = (yz + wx) * sy;
      var out8 = (xz + wy) * sz;
      var out9 = (yz - wx) * sz;
      var out10 = (1 - (xx + yy)) * sz;
      out[0] = out0;
      out[1] = out1;
      out[2] = out2;
      out[3] = 0;
      out[4] = out4;
      out[5] = out5;
      out[6] = out6;
      out[7] = 0;
      out[8] = out8;
      out[9] = out9;
      out[10] = out10;
      out[11] = 0;
      out[12] = v[0] + ox - (out0 * ox + out4 * oy + out8 * oz);
      out[13] = v[1] + oy - (out1 * ox + out5 * oy + out9 * oz);
      out[14] = v[2] + oz - (out2 * ox + out6 * oy + out10 * oz);
      out[15] = 1;
      return out;
    }
    function fromQuat(out, q) {
      var x = q[0], y = q[1], z = q[2], w = q[3];
      var x2 = x + x;
      var y2 = y + y;
      var z2 = z + z;
      var xx = x * x2;
      var yx = y * x2;
      var yy = y * y2;
      var zx = z * x2;
      var zy = z * y2;
      var zz = z * z2;
      var wx = w * x2;
      var wy = w * y2;
      var wz = w * z2;
      out[0] = 1 - yy - zz;
      out[1] = yx + wz;
      out[2] = zx - wy;
      out[3] = 0;
      out[4] = yx - wz;
      out[5] = 1 - xx - zz;
      out[6] = zy + wx;
      out[7] = 0;
      out[8] = zx + wy;
      out[9] = zy - wx;
      out[10] = 1 - xx - yy;
      out[11] = 0;
      out[12] = 0;
      out[13] = 0;
      out[14] = 0;
      out[15] = 1;
      return out;
    }
    function frustum(out, left, right, bottom, top, near, far) {
      var rl = 1 / (right - left);
      var tb = 1 / (top - bottom);
      var nf = 1 / (near - far);
      out[0] = near * 2 * rl;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = near * 2 * tb;
      out[6] = 0;
      out[7] = 0;
      out[8] = (right + left) * rl;
      out[9] = (top + bottom) * tb;
      out[10] = (far + near) * nf;
      out[11] = -1;
      out[12] = 0;
      out[13] = 0;
      out[14] = far * near * 2 * nf;
      out[15] = 0;
      return out;
    }
    function perspectiveNO(out, fovy, aspect, near, far) {
      var f = 1 / Math.tan(fovy / 2);
      out[0] = f / aspect;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = f;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[11] = -1;
      out[12] = 0;
      out[13] = 0;
      out[15] = 0;
      if (far != null && far !== Infinity) {
        var nf = 1 / (near - far);
        out[10] = (far + near) * nf;
        out[14] = 2 * far * near * nf;
      } else {
        out[10] = -1;
        out[14] = -2 * near;
      }
      return out;
    }
    var perspective = exports2.perspective = perspectiveNO;
    function perspectiveZO(out, fovy, aspect, near, far) {
      var f = 1 / Math.tan(fovy / 2);
      out[0] = f / aspect;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = f;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[11] = -1;
      out[12] = 0;
      out[13] = 0;
      out[15] = 0;
      if (far != null && far !== Infinity) {
        var nf = 1 / (near - far);
        out[10] = far * nf;
        out[14] = far * near * nf;
      } else {
        out[10] = -1;
        out[14] = -near;
      }
      return out;
    }
    function perspectiveFromFieldOfView(out, fov, near, far) {
      var upTan = Math.tan(fov.upDegrees * Math.PI / 180);
      var downTan = Math.tan(fov.downDegrees * Math.PI / 180);
      var leftTan = Math.tan(fov.leftDegrees * Math.PI / 180);
      var rightTan = Math.tan(fov.rightDegrees * Math.PI / 180);
      var xScale = 2 / (leftTan + rightTan);
      var yScale = 2 / (upTan + downTan);
      out[0] = xScale;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = yScale;
      out[6] = 0;
      out[7] = 0;
      out[8] = -((leftTan - rightTan) * xScale * 0.5);
      out[9] = (upTan - downTan) * yScale * 0.5;
      out[10] = far / (near - far);
      out[11] = -1;
      out[12] = 0;
      out[13] = 0;
      out[14] = far * near / (near - far);
      out[15] = 0;
      return out;
    }
    function orthoNO(out, left, right, bottom, top, near, far) {
      var lr = 1 / (left - right);
      var bt = 1 / (bottom - top);
      var nf = 1 / (near - far);
      out[0] = -2 * lr;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = -2 * bt;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[10] = 2 * nf;
      out[11] = 0;
      out[12] = (left + right) * lr;
      out[13] = (top + bottom) * bt;
      out[14] = (far + near) * nf;
      out[15] = 1;
      return out;
    }
    var ortho = exports2.ortho = orthoNO;
    function orthoZO(out, left, right, bottom, top, near, far) {
      var lr = 1 / (left - right);
      var bt = 1 / (bottom - top);
      var nf = 1 / (near - far);
      out[0] = -2 * lr;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      out[4] = 0;
      out[5] = -2 * bt;
      out[6] = 0;
      out[7] = 0;
      out[8] = 0;
      out[9] = 0;
      out[10] = nf;
      out[11] = 0;
      out[12] = (left + right) * lr;
      out[13] = (top + bottom) * bt;
      out[14] = near * nf;
      out[15] = 1;
      return out;
    }
    function lookAt(out, eye, center, up) {
      var x0, x1, x2, y0, y1, y2, z0, z1, z2, len;
      var eyex = eye[0];
      var eyey = eye[1];
      var eyez = eye[2];
      var upx = up[0];
      var upy = up[1];
      var upz = up[2];
      var centerx = center[0];
      var centery = center[1];
      var centerz = center[2];
      if (Math.abs(eyex - centerx) < glMatrix.EPSILON && Math.abs(eyey - centery) < glMatrix.EPSILON && Math.abs(eyez - centerz) < glMatrix.EPSILON) {
        return identity(out);
      }
      z0 = eyex - centerx;
      z1 = eyey - centery;
      z2 = eyez - centerz;
      len = 1 / Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
      z0 *= len;
      z1 *= len;
      z2 *= len;
      x0 = upy * z2 - upz * z1;
      x1 = upz * z0 - upx * z2;
      x2 = upx * z1 - upy * z0;
      len = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
      if (!len) {
        x0 = 0;
        x1 = 0;
        x2 = 0;
      } else {
        len = 1 / len;
        x0 *= len;
        x1 *= len;
        x2 *= len;
      }
      y0 = z1 * x2 - z2 * x1;
      y1 = z2 * x0 - z0 * x2;
      y2 = z0 * x1 - z1 * x0;
      len = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
      if (!len) {
        y0 = 0;
        y1 = 0;
        y2 = 0;
      } else {
        len = 1 / len;
        y0 *= len;
        y1 *= len;
        y2 *= len;
      }
      out[0] = x0;
      out[1] = y0;
      out[2] = z0;
      out[3] = 0;
      out[4] = x1;
      out[5] = y1;
      out[6] = z1;
      out[7] = 0;
      out[8] = x2;
      out[9] = y2;
      out[10] = z2;
      out[11] = 0;
      out[12] = -(x0 * eyex + x1 * eyey + x2 * eyez);
      out[13] = -(y0 * eyex + y1 * eyey + y2 * eyez);
      out[14] = -(z0 * eyex + z1 * eyey + z2 * eyez);
      out[15] = 1;
      return out;
    }
    function targetTo(out, eye, target, up) {
      var eyex = eye[0], eyey = eye[1], eyez = eye[2], upx = up[0], upy = up[1], upz = up[2];
      var z0 = eyex - target[0], z1 = eyey - target[1], z2 = eyez - target[2];
      var len = z0 * z0 + z1 * z1 + z2 * z2;
      if (len > 0) {
        len = 1 / Math.sqrt(len);
        z0 *= len;
        z1 *= len;
        z2 *= len;
      }
      var x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
      len = x0 * x0 + x1 * x1 + x2 * x2;
      if (len > 0) {
        len = 1 / Math.sqrt(len);
        x0 *= len;
        x1 *= len;
        x2 *= len;
      }
      out[0] = x0;
      out[1] = x1;
      out[2] = x2;
      out[3] = 0;
      out[4] = z1 * x2 - z2 * x1;
      out[5] = z2 * x0 - z0 * x2;
      out[6] = z0 * x1 - z1 * x0;
      out[7] = 0;
      out[8] = z0;
      out[9] = z1;
      out[10] = z2;
      out[11] = 0;
      out[12] = eyex;
      out[13] = eyey;
      out[14] = eyez;
      out[15] = 1;
      return out;
    }
    function str(a) {
      return "mat4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ", " + a[8] + ", " + a[9] + ", " + a[10] + ", " + a[11] + ", " + a[12] + ", " + a[13] + ", " + a[14] + ", " + a[15] + ")";
    }
    function frob(a) {
      return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3] + a[4] * a[4] + a[5] * a[5] + a[6] * a[6] + a[7] * a[7] + a[8] * a[8] + a[9] * a[9] + a[10] * a[10] + a[11] * a[11] + a[12] * a[12] + a[13] * a[13] + a[14] * a[14] + a[15] * a[15]);
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      out[2] = a[2] + b2[2];
      out[3] = a[3] + b2[3];
      out[4] = a[4] + b2[4];
      out[5] = a[5] + b2[5];
      out[6] = a[6] + b2[6];
      out[7] = a[7] + b2[7];
      out[8] = a[8] + b2[8];
      out[9] = a[9] + b2[9];
      out[10] = a[10] + b2[10];
      out[11] = a[11] + b2[11];
      out[12] = a[12] + b2[12];
      out[13] = a[13] + b2[13];
      out[14] = a[14] + b2[14];
      out[15] = a[15] + b2[15];
      return out;
    }
    function subtract(out, a, b2) {
      out[0] = a[0] - b2[0];
      out[1] = a[1] - b2[1];
      out[2] = a[2] - b2[2];
      out[3] = a[3] - b2[3];
      out[4] = a[4] - b2[4];
      out[5] = a[5] - b2[5];
      out[6] = a[6] - b2[6];
      out[7] = a[7] - b2[7];
      out[8] = a[8] - b2[8];
      out[9] = a[9] - b2[9];
      out[10] = a[10] - b2[10];
      out[11] = a[11] - b2[11];
      out[12] = a[12] - b2[12];
      out[13] = a[13] - b2[13];
      out[14] = a[14] - b2[14];
      out[15] = a[15] - b2[15];
      return out;
    }
    function multiplyScalar(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      out[2] = a[2] * b2;
      out[3] = a[3] * b2;
      out[4] = a[4] * b2;
      out[5] = a[5] * b2;
      out[6] = a[6] * b2;
      out[7] = a[7] * b2;
      out[8] = a[8] * b2;
      out[9] = a[9] * b2;
      out[10] = a[10] * b2;
      out[11] = a[11] * b2;
      out[12] = a[12] * b2;
      out[13] = a[13] * b2;
      out[14] = a[14] * b2;
      out[15] = a[15] * b2;
      return out;
    }
    function multiplyScalarAndAdd(out, a, b2, scale2) {
      out[0] = a[0] + b2[0] * scale2;
      out[1] = a[1] + b2[1] * scale2;
      out[2] = a[2] + b2[2] * scale2;
      out[3] = a[3] + b2[3] * scale2;
      out[4] = a[4] + b2[4] * scale2;
      out[5] = a[5] + b2[5] * scale2;
      out[6] = a[6] + b2[6] * scale2;
      out[7] = a[7] + b2[7] * scale2;
      out[8] = a[8] + b2[8] * scale2;
      out[9] = a[9] + b2[9] * scale2;
      out[10] = a[10] + b2[10] * scale2;
      out[11] = a[11] + b2[11] * scale2;
      out[12] = a[12] + b2[12] * scale2;
      out[13] = a[13] + b2[13] * scale2;
      out[14] = a[14] + b2[14] * scale2;
      out[15] = a[15] + b2[15] * scale2;
      return out;
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5] && a[6] === b2[6] && a[7] === b2[7] && a[8] === b2[8] && a[9] === b2[9] && a[10] === b2[10] && a[11] === b2[11] && a[12] === b2[12] && a[13] === b2[13] && a[14] === b2[14] && a[15] === b2[15];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7];
      var a8 = a[8], a9 = a[9], a10 = a[10], a11 = a[11];
      var a12 = a[12], a13 = a[13], a14 = a[14], a15 = a[15];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      var b4 = b2[4], b5 = b2[5], b6 = b2[6], b7 = b2[7];
      var b8 = b2[8], b9 = b2[9], b10 = b2[10], b11 = b2[11];
      var b12 = b2[12], b13 = b2[13], b14 = b2[14], b15 = b2[15];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= glMatrix.EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= glMatrix.EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7)) && Math.abs(a8 - b8) <= glMatrix.EPSILON * Math.max(1, Math.abs(a8), Math.abs(b8)) && Math.abs(a9 - b9) <= glMatrix.EPSILON * Math.max(1, Math.abs(a9), Math.abs(b9)) && Math.abs(a10 - b10) <= glMatrix.EPSILON * Math.max(1, Math.abs(a10), Math.abs(b10)) && Math.abs(a11 - b11) <= glMatrix.EPSILON * Math.max(1, Math.abs(a11), Math.abs(b11)) && Math.abs(a12 - b12) <= glMatrix.EPSILON * Math.max(1, Math.abs(a12), Math.abs(b12)) && Math.abs(a13 - b13) <= glMatrix.EPSILON * Math.max(1, Math.abs(a13), Math.abs(b13)) && Math.abs(a14 - b14) <= glMatrix.EPSILON * Math.max(1, Math.abs(a14), Math.abs(b14)) && Math.abs(a15 - b15) <= glMatrix.EPSILON * Math.max(1, Math.abs(a15), Math.abs(b15));
    }
    var mul = exports2.mul = multiply;
    var sub = exports2.sub = subtract;
  }
});

// js_tools/node_modules/gl-matrix/cjs/vec3.js
var require_vec3 = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/vec3.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = add;
    exports2.angle = angle;
    exports2.bezier = bezier;
    exports2.ceil = ceil;
    exports2.clone = clone;
    exports2.copy = copy;
    exports2.create = create;
    exports2.cross = cross;
    exports2.dist = void 0;
    exports2.distance = distance;
    exports2.div = void 0;
    exports2.divide = divide;
    exports2.dot = dot;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.floor = floor;
    exports2.forEach = void 0;
    exports2.fromValues = fromValues;
    exports2.hermite = hermite;
    exports2.inverse = inverse;
    exports2.len = void 0;
    exports2.length = length;
    exports2.lerp = lerp;
    exports2.max = max;
    exports2.min = min;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.negate = negate;
    exports2.normalize = normalize;
    exports2.random = random;
    exports2.rotateX = rotateX;
    exports2.rotateY = rotateY;
    exports2.rotateZ = rotateZ;
    exports2.round = round;
    exports2.scale = scale;
    exports2.scaleAndAdd = scaleAndAdd;
    exports2.set = set;
    exports2.slerp = slerp;
    exports2.sqrLen = exports2.sqrDist = void 0;
    exports2.squaredDistance = squaredDistance;
    exports2.squaredLength = squaredLength;
    exports2.str = str;
    exports2.sub = void 0;
    exports2.subtract = subtract;
    exports2.transformMat3 = transformMat3;
    exports2.transformMat4 = transformMat4;
    exports2.transformQuat = transformQuat;
    exports2.zero = zero;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(3);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[0] = 0;
        out[1] = 0;
        out[2] = 0;
      }
      return out;
    }
    function clone(a) {
      var out = new glMatrix.ARRAY_TYPE(3);
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      return out;
    }
    function length(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      return Math.sqrt(x * x + y * y + z * z);
    }
    function fromValues(x, y, z) {
      var out = new glMatrix.ARRAY_TYPE(3);
      out[0] = x;
      out[1] = y;
      out[2] = z;
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      return out;
    }
    function set(out, x, y, z) {
      out[0] = x;
      out[1] = y;
      out[2] = z;
      return out;
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      out[2] = a[2] + b2[2];
      return out;
    }
    function subtract(out, a, b2) {
      out[0] = a[0] - b2[0];
      out[1] = a[1] - b2[1];
      out[2] = a[2] - b2[2];
      return out;
    }
    function multiply(out, a, b2) {
      out[0] = a[0] * b2[0];
      out[1] = a[1] * b2[1];
      out[2] = a[2] * b2[2];
      return out;
    }
    function divide(out, a, b2) {
      out[0] = a[0] / b2[0];
      out[1] = a[1] / b2[1];
      out[2] = a[2] / b2[2];
      return out;
    }
    function ceil(out, a) {
      out[0] = Math.ceil(a[0]);
      out[1] = Math.ceil(a[1]);
      out[2] = Math.ceil(a[2]);
      return out;
    }
    function floor(out, a) {
      out[0] = Math.floor(a[0]);
      out[1] = Math.floor(a[1]);
      out[2] = Math.floor(a[2]);
      return out;
    }
    function min(out, a, b2) {
      out[0] = Math.min(a[0], b2[0]);
      out[1] = Math.min(a[1], b2[1]);
      out[2] = Math.min(a[2], b2[2]);
      return out;
    }
    function max(out, a, b2) {
      out[0] = Math.max(a[0], b2[0]);
      out[1] = Math.max(a[1], b2[1]);
      out[2] = Math.max(a[2], b2[2]);
      return out;
    }
    function round(out, a) {
      out[0] = glMatrix.round(a[0]);
      out[1] = glMatrix.round(a[1]);
      out[2] = glMatrix.round(a[2]);
      return out;
    }
    function scale(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      out[2] = a[2] * b2;
      return out;
    }
    function scaleAndAdd(out, a, b2, scale2) {
      out[0] = a[0] + b2[0] * scale2;
      out[1] = a[1] + b2[1] * scale2;
      out[2] = a[2] + b2[2] * scale2;
      return out;
    }
    function distance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      return Math.sqrt(x * x + y * y + z * z);
    }
    function squaredDistance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      return x * x + y * y + z * z;
    }
    function squaredLength(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      return x * x + y * y + z * z;
    }
    function negate(out, a) {
      out[0] = -a[0];
      out[1] = -a[1];
      out[2] = -a[2];
      return out;
    }
    function inverse(out, a) {
      out[0] = 1 / a[0];
      out[1] = 1 / a[1];
      out[2] = 1 / a[2];
      return out;
    }
    function normalize(out, a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var len2 = x * x + y * y + z * z;
      if (len2 > 0) {
        len2 = 1 / Math.sqrt(len2);
      }
      out[0] = a[0] * len2;
      out[1] = a[1] * len2;
      out[2] = a[2] * len2;
      return out;
    }
    function dot(a, b2) {
      return a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2];
    }
    function cross(out, a, b2) {
      var ax = a[0], ay = a[1], az = a[2];
      var bx = b2[0], by = b2[1], bz = b2[2];
      out[0] = ay * bz - az * by;
      out[1] = az * bx - ax * bz;
      out[2] = ax * by - ay * bx;
      return out;
    }
    function lerp(out, a, b2, t) {
      var ax = a[0];
      var ay = a[1];
      var az = a[2];
      out[0] = ax + t * (b2[0] - ax);
      out[1] = ay + t * (b2[1] - ay);
      out[2] = az + t * (b2[2] - az);
      return out;
    }
    function slerp(out, a, b2, t) {
      var angle2 = Math.acos(Math.min(Math.max(dot(a, b2), -1), 1));
      var sinTotal = Math.sin(angle2);
      var ratioA = Math.sin((1 - t) * angle2) / sinTotal;
      var ratioB = Math.sin(t * angle2) / sinTotal;
      out[0] = ratioA * a[0] + ratioB * b2[0];
      out[1] = ratioA * a[1] + ratioB * b2[1];
      out[2] = ratioA * a[2] + ratioB * b2[2];
      return out;
    }
    function hermite(out, a, b2, c, d, t) {
      var factorTimes2 = t * t;
      var factor1 = factorTimes2 * (2 * t - 3) + 1;
      var factor2 = factorTimes2 * (t - 2) + t;
      var factor3 = factorTimes2 * (t - 1);
      var factor4 = factorTimes2 * (3 - 2 * t);
      out[0] = a[0] * factor1 + b2[0] * factor2 + c[0] * factor3 + d[0] * factor4;
      out[1] = a[1] * factor1 + b2[1] * factor2 + c[1] * factor3 + d[1] * factor4;
      out[2] = a[2] * factor1 + b2[2] * factor2 + c[2] * factor3 + d[2] * factor4;
      return out;
    }
    function bezier(out, a, b2, c, d, t) {
      var inverseFactor = 1 - t;
      var inverseFactorTimesTwo = inverseFactor * inverseFactor;
      var factorTimes2 = t * t;
      var factor1 = inverseFactorTimesTwo * inverseFactor;
      var factor2 = 3 * t * inverseFactorTimesTwo;
      var factor3 = 3 * factorTimes2 * inverseFactor;
      var factor4 = factorTimes2 * t;
      out[0] = a[0] * factor1 + b2[0] * factor2 + c[0] * factor3 + d[0] * factor4;
      out[1] = a[1] * factor1 + b2[1] * factor2 + c[1] * factor3 + d[1] * factor4;
      out[2] = a[2] * factor1 + b2[2] * factor2 + c[2] * factor3 + d[2] * factor4;
      return out;
    }
    function random(out, scale2) {
      scale2 = scale2 === void 0 ? 1 : scale2;
      var r = glMatrix.RANDOM() * 2 * Math.PI;
      var z = glMatrix.RANDOM() * 2 - 1;
      var zScale = Math.sqrt(1 - z * z) * scale2;
      out[0] = Math.cos(r) * zScale;
      out[1] = Math.sin(r) * zScale;
      out[2] = z * scale2;
      return out;
    }
    function transformMat4(out, a, m) {
      var x = a[0], y = a[1], z = a[2];
      var w = m[3] * x + m[7] * y + m[11] * z + m[15];
      w = w || 1;
      out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
      out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
      out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
      return out;
    }
    function transformMat3(out, a, m) {
      var x = a[0], y = a[1], z = a[2];
      out[0] = x * m[0] + y * m[3] + z * m[6];
      out[1] = x * m[1] + y * m[4] + z * m[7];
      out[2] = x * m[2] + y * m[5] + z * m[8];
      return out;
    }
    function transformQuat(out, a, q) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
      var vx = a[0], vy = a[1], vz = a[2];
      var tx = qy * vz - qz * vy;
      var ty = qz * vx - qx * vz;
      var tz = qx * vy - qy * vx;
      tx = tx + tx;
      ty = ty + ty;
      tz = tz + tz;
      out[0] = vx + qw * tx + qy * tz - qz * ty;
      out[1] = vy + qw * ty + qz * tx - qx * tz;
      out[2] = vz + qw * tz + qx * ty - qy * tx;
      return out;
    }
    function rotateX(out, a, b2, rad) {
      var p = [], r = [];
      p[0] = a[0] - b2[0];
      p[1] = a[1] - b2[1];
      p[2] = a[2] - b2[2];
      r[0] = p[0];
      r[1] = p[1] * Math.cos(rad) - p[2] * Math.sin(rad);
      r[2] = p[1] * Math.sin(rad) + p[2] * Math.cos(rad);
      out[0] = r[0] + b2[0];
      out[1] = r[1] + b2[1];
      out[2] = r[2] + b2[2];
      return out;
    }
    function rotateY(out, a, b2, rad) {
      var p = [], r = [];
      p[0] = a[0] - b2[0];
      p[1] = a[1] - b2[1];
      p[2] = a[2] - b2[2];
      r[0] = p[2] * Math.sin(rad) + p[0] * Math.cos(rad);
      r[1] = p[1];
      r[2] = p[2] * Math.cos(rad) - p[0] * Math.sin(rad);
      out[0] = r[0] + b2[0];
      out[1] = r[1] + b2[1];
      out[2] = r[2] + b2[2];
      return out;
    }
    function rotateZ(out, a, b2, rad) {
      var p = [], r = [];
      p[0] = a[0] - b2[0];
      p[1] = a[1] - b2[1];
      p[2] = a[2] - b2[2];
      r[0] = p[0] * Math.cos(rad) - p[1] * Math.sin(rad);
      r[1] = p[0] * Math.sin(rad) + p[1] * Math.cos(rad);
      r[2] = p[2];
      out[0] = r[0] + b2[0];
      out[1] = r[1] + b2[1];
      out[2] = r[2] + b2[2];
      return out;
    }
    function angle(a, b2) {
      var ax = a[0], ay = a[1], az = a[2], bx = b2[0], by = b2[1], bz = b2[2], mag = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz)), cosine = mag && dot(a, b2) / mag;
      return Math.acos(Math.min(Math.max(cosine, -1), 1));
    }
    function zero(out) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
      return out;
    }
    function str(a) {
      return "vec3(" + a[0] + ", " + a[1] + ", " + a[2] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22));
    }
    var sub = exports2.sub = subtract;
    var mul = exports2.mul = multiply;
    var div = exports2.div = divide;
    var dist = exports2.dist = distance;
    var sqrDist = exports2.sqrDist = squaredDistance;
    var len = exports2.len = length;
    var sqrLen = exports2.sqrLen = squaredLength;
    var forEach = exports2.forEach = (function() {
      var vec = create();
      return function(a, stride, offset, count, fn, arg) {
        var i, l;
        if (!stride) {
          stride = 3;
        }
        if (!offset) {
          offset = 0;
        }
        if (count) {
          l = Math.min(count * stride + offset, a.length);
        } else {
          l = a.length;
        }
        for (i = offset; i < l; i += stride) {
          vec[0] = a[i];
          vec[1] = a[i + 1];
          vec[2] = a[i + 2];
          fn(vec, vec, arg);
          a[i] = vec[0];
          a[i + 1] = vec[1];
          a[i + 2] = vec[2];
        }
        return a;
      };
    })();
  }
});

// js_tools/node_modules/gl-matrix/cjs/vec4.js
var require_vec4 = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/vec4.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = add;
    exports2.ceil = ceil;
    exports2.clone = clone;
    exports2.copy = copy;
    exports2.create = create;
    exports2.cross = cross;
    exports2.dist = void 0;
    exports2.distance = distance;
    exports2.div = void 0;
    exports2.divide = divide;
    exports2.dot = dot;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.floor = floor;
    exports2.forEach = void 0;
    exports2.fromValues = fromValues;
    exports2.inverse = inverse;
    exports2.len = void 0;
    exports2.length = length;
    exports2.lerp = lerp;
    exports2.max = max;
    exports2.min = min;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.negate = negate;
    exports2.normalize = normalize;
    exports2.random = random;
    exports2.round = round;
    exports2.scale = scale;
    exports2.scaleAndAdd = scaleAndAdd;
    exports2.set = set;
    exports2.sqrLen = exports2.sqrDist = void 0;
    exports2.squaredDistance = squaredDistance;
    exports2.squaredLength = squaredLength;
    exports2.str = str;
    exports2.sub = void 0;
    exports2.subtract = subtract;
    exports2.transformMat4 = transformMat4;
    exports2.transformQuat = transformQuat;
    exports2.zero = zero;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(4);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[0] = 0;
        out[1] = 0;
        out[2] = 0;
        out[3] = 0;
      }
      return out;
    }
    function clone(a) {
      var out = new glMatrix.ARRAY_TYPE(4);
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      return out;
    }
    function fromValues(x, y, z, w) {
      var out = new glMatrix.ARRAY_TYPE(4);
      out[0] = x;
      out[1] = y;
      out[2] = z;
      out[3] = w;
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      return out;
    }
    function set(out, x, y, z, w) {
      out[0] = x;
      out[1] = y;
      out[2] = z;
      out[3] = w;
      return out;
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      out[2] = a[2] + b2[2];
      out[3] = a[3] + b2[3];
      return out;
    }
    function subtract(out, a, b2) {
      out[0] = a[0] - b2[0];
      out[1] = a[1] - b2[1];
      out[2] = a[2] - b2[2];
      out[3] = a[3] - b2[3];
      return out;
    }
    function multiply(out, a, b2) {
      out[0] = a[0] * b2[0];
      out[1] = a[1] * b2[1];
      out[2] = a[2] * b2[2];
      out[3] = a[3] * b2[3];
      return out;
    }
    function divide(out, a, b2) {
      out[0] = a[0] / b2[0];
      out[1] = a[1] / b2[1];
      out[2] = a[2] / b2[2];
      out[3] = a[3] / b2[3];
      return out;
    }
    function ceil(out, a) {
      out[0] = Math.ceil(a[0]);
      out[1] = Math.ceil(a[1]);
      out[2] = Math.ceil(a[2]);
      out[3] = Math.ceil(a[3]);
      return out;
    }
    function floor(out, a) {
      out[0] = Math.floor(a[0]);
      out[1] = Math.floor(a[1]);
      out[2] = Math.floor(a[2]);
      out[3] = Math.floor(a[3]);
      return out;
    }
    function min(out, a, b2) {
      out[0] = Math.min(a[0], b2[0]);
      out[1] = Math.min(a[1], b2[1]);
      out[2] = Math.min(a[2], b2[2]);
      out[3] = Math.min(a[3], b2[3]);
      return out;
    }
    function max(out, a, b2) {
      out[0] = Math.max(a[0], b2[0]);
      out[1] = Math.max(a[1], b2[1]);
      out[2] = Math.max(a[2], b2[2]);
      out[3] = Math.max(a[3], b2[3]);
      return out;
    }
    function round(out, a) {
      out[0] = glMatrix.round(a[0]);
      out[1] = glMatrix.round(a[1]);
      out[2] = glMatrix.round(a[2]);
      out[3] = glMatrix.round(a[3]);
      return out;
    }
    function scale(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      out[2] = a[2] * b2;
      out[3] = a[3] * b2;
      return out;
    }
    function scaleAndAdd(out, a, b2, scale2) {
      out[0] = a[0] + b2[0] * scale2;
      out[1] = a[1] + b2[1] * scale2;
      out[2] = a[2] + b2[2] * scale2;
      out[3] = a[3] + b2[3] * scale2;
      return out;
    }
    function distance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      var w = b2[3] - a[3];
      return Math.sqrt(x * x + y * y + z * z + w * w);
    }
    function squaredDistance(a, b2) {
      var x = b2[0] - a[0];
      var y = b2[1] - a[1];
      var z = b2[2] - a[2];
      var w = b2[3] - a[3];
      return x * x + y * y + z * z + w * w;
    }
    function length(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var w = a[3];
      return Math.sqrt(x * x + y * y + z * z + w * w);
    }
    function squaredLength(a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var w = a[3];
      return x * x + y * y + z * z + w * w;
    }
    function negate(out, a) {
      out[0] = -a[0];
      out[1] = -a[1];
      out[2] = -a[2];
      out[3] = -a[3];
      return out;
    }
    function inverse(out, a) {
      out[0] = 1 / a[0];
      out[1] = 1 / a[1];
      out[2] = 1 / a[2];
      out[3] = 1 / a[3];
      return out;
    }
    function normalize(out, a) {
      var x = a[0];
      var y = a[1];
      var z = a[2];
      var w = a[3];
      var len2 = x * x + y * y + z * z + w * w;
      if (len2 > 0) {
        len2 = 1 / Math.sqrt(len2);
      }
      out[0] = x * len2;
      out[1] = y * len2;
      out[2] = z * len2;
      out[3] = w * len2;
      return out;
    }
    function dot(a, b2) {
      return a[0] * b2[0] + a[1] * b2[1] + a[2] * b2[2] + a[3] * b2[3];
    }
    function cross(out, u, v, w) {
      var A = v[0] * w[1] - v[1] * w[0], B = v[0] * w[2] - v[2] * w[0], C = v[0] * w[3] - v[3] * w[0], D = v[1] * w[2] - v[2] * w[1], E = v[1] * w[3] - v[3] * w[1], F = v[2] * w[3] - v[3] * w[2];
      var G = u[0];
      var H = u[1];
      var I = u[2];
      var J = u[3];
      out[0] = H * F - I * E + J * D;
      out[1] = -(G * F) + I * C - J * B;
      out[2] = G * E - H * C + J * A;
      out[3] = -(G * D) + H * B - I * A;
      return out;
    }
    function lerp(out, a, b2, t) {
      var ax = a[0];
      var ay = a[1];
      var az = a[2];
      var aw = a[3];
      out[0] = ax + t * (b2[0] - ax);
      out[1] = ay + t * (b2[1] - ay);
      out[2] = az + t * (b2[2] - az);
      out[3] = aw + t * (b2[3] - aw);
      return out;
    }
    function random(out, scale2) {
      scale2 = scale2 === void 0 ? 1 : scale2;
      var v1, v2, v3, v4;
      var s1, s2;
      var rand;
      rand = glMatrix.RANDOM();
      v1 = rand * 2 - 1;
      v2 = (4 * glMatrix.RANDOM() - 2) * Math.sqrt(rand * -rand + rand);
      s1 = v1 * v1 + v2 * v2;
      rand = glMatrix.RANDOM();
      v3 = rand * 2 - 1;
      v4 = (4 * glMatrix.RANDOM() - 2) * Math.sqrt(rand * -rand + rand);
      s2 = v3 * v3 + v4 * v4;
      var d = Math.sqrt((1 - s1) / s2);
      out[0] = scale2 * v1;
      out[1] = scale2 * v2;
      out[2] = scale2 * v3 * d;
      out[3] = scale2 * v4 * d;
      return out;
    }
    function transformMat4(out, a, m) {
      var x = a[0], y = a[1], z = a[2], w = a[3];
      out[0] = m[0] * x + m[4] * y + m[8] * z + m[12] * w;
      out[1] = m[1] * x + m[5] * y + m[9] * z + m[13] * w;
      out[2] = m[2] * x + m[6] * y + m[10] * z + m[14] * w;
      out[3] = m[3] * x + m[7] * y + m[11] * z + m[15] * w;
      return out;
    }
    function transformQuat(out, a, q) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3];
      var vx = a[0], vy = a[1], vz = a[2];
      var tx = qy * vz - qz * vy;
      var ty = qz * vx - qx * vz;
      var tz = qx * vy - qy * vx;
      tx = tx + tx;
      ty = ty + ty;
      tz = tz + tz;
      out[0] = vx + qw * tx + qy * tz - qz * ty;
      out[1] = vy + qw * ty + qz * tx - qx * tz;
      out[2] = vz + qw * tz + qx * ty - qy * tx;
      out[3] = a[3];
      return out;
    }
    function zero(out) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;
      return out;
    }
    function str(a) {
      return "vec4(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3));
    }
    var sub = exports2.sub = subtract;
    var mul = exports2.mul = multiply;
    var div = exports2.div = divide;
    var dist = exports2.dist = distance;
    var sqrDist = exports2.sqrDist = squaredDistance;
    var len = exports2.len = length;
    var sqrLen = exports2.sqrLen = squaredLength;
    var forEach = exports2.forEach = (function() {
      var vec = create();
      return function(a, stride, offset, count, fn, arg) {
        var i, l;
        if (!stride) {
          stride = 4;
        }
        if (!offset) {
          offset = 0;
        }
        if (count) {
          l = Math.min(count * stride + offset, a.length);
        } else {
          l = a.length;
        }
        for (i = offset; i < l; i += stride) {
          vec[0] = a[i];
          vec[1] = a[i + 1];
          vec[2] = a[i + 2];
          vec[3] = a[i + 3];
          fn(vec, vec, arg);
          a[i] = vec[0];
          a[i + 1] = vec[1];
          a[i + 2] = vec[2];
          a[i + 3] = vec[3];
        }
        return a;
      };
    })();
  }
});

// js_tools/node_modules/gl-matrix/cjs/quat.js
var require_quat = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/quat.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = void 0;
    exports2.calculateW = calculateW;
    exports2.clone = void 0;
    exports2.conjugate = conjugate;
    exports2.copy = void 0;
    exports2.create = create;
    exports2.dot = void 0;
    exports2.equals = equals;
    exports2.exactEquals = void 0;
    exports2.exp = exp;
    exports2.fromEuler = fromEuler;
    exports2.fromMat3 = fromMat3;
    exports2.fromValues = void 0;
    exports2.getAngle = getAngle;
    exports2.getAxisAngle = getAxisAngle;
    exports2.identity = identity;
    exports2.invert = invert;
    exports2.lerp = exports2.length = exports2.len = void 0;
    exports2.ln = ln;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.normalize = void 0;
    exports2.pow = pow;
    exports2.random = random;
    exports2.rotateX = rotateX;
    exports2.rotateY = rotateY;
    exports2.rotateZ = rotateZ;
    exports2.setAxes = exports2.set = exports2.scale = exports2.rotationTo = void 0;
    exports2.setAxisAngle = setAxisAngle;
    exports2.slerp = slerp;
    exports2.squaredLength = exports2.sqrLen = exports2.sqlerp = void 0;
    exports2.str = str;
    var glMatrix = _interopRequireWildcard(require_common());
    var mat3 = _interopRequireWildcard(require_mat3());
    var vec32 = _interopRequireWildcard(require_vec3());
    var vec42 = _interopRequireWildcard(require_vec4());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(4);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[0] = 0;
        out[1] = 0;
        out[2] = 0;
      }
      out[3] = 1;
      return out;
    }
    function identity(out) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
      out[3] = 1;
      return out;
    }
    function setAxisAngle(out, axis, rad) {
      rad = rad * 0.5;
      var s = Math.sin(rad);
      out[0] = s * axis[0];
      out[1] = s * axis[1];
      out[2] = s * axis[2];
      out[3] = Math.cos(rad);
      return out;
    }
    function getAxisAngle(out_axis, q) {
      var rad = Math.acos(q[3]) * 2;
      var s = Math.sin(rad / 2);
      if (s > glMatrix.EPSILON) {
        out_axis[0] = q[0] / s;
        out_axis[1] = q[1] / s;
        out_axis[2] = q[2] / s;
      } else {
        out_axis[0] = 1;
        out_axis[1] = 0;
        out_axis[2] = 0;
      }
      return rad;
    }
    function getAngle(a, b2) {
      var dotproduct = dot(a, b2);
      return Math.acos(2 * dotproduct * dotproduct - 1);
    }
    function multiply(out, a, b2) {
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bx = b2[0], by = b2[1], bz = b2[2], bw = b2[3];
      out[0] = ax * bw + aw * bx + ay * bz - az * by;
      out[1] = ay * bw + aw * by + az * bx - ax * bz;
      out[2] = az * bw + aw * bz + ax * by - ay * bx;
      out[3] = aw * bw - ax * bx - ay * by - az * bz;
      return out;
    }
    function rotateX(out, a, rad) {
      rad *= 0.5;
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bx = Math.sin(rad), bw = Math.cos(rad);
      out[0] = ax * bw + aw * bx;
      out[1] = ay * bw + az * bx;
      out[2] = az * bw - ay * bx;
      out[3] = aw * bw - ax * bx;
      return out;
    }
    function rotateY(out, a, rad) {
      rad *= 0.5;
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var by = Math.sin(rad), bw = Math.cos(rad);
      out[0] = ax * bw - az * by;
      out[1] = ay * bw + aw * by;
      out[2] = az * bw + ax * by;
      out[3] = aw * bw - ay * by;
      return out;
    }
    function rotateZ(out, a, rad) {
      rad *= 0.5;
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bz = Math.sin(rad), bw = Math.cos(rad);
      out[0] = ax * bw + ay * bz;
      out[1] = ay * bw - ax * bz;
      out[2] = az * bw + aw * bz;
      out[3] = aw * bw - az * bz;
      return out;
    }
    function calculateW(out, a) {
      var x = a[0], y = a[1], z = a[2];
      out[0] = x;
      out[1] = y;
      out[2] = z;
      out[3] = Math.sqrt(Math.abs(1 - x * x - y * y - z * z));
      return out;
    }
    function exp(out, a) {
      var x = a[0], y = a[1], z = a[2], w = a[3];
      var r = Math.sqrt(x * x + y * y + z * z);
      var et = Math.exp(w);
      var s = r > 0 ? et * Math.sin(r) / r : 0;
      out[0] = x * s;
      out[1] = y * s;
      out[2] = z * s;
      out[3] = et * Math.cos(r);
      return out;
    }
    function ln(out, a) {
      var x = a[0], y = a[1], z = a[2], w = a[3];
      var r = Math.sqrt(x * x + y * y + z * z);
      var t = r > 0 ? Math.atan2(r, w) / r : 0;
      out[0] = x * t;
      out[1] = y * t;
      out[2] = z * t;
      out[3] = 0.5 * Math.log(x * x + y * y + z * z + w * w);
      return out;
    }
    function pow(out, a, b2) {
      ln(out, a);
      scale(out, out, b2);
      exp(out, out);
      return out;
    }
    function slerp(out, a, b2, t) {
      var ax = a[0], ay = a[1], az = a[2], aw = a[3];
      var bx = b2[0], by = b2[1], bz = b2[2], bw = b2[3];
      var omega, cosom, sinom, scale0, scale1;
      cosom = ax * bx + ay * by + az * bz + aw * bw;
      if (cosom < 0) {
        cosom = -cosom;
        bx = -bx;
        by = -by;
        bz = -bz;
        bw = -bw;
      }
      if (1 - cosom > glMatrix.EPSILON) {
        omega = Math.acos(cosom);
        sinom = Math.sin(omega);
        scale0 = Math.sin((1 - t) * omega) / sinom;
        scale1 = Math.sin(t * omega) / sinom;
      } else {
        scale0 = 1 - t;
        scale1 = t;
      }
      out[0] = scale0 * ax + scale1 * bx;
      out[1] = scale0 * ay + scale1 * by;
      out[2] = scale0 * az + scale1 * bz;
      out[3] = scale0 * aw + scale1 * bw;
      return out;
    }
    function random(out) {
      var u1 = glMatrix.RANDOM();
      var u2 = glMatrix.RANDOM();
      var u3 = glMatrix.RANDOM();
      var sqrt1MinusU1 = Math.sqrt(1 - u1);
      var sqrtU1 = Math.sqrt(u1);
      out[0] = sqrt1MinusU1 * Math.sin(2 * Math.PI * u2);
      out[1] = sqrt1MinusU1 * Math.cos(2 * Math.PI * u2);
      out[2] = sqrtU1 * Math.sin(2 * Math.PI * u3);
      out[3] = sqrtU1 * Math.cos(2 * Math.PI * u3);
      return out;
    }
    function invert(out, a) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
      var dot2 = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
      var invDot = dot2 ? 1 / dot2 : 0;
      out[0] = -a0 * invDot;
      out[1] = -a1 * invDot;
      out[2] = -a2 * invDot;
      out[3] = a3 * invDot;
      return out;
    }
    function conjugate(out, a) {
      out[0] = -a[0];
      out[1] = -a[1];
      out[2] = -a[2];
      out[3] = a[3];
      return out;
    }
    function fromMat3(out, m) {
      var fTrace = m[0] + m[4] + m[8];
      var fRoot;
      if (fTrace > 0) {
        fRoot = Math.sqrt(fTrace + 1);
        out[3] = 0.5 * fRoot;
        fRoot = 0.5 / fRoot;
        out[0] = (m[5] - m[7]) * fRoot;
        out[1] = (m[6] - m[2]) * fRoot;
        out[2] = (m[1] - m[3]) * fRoot;
      } else {
        var i = 0;
        if (m[4] > m[0]) i = 1;
        if (m[8] > m[i * 3 + i]) i = 2;
        var j = (i + 1) % 3;
        var k = (i + 2) % 3;
        fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1);
        out[i] = 0.5 * fRoot;
        fRoot = 0.5 / fRoot;
        out[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
        out[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
        out[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
      }
      return out;
    }
    function fromEuler(out, x, y, z) {
      var order = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : glMatrix.ANGLE_ORDER;
      var halfToRad = Math.PI / 360;
      x *= halfToRad;
      z *= halfToRad;
      y *= halfToRad;
      var sx = Math.sin(x);
      var cx = Math.cos(x);
      var sy = Math.sin(y);
      var cy = Math.cos(y);
      var sz = Math.sin(z);
      var cz = Math.cos(z);
      switch (order) {
        case "xyz":
          out[0] = sx * cy * cz + cx * sy * sz;
          out[1] = cx * sy * cz - sx * cy * sz;
          out[2] = cx * cy * sz + sx * sy * cz;
          out[3] = cx * cy * cz - sx * sy * sz;
          break;
        case "xzy":
          out[0] = sx * cy * cz - cx * sy * sz;
          out[1] = cx * sy * cz - sx * cy * sz;
          out[2] = cx * cy * sz + sx * sy * cz;
          out[3] = cx * cy * cz + sx * sy * sz;
          break;
        case "yxz":
          out[0] = sx * cy * cz + cx * sy * sz;
          out[1] = cx * sy * cz - sx * cy * sz;
          out[2] = cx * cy * sz - sx * sy * cz;
          out[3] = cx * cy * cz + sx * sy * sz;
          break;
        case "yzx":
          out[0] = sx * cy * cz + cx * sy * sz;
          out[1] = cx * sy * cz + sx * cy * sz;
          out[2] = cx * cy * sz - sx * sy * cz;
          out[3] = cx * cy * cz - sx * sy * sz;
          break;
        case "zxy":
          out[0] = sx * cy * cz - cx * sy * sz;
          out[1] = cx * sy * cz + sx * cy * sz;
          out[2] = cx * cy * sz + sx * sy * cz;
          out[3] = cx * cy * cz - sx * sy * sz;
          break;
        case "zyx":
          out[0] = sx * cy * cz - cx * sy * sz;
          out[1] = cx * sy * cz + sx * cy * sz;
          out[2] = cx * cy * sz - sx * sy * cz;
          out[3] = cx * cy * cz + sx * sy * sz;
          break;
        default:
          throw new Error("Unknown angle order " + order);
      }
      return out;
    }
    function str(a) {
      return "quat(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ")";
    }
    var clone = exports2.clone = vec42.clone;
    var fromValues = exports2.fromValues = vec42.fromValues;
    var copy = exports2.copy = vec42.copy;
    var set = exports2.set = vec42.set;
    var add = exports2.add = vec42.add;
    var mul = exports2.mul = multiply;
    var scale = exports2.scale = vec42.scale;
    var dot = exports2.dot = vec42.dot;
    var lerp = exports2.lerp = vec42.lerp;
    var length = exports2.length = vec42.length;
    var len = exports2.len = length;
    var squaredLength = exports2.squaredLength = vec42.squaredLength;
    var sqrLen = exports2.sqrLen = squaredLength;
    var normalize = exports2.normalize = vec42.normalize;
    var exactEquals = exports2.exactEquals = vec42.exactEquals;
    function equals(a, b2) {
      return Math.abs(vec42.dot(a, b2)) >= 1 - glMatrix.EPSILON;
    }
    var rotationTo = exports2.rotationTo = (function() {
      var tmpvec3 = vec32.create();
      var xUnitVec3 = vec32.fromValues(1, 0, 0);
      var yUnitVec3 = vec32.fromValues(0, 1, 0);
      return function(out, a, b2) {
        var dot2 = vec32.dot(a, b2);
        if (dot2 < -0.999999) {
          vec32.cross(tmpvec3, xUnitVec3, a);
          if (vec32.len(tmpvec3) < 1e-6) vec32.cross(tmpvec3, yUnitVec3, a);
          vec32.normalize(tmpvec3, tmpvec3);
          setAxisAngle(out, tmpvec3, Math.PI);
          return out;
        } else if (dot2 > 0.999999) {
          out[0] = 0;
          out[1] = 0;
          out[2] = 0;
          out[3] = 1;
          return out;
        } else {
          vec32.cross(tmpvec3, a, b2);
          out[0] = tmpvec3[0];
          out[1] = tmpvec3[1];
          out[2] = tmpvec3[2];
          out[3] = 1 + dot2;
          return normalize(out, out);
        }
      };
    })();
    var sqlerp = exports2.sqlerp = (function() {
      var temp1 = create();
      var temp2 = create();
      return function(out, a, b2, c, d, t) {
        slerp(temp1, a, d, t);
        slerp(temp2, b2, c, t);
        slerp(out, temp1, temp2, 2 * t * (1 - t));
        return out;
      };
    })();
    var setAxes = exports2.setAxes = (function() {
      var matr = mat3.create();
      return function(out, view, right, up) {
        matr[0] = right[0];
        matr[3] = right[1];
        matr[6] = right[2];
        matr[1] = up[0];
        matr[4] = up[1];
        matr[7] = up[2];
        matr[2] = -view[0];
        matr[5] = -view[1];
        matr[8] = -view[2];
        return normalize(out, fromMat3(out, matr));
      };
    })();
  }
});

// js_tools/node_modules/gl-matrix/cjs/quat2.js
var require_quat2 = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/quat2.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = add;
    exports2.clone = clone;
    exports2.conjugate = conjugate;
    exports2.copy = copy;
    exports2.create = create;
    exports2.dot = void 0;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.fromMat4 = fromMat4;
    exports2.fromRotation = fromRotation;
    exports2.fromRotationTranslation = fromRotationTranslation;
    exports2.fromRotationTranslationValues = fromRotationTranslationValues;
    exports2.fromTranslation = fromTranslation;
    exports2.fromValues = fromValues;
    exports2.getDual = getDual;
    exports2.getReal = void 0;
    exports2.getTranslation = getTranslation;
    exports2.identity = identity;
    exports2.invert = invert;
    exports2.length = exports2.len = void 0;
    exports2.lerp = lerp;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.normalize = normalize;
    exports2.rotateAroundAxis = rotateAroundAxis;
    exports2.rotateByQuatAppend = rotateByQuatAppend;
    exports2.rotateByQuatPrepend = rotateByQuatPrepend;
    exports2.rotateX = rotateX;
    exports2.rotateY = rotateY;
    exports2.rotateZ = rotateZ;
    exports2.scale = scale;
    exports2.set = set;
    exports2.setDual = setDual;
    exports2.squaredLength = exports2.sqrLen = exports2.setReal = void 0;
    exports2.str = str;
    exports2.translate = translate;
    var glMatrix = _interopRequireWildcard(require_common());
    var quat = _interopRequireWildcard(require_quat());
    var mat42 = _interopRequireWildcard(require_mat4());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var dq = new glMatrix.ARRAY_TYPE(8);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        dq[0] = 0;
        dq[1] = 0;
        dq[2] = 0;
        dq[4] = 0;
        dq[5] = 0;
        dq[6] = 0;
        dq[7] = 0;
      }
      dq[3] = 1;
      return dq;
    }
    function clone(a) {
      var dq = new glMatrix.ARRAY_TYPE(8);
      dq[0] = a[0];
      dq[1] = a[1];
      dq[2] = a[2];
      dq[3] = a[3];
      dq[4] = a[4];
      dq[5] = a[5];
      dq[6] = a[6];
      dq[7] = a[7];
      return dq;
    }
    function fromValues(x1, y1, z1, w1, x2, y2, z2, w2) {
      var dq = new glMatrix.ARRAY_TYPE(8);
      dq[0] = x1;
      dq[1] = y1;
      dq[2] = z1;
      dq[3] = w1;
      dq[4] = x2;
      dq[5] = y2;
      dq[6] = z2;
      dq[7] = w2;
      return dq;
    }
    function fromRotationTranslationValues(x1, y1, z1, w1, x2, y2, z2) {
      var dq = new glMatrix.ARRAY_TYPE(8);
      dq[0] = x1;
      dq[1] = y1;
      dq[2] = z1;
      dq[3] = w1;
      var ax = x2 * 0.5, ay = y2 * 0.5, az = z2 * 0.5;
      dq[4] = ax * w1 + ay * z1 - az * y1;
      dq[5] = ay * w1 + az * x1 - ax * z1;
      dq[6] = az * w1 + ax * y1 - ay * x1;
      dq[7] = -ax * x1 - ay * y1 - az * z1;
      return dq;
    }
    function fromRotationTranslation(out, q, t) {
      var ax = t[0] * 0.5, ay = t[1] * 0.5, az = t[2] * 0.5, bx = q[0], by = q[1], bz = q[2], bw = q[3];
      out[0] = bx;
      out[1] = by;
      out[2] = bz;
      out[3] = bw;
      out[4] = ax * bw + ay * bz - az * by;
      out[5] = ay * bw + az * bx - ax * bz;
      out[6] = az * bw + ax * by - ay * bx;
      out[7] = -ax * bx - ay * by - az * bz;
      return out;
    }
    function fromTranslation(out, t) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
      out[3] = 1;
      out[4] = t[0] * 0.5;
      out[5] = t[1] * 0.5;
      out[6] = t[2] * 0.5;
      out[7] = 0;
      return out;
    }
    function fromRotation(out, q) {
      out[0] = q[0];
      out[1] = q[1];
      out[2] = q[2];
      out[3] = q[3];
      out[4] = 0;
      out[5] = 0;
      out[6] = 0;
      out[7] = 0;
      return out;
    }
    function fromMat4(out, a) {
      var outer = quat.create();
      mat42.getRotation(outer, a);
      var t = new glMatrix.ARRAY_TYPE(3);
      mat42.getTranslation(t, a);
      fromRotationTranslation(out, outer, t);
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      out[2] = a[2];
      out[3] = a[3];
      out[4] = a[4];
      out[5] = a[5];
      out[6] = a[6];
      out[7] = a[7];
      return out;
    }
    function identity(out) {
      out[0] = 0;
      out[1] = 0;
      out[2] = 0;
      out[3] = 1;
      out[4] = 0;
      out[5] = 0;
      out[6] = 0;
      out[7] = 0;
      return out;
    }
    function set(out, x1, y1, z1, w1, x2, y2, z2, w2) {
      out[0] = x1;
      out[1] = y1;
      out[2] = z1;
      out[3] = w1;
      out[4] = x2;
      out[5] = y2;
      out[6] = z2;
      out[7] = w2;
      return out;
    }
    var getReal = exports2.getReal = quat.copy;
    function getDual(out, a) {
      out[0] = a[4];
      out[1] = a[5];
      out[2] = a[6];
      out[3] = a[7];
      return out;
    }
    var setReal = exports2.setReal = quat.copy;
    function setDual(out, q) {
      out[4] = q[0];
      out[5] = q[1];
      out[6] = q[2];
      out[7] = q[3];
      return out;
    }
    function getTranslation(out, a) {
      var ax = a[4], ay = a[5], az = a[6], aw = a[7], bx = -a[0], by = -a[1], bz = -a[2], bw = a[3];
      out[0] = (ax * bw + aw * bx + ay * bz - az * by) * 2;
      out[1] = (ay * bw + aw * by + az * bx - ax * bz) * 2;
      out[2] = (az * bw + aw * bz + ax * by - ay * bx) * 2;
      return out;
    }
    function translate(out, a, v) {
      var ax1 = a[0], ay1 = a[1], az1 = a[2], aw1 = a[3], bx1 = v[0] * 0.5, by1 = v[1] * 0.5, bz1 = v[2] * 0.5, ax2 = a[4], ay2 = a[5], az2 = a[6], aw2 = a[7];
      out[0] = ax1;
      out[1] = ay1;
      out[2] = az1;
      out[3] = aw1;
      out[4] = aw1 * bx1 + ay1 * bz1 - az1 * by1 + ax2;
      out[5] = aw1 * by1 + az1 * bx1 - ax1 * bz1 + ay2;
      out[6] = aw1 * bz1 + ax1 * by1 - ay1 * bx1 + az2;
      out[7] = -ax1 * bx1 - ay1 * by1 - az1 * bz1 + aw2;
      return out;
    }
    function rotateX(out, a, rad) {
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
      quat.rotateX(out, a, rad);
      bx = out[0];
      by = out[1];
      bz = out[2];
      bw = out[3];
      out[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      return out;
    }
    function rotateY(out, a, rad) {
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
      quat.rotateY(out, a, rad);
      bx = out[0];
      by = out[1];
      bz = out[2];
      bw = out[3];
      out[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      return out;
    }
    function rotateZ(out, a, rad) {
      var bx = -a[0], by = -a[1], bz = -a[2], bw = a[3], ax = a[4], ay = a[5], az = a[6], aw = a[7], ax1 = ax * bw + aw * bx + ay * bz - az * by, ay1 = ay * bw + aw * by + az * bx - ax * bz, az1 = az * bw + aw * bz + ax * by - ay * bx, aw1 = aw * bw - ax * bx - ay * by - az * bz;
      quat.rotateZ(out, a, rad);
      bx = out[0];
      by = out[1];
      bz = out[2];
      bw = out[3];
      out[4] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out[5] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out[6] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out[7] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      return out;
    }
    function rotateByQuatAppend(out, a, q) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3], ax = a[0], ay = a[1], az = a[2], aw = a[3];
      out[0] = ax * qw + aw * qx + ay * qz - az * qy;
      out[1] = ay * qw + aw * qy + az * qx - ax * qz;
      out[2] = az * qw + aw * qz + ax * qy - ay * qx;
      out[3] = aw * qw - ax * qx - ay * qy - az * qz;
      ax = a[4];
      ay = a[5];
      az = a[6];
      aw = a[7];
      out[4] = ax * qw + aw * qx + ay * qz - az * qy;
      out[5] = ay * qw + aw * qy + az * qx - ax * qz;
      out[6] = az * qw + aw * qz + ax * qy - ay * qx;
      out[7] = aw * qw - ax * qx - ay * qy - az * qz;
      return out;
    }
    function rotateByQuatPrepend(out, q, a) {
      var qx = q[0], qy = q[1], qz = q[2], qw = q[3], bx = a[0], by = a[1], bz = a[2], bw = a[3];
      out[0] = qx * bw + qw * bx + qy * bz - qz * by;
      out[1] = qy * bw + qw * by + qz * bx - qx * bz;
      out[2] = qz * bw + qw * bz + qx * by - qy * bx;
      out[3] = qw * bw - qx * bx - qy * by - qz * bz;
      bx = a[4];
      by = a[5];
      bz = a[6];
      bw = a[7];
      out[4] = qx * bw + qw * bx + qy * bz - qz * by;
      out[5] = qy * bw + qw * by + qz * bx - qx * bz;
      out[6] = qz * bw + qw * bz + qx * by - qy * bx;
      out[7] = qw * bw - qx * bx - qy * by - qz * bz;
      return out;
    }
    function rotateAroundAxis(out, a, axis, rad) {
      if (Math.abs(rad) < glMatrix.EPSILON) {
        return copy(out, a);
      }
      var axisLength = Math.sqrt(axis[0] * axis[0] + axis[1] * axis[1] + axis[2] * axis[2]);
      rad = rad * 0.5;
      var s = Math.sin(rad);
      var bx = s * axis[0] / axisLength;
      var by = s * axis[1] / axisLength;
      var bz = s * axis[2] / axisLength;
      var bw = Math.cos(rad);
      var ax1 = a[0], ay1 = a[1], az1 = a[2], aw1 = a[3];
      out[0] = ax1 * bw + aw1 * bx + ay1 * bz - az1 * by;
      out[1] = ay1 * bw + aw1 * by + az1 * bx - ax1 * bz;
      out[2] = az1 * bw + aw1 * bz + ax1 * by - ay1 * bx;
      out[3] = aw1 * bw - ax1 * bx - ay1 * by - az1 * bz;
      var ax = a[4], ay = a[5], az = a[6], aw = a[7];
      out[4] = ax * bw + aw * bx + ay * bz - az * by;
      out[5] = ay * bw + aw * by + az * bx - ax * bz;
      out[6] = az * bw + aw * bz + ax * by - ay * bx;
      out[7] = aw * bw - ax * bx - ay * by - az * bz;
      return out;
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      out[2] = a[2] + b2[2];
      out[3] = a[3] + b2[3];
      out[4] = a[4] + b2[4];
      out[5] = a[5] + b2[5];
      out[6] = a[6] + b2[6];
      out[7] = a[7] + b2[7];
      return out;
    }
    function multiply(out, a, b2) {
      var ax0 = a[0], ay0 = a[1], az0 = a[2], aw0 = a[3], bx1 = b2[4], by1 = b2[5], bz1 = b2[6], bw1 = b2[7], ax1 = a[4], ay1 = a[5], az1 = a[6], aw1 = a[7], bx0 = b2[0], by0 = b2[1], bz0 = b2[2], bw0 = b2[3];
      out[0] = ax0 * bw0 + aw0 * bx0 + ay0 * bz0 - az0 * by0;
      out[1] = ay0 * bw0 + aw0 * by0 + az0 * bx0 - ax0 * bz0;
      out[2] = az0 * bw0 + aw0 * bz0 + ax0 * by0 - ay0 * bx0;
      out[3] = aw0 * bw0 - ax0 * bx0 - ay0 * by0 - az0 * bz0;
      out[4] = ax0 * bw1 + aw0 * bx1 + ay0 * bz1 - az0 * by1 + ax1 * bw0 + aw1 * bx0 + ay1 * bz0 - az1 * by0;
      out[5] = ay0 * bw1 + aw0 * by1 + az0 * bx1 - ax0 * bz1 + ay1 * bw0 + aw1 * by0 + az1 * bx0 - ax1 * bz0;
      out[6] = az0 * bw1 + aw0 * bz1 + ax0 * by1 - ay0 * bx1 + az1 * bw0 + aw1 * bz0 + ax1 * by0 - ay1 * bx0;
      out[7] = aw0 * bw1 - ax0 * bx1 - ay0 * by1 - az0 * bz1 + aw1 * bw0 - ax1 * bx0 - ay1 * by0 - az1 * bz0;
      return out;
    }
    var mul = exports2.mul = multiply;
    function scale(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      out[2] = a[2] * b2;
      out[3] = a[3] * b2;
      out[4] = a[4] * b2;
      out[5] = a[5] * b2;
      out[6] = a[6] * b2;
      out[7] = a[7] * b2;
      return out;
    }
    var dot = exports2.dot = quat.dot;
    function lerp(out, a, b2, t) {
      var mt = 1 - t;
      if (dot(a, b2) < 0) t = -t;
      out[0] = a[0] * mt + b2[0] * t;
      out[1] = a[1] * mt + b2[1] * t;
      out[2] = a[2] * mt + b2[2] * t;
      out[3] = a[3] * mt + b2[3] * t;
      out[4] = a[4] * mt + b2[4] * t;
      out[5] = a[5] * mt + b2[5] * t;
      out[6] = a[6] * mt + b2[6] * t;
      out[7] = a[7] * mt + b2[7] * t;
      return out;
    }
    function invert(out, a) {
      var sqlen = squaredLength(a);
      out[0] = -a[0] / sqlen;
      out[1] = -a[1] / sqlen;
      out[2] = -a[2] / sqlen;
      out[3] = a[3] / sqlen;
      out[4] = -a[4] / sqlen;
      out[5] = -a[5] / sqlen;
      out[6] = -a[6] / sqlen;
      out[7] = a[7] / sqlen;
      return out;
    }
    function conjugate(out, a) {
      out[0] = -a[0];
      out[1] = -a[1];
      out[2] = -a[2];
      out[3] = a[3];
      out[4] = -a[4];
      out[5] = -a[5];
      out[6] = -a[6];
      out[7] = a[7];
      return out;
    }
    var length = exports2.length = quat.length;
    var len = exports2.len = length;
    var squaredLength = exports2.squaredLength = quat.squaredLength;
    var sqrLen = exports2.sqrLen = squaredLength;
    function normalize(out, a) {
      var magnitude = squaredLength(a);
      if (magnitude > 0) {
        magnitude = Math.sqrt(magnitude);
        var a0 = a[0] / magnitude;
        var a1 = a[1] / magnitude;
        var a2 = a[2] / magnitude;
        var a3 = a[3] / magnitude;
        var b0 = a[4];
        var b1 = a[5];
        var b2 = a[6];
        var b3 = a[7];
        var a_dot_b = a0 * b0 + a1 * b1 + a2 * b2 + a3 * b3;
        out[0] = a0;
        out[1] = a1;
        out[2] = a2;
        out[3] = a3;
        out[4] = (b0 - a0 * a_dot_b) / magnitude;
        out[5] = (b1 - a1 * a_dot_b) / magnitude;
        out[6] = (b2 - a2 * a_dot_b) / magnitude;
        out[7] = (b3 - a3 * a_dot_b) / magnitude;
      }
      return out;
    }
    function str(a) {
      return "quat2(" + a[0] + ", " + a[1] + ", " + a[2] + ", " + a[3] + ", " + a[4] + ", " + a[5] + ", " + a[6] + ", " + a[7] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1] && a[2] === b2[2] && a[3] === b2[3] && a[4] === b2[4] && a[5] === b2[5] && a[6] === b2[6] && a[7] === b2[7];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7];
      var b0 = b2[0], b1 = b2[1], b22 = b2[2], b3 = b2[3], b4 = b2[4], b5 = b2[5], b6 = b2[6], b7 = b2[7];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1)) && Math.abs(a2 - b22) <= glMatrix.EPSILON * Math.max(1, Math.abs(a2), Math.abs(b22)) && Math.abs(a3 - b3) <= glMatrix.EPSILON * Math.max(1, Math.abs(a3), Math.abs(b3)) && Math.abs(a4 - b4) <= glMatrix.EPSILON * Math.max(1, Math.abs(a4), Math.abs(b4)) && Math.abs(a5 - b5) <= glMatrix.EPSILON * Math.max(1, Math.abs(a5), Math.abs(b5)) && Math.abs(a6 - b6) <= glMatrix.EPSILON * Math.max(1, Math.abs(a6), Math.abs(b6)) && Math.abs(a7 - b7) <= glMatrix.EPSILON * Math.max(1, Math.abs(a7), Math.abs(b7));
    }
  }
});

// js_tools/node_modules/gl-matrix/cjs/vec2.js
var require_vec2 = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/vec2.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.add = add;
    exports2.angle = angle;
    exports2.ceil = ceil;
    exports2.clone = clone;
    exports2.copy = copy;
    exports2.create = create;
    exports2.cross = cross;
    exports2.dist = void 0;
    exports2.distance = distance;
    exports2.div = void 0;
    exports2.divide = divide;
    exports2.dot = dot;
    exports2.equals = equals;
    exports2.exactEquals = exactEquals;
    exports2.floor = floor;
    exports2.forEach = void 0;
    exports2.fromValues = fromValues;
    exports2.inverse = inverse;
    exports2.len = void 0;
    exports2.length = length;
    exports2.lerp = lerp;
    exports2.max = max;
    exports2.min = min;
    exports2.mul = void 0;
    exports2.multiply = multiply;
    exports2.negate = negate;
    exports2.normalize = normalize;
    exports2.random = random;
    exports2.rotate = rotate;
    exports2.round = round;
    exports2.scale = scale;
    exports2.scaleAndAdd = scaleAndAdd;
    exports2.set = set;
    exports2.signedAngle = signedAngle;
    exports2.sqrLen = exports2.sqrDist = void 0;
    exports2.squaredDistance = squaredDistance;
    exports2.squaredLength = squaredLength;
    exports2.str = str;
    exports2.sub = void 0;
    exports2.subtract = subtract;
    exports2.transformMat2 = transformMat2;
    exports2.transformMat2d = transformMat2d;
    exports2.transformMat3 = transformMat3;
    exports2.transformMat4 = transformMat4;
    exports2.zero = zero;
    var glMatrix = _interopRequireWildcard(require_common());
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
    function create() {
      var out = new glMatrix.ARRAY_TYPE(2);
      if (glMatrix.ARRAY_TYPE != Float32Array) {
        out[0] = 0;
        out[1] = 0;
      }
      return out;
    }
    function clone(a) {
      var out = new glMatrix.ARRAY_TYPE(2);
      out[0] = a[0];
      out[1] = a[1];
      return out;
    }
    function fromValues(x, y) {
      var out = new glMatrix.ARRAY_TYPE(2);
      out[0] = x;
      out[1] = y;
      return out;
    }
    function copy(out, a) {
      out[0] = a[0];
      out[1] = a[1];
      return out;
    }
    function set(out, x, y) {
      out[0] = x;
      out[1] = y;
      return out;
    }
    function add(out, a, b2) {
      out[0] = a[0] + b2[0];
      out[1] = a[1] + b2[1];
      return out;
    }
    function subtract(out, a, b2) {
      out[0] = a[0] - b2[0];
      out[1] = a[1] - b2[1];
      return out;
    }
    function multiply(out, a, b2) {
      out[0] = a[0] * b2[0];
      out[1] = a[1] * b2[1];
      return out;
    }
    function divide(out, a, b2) {
      out[0] = a[0] / b2[0];
      out[1] = a[1] / b2[1];
      return out;
    }
    function ceil(out, a) {
      out[0] = Math.ceil(a[0]);
      out[1] = Math.ceil(a[1]);
      return out;
    }
    function floor(out, a) {
      out[0] = Math.floor(a[0]);
      out[1] = Math.floor(a[1]);
      return out;
    }
    function min(out, a, b2) {
      out[0] = Math.min(a[0], b2[0]);
      out[1] = Math.min(a[1], b2[1]);
      return out;
    }
    function max(out, a, b2) {
      out[0] = Math.max(a[0], b2[0]);
      out[1] = Math.max(a[1], b2[1]);
      return out;
    }
    function round(out, a) {
      out[0] = glMatrix.round(a[0]);
      out[1] = glMatrix.round(a[1]);
      return out;
    }
    function scale(out, a, b2) {
      out[0] = a[0] * b2;
      out[1] = a[1] * b2;
      return out;
    }
    function scaleAndAdd(out, a, b2, scale2) {
      out[0] = a[0] + b2[0] * scale2;
      out[1] = a[1] + b2[1] * scale2;
      return out;
    }
    function distance(a, b2) {
      var x = b2[0] - a[0], y = b2[1] - a[1];
      return Math.sqrt(x * x + y * y);
    }
    function squaredDistance(a, b2) {
      var x = b2[0] - a[0], y = b2[1] - a[1];
      return x * x + y * y;
    }
    function length(a) {
      var x = a[0], y = a[1];
      return Math.sqrt(x * x + y * y);
    }
    function squaredLength(a) {
      var x = a[0], y = a[1];
      return x * x + y * y;
    }
    function negate(out, a) {
      out[0] = -a[0];
      out[1] = -a[1];
      return out;
    }
    function inverse(out, a) {
      out[0] = 1 / a[0];
      out[1] = 1 / a[1];
      return out;
    }
    function normalize(out, a) {
      var x = a[0], y = a[1];
      var len2 = x * x + y * y;
      if (len2 > 0) {
        len2 = 1 / Math.sqrt(len2);
      }
      out[0] = a[0] * len2;
      out[1] = a[1] * len2;
      return out;
    }
    function dot(a, b2) {
      return a[0] * b2[0] + a[1] * b2[1];
    }
    function cross(out, a, b2) {
      var z = a[0] * b2[1] - a[1] * b2[0];
      out[0] = out[1] = 0;
      out[2] = z;
      return out;
    }
    function lerp(out, a, b2, t) {
      var ax = a[0], ay = a[1];
      out[0] = ax + t * (b2[0] - ax);
      out[1] = ay + t * (b2[1] - ay);
      return out;
    }
    function random(out, scale2) {
      scale2 = scale2 === void 0 ? 1 : scale2;
      var r = glMatrix.RANDOM() * 2 * Math.PI;
      out[0] = Math.cos(r) * scale2;
      out[1] = Math.sin(r) * scale2;
      return out;
    }
    function transformMat2(out, a, m) {
      var x = a[0], y = a[1];
      out[0] = m[0] * x + m[2] * y;
      out[1] = m[1] * x + m[3] * y;
      return out;
    }
    function transformMat2d(out, a, m) {
      var x = a[0], y = a[1];
      out[0] = m[0] * x + m[2] * y + m[4];
      out[1] = m[1] * x + m[3] * y + m[5];
      return out;
    }
    function transformMat3(out, a, m) {
      var x = a[0], y = a[1];
      out[0] = m[0] * x + m[3] * y + m[6];
      out[1] = m[1] * x + m[4] * y + m[7];
      return out;
    }
    function transformMat4(out, a, m) {
      var x = a[0];
      var y = a[1];
      out[0] = m[0] * x + m[4] * y + m[12];
      out[1] = m[1] * x + m[5] * y + m[13];
      return out;
    }
    function rotate(out, a, b2, rad) {
      var p0 = a[0] - b2[0], p1 = a[1] - b2[1], sinC = Math.sin(rad), cosC = Math.cos(rad);
      out[0] = p0 * cosC - p1 * sinC + b2[0];
      out[1] = p0 * sinC + p1 * cosC + b2[1];
      return out;
    }
    function angle(a, b2) {
      var ax = a[0], ay = a[1], bx = b2[0], by = b2[1];
      return Math.abs(Math.atan2(ay * bx - ax * by, ax * bx + ay * by));
    }
    function signedAngle(a, b2) {
      var ax = a[0], ay = a[1], bx = b2[0], by = b2[1];
      return Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
    }
    function zero(out) {
      out[0] = 0;
      out[1] = 0;
      return out;
    }
    function str(a) {
      return "vec2(" + a[0] + ", " + a[1] + ")";
    }
    function exactEquals(a, b2) {
      return a[0] === b2[0] && a[1] === b2[1];
    }
    function equals(a, b2) {
      var a0 = a[0], a1 = a[1];
      var b0 = b2[0], b1 = b2[1];
      return Math.abs(a0 - b0) <= glMatrix.EPSILON * Math.max(1, Math.abs(a0), Math.abs(b0)) && Math.abs(a1 - b1) <= glMatrix.EPSILON * Math.max(1, Math.abs(a1), Math.abs(b1));
    }
    var len = exports2.len = length;
    var sub = exports2.sub = subtract;
    var mul = exports2.mul = multiply;
    var div = exports2.div = divide;
    var dist = exports2.dist = distance;
    var sqrDist = exports2.sqrDist = squaredDistance;
    var sqrLen = exports2.sqrLen = squaredLength;
    var forEach = exports2.forEach = (function() {
      var vec = create();
      return function(a, stride, offset, count, fn, arg) {
        var i, l;
        if (!stride) {
          stride = 2;
        }
        if (!offset) {
          offset = 0;
        }
        if (count) {
          l = Math.min(count * stride + offset, a.length);
        } else {
          l = a.length;
        }
        for (i = offset; i < l; i += stride) {
          vec[0] = a[i];
          vec[1] = a[i + 1];
          fn(vec, vec, arg);
          a[i] = vec[0];
          a[i + 1] = vec[1];
        }
        return a;
      };
    })();
  }
});

// js_tools/node_modules/gl-matrix/cjs/index.js
var require_cjs = __commonJS({
  "js_tools/node_modules/gl-matrix/cjs/index.js"(exports2) {
    "use strict";
    function _typeof(o2) {
      "@babel/helpers - typeof";
      return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
        return typeof o3;
      } : function(o3) {
        return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
      }, _typeof(o2);
    }
    Object.defineProperty(exports2, "__esModule", {
      value: true
    });
    exports2.vec4 = exports2.vec3 = exports2.vec2 = exports2.quat2 = exports2.quat = exports2.mat4 = exports2.mat3 = exports2.mat2d = exports2.mat2 = exports2.glMatrix = void 0;
    var glMatrix = _interopRequireWildcard(require_common());
    exports2.glMatrix = glMatrix;
    var mat2 = _interopRequireWildcard(require_mat2());
    exports2.mat2 = mat2;
    var mat2d = _interopRequireWildcard(require_mat2d());
    exports2.mat2d = mat2d;
    var mat3 = _interopRequireWildcard(require_mat3());
    exports2.mat3 = mat3;
    var mat42 = _interopRequireWildcard(require_mat4());
    exports2.mat4 = mat42;
    var quat = _interopRequireWildcard(require_quat());
    exports2.quat = quat;
    var quat2 = _interopRequireWildcard(require_quat2());
    exports2.quat2 = quat2;
    var vec2 = _interopRequireWildcard(require_vec2());
    exports2.vec2 = vec2;
    var vec32 = _interopRequireWildcard(require_vec3());
    exports2.vec3 = vec32;
    var vec42 = _interopRequireWildcard(require_vec4());
    exports2.vec4 = vec42;
    function _interopRequireWildcard(e, t) {
      if ("function" == typeof WeakMap) var r = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
      return (_interopRequireWildcard = function _interopRequireWildcard2(e2, t2) {
        if (!t2 && e2 && e2.__esModule) return e2;
        var o2, i, f = { __proto__: null, "default": e2 };
        if (null === e2 || "object" != _typeof(e2) && "function" != typeof e2) return f;
        if (o2 = t2 ? n : r) {
          if (o2.has(e2)) return o2.get(e2);
          o2.set(e2, f);
        }
        for (var _t in e2) "default" !== _t && {}.hasOwnProperty.call(e2, _t) && ((i = (o2 = Object.defineProperty) && Object.getOwnPropertyDescriptor(e2, _t)) && (i.get || i.set) ? o2(f, _t, i) : f[_t] = e2[_t]);
        return f;
      })(e, t);
    }
  }
});

// libbanjo/tools/export_model.ts
var import_node_fs = require("node:fs");

// upstream/noclip/src/util.ts
function assert(b2, message = "") {
  if (!b2) {
    console.error(new Error().stack);
    throw new Error(`Assert fail: ${message}`);
  }
}
function assertExists(v, name = "") {
  if (v !== void 0 && v !== null)
    return v;
  else
    throw new Error(`Missing object ${name}`);
}
function nArray(n, c) {
  const d = new Array(n);
  for (let i = 0; i < n; i++)
    d[i] = c(i);
  return d;
}
function leftPad(S, spaces, ch = "0") {
  return S.padStart(spaces, ch);
}
function hexzero(n, spaces) {
  let S = (n >>> 0).toString(16);
  return leftPad(S, spaces);
}

// upstream/noclip/src/Common/N64/Image.ts
var ImageFormat = /* @__PURE__ */ ((ImageFormat2) => {
  ImageFormat2[ImageFormat2["G_IM_FMT_RGBA"] = 0] = "G_IM_FMT_RGBA";
  ImageFormat2[ImageFormat2["G_IM_FMT_YUV"] = 1] = "G_IM_FMT_YUV";
  ImageFormat2[ImageFormat2["G_IM_FMT_CI"] = 2] = "G_IM_FMT_CI";
  ImageFormat2[ImageFormat2["G_IM_FMT_IA"] = 3] = "G_IM_FMT_IA";
  ImageFormat2[ImageFormat2["G_IM_FMT_I"] = 4] = "G_IM_FMT_I";
  return ImageFormat2;
})(ImageFormat || {});
var ImageSize = /* @__PURE__ */ ((ImageSize3) => {
  ImageSize3[ImageSize3["G_IM_SIZ_4b"] = 0] = "G_IM_SIZ_4b";
  ImageSize3[ImageSize3["G_IM_SIZ_8b"] = 1] = "G_IM_SIZ_8b";
  ImageSize3[ImageSize3["G_IM_SIZ_16b"] = 2] = "G_IM_SIZ_16b";
  ImageSize3[ImageSize3["G_IM_SIZ_32b"] = 3] = "G_IM_SIZ_32b";
  return ImageSize3;
})(ImageSize || {});
function getSizBitsPerPixel(siz) {
  switch (siz) {
    case 0 /* G_IM_SIZ_4b */:
      return 4;
    case 1 /* G_IM_SIZ_8b */:
      return 8;
    case 2 /* G_IM_SIZ_16b */:
      return 16;
    case 3 /* G_IM_SIZ_32b */:
      return 32;
    default:
      throw new Error("whoops");
  }
}
function getTLUTSize(siz) {
  switch (siz) {
    case 0 /* G_IM_SIZ_4b */:
      return 16;
    case 1 /* G_IM_SIZ_8b */:
      return 256;
    case 2 /* G_IM_SIZ_16b */:
      return 4096;
    case 3 /* G_IM_SIZ_32b */:
      return 65536;
    default:
      throw new Error("whoops");
  }
}
function expand3to8(n) {
  return (n << 8 - 3 | n << 8 - 6 | n >>> 9 - 8) & 255;
}
function expand4to8(n) {
  return (n << 8 - 4 | n >>> 8 - 8) & 255;
}
function expand5to8(n) {
  return (n << 8 - 5 | n >>> 10 - 8) & 255;
}
function r5g5b5a1(dst, dstOffs, p) {
  dst[dstOffs + 0] = expand5to8((p & 63488) >> 11);
  dst[dstOffs + 1] = expand5to8((p & 1984) >> 6);
  dst[dstOffs + 2] = expand5to8((p & 62) >> 1);
  dst[dstOffs + 3] = p & 1 ? 255 : 0;
}
function copyTLUTColor(dst, dstOffs, colorTable, i) {
  dst[dstOffs + 0] = colorTable[i * 4 + 0];
  dst[dstOffs + 1] = colorTable[i * 4 + 1];
  dst[dstOffs + 2] = colorTable[i * 4 + 2];
  dst[dstOffs + 3] = colorTable[i * 4 + 3];
}
function texturePadWidth(siz, line, width) {
  if (line === 0)
    return 0;
  const padTexels = (line << 4 - siz) - width;
  if (siz === 0 /* G_IM_SIZ_4b */)
    return padTexels >>> 1;
  else
    return padTexels << siz - 1;
}
function decodeTex_RGBA16(dst, view, srcOffs, tileW, tileH, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(2 /* G_IM_SIZ_16b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x++) {
      const p = view.getUint16(srcOffs + (srcIdx ^ di));
      r5g5b5a1(dst, dstIdx + 0, p);
      srcIdx += 2;
      dstIdx += 4;
    }
    srcIdx += padW;
  }
}
function decodeTex_RGBA32(dst, view, srcIdx, tileW, tileH) {
  let dstIdx = 0;
  const padW = 0;
  for (let y = 0; y < tileH; y++) {
    for (let x = 0; x < tileW; x++) {
      const p = view.getUint32(srcIdx);
      dst[dstIdx + 0] = p >>> 24 & 255;
      dst[dstIdx + 1] = p >>> 16 & 255;
      dst[dstIdx + 2] = p >>> 8 & 255;
      dst[dstIdx + 3] = p >>> 0 & 255;
      srcIdx += 4;
      dstIdx += 4;
    }
    srcIdx += padW;
  }
}
function decodeTex_CI4(dst, view, srcOffs, tileW, tileH, tlutColorTable2, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(0 /* G_IM_SIZ_4b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x += 2) {
      const b2 = view.getUint8(srcOffs + (srcIdx ^ di));
      copyTLUTColor(dst, dstIdx + 0, tlutColorTable2, b2 >>> 4 & 15);
      copyTLUTColor(dst, dstIdx + 4, tlutColorTable2, b2 >>> 0 & 15);
      srcIdx += 1;
      dstIdx += 8;
    }
    srcIdx += padW;
  }
}
function decodeTex_CI8(dst, view, srcOffs, tileW, tileH, tlutColorTable2, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(1 /* G_IM_SIZ_8b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x++) {
      const b2 = view.getUint8(srcOffs + (srcIdx ^ di));
      copyTLUTColor(dst, dstIdx + 0, tlutColorTable2, b2);
      srcIdx += 1;
      dstIdx += 4;
    }
    srcIdx += padW;
  }
}
function decodeTex_IA4(dst, view, srcOffs, tileW, tileH, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(0 /* G_IM_SIZ_4b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x += 2) {
      const b2 = view.getUint8(srcOffs + (srcIdx ^ di));
      const i0 = expand3to8(b2 >>> 5 & 7);
      const a0 = b2 >>> 4 & 1 ? 255 : 0;
      dst[dstIdx + 0] = i0;
      dst[dstIdx + 1] = i0;
      dst[dstIdx + 2] = i0;
      dst[dstIdx + 3] = a0;
      const i1 = expand3to8(b2 >>> 1 & 7);
      const a1 = b2 >>> 0 & 1 ? 255 : 0;
      dst[dstIdx + 4] = i1;
      dst[dstIdx + 5] = i1;
      dst[dstIdx + 6] = i1;
      dst[dstIdx + 7] = a1;
      srcIdx += 1;
      dstIdx += 8;
    }
    srcIdx += padW;
  }
}
function decodeTex_IA8(dst, view, srcOffs, tileW, tileH, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(1 /* G_IM_SIZ_8b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x++) {
      const b2 = view.getUint8(srcOffs + (srcIdx ^ di));
      const i = expand4to8(b2 >>> 4 & 15);
      const a = expand4to8(b2 >>> 0 & 15);
      dst[dstIdx + 0] = i;
      dst[dstIdx + 1] = i;
      dst[dstIdx + 2] = i;
      dst[dstIdx + 3] = a;
      srcIdx += 1;
      dstIdx += 4;
    }
    srcIdx += padW;
  }
}
function decodeTex_IA16(dst, view, srcOffs, tileW, tileH, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(2 /* G_IM_SIZ_16b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x++) {
      const i = view.getUint8(srcOffs + (srcIdx ^ di) + 0);
      const a = view.getUint8(srcOffs + (srcIdx ^ di) + 1);
      dst[dstIdx + 0] = i;
      dst[dstIdx + 1] = i;
      dst[dstIdx + 2] = i;
      dst[dstIdx + 3] = a;
      srcIdx += 2;
      dstIdx += 4;
    }
    srcIdx += padW;
  }
}
function decodeTex_I4(dst, view, srcOffs, tileW, tileH, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(0 /* G_IM_SIZ_4b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x += 2) {
      const b2 = view.getUint8(srcOffs + (srcIdx ^ di));
      const i0 = expand4to8(b2 >>> 4 & 15);
      dst[dstIdx + 0] = i0;
      dst[dstIdx + 1] = i0;
      dst[dstIdx + 2] = i0;
      dst[dstIdx + 3] = i0;
      const i1 = expand4to8(b2 >>> 0 & 15);
      dst[dstIdx + 4] = i1;
      dst[dstIdx + 5] = i1;
      dst[dstIdx + 6] = i1;
      dst[dstIdx + 7] = i1;
      srcIdx += 1;
      dstIdx += 8;
    }
    srcIdx += padW;
  }
}
function decodeTex_I8(dst, view, srcOffs, tileW, tileH, line = 0, deinterleave = false) {
  let dstIdx = 0;
  let srcIdx = 0;
  const padW = texturePadWidth(1 /* G_IM_SIZ_8b */, line, tileW);
  for (let y = 0; y < tileH; y++) {
    const di = deinterleave ? (y & 1) << 2 : 0;
    for (let x = 0; x < tileW; x++) {
      const i = view.getUint8(srcOffs + (srcIdx ^ di));
      dst[dstIdx + 0] = i;
      dst[dstIdx + 1] = i;
      dst[dstIdx + 2] = i;
      dst[dstIdx + 3] = i;
      srcIdx += 1;
      dstIdx += 4;
    }
    srcIdx += padW;
  }
}
function parseTLUT(dst, view, idx, siz, lutMode) {
  assert(lutMode === 2 /* G_TT_RGBA16 */);
  const tlutSize = getTLUTSize(siz);
  for (let i = 0; i < tlutSize; i++) {
    const p = view.getUint16(idx);
    r5g5b5a1(dst, i * 4, p);
    idx += 2;
  }
  return tlutSize * 2;
}

// upstream/noclip/src/gfx/platform/GfxPlatformFormat.ts
function makeFormat(type, comp, flags) {
  return type << 16 | comp << 8 | flags;
}
var GfxFormat = ((GfxFormat2) => {
  GfxFormat2[GfxFormat2["F16_R"] = makeFormat(7 /* F16 */, 1 /* R */, 0 /* None */)] = "F16_R";
  GfxFormat2[GfxFormat2["F16_RG"] = makeFormat(7 /* F16 */, 2 /* RG */, 0 /* None */)] = "F16_RG";
  GfxFormat2[GfxFormat2["F16_RGB"] = makeFormat(7 /* F16 */, 3 /* RGB */, 0 /* None */)] = "F16_RGB";
  GfxFormat2[GfxFormat2["F16_RGBA"] = makeFormat(7 /* F16 */, 4 /* RGBA */, 0 /* None */)] = "F16_RGBA";
  GfxFormat2[GfxFormat2["F32_R"] = makeFormat(8 /* F32 */, 1 /* R */, 0 /* None */)] = "F32_R";
  GfxFormat2[GfxFormat2["F32_RG"] = makeFormat(8 /* F32 */, 2 /* RG */, 0 /* None */)] = "F32_RG";
  GfxFormat2[GfxFormat2["F32_RGB"] = makeFormat(8 /* F32 */, 3 /* RGB */, 0 /* None */)] = "F32_RGB";
  GfxFormat2[GfxFormat2["F32_RGBA"] = makeFormat(8 /* F32 */, 4 /* RGBA */, 0 /* None */)] = "F32_RGBA";
  GfxFormat2[GfxFormat2["U8_R"] = makeFormat(1 /* U8 */, 1 /* R */, 0 /* None */)] = "U8_R";
  GfxFormat2[GfxFormat2["U8_R_NORM"] = makeFormat(1 /* U8 */, 1 /* R */, 1 /* Normalized */)] = "U8_R_NORM";
  GfxFormat2[GfxFormat2["U8_RG"] = makeFormat(1 /* U8 */, 2 /* RG */, 0 /* None */)] = "U8_RG";
  GfxFormat2[GfxFormat2["U8_RG_NORM"] = makeFormat(1 /* U8 */, 2 /* RG */, 1 /* Normalized */)] = "U8_RG_NORM";
  GfxFormat2[GfxFormat2["U8_RGB"] = makeFormat(1 /* U8 */, 3 /* RGB */, 0 /* None */)] = "U8_RGB";
  GfxFormat2[GfxFormat2["U8_RGBA"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 0 /* None */)] = "U8_RGBA";
  GfxFormat2[GfxFormat2["U8_RGBA_NORM"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 1 /* Normalized */)] = "U8_RGBA_NORM";
  GfxFormat2[GfxFormat2["U8_RGBA_SRGB"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 3)] = "U8_RGBA_SRGB";
  GfxFormat2[GfxFormat2["U16_R"] = makeFormat(2 /* U16 */, 1 /* R */, 0 /* None */)] = "U16_R";
  GfxFormat2[GfxFormat2["U16_R_NORM"] = makeFormat(2 /* U16 */, 1 /* R */, 1 /* Normalized */)] = "U16_R_NORM";
  GfxFormat2[GfxFormat2["U16_RG"] = makeFormat(2 /* U16 */, 2 /* RG */, 0 /* None */)] = "U16_RG";
  GfxFormat2[GfxFormat2["U16_RG_NORM"] = makeFormat(2 /* U16 */, 2 /* RG */, 1 /* Normalized */)] = "U16_RG_NORM";
  GfxFormat2[GfxFormat2["U16_RGB"] = makeFormat(2 /* U16 */, 3 /* RGB */, 0 /* None */)] = "U16_RGB";
  GfxFormat2[GfxFormat2["U16_RGBA"] = makeFormat(2 /* U16 */, 4 /* RGBA */, 0 /* None */)] = "U16_RGBA";
  GfxFormat2[GfxFormat2["U16_RGBA_NORM"] = makeFormat(2 /* U16 */, 4 /* RGBA */, 1 /* Normalized */)] = "U16_RGBA_NORM";
  GfxFormat2[GfxFormat2["U32_R"] = makeFormat(3 /* U32 */, 1 /* R */, 0 /* None */)] = "U32_R";
  GfxFormat2[GfxFormat2["U32_RG"] = makeFormat(3 /* U32 */, 2 /* RG */, 0 /* None */)] = "U32_RG";
  GfxFormat2[GfxFormat2["S8_R"] = makeFormat(4 /* S8 */, 1 /* R */, 0 /* None */)] = "S8_R";
  GfxFormat2[GfxFormat2["S8_RG"] = makeFormat(4 /* S8 */, 2 /* RG */, 0 /* None */)] = "S8_RG";
  GfxFormat2[GfxFormat2["S8_RGBA"] = makeFormat(4 /* S8 */, 4 /* RGBA */, 0 /* None */)] = "S8_RGBA";
  GfxFormat2[GfxFormat2["S8_R_NORM"] = makeFormat(4 /* S8 */, 1 /* R */, 1 /* Normalized */)] = "S8_R_NORM";
  GfxFormat2[GfxFormat2["S8_RG_NORM"] = makeFormat(4 /* S8 */, 2 /* RG */, 1 /* Normalized */)] = "S8_RG_NORM";
  GfxFormat2[GfxFormat2["S8_RGB_NORM"] = makeFormat(4 /* S8 */, 3 /* RGB */, 1 /* Normalized */)] = "S8_RGB_NORM";
  GfxFormat2[GfxFormat2["S8_RGBA_NORM"] = makeFormat(4 /* S8 */, 4 /* RGBA */, 1 /* Normalized */)] = "S8_RGBA_NORM";
  GfxFormat2[GfxFormat2["S16_R"] = makeFormat(5 /* S16 */, 1 /* R */, 0 /* None */)] = "S16_R";
  GfxFormat2[GfxFormat2["S16_RG"] = makeFormat(5 /* S16 */, 2 /* RG */, 0 /* None */)] = "S16_RG";
  GfxFormat2[GfxFormat2["S16_R_NORM"] = makeFormat(5 /* S16 */, 1 /* R */, 1 /* Normalized */)] = "S16_R_NORM";
  GfxFormat2[GfxFormat2["S16_RG_NORM"] = makeFormat(5 /* S16 */, 2 /* RG */, 1 /* Normalized */)] = "S16_RG_NORM";
  GfxFormat2[GfxFormat2["S16_RGB_NORM"] = makeFormat(5 /* S16 */, 3 /* RGB */, 1 /* Normalized */)] = "S16_RGB_NORM";
  GfxFormat2[GfxFormat2["S16_RGBA"] = makeFormat(5 /* S16 */, 4 /* RGBA */, 0 /* None */)] = "S16_RGBA";
  GfxFormat2[GfxFormat2["S16_RGBA_NORM"] = makeFormat(5 /* S16 */, 4 /* RGBA */, 1 /* Normalized */)] = "S16_RGBA_NORM";
  GfxFormat2[GfxFormat2["S32_R"] = makeFormat(6 /* S32 */, 1 /* R */, 0 /* None */)] = "S32_R";
  GfxFormat2[GfxFormat2["U16_RGBA_5551"] = makeFormat(97 /* U16_PACKED_5551 */, 4 /* RGBA */, 1 /* Normalized */)] = "U16_RGBA_5551";
  GfxFormat2[GfxFormat2["U16_RGB_565"] = makeFormat(98 /* U16_PACKED_565 */, 3 /* RGB */, 1 /* Normalized */)] = "U16_RGB_565";
  GfxFormat2[GfxFormat2["BC1"] = makeFormat(65 /* BC1 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC1";
  GfxFormat2[GfxFormat2["BC1_SRGB"] = makeFormat(65 /* BC1 */, 4 /* RGBA */, 3)] = "BC1_SRGB";
  GfxFormat2[GfxFormat2["BC2"] = makeFormat(66 /* BC2 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC2";
  GfxFormat2[GfxFormat2["BC2_SRGB"] = makeFormat(66 /* BC2 */, 4 /* RGBA */, 3)] = "BC2_SRGB";
  GfxFormat2[GfxFormat2["BC3"] = makeFormat(67 /* BC3 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC3";
  GfxFormat2[GfxFormat2["BC3_SRGB"] = makeFormat(67 /* BC3 */, 4 /* RGBA */, 3)] = "BC3_SRGB";
  GfxFormat2[GfxFormat2["BC4_UNORM"] = makeFormat(68 /* BC4_UNORM */, 1 /* R */, 1 /* Normalized */)] = "BC4_UNORM";
  GfxFormat2[GfxFormat2["BC4_SNORM"] = makeFormat(69 /* BC4_SNORM */, 1 /* R */, 1 /* Normalized */)] = "BC4_SNORM";
  GfxFormat2[GfxFormat2["BC5_UNORM"] = makeFormat(70 /* BC5_UNORM */, 2 /* RG */, 1 /* Normalized */)] = "BC5_UNORM";
  GfxFormat2[GfxFormat2["BC5_SNORM"] = makeFormat(71 /* BC5_SNORM */, 2 /* RG */, 1 /* Normalized */)] = "BC5_SNORM";
  GfxFormat2[GfxFormat2["BC6H_UNORM"] = makeFormat(72 /* BC6H_UNORM */, 3 /* RGB */, 1 /* Normalized */)] = "BC6H_UNORM";
  GfxFormat2[GfxFormat2["BC6H_SNORM"] = makeFormat(73 /* BC6H_SNORM */, 3 /* RGB */, 1 /* Normalized */)] = "BC6H_SNORM";
  GfxFormat2[GfxFormat2["BC7"] = makeFormat(74 /* BC7 */, 4 /* RGBA */, 1 /* Normalized */)] = "BC7";
  GfxFormat2[GfxFormat2["BC7_SRGB"] = makeFormat(74 /* BC7 */, 4 /* RGBA */, 3)] = "BC7_SRGB";
  GfxFormat2[GfxFormat2["D24"] = makeFormat(129 /* D24 */, 1 /* R */, 4 /* Depth */)] = "D24";
  GfxFormat2[GfxFormat2["D24_S8"] = makeFormat(131 /* D24S8 */, 2 /* RG */, 12)] = "D24_S8";
  GfxFormat2[GfxFormat2["D32F"] = makeFormat(130 /* D32F */, 1 /* R */, 4 /* Depth */)] = "D32F";
  GfxFormat2[GfxFormat2["D32F_S8"] = makeFormat(132 /* D32FS8 */, 2 /* RG */, 12)] = "D32F_S8";
  GfxFormat2[GfxFormat2["U8_RGB_RT"] = makeFormat(1 /* U8 */, 3 /* RGB */, 17)] = "U8_RGB_RT";
  GfxFormat2[GfxFormat2["U8_RGBA_RT"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 17)] = "U8_RGBA_RT";
  GfxFormat2[GfxFormat2["U8_RGBA_RT_SRGB"] = makeFormat(1 /* U8 */, 4 /* RGBA */, 19)] = "U8_RGBA_RT_SRGB";
  return GfxFormat2;
})(GfxFormat || {});

// upstream/noclip/src/gfx/helpers/ReversedDepthHelpers.ts
var import_gl_matrix = __toESM(require_cjs(), 1);
var IsDepthReversed = true;
var reverseDepthMatrix = import_gl_matrix.mat4.fromValues(
  1,
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  0,
  0,
  -1,
  0,
  0,
  0,
  0,
  1
);
function reverseDepthForCompareMode(compareMode, isDepthReversed = IsDepthReversed) {
  if (isDepthReversed) {
    switch (compareMode) {
      case 1 /* Less */:
        return 4 /* Greater */;
      case 3 /* LessEqual */:
        return 6 /* GreaterEqual */;
      case 6 /* GreaterEqual */:
        return 3 /* LessEqual */;
      case 4 /* Greater */:
        return 1 /* Less */;
      default:
        return compareMode;
    }
  } else {
    return compareMode;
  }
}

// upstream/noclip/src/gfx/platform/GfxPlatformUtil.ts
function fallbackUndefined(v, fallback) {
  return v !== null && v !== void 0 ? v : fallback;
}

// upstream/noclip/src/gfx/helpers/GfxMegaStateDescriptorHelpers.ts
function copyChannelBlendState(dst, src) {
  dst.blendDstFactor = src.blendDstFactor;
  dst.blendSrcFactor = src.blendSrcFactor;
  dst.blendMode = src.blendMode;
}
function copyAttachmentState(dst, src) {
  if (dst === void 0) {
    dst = {
      rgbBlendState: {},
      alphaBlendState: {},
      channelWriteMask: 0
    };
  }
  copyChannelBlendState(dst.rgbBlendState, src.rgbBlendState);
  copyChannelBlendState(dst.alphaBlendState, src.alphaBlendState);
  dst.channelWriteMask = src.channelWriteMask;
  return dst;
}
function copyAttachmentsState(dst, src) {
  if (dst.length !== src.length)
    dst.length = src.length;
  for (let i = 0; i < src.length; i++)
    dst[i] = copyAttachmentState(dst[i], src[i]);
}
function setMegaStateFlags(dst, src) {
  if (src.attachmentsState !== void 0)
    copyAttachmentsState(dst.attachmentsState, src.attachmentsState);
  dst.depthCompare = fallbackUndefined(src.depthCompare, dst.depthCompare);
  dst.depthWrite = fallbackUndefined(src.depthWrite, dst.depthWrite);
  dst.stencilCompare = fallbackUndefined(src.stencilCompare, dst.stencilCompare);
  dst.stencilWrite = fallbackUndefined(src.stencilWrite, dst.stencilWrite);
  dst.stencilPassOp = fallbackUndefined(src.stencilPassOp, dst.stencilPassOp);
  dst.cullMode = fallbackUndefined(src.cullMode, dst.cullMode);
  dst.frontFace = fallbackUndefined(src.frontFace, dst.frontFace);
  dst.polygonOffset = fallbackUndefined(src.polygonOffset, dst.polygonOffset);
  dst.wireframe = fallbackUndefined(src.wireframe, dst.wireframe);
}
function copyMegaState(src) {
  const dst = { ...src, attachmentsState: [] };
  copyAttachmentsState(dst.attachmentsState, src.attachmentsState);
  return dst;
}
function makeMegaState(other = null, src = defaultMegaState) {
  const dst = copyMegaState(src);
  if (other !== null)
    setMegaStateFlags(dst, other);
  return dst;
}
var defaultBlendState = {
  blendMode: 0 /* Add */,
  blendSrcFactor: 1 /* One */,
  blendDstFactor: 0 /* Zero */
};
var defaultMegaState = {
  attachmentsState: [{
    channelWriteMask: 7 /* RGB */,
    rgbBlendState: defaultBlendState,
    alphaBlendState: defaultBlendState
  }],
  depthCompare: reverseDepthForCompareMode(3 /* LessEqual */),
  depthWrite: true,
  stencilCompare: 7 /* Always */,
  stencilWrite: false,
  stencilPassOp: 0 /* Keep */,
  cullMode: 0 /* None */,
  frontFace: 0 /* CCW */,
  polygonOffset: false,
  wireframe: false
};
var fullscreenMegaState = makeMegaState({ depthCompare: 7 /* Always */, depthWrite: false }, defaultMegaState);

// upstream/noclip/src/Common/N64/RDP.ts
function mapAdditive(x) {
  if (x >= 8)
    return 7 /* ADD_ZERO */;
  return x;
}
function mapMult(x) {
  if (x >= 16)
    return 15 /* MUL_ZERO */;
  return x;
}
function decodeCombineParams(w0, w1) {
  const a0 = mapAdditive(w0 >>> 20 & 15);
  const c0 = mapMult(w0 >>> 15 & 31);
  const Aa0 = w0 >>> 12 & 7;
  const Ac0 = w0 >>> 9 & 7;
  const a1 = mapAdditive(w0 >>> 5 & 15);
  const c1 = mapMult(w0 >>> 0 & 31);
  const b0 = mapAdditive(w1 >>> 28 & 15);
  const b1 = mapAdditive(w1 >>> 24 & 15);
  const Aa1 = w1 >>> 21 & 7;
  const Ac1 = w1 >>> 18 & 7;
  const d0 = w1 >>> 15 & 7;
  const Ab0 = w1 >>> 12 & 7;
  const Ad0 = w1 >>> 9 & 7;
  const d1 = w1 >>> 6 & 7;
  const Ab1 = w1 >>> 3 & 7;
  const Ad1 = w1 >>> 0 & 7;
  assert(b0 !== 6 /* ONE */ && c0 !== 6 /* ONE */ && b1 !== 6 /* ONE */ && c1 !== 6 /* ONE */);
  return {
    c0: { a: a0, b: b0, c: c0, d: d0 },
    a0: { a: Aa0, b: Ab0, c: Ac0, d: Ad0 },
    c1: { a: a1, b: b1, c: c1, d: d1 },
    a1: { a: Aa1, b: Ab1, c: Ac1, d: Ad1 }
  };
}
function colorCombinePassUsesT1(ccp) {
  return ccp.a === 2 /* TEXEL1 */ || ccp.a === 9 /* TEXEL1_A */ || ccp.b === 2 /* TEXEL1 */ || ccp.b === 9 /* TEXEL1_A */ || ccp.c === 2 /* TEXEL1 */ || ccp.c === 9 /* TEXEL1_A */ || ccp.d === 2 /* TEXEL1 */ || ccp.d === 9 /* TEXEL1_A */;
}
function alphaCombinePassUsesT1(acp) {
  return acp.a === 2 /* TEXEL1 */ || acp.b === 2 /* TEXEL1 */ || acp.c === 2 /* TEXEL1 */ || acp.d === 2 /* TEXEL1 */;
}
function combineParamsUsesT1(cp) {
  return colorCombinePassUsesT1(cp.c0) || colorCombinePassUsesT1(cp.c1) || alphaCombinePassUsesT1(cp.a0) || alphaCombinePassUsesT1(cp.a1);
}
var Texture = class {
  constructor(tile, dramAddr, dramPalAddr, width, height, pixels) {
    this.dramAddr = dramAddr;
    this.dramPalAddr = dramPalAddr;
    this.width = width;
    this.height = height;
    this.pixels = pixels;
    this.format = "rgba8";
    this.tile = new TileState();
    this.tile.copy(tile);
    const nameAddr = tile.cacheKey !== 0 ? tile.cacheKey : this.dramAddr;
    this.name = hexzero(nameAddr, 8);
  }
};
var TileState = class {
  constructor() {
    this.cacheKey = 0;
    this.fmt = 0;
    this.siz = 0;
    this.line = 0;
    this.tmem = 0;
    this.palette = 0;
    this.cmt = 0;
    this.maskt = 0;
    this.shiftt = 0;
    this.cms = 0;
    this.masks = 0;
    this.shifts = 0;
    this.uls = 0;
    this.ult = 0;
    this.lrs = 0;
    this.lrt = 0;
  }
  set(fmt, siz, line, tmem, palette, cmt, maskt, shiftt, cms, masks, shifts) {
    this.fmt = fmt;
    this.siz = siz;
    this.line = line;
    this.tmem = tmem;
    this.palette = palette;
    this.cmt = cmt;
    this.maskt = maskt;
    this.shiftt = shiftt;
    this.cms = cms;
    this.masks = masks;
    this.shifts = shifts;
  }
  setSize(uls, ult, lrs, lrt) {
    this.uls = uls;
    this.ult = ult;
    this.lrs = lrs;
    this.lrt = lrt;
  }
  copy(o2) {
    this.set(o2.fmt, o2.siz, o2.line, o2.tmem, o2.palette, o2.cmt, o2.maskt, o2.shiftt, o2.cms, o2.masks, o2.shifts);
    this.setSize(o2.uls, o2.ult, o2.lrs, o2.lrt);
    this.cacheKey = o2.cacheKey;
  }
};
function translateTLUT(dst, segmentBuffers, dramAddr, siz) {
  const view = segmentBuffers[dramAddr >>> 24].createDataView();
  const srcIdx = dramAddr & 16777215;
  parseTLUT(dst, view, srcIdx, siz, 2 /* G_TT_RGBA16 */);
}
var tlutColorTable = new Uint8Array(256 * 4);
function getTileWidth(tile) {
  const coordWidth = (tile.lrs - tile.uls >>> 2) + 1;
  if (tile.masks !== 0)
    return Math.min(1 << tile.masks, coordWidth);
  else
    return coordWidth;
}
function getTileHeight(tile) {
  const coordHeight = (tile.lrt - tile.ult >>> 2) + 1;
  if (tile.maskt !== 0)
    return Math.min(1 << tile.maskt, coordHeight);
  else
    return coordHeight;
}
function translateTileTexture(segmentBuffers, dramAddr, dramPalAddr, tile, deinterleave = false) {
  const view = segmentBuffers[dramAddr >>> 24].createDataView();
  if (tile.fmt === 2 /* G_IM_FMT_CI */)
    translateTLUT(tlutColorTable, segmentBuffers, dramPalAddr, tile.siz);
  const tileW = getTileWidth(tile);
  const tileH = getTileHeight(tile);
  const dst = new Uint8Array(tileW * tileH * 4);
  const srcIdx = dramAddr & 16777215;
  switch (tile.fmt << 4 | tile.siz) {
    case 2 /* G_IM_FMT_CI */ << 4 | 0 /* G_IM_SIZ_4b */:
      decodeTex_CI4(dst, view, srcIdx, tileW, tileH, tlutColorTable, tile.line, deinterleave);
      break;
    case 2 /* G_IM_FMT_CI */ << 4 | 1 /* G_IM_SIZ_8b */:
      decodeTex_CI8(dst, view, srcIdx, tileW, tileH, tlutColorTable, tile.line, deinterleave);
      break;
    case 3 /* G_IM_FMT_IA */ << 4 | 0 /* G_IM_SIZ_4b */:
      decodeTex_IA4(dst, view, srcIdx, tileW, tileH, tile.line, deinterleave);
      break;
    case 3 /* G_IM_FMT_IA */ << 4 | 1 /* G_IM_SIZ_8b */:
      decodeTex_IA8(dst, view, srcIdx, tileW, tileH, tile.line, deinterleave);
      break;
    case 3 /* G_IM_FMT_IA */ << 4 | 2 /* G_IM_SIZ_16b */:
      decodeTex_IA16(dst, view, srcIdx, tileW, tileH, tile.line, deinterleave);
      break;
    case 4 /* G_IM_FMT_I */ << 4 | 0 /* G_IM_SIZ_4b */:
      decodeTex_I4(dst, view, srcIdx, tileW, tileH, tile.line, deinterleave);
      break;
    case 4 /* G_IM_FMT_I */ << 4 | 1 /* G_IM_SIZ_8b */:
      decodeTex_I8(dst, view, srcIdx, tileW, tileH, tile.line, deinterleave);
      break;
    case 0 /* G_IM_FMT_RGBA */ << 4 | 2 /* G_IM_SIZ_16b */:
      decodeTex_RGBA16(dst, view, srcIdx, tileW, tileH, tile.line, deinterleave);
      break;
    case 0 /* G_IM_FMT_RGBA */ << 4 | 3 /* G_IM_SIZ_32b */:
      decodeTex_RGBA32(dst, view, srcIdx, tileW, tileH);
      break;
    default:
      throw new Error(`Unknown image format ${tile.fmt} / ${tile.siz}`);
  }
  const out = new Texture(tile, dramAddr, dramPalAddr, tileW, tileH, dst);
  out.name = `${out.name} / ${ImageFormat[tile.fmt]} / ${ImageSize[tile.siz]}`;
  return out;
}
function textureMatch(a, b2) {
  return a.uls === b2.uls && a.ult === b2.ult && a.lrs === b2.lrs && a.lrt === b2.lrt && a.cacheKey === b2.cacheKey && a.cms === b2.cms && a.cmt === b2.cmt;
}
var TextureCache = class {
  constructor() {
    this.textures = [];
  }
  translateTileTexture(segmentBuffers, dramAddr, dramPalAddr, tile, deinterleave = false) {
    const existingIndex = this.textures.findIndex((t) => t.dramAddr === dramAddr && (tile.fmt !== 2 /* G_IM_FMT_CI */ || t.dramPalAddr === dramPalAddr) && textureMatch(t.tile, tile));
    if (existingIndex >= 0) {
      return existingIndex;
    } else {
      const texture = translateTileTexture(segmentBuffers, dramAddr, dramPalAddr, tile, deinterleave);
      const index = this.textures.length;
      this.textures.push(texture);
      return index;
    }
  }
};
function getCycleTypeFromOtherModeH(modeH) {
  return modeH >>> 20 /* G_MDSFT_CYCLETYPE */ & 3;
}

// upstream/noclip/src/Common/N64/RSP.ts
function loadVertexFromView(dst, view, offs) {
  dst.x = view.getInt16(offs + 0);
  dst.y = view.getInt16(offs + 2);
  dst.z = view.getInt16(offs + 4);
  dst.tx = view.getInt16(offs + 8) / 32;
  dst.ty = view.getInt16(offs + 10) / 32;
  dst.c0 = view.getUint8(offs + 12) / 255;
  dst.c1 = view.getUint8(offs + 13) / 255;
  dst.c2 = view.getUint8(offs + 14) / 255;
  dst.a = view.getUint8(offs + 15) / 255;
}

// upstream/noclip/src/BanjoKazooie/f3dex.ts
var TextureState = class {
  constructor() {
    this.on = false;
    this.tile = 0;
    this.level = 0;
    this.s = 0;
    this.t = 0;
  }
  set(on, tile, level, s, t) {
    this.on = on;
    this.tile = tile;
    this.level = level;
    this.s = s;
    this.t = t;
  }
  copy(o2) {
    this.set(o2.on, o2.tile, o2.level, o2.s, o2.t);
  }
};
var TextureImageState = class {
  constructor() {
    this.fmt = 0;
    this.siz = 0;
    this.w = 0;
    this.addr = 0;
  }
  set(fmt, siz, w, addr) {
    this.fmt = fmt;
    this.siz = siz;
    this.w = w;
    this.addr = addr;
  }
};
var Vertex = class {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.z = 0;
    // Texture coordinates.
    this.tx = 0;
    this.ty = 0;
    // Color or normals.
    this.c0 = 0;
    this.c1 = 0;
    this.c2 = 0;
    // Alpha.
    this.a = 0;
    // Pretend.
    this.matrixIndex = 0;
  }
  copy(v) {
    this.x = v.x;
    this.y = v.y;
    this.z = v.z;
    this.matrixIndex = v.matrixIndex;
    this.tx = v.tx;
    this.ty = v.ty;
    this.c0 = v.c0;
    this.c1 = v.c1;
    this.c2 = v.c2;
    this.a = v.a;
  }
};
var StagingVertex = class extends Vertex {
  constructor() {
    super(...arguments);
    this.outputIndex = -1;
  }
  setFromView(view, offs) {
    this.outputIndex = -1;
    loadVertexFromView(this, view, offs);
  }
};
var DrawCall = class {
  constructor() {
    // Represents a single draw call with a single pipeline state.
    this.SP_GeometryMode = 0;
    this.SP_TextureState = new TextureState();
    this.DP_OtherModeL = 0;
    this.DP_OtherModeH = 0;
    this.textureIndices = [];
    this.firstIndex = 0;
    this.indexCount = 0;
  }
};
var RSPSharedOutput = class {
  constructor() {
    this.textureCache = new TextureCache();
    this.vertices = [];
    this.indices = [];
  }
  setVertexBufferFromData(vertexData) {
    const scratchVertex = new StagingVertex();
    for (let offs = 0; offs < vertexData.byteLength; offs += 16) {
      scratchVertex.setFromView(vertexData, offs);
      this.loadVertex(scratchVertex);
    }
  }
  loadVertex(v) {
    if (v.outputIndex === -1) {
      const n = new Vertex();
      n.copy(v);
      this.vertices.push(n);
      v.outputIndex = this.vertices.length - 1;
    }
  }
};
var RSPOutput = class {
  constructor() {
    this.drawCalls = [];
    this.currentDrawCall = new DrawCall();
  }
  newDrawCall(firstIndex) {
    this.currentDrawCall = new DrawCall();
    this.currentDrawCall.firstIndex = firstIndex;
    this.drawCalls.push(this.currentDrawCall);
    return this.currentDrawCall;
  }
};
var RSPState = class {
  constructor(segmentBuffers, sharedOutput) {
    this.segmentBuffers = segmentBuffers;
    this.sharedOutput = sharedOutput;
    this.output = new RSPOutput();
    this.stateChanged = false;
    this.vertexCache = nArray(64, () => 0);
    this.SP_GeometryMode = 0;
    this.SP_TextureState = new TextureState();
    this.SP_MatrixStackDepth = 0;
    this.DP_OtherModeL = 0;
    this.DP_OtherModeH = 0;
    this.DP_CombineL = 0;
    this.DP_CombineH = 0;
    this.DP_TextureImageState = new TextureImageState();
    this.DP_TileState = nArray(8, () => new TileState());
    this.DP_TMemTracker = /* @__PURE__ */ new Map();
  }
  finish() {
    if (this.output.drawCalls.length === 0)
      return null;
    return this.output;
  }
  _setGeometryMode(newGeometryMode) {
    if (this.SP_GeometryMode === newGeometryMode)
      return;
    this.stateChanged = true;
    this.SP_GeometryMode = newGeometryMode;
  }
  gSPSetGeometryMode(mask) {
    this._setGeometryMode(this.SP_GeometryMode | mask);
  }
  gSPClearGeometryMode(mask) {
    this._setGeometryMode(this.SP_GeometryMode & ~mask);
  }
  gSPResetMatrixStackDepth(value) {
    this.SP_MatrixStackDepth = value;
  }
  gSPTexture(on, tile, level, s, t) {
    this.SP_TextureState.set(on, tile, level, s / 65536, t / 65536);
    this.stateChanged = true;
  }
  gSPVertex(dramAddr, n, v0) {
    const addrIdx = dramAddr & 16777215;
    const baseIndex = addrIdx / 16 >>> 0;
    for (let i = 0; i < n; i++) {
      const vertexIndex = baseIndex + i;
      this.vertexCache[v0 + i] = vertexIndex;
      this.sharedOutput.vertices[vertexIndex].matrixIndex = this.SP_MatrixStackDepth;
    }
  }
  gSPModifyVertex(vtx, where, val) {
    console.error("gSPModifyVertex() is not supported by this RSPStateInteface implementation");
  }
  _translateTileTexture(tileIndex) {
    const tile = this.DP_TileState[tileIndex];
    const dramAddr = assertExists(this.DP_TMemTracker.get(tile.tmem));
    let dramPalAddr;
    if (tile.fmt === 2 /* G_IM_FMT_CI */) {
      const textlut = this.DP_OtherModeH >>> 14 & 3;
      const palTmem = 256 + (tile.palette << 4);
      dramPalAddr = assertExists(this.DP_TMemTracker.get(palTmem));
    } else {
      dramPalAddr = 0;
    }
    return this.sharedOutput.textureCache.translateTileTexture(this.segmentBuffers, dramAddr, dramPalAddr, tile);
  }
  _flushTextures(dc) {
    if (!this.SP_TextureState.on)
      return;
    const lod_en = !!(this.DP_OtherModeH >>> 16 & 1);
    if (lod_en) {
      assert(false);
    } else {
      const cycletype = getCycleTypeFromOtherModeH(this.DP_OtherModeH);
      assert(cycletype === 0 /* G_CYC_1CYCLE */ || cycletype === 1 /* G_CYC_2CYCLE */);
      dc.textureIndices.push(this._translateTileTexture(this.SP_TextureState.tile));
      if (this.SP_TextureState.level === 0 && combineParamsUsesT1(dc.DP_Combine)) {
        dc.textureIndices.push(this._translateTileTexture(this.SP_TextureState.tile + 1));
      }
    }
  }
  _flushDrawCall() {
    if (this.stateChanged) {
      this.stateChanged = false;
      const dc = this.output.newDrawCall(this.sharedOutput.indices.length);
      dc.SP_GeometryMode = this.SP_GeometryMode;
      dc.SP_TextureState.copy(this.SP_TextureState);
      dc.DP_Combine = decodeCombineParams(this.DP_CombineH, this.DP_CombineL);
      dc.DP_OtherModeH = this.DP_OtherModeH;
      dc.DP_OtherModeL = this.DP_OtherModeL;
      this._flushTextures(dc);
    }
  }
  gSPTri(i0, i1, i2) {
    this._flushDrawCall();
    this.sharedOutput.indices.push(this.vertexCache[i0], this.vertexCache[i1], this.vertexCache[i2]);
    this.output.currentDrawCall.indexCount += 3;
  }
  gDPSetTextureImage(fmt, siz, w, addr) {
    this.DP_TextureImageState.set(fmt, siz, w, addr);
  }
  gDPSetTile(fmt, siz, line, tmem, tile, palette, cmt, maskt, shiftt, cms, masks, shifts) {
    this.DP_TileState[tile].set(fmt, siz, line, tmem, palette, cmt, maskt, shiftt, cms, masks, shifts);
    this.stateChanged = true;
  }
  gDPLoadTLUT(tile, count) {
    const tmemDst = this.DP_TileState[tile].tmem;
    this.DP_TMemTracker.set(tmemDst, this.DP_TextureImageState.addr);
  }
  gDPLoadBlock(tileIndex, uls, ult, lrs, dxt) {
    assert(uls === 0 && ult === 0);
    assert(tileIndex === 7);
    const tile = this.DP_TileState[tileIndex];
    const numWordsTotal = lrs + 1;
    const numWordsInLine = (1 << 11) / dxt;
    const numPixelsInLine = numWordsInLine * 8 * 8 / getSizBitsPerPixel(tile.siz);
    tile.lrs = numPixelsInLine - 1 << 2;
    tile.lrt = numWordsTotal / numWordsInLine / 4 - 1 << 2;
    this.DP_TMemTracker.set(tile.tmem, this.DP_TextureImageState.addr);
    this.stateChanged = true;
  }
  gDPSetTileSize(tile, uls, ult, lrs, lrt) {
    this.DP_TileState[tile].setSize(uls, ult, lrs, lrt);
  }
  gDPSetOtherModeL(sft, len, w1) {
    const mask = (1 << len) - 1 << sft;
    const DP_OtherModeL = this.DP_OtherModeL & ~mask | w1 & mask;
    if (DP_OtherModeL !== this.DP_OtherModeL) {
      this.DP_OtherModeL = DP_OtherModeL;
      this.stateChanged = true;
    }
  }
  gDPSetOtherModeH(sft, len, w1) {
    const mask = (1 << len) - 1 << sft;
    const DP_OtherModeH = this.DP_OtherModeH & ~mask | w1 & mask;
    if (DP_OtherModeH !== this.DP_OtherModeH) {
      this.DP_OtherModeH = DP_OtherModeH;
      this.stateChanged = true;
    }
  }
  gDPSetCombine(w0, w1) {
    if (this.DP_CombineH !== w0 || this.DP_CombineL !== w1) {
      this.DP_CombineH = w0;
      this.DP_CombineL = w1;
      this.stateChanged = true;
    }
  }
};
var F3DEX_GBI = /* @__PURE__ */ ((F3DEX_GBI2) => {
  F3DEX_GBI2[F3DEX_GBI2["G_MTX"] = 1] = "G_MTX";
  F3DEX_GBI2[F3DEX_GBI2["G_MOVEMEM"] = 3] = "G_MOVEMEM";
  F3DEX_GBI2[F3DEX_GBI2["G_VTX"] = 4] = "G_VTX";
  F3DEX_GBI2[F3DEX_GBI2["G_DL"] = 6] = "G_DL";
  F3DEX_GBI2[F3DEX_GBI2["G_TRI1"] = 191] = "G_TRI1";
  F3DEX_GBI2[F3DEX_GBI2["G_CULLDL"] = 190] = "G_CULLDL";
  F3DEX_GBI2[F3DEX_GBI2["G_POPMTX"] = 189] = "G_POPMTX";
  F3DEX_GBI2[F3DEX_GBI2["G_MOVEWORD"] = 188] = "G_MOVEWORD";
  F3DEX_GBI2[F3DEX_GBI2["G_TEXTURE"] = 187] = "G_TEXTURE";
  F3DEX_GBI2[F3DEX_GBI2["G_SETOTHERMODE_H"] = 186] = "G_SETOTHERMODE_H";
  F3DEX_GBI2[F3DEX_GBI2["G_SETOTHERMODE_L"] = 185] = "G_SETOTHERMODE_L";
  F3DEX_GBI2[F3DEX_GBI2["G_ENDDL"] = 184] = "G_ENDDL";
  F3DEX_GBI2[F3DEX_GBI2["G_SETGEOMETRYMODE"] = 183] = "G_SETGEOMETRYMODE";
  F3DEX_GBI2[F3DEX_GBI2["G_CLEARGEOMETRYMODE"] = 182] = "G_CLEARGEOMETRYMODE";
  F3DEX_GBI2[F3DEX_GBI2["G_LINE3D"] = 181] = "G_LINE3D";
  F3DEX_GBI2[F3DEX_GBI2["G_RDPHALF_1"] = 180] = "G_RDPHALF_1";
  F3DEX_GBI2[F3DEX_GBI2["G_RDPHALF_2"] = 179] = "G_RDPHALF_2";
  F3DEX_GBI2[F3DEX_GBI2["G_MODIFYVTX"] = 178] = "G_MODIFYVTX";
  F3DEX_GBI2[F3DEX_GBI2["G_TRI2"] = 177] = "G_TRI2";
  F3DEX_GBI2[F3DEX_GBI2["G_BRANCH_Z"] = 176] = "G_BRANCH_Z";
  F3DEX_GBI2[F3DEX_GBI2["G_LOAD_UCODE"] = 175] = "G_LOAD_UCODE";
  F3DEX_GBI2[F3DEX_GBI2["G_SETCIMG"] = 255] = "G_SETCIMG";
  F3DEX_GBI2[F3DEX_GBI2["G_SETZIMG"] = 254] = "G_SETZIMG";
  F3DEX_GBI2[F3DEX_GBI2["G_SETTIMG"] = 253] = "G_SETTIMG";
  F3DEX_GBI2[F3DEX_GBI2["G_SETCOMBINE"] = 252] = "G_SETCOMBINE";
  F3DEX_GBI2[F3DEX_GBI2["G_SETENVCOLOR"] = 251] = "G_SETENVCOLOR";
  F3DEX_GBI2[F3DEX_GBI2["G_SETPRIMCOLOR"] = 250] = "G_SETPRIMCOLOR";
  F3DEX_GBI2[F3DEX_GBI2["G_SETBLENDCOLOR"] = 249] = "G_SETBLENDCOLOR";
  F3DEX_GBI2[F3DEX_GBI2["G_SETFOGCOLOR"] = 248] = "G_SETFOGCOLOR";
  F3DEX_GBI2[F3DEX_GBI2["G_SETFILLCOLOR"] = 247] = "G_SETFILLCOLOR";
  F3DEX_GBI2[F3DEX_GBI2["G_FILLRECT"] = 246] = "G_FILLRECT";
  F3DEX_GBI2[F3DEX_GBI2["G_SETTILE"] = 245] = "G_SETTILE";
  F3DEX_GBI2[F3DEX_GBI2["G_LOADTILE"] = 244] = "G_LOADTILE";
  F3DEX_GBI2[F3DEX_GBI2["G_LOADBLOCK"] = 243] = "G_LOADBLOCK";
  F3DEX_GBI2[F3DEX_GBI2["G_SETTILESIZE"] = 242] = "G_SETTILESIZE";
  F3DEX_GBI2[F3DEX_GBI2["G_LOADTLUT"] = 240] = "G_LOADTLUT";
  F3DEX_GBI2[F3DEX_GBI2["G_RDPSETOTHERMODE"] = 239] = "G_RDPSETOTHERMODE";
  F3DEX_GBI2[F3DEX_GBI2["G_SETPRIMDEPTH"] = 238] = "G_SETPRIMDEPTH";
  F3DEX_GBI2[F3DEX_GBI2["G_SETSCISSOR"] = 237] = "G_SETSCISSOR";
  F3DEX_GBI2[F3DEX_GBI2["G_SETCONVERT"] = 236] = "G_SETCONVERT";
  F3DEX_GBI2[F3DEX_GBI2["G_SETKEYR"] = 235] = "G_SETKEYR";
  F3DEX_GBI2[F3DEX_GBI2["G_SETKEYFB"] = 234] = "G_SETKEYFB";
  F3DEX_GBI2[F3DEX_GBI2["G_RDPFULLSYNC"] = 233] = "G_RDPFULLSYNC";
  F3DEX_GBI2[F3DEX_GBI2["G_RDPTILESYNC"] = 232] = "G_RDPTILESYNC";
  F3DEX_GBI2[F3DEX_GBI2["G_RDPPIPESYNC"] = 231] = "G_RDPPIPESYNC";
  F3DEX_GBI2[F3DEX_GBI2["G_RDPLOADSYNC"] = 230] = "G_RDPLOADSYNC";
  F3DEX_GBI2[F3DEX_GBI2["G_TEXRECTFLIP"] = 229] = "G_TEXRECTFLIP";
  F3DEX_GBI2[F3DEX_GBI2["G_TEXRECT"] = 228] = "G_TEXRECT";
  return F3DEX_GBI2;
})(F3DEX_GBI || {});
function runDL_F3DEX(state, addr) {
  const segmentBuffer = state.segmentBuffers[addr >>> 24 & 255];
  const view = segmentBuffer.createDataView();
  for (let i = addr & 16777215; i < segmentBuffer.byteLength; i += 8) {
    const w0 = view.getUint32(i + 0);
    const w1 = view.getUint32(i + 4);
    const cmd = w0 >>> 24;
    if (window.debug)
      console.log(hexzero(i, 8), F3DEX_GBI[cmd], hexzero(w0, 8), hexzero(w1, 8));
    switch (cmd) {
      case 184 /* G_ENDDL */:
        return;
      case 182 /* G_CLEARGEOMETRYMODE */:
        state.gSPClearGeometryMode(w1);
        break;
      case 183 /* G_SETGEOMETRYMODE */:
        state.gSPSetGeometryMode(w1);
        break;
      case 187 /* G_TEXTURE */:
        {
          const level = w0 >>> 11 & 7;
          let tile = w0 >>> 8 & 7;
          const on = !!(w0 >>> 0 & 127);
          const s = w1 >>> 16 & 65535;
          const t = w1 >>> 0 & 65535;
          state.gSPTexture(on, tile, level, s, t);
        }
        break;
      case 253 /* G_SETTIMG */:
        {
          const fmt = w0 >>> 21 & 7;
          const siz = w0 >>> 19 & 3;
          const w = (w0 & 4095) + 1;
          state.gDPSetTextureImage(fmt, siz, w, w1);
        }
        break;
      case 245 /* G_SETTILE */:
        {
          const fmt = w0 >>> 21 & 7;
          const siz = w0 >>> 19 & 3;
          const line = w0 >>> 9 & 511;
          const tmem = w0 >>> 0 & 511;
          const tile = w1 >>> 24 & 7;
          const palette = w1 >>> 20 & 15;
          const cmt = w1 >>> 18 & 3;
          const maskt = w1 >>> 14 & 15;
          const shiftt = w1 >>> 10 & 15;
          const cms = w1 >>> 8 & 3;
          const masks = w1 >>> 4 & 15;
          const shifts = w1 >>> 0 & 15;
          state.gDPSetTile(fmt, siz, line, tmem, tile, palette, cmt, maskt, shiftt, cms, masks, shifts);
        }
        break;
      case 240 /* G_LOADTLUT */:
        {
          const tile = w1 >>> 24 & 7;
          const count = w1 >>> 14 & 1023;
          state.gDPLoadTLUT(tile, count);
        }
        break;
      case 243 /* G_LOADBLOCK */:
        {
          const uls = w0 >>> 12 & 4095;
          const ult = w0 >>> 0 & 4095;
          const tile = w1 >>> 24 & 7;
          const lrs = w1 >>> 12 & 4095;
          const dxt = w1 >>> 0 & 4095;
          state.gDPLoadBlock(tile, uls, ult, lrs, dxt);
        }
        break;
      case 4 /* G_VTX */:
        {
          const v0 = (w0 >>> 16 & 255) / 2;
          const n = w0 >>> 10 & 63;
          state.gSPVertex(w1, n, v0);
        }
        break;
      case 191 /* G_TRI1 */:
        {
          const i0 = (w1 >>> 16 & 255) / 2;
          const i1 = (w1 >>> 8 & 255) / 2;
          const i2 = (w1 >>> 0 & 255) / 2;
          state.gSPTri(i0, i1, i2);
        }
        break;
      case 177 /* G_TRI2 */:
        {
          {
            const i0 = (w0 >>> 16 & 255) / 2;
            const i1 = (w0 >>> 8 & 255) / 2;
            const i2 = (w0 >>> 0 & 255) / 2;
            state.gSPTri(i0, i1, i2);
          }
          {
            const i0 = (w1 >>> 16 & 255) / 2;
            const i1 = (w1 >>> 8 & 255) / 2;
            const i2 = (w1 >>> 0 & 255) / 2;
            state.gSPTri(i0, i1, i2);
          }
        }
        break;
      case 6 /* G_DL */:
        {
          runDL_F3DEX(state, w1);
        }
        break;
      case 186 /* G_SETOTHERMODE_H */:
        {
          const len = w0 >>> 0 & 255;
          const sft = w0 >>> 8 & 255;
          state.gDPSetOtherModeH(sft, len, w1);
        }
        break;
      case 185 /* G_SETOTHERMODE_L */:
        {
          const len = w0 >>> 0 & 255;
          const sft = w0 >>> 8 & 255;
          state.gDPSetOtherModeL(sft, len, w1);
        }
        break;
      case 252 /* G_SETCOMBINE */:
        {
          state.gDPSetCombine(w0 & 16777215, w1);
        }
        break;
      case 242 /* G_SETTILESIZE */:
        {
          const uls = w0 >>> 12 & 4095;
          const ult = w0 >>> 0 & 4095;
          const tile = w1 >>> 24 & 7;
          const lrs = w1 >>> 12 & 4095;
          const lrt = w1 >>> 0 & 4095;
          state.gDPSetTileSize(tile, uls, ult, lrs, lrt);
        }
        break;
      case 189 /* G_POPMTX */:
        {
        }
        break;
      case 178 /* G_MODIFYVTX */:
        {
          const where = w0 >>> 16 & 255;
          const vtx = (w0 >>> 0 & 65535) / 2;
          const val = w1 >>> 0 & 4294967295;
          state.gSPModifyVertex(vtx, where, val);
        }
        break;
      case 3 /* G_MOVEMEM */:
        {
          state.gMoveMem?.(w0, w1);
        }
        break;
      case 190 /* G_CULLDL */:
      case 233 /* G_RDPFULLSYNC */:
      case 232 /* G_RDPTILESYNC */:
      case 231 /* G_RDPPIPESYNC */:
      case 230 /* G_RDPLOADSYNC */:
        break;
      default:
        console.error(`Unknown DL opcode: ${cmd.toString(16)}`);
    }
  }
}

// upstream/noclip/src/PokemonSnap/f3dex2.ts
var import_gl_matrix2 = __toESM(require_cjs(), 1);
var DrawCall2 = class extends DrawCall {
  constructor() {
    super(...arguments);
    this.DP_PrimColor = import_gl_matrix2.vec4.fromValues(1, 1, 1, 1);
    this.DP_EnvColor = import_gl_matrix2.vec4.fromValues(1, 1, 1, 1);
    this.DP_PrimLOD = 0;
    this.materialIndex = -1;
  }
};
var RSPOutput2 = class extends RSPOutput {
  constructor() {
    super(...arguments);
    this.drawCalls = [];
    this.currentDrawCall = new DrawCall2();
  }
  newDrawCall(firstIndex) {
    this.currentDrawCall = new DrawCall2();
    this.currentDrawCall.firstIndex = firstIndex;
    this.drawCalls.push(this.currentDrawCall);
    return this.currentDrawCall;
  }
};
function addSegment(dataMap, segments, addr) {
  const seg = addr >>> 24 & 127;
  const range = dataMap.getRange(addr);
  segments[seg] = range.data;
  if (seg === 0)
    return addr - range.start;
  return addr;
}
var RSPState2 = class {
  constructor(sharedOutput, dataMap, preloaded = false) {
    this.sharedOutput = sharedOutput;
    this.dataMap = dataMap;
    this.preloaded = preloaded;
    this.output = new RSPOutput2();
    this.stateChanged = false;
    this.minorChange = false;
    this.vertexCache = nArray(64, () => new StagingVertex());
    this.SP_GeometryMode = 0;
    this.SP_TextureState = new TextureState();
    this.DP_OtherModeL = 0;
    this.DP_OtherModeH = 0;
    this.DP_CombineL = 0;
    this.DP_CombineH = 0;
    this.DP_TextureImageState = new TextureImageState();
    this.DP_TileState = nArray(8, () => new TileState());
    this.DP_TMemTracker = /* @__PURE__ */ new Map();
    this.DP_PrimColor = import_gl_matrix2.vec4.create();
    this.DP_EnvColor = import_gl_matrix2.vec4.create();
    this.DP_PrimLOD = 0;
    this.SP_MatrixIndex = 0;
    this.DP_Half1 = 0;
    this.materialIndex = -1;
  }
  finish() {
    if (this.output.drawCalls.length === 0)
      return null;
    return this.output;
  }
  // partially reset the state to prepare for a new node
  clear() {
    this.SP_MatrixIndex = 0;
    this.output = new RSPOutput2();
    this.stateChanged = true;
    this.materialIndex = -1;
    for (let i = 0; i < this.vertexCache.length; i++) {
      this.vertexCache[i].matrixIndex = 1;
      this.vertexCache[i].outputIndex = -1;
    }
  }
  _setGeometryMode(newGeometryMode) {
    if (this.SP_GeometryMode === newGeometryMode)
      return;
    this.minorChange = true;
    this.SP_GeometryMode = newGeometryMode;
  }
  gSPSetGeometryMode(mask) {
    this._setGeometryMode(this.SP_GeometryMode | mask);
  }
  gSPClearGeometryMode(mask) {
    this._setGeometryMode(this.SP_GeometryMode & ~mask);
  }
  gSPTexture(on, tile, level, s, t) {
    this.SP_TextureState.set(on, tile, level, s / 65536, t / 65536);
    this.stateChanged = true;
  }
  gSPVertex(dramAddr, n, v0) {
    const range = this.dataMap.getRange(dramAddr);
    const view = this.dataMap.getView(dramAddr);
    for (let i = 0; i < n; i++) {
      this.vertexCache[v0 + i].setFromView(view, i * 16);
      if (this.preloaded) {
        const outIndex = (dramAddr - range.start >>> 4) + i;
        this.sharedOutput.vertices[outIndex].matrixIndex = this.SP_MatrixIndex;
        this.vertexCache[v0 + i].outputIndex = outIndex;
      } else {
        this.vertexCache[v0 + i].matrixIndex = this.SP_MatrixIndex;
        this.vertexCache[v0 + i].tx *= this.SP_TextureState.s;
        this.vertexCache[v0 + i].ty *= this.SP_TextureState.t;
      }
    }
  }
  gSPModifyVertex(w, n, upper, lower) {
    const vtx = this.vertexCache[n];
    if (this.preloaded)
      console.warn("modifying preloaded vertex buffer");
    switch (w) {
      case 20:
        {
          vtx.tx = upper / 32 + 0.5;
          vtx.ty = lower / 32 + 0.5;
        }
        break;
      default:
        console.warn("new modifyvtx", w, upper, lower);
    }
    vtx.outputIndex = -1;
  }
  _translateTileTexture(tileIndex) {
    const tile = this.DP_TileState[tileIndex];
    const dramAddr = assertExists(this.DP_TMemTracker.get(tile.tmem));
    let dramPalAddr;
    if (tile.fmt === 2 /* G_IM_FMT_CI */) {
      const textlut = this.DP_OtherModeH >>> 14 & 3;
      const palTmem = 256 + (tile.palette << 4);
      dramPalAddr = assertExists(this.DP_TMemTracker.get(palTmem));
    } else {
      dramPalAddr = 0;
    }
    const segments = [];
    const texAddr = addSegment(this.dataMap, segments, dramAddr);
    const palAddr = dramPalAddr === 0 ? 0 : addSegment(this.dataMap, segments, dramPalAddr);
    return this.sharedOutput.textureCache.translateTileTexture(segments, texAddr, palAddr, tile);
  }
  _flushTextures(dc) {
    if (!this.SP_TextureState.on)
      return;
    const lod_en = !!(this.DP_OtherModeH >>> 16 & 1);
    if (lod_en) {
      assert(false);
    } else {
      const cycletype = getCycleTypeFromOtherModeH(this.DP_OtherModeH);
      assert(cycletype === 0 /* G_CYC_1CYCLE */ || cycletype === 1 /* G_CYC_2CYCLE */);
      dc.textureIndices.push(this._translateTileTexture(this.SP_TextureState.tile));
      if (this.SP_TextureState.level === 0 && combineParamsUsesT1(dc.DP_Combine)) {
        dc.textureIndices.push(this._translateTileTexture(this.SP_TextureState.tile + 1));
      }
    }
  }
  _flushDrawCall() {
    if (this.stateChanged || this.minorChange) {
      if (this.materialIndex === this.output.currentDrawCall.materialIndex && this.stateChanged)
        this.materialIndex = -1;
      this.stateChanged = false;
      this.minorChange = false;
      const dc = this.output.newDrawCall(this.sharedOutput.indices.length);
      dc.SP_GeometryMode = this.SP_GeometryMode;
      dc.SP_TextureState.copy(this.SP_TextureState);
      dc.DP_Combine = decodeCombineParams(this.DP_CombineH, this.DP_CombineL);
      dc.DP_OtherModeH = this.DP_OtherModeH;
      dc.DP_OtherModeL = this.DP_OtherModeL;
      import_gl_matrix2.vec4.copy(dc.DP_PrimColor, this.DP_PrimColor);
      import_gl_matrix2.vec4.copy(dc.DP_EnvColor, this.DP_EnvColor);
      dc.DP_PrimLOD = this.DP_PrimLOD;
      dc.materialIndex = this.materialIndex;
      this._flushTextures(dc);
    }
  }
  gSPTri(i0, i1, i2) {
    this._flushDrawCall();
    this.sharedOutput.loadVertex(this.vertexCache[i0]);
    this.sharedOutput.loadVertex(this.vertexCache[i1]);
    this.sharedOutput.loadVertex(this.vertexCache[i2]);
    this.sharedOutput.indices.push(
      this.vertexCache[i0].outputIndex,
      this.vertexCache[i1].outputIndex,
      this.vertexCache[i2].outputIndex
    );
    this.output.currentDrawCall.indexCount += 3;
  }
  gDPSetTextureImage(fmt, siz, w, addr) {
    this.DP_TextureImageState.set(fmt, siz, w, addr);
  }
  gDPSetTile(fmt, siz, line, tmem, tile, palette, cmt, maskt, shiftt, cms, masks, shifts) {
    this.DP_TileState[tile].set(fmt, siz, line, tmem, palette, cmt, maskt, shiftt, cms, masks, shifts);
    this.stateChanged = true;
  }
  gDPLoadTLUT(tile, count) {
    const tmemDst = this.DP_TileState[tile].tmem;
    this.DP_TMemTracker.set(tmemDst, this.DP_TextureImageState.addr);
  }
  gDPLoadBlock(tileIndex, uls, ult, texels, dxt) {
    assert(uls === 0 && ult === 0);
    const tile = this.DP_TileState[tileIndex];
    this.DP_TMemTracker.set(tile.tmem, this.DP_TextureImageState.addr);
    this.stateChanged = true;
  }
  gDPSetTileSize(tile, uls, ult, lrs, lrt) {
    this.DP_TileState[tile].setSize(uls, ult, lrs, lrt);
    this.stateChanged = true;
  }
  gDPSetOtherModeL(sft, len, w1) {
    const mask = (1 << len) - 1 << sft;
    const DP_OtherModeL = this.DP_OtherModeL & ~mask | w1 & mask;
    if (DP_OtherModeL !== this.DP_OtherModeL) {
      this.DP_OtherModeL = DP_OtherModeL;
      this.stateChanged = true;
    }
  }
  gDPSetOtherModeH(sft, len, w1) {
    const mask = (1 << len) - 1 << sft;
    const DP_OtherModeH = this.DP_OtherModeH & ~mask | w1 & mask;
    if (DP_OtherModeH !== this.DP_OtherModeH) {
      this.DP_OtherModeH = DP_OtherModeH;
      this.stateChanged = true;
    }
  }
  gDPSetCombine(w0, w1) {
    if (this.DP_CombineH !== w0 || this.DP_CombineL !== w1) {
      this.DP_CombineH = w0;
      this.DP_CombineL = w1;
      this.stateChanged = true;
    }
  }
  gSPSetPrimColor(lod, r, g, b2, a) {
    import_gl_matrix2.vec4.set(this.DP_PrimColor, r / 255, g / 255, b2 / 255, a / 255);
    this.DP_PrimLOD = lod / 255;
    this.stateChanged = true;
  }
  gSPSetEnvColor(r, g, b2, a) {
    import_gl_matrix2.vec4.set(this.DP_EnvColor, r / 255, g / 255, b2 / 255, a / 255);
    this.stateChanged = true;
  }
  gSPResetMatrixStackDepth(value) {
    this.SP_MatrixIndex = value;
  }
};
var F3DEX2_GBI = /* @__PURE__ */ ((F3DEX2_GBI2) => {
  F3DEX2_GBI2[F3DEX2_GBI2["G_VTX"] = 1] = "G_VTX";
  F3DEX2_GBI2[F3DEX2_GBI2["G_MODIFYVTX"] = 2] = "G_MODIFYVTX";
  F3DEX2_GBI2[F3DEX2_GBI2["G_CULLDL"] = 3] = "G_CULLDL";
  F3DEX2_GBI2[F3DEX2_GBI2["G_BRANCH_Z"] = 4] = "G_BRANCH_Z";
  F3DEX2_GBI2[F3DEX2_GBI2["G_TRI1"] = 5] = "G_TRI1";
  F3DEX2_GBI2[F3DEX2_GBI2["G_TRI2"] = 6] = "G_TRI2";
  F3DEX2_GBI2[F3DEX2_GBI2["G_QUAD"] = 7] = "G_QUAD";
  F3DEX2_GBI2[F3DEX2_GBI2["G_LINE3D"] = 8] = "G_LINE3D";
  F3DEX2_GBI2[F3DEX2_GBI2["G_TEXTURE"] = 215] = "G_TEXTURE";
  F3DEX2_GBI2[F3DEX2_GBI2["G_POPMTX"] = 216] = "G_POPMTX";
  F3DEX2_GBI2[F3DEX2_GBI2["G_GEOMETRYMODE"] = 217] = "G_GEOMETRYMODE";
  F3DEX2_GBI2[F3DEX2_GBI2["G_MTX"] = 218] = "G_MTX";
  F3DEX2_GBI2[F3DEX2_GBI2["G_MOVEWORD"] = 219] = "G_MOVEWORD";
  F3DEX2_GBI2[F3DEX2_GBI2["G_DL"] = 222] = "G_DL";
  F3DEX2_GBI2[F3DEX2_GBI2["G_ENDDL"] = 223] = "G_ENDDL";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETCIMG"] = 255] = "G_SETCIMG";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETZIMG"] = 254] = "G_SETZIMG";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETTIMG"] = 253] = "G_SETTIMG";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETCOMBINE"] = 252] = "G_SETCOMBINE";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETENVCOLOR"] = 251] = "G_SETENVCOLOR";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETPRIMCOLOR"] = 250] = "G_SETPRIMCOLOR";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETBLENDCOLOR"] = 249] = "G_SETBLENDCOLOR";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETFOGCOLOR"] = 248] = "G_SETFOGCOLOR";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETFILLCOLOR"] = 247] = "G_SETFILLCOLOR";
  F3DEX2_GBI2[F3DEX2_GBI2["G_FILLRECT"] = 246] = "G_FILLRECT";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETTILE"] = 245] = "G_SETTILE";
  F3DEX2_GBI2[F3DEX2_GBI2["G_LOADTILE"] = 244] = "G_LOADTILE";
  F3DEX2_GBI2[F3DEX2_GBI2["G_LOADBLOCK"] = 243] = "G_LOADBLOCK";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETTILESIZE"] = 242] = "G_SETTILESIZE";
  F3DEX2_GBI2[F3DEX2_GBI2["G_LOADTLUT"] = 240] = "G_LOADTLUT";
  F3DEX2_GBI2[F3DEX2_GBI2["G_RDPSETOTHERMODE"] = 239] = "G_RDPSETOTHERMODE";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETPRIMDEPTH"] = 238] = "G_SETPRIMDEPTH";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETSCISSOR"] = 237] = "G_SETSCISSOR";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETCONVERT"] = 236] = "G_SETCONVERT";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETKEYR"] = 235] = "G_SETKEYR";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETKEYFB"] = 234] = "G_SETKEYFB";
  F3DEX2_GBI2[F3DEX2_GBI2["G_RDPFULLSYNC"] = 233] = "G_RDPFULLSYNC";
  F3DEX2_GBI2[F3DEX2_GBI2["G_RDPTILESYNC"] = 232] = "G_RDPTILESYNC";
  F3DEX2_GBI2[F3DEX2_GBI2["G_RDPPIPESYNC"] = 231] = "G_RDPPIPESYNC";
  F3DEX2_GBI2[F3DEX2_GBI2["G_RDPLOADSYNC"] = 230] = "G_RDPLOADSYNC";
  F3DEX2_GBI2[F3DEX2_GBI2["G_TEXRECTFLIP"] = 229] = "G_TEXRECTFLIP";
  F3DEX2_GBI2[F3DEX2_GBI2["G_TEXRECT"] = 228] = "G_TEXRECT";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETOTHERMODE_H"] = 227] = "G_SETOTHERMODE_H";
  F3DEX2_GBI2[F3DEX2_GBI2["G_SETOTHERMODE_L"] = 226] = "G_SETOTHERMODE_L";
  F3DEX2_GBI2[F3DEX2_GBI2["G_RDPHALF_1"] = 225] = "G_RDPHALF_1";
  return F3DEX2_GBI2;
})(F3DEX2_GBI || {});
function runDL_F3DEX2(state, addr, subDLHandler = runDL_F3DEX2) {
  const view = state.dataMap.getView(addr);
  for (let i = 0; i < view.byteLength; i += 8) {
    const w0 = view.getUint32(i + 0);
    const w1 = view.getUint32(i + 4);
    const cmd = w0 >>> 24;
    if (window.debug)
      console.log(hexzero(i, 8), F3DEX2_GBI[cmd], hexzero(w0, 8), hexzero(w1, 8));
    switch (cmd) {
      case 223 /* G_ENDDL */:
        return;
      case 217 /* G_GEOMETRYMODE */:
        state.gSPClearGeometryMode(~(w0 & 16777215));
        state.gSPSetGeometryMode(w1);
        break;
      case 253 /* G_SETTIMG */:
        {
          const fmt = w0 >>> 21 & 7;
          const siz = w0 >>> 19 & 3;
          const w = (w0 & 4095) + 1;
          state.gDPSetTextureImage(fmt, siz, w, w1);
        }
        break;
      case 245 /* G_SETTILE */:
        {
          const fmt = w0 >>> 21 & 7;
          const siz = w0 >>> 19 & 3;
          const line = w0 >>> 9 & 511;
          const tmem = w0 >>> 0 & 511;
          const tile = w1 >>> 24 & 7;
          const palette = w1 >>> 20 & 15;
          const cmt = w1 >>> 18 & 3;
          const maskt = w1 >>> 14 & 15;
          const shiftt = w1 >>> 10 & 15;
          const cms = w1 >>> 8 & 3;
          const masks = w1 >>> 4 & 15;
          const shifts = w1 >>> 0 & 15;
          state.gDPSetTile(fmt, siz, line, tmem, tile, palette, cmt, maskt, shiftt, cms, masks, shifts);
        }
        break;
      case 240 /* G_LOADTLUT */:
        {
          const tile = w1 >>> 24 & 7;
          const count = w1 >>> 14 & 1023;
          state.gDPLoadTLUT(tile, count);
        }
        break;
      case 243 /* G_LOADBLOCK */:
        {
          const uls = w0 >>> 12 & 4095;
          const ult = w0 >>> 0 & 4095;
          const tile = w1 >>> 24 & 7;
          const lrs = w1 >>> 12 & 4095;
          const dxt = w1 >>> 0 & 4095;
          state.gDPLoadBlock(tile, uls, ult, lrs, dxt);
        }
        break;
      case 1 /* G_VTX */:
        {
          const v0w = w0 >>> 1 & 255;
          const n = w0 >>> 12 & 255;
          const v0 = v0w - n;
          state.gSPVertex(w1, n, v0);
        }
        break;
      case 5 /* G_TRI1 */:
        {
          const i0 = (w0 >>> 16 & 255) / 2;
          const i1 = (w0 >>> 8 & 255) / 2;
          const i2 = (w0 >>> 0 & 255) / 2;
          state.gSPTri(i0, i1, i2);
        }
        break;
      case 6 /* G_TRI2 */:
        {
          {
            const i0 = (w0 >>> 16 & 255) / 2;
            const i1 = (w0 >>> 8 & 255) / 2;
            const i2 = (w0 >>> 0 & 255) / 2;
            state.gSPTri(i0, i1, i2);
          }
          {
            const i0 = (w1 >>> 16 & 255) / 2;
            const i1 = (w1 >>> 8 & 255) / 2;
            const i2 = (w1 >>> 0 & 255) / 2;
            state.gSPTri(i0, i1, i2);
          }
        }
        break;
      case 222 /* G_DL */:
        {
          const segment = w1 >>> 24 & 255;
          if (segment === 128)
            runDL_F3DEX2(state, w1, subDLHandler);
          else
            subDLHandler(state, w1);
          if (w0 >>> 16 & 255)
            return;
        }
        break;
      case 239 /* G_RDPSETOTHERMODE */:
        {
          state.gDPSetOtherModeH(0, 24, w0 & 16777215);
          state.gDPSetOtherModeL(0, 32, w1);
        }
        break;
      case 227 /* G_SETOTHERMODE_H */:
        {
          const len = (w0 >>> 0 & 255) + 1;
          const sft = 32 - (w0 >>> 8 & 255) - len;
          state.gDPSetOtherModeH(sft, len, w1);
        }
        break;
      case 226 /* G_SETOTHERMODE_L */:
        {
          const len = (w0 >>> 0 & 255) + 1;
          const sft = 32 - (w0 >>> 8 & 255) - len;
          state.gDPSetOtherModeL(sft, len, w1);
        }
        break;
      case 252 /* G_SETCOMBINE */:
        {
          state.gDPSetCombine(w0 & 16777215, w1);
        }
        break;
      case 215 /* G_TEXTURE */:
        {
          const level = w0 >>> 11 & 7;
          let tile = w0 >>> 8 & 7;
          const on = !!(w0 >>> 0 & 127);
          const s = w1 >>> 16 & 65535;
          const t = w1 >>> 0 & 65535;
          state.gSPTexture(on, tile, level, s, t);
        }
        break;
      case 242 /* G_SETTILESIZE */:
        {
          const uls = w0 >>> 12 & 4095;
          const ult = w0 >>> 0 & 4095;
          const tile = w1 >>> 24 & 7;
          const lrs = w1 >>> 12 & 4095;
          const lrt = w1 >>> 0 & 4095;
          state.gDPSetTileSize(tile, uls, ult, lrs, lrt);
        }
        break;
      case 216 /* G_POPMTX */:
        {
          state.gSPResetMatrixStackDepth(1);
        }
        break;
      case 218 /* G_MTX */:
        {
          assert(w1 >>> 24 === 5);
          const matrixIndex = (w1 & 16777215) >>> 6;
          state.gSPResetMatrixStackDepth(matrixIndex);
        }
        break;
      case 250 /* G_SETPRIMCOLOR */:
        {
          const lod = w0 >>> 0 & 255;
          const r = w1 >>> 24 & 255;
          const g = w1 >>> 16 & 255;
          const b2 = w1 >>> 8 & 255;
          const a = w1 >>> 0 & 255;
          state.gSPSetPrimColor(lod, r, g, b2, a);
        }
        break;
      case 249 /* G_SETBLENDCOLOR */:
        {
          const r = w1 >>> 24 & 255;
          const g = w1 >>> 16 & 255;
          const b2 = w1 >>> 8 & 255;
          const a = w1 >>> 0 & 255;
        }
        break;
      case 251 /* G_SETENVCOLOR */:
        {
          const r = w1 >>> 24 & 255;
          const g = w1 >>> 16 & 255;
          const b2 = w1 >>> 8 & 255;
          const a = w1 >>> 0 & 255;
          state.gSPSetEnvColor(r, g, b2, a);
        }
        break;
      case 4 /* G_BRANCH_Z */:
        {
          runDL_F3DEX2(state, state.DP_Half1, subDLHandler);
          return;
        }
        break;
      case 225 /* G_RDPHALF_1 */:
        {
          state.DP_Half1 = w1;
        }
        break;
      case 2 /* G_MODIFYVTX */:
        {
          const w = w0 >>> 16 & 255;
          const n = w0 >>> 1 & 32767;
          const upper = view.getInt16(i + 4);
          const lower = view.getInt16(i + 6);
          state.gSPModifyVertex(w, n, upper, lower);
        }
        break;
      case 219 /* G_MOVEWORD */:
        {
        }
        break;
      case 3 /* G_CULLDL */:
      case 233 /* G_RDPFULLSYNC */:
      case 232 /* G_RDPTILESYNC */:
      case 231 /* G_RDPPIPESYNC */:
      case 230 /* G_RDPLOADSYNC */:
        break;
      default:
        console.error(`Unknown DL opcode: ${cmd.toString(16)} ${hexzero(i, 8)}`);
    }
  }
}

// upstream/noclip/src/endian.ts
var test = new Uint16Array([65279]);
var testView = new DataView(test.buffer);
var systemEndianness = testView.getUint8(0) === 255 ? 0 /* LITTLE_ENDIAN */ : 1 /* BIG_ENDIAN */;
function getSystemEndianness() {
  return systemEndianness;
}

// upstream/noclip/src/ArrayBufferSlice.ts
function isAligned(n, m) {
  return (n & m - 1) === 0;
}
var ArrayBufferSlice = class _ArrayBufferSlice {
  constructor(arrayBuffer, byteOffset = 0, byteLength = arrayBuffer.byteLength - byteOffset) {
    this.arrayBuffer = arrayBuffer;
    this.byteOffset = byteOffset;
    this.byteLength = byteLength;
    assert(byteOffset >= 0 && byteLength >= 0 && byteOffset + byteLength <= this.arrayBuffer.byteLength);
  }
  static fromView(view) {
    return new _ArrayBufferSlice(view.buffer, view.byteOffset, view.byteLength);
  }
  /**
   * Detach this ArrayBufferSlice from its underlying contents, in the hope that the underlying
   * ArrayBuffer storage can be GC'd. Note that this will break any type-safety that the ArrayBufferSlice
   * has. It is a quick fix for where it might be difficult to break reference cycles elswhere.
   * Use with caution!
   */
  destroy() {
    this.arrayBuffer = null;
  }
  /**
   * Return a sub-section of the buffer starting at byte offset {@param begin} and ending at byte
   * offset {@param end}. If no value is provided for end, or it is {@constant 0}, then the end is
   * the same as this {@see ArrayBufferSlice}.
   *
   * If you want a sub-section from a begin and *length* pair, see {@see subarray}.
   *
   * Note that by default, this sub-section is not a copy like {@see ArrayBuffer.prototype.slice},
   * it is a new {@see ArrayBufferSlice} object with the same underlying {@see ArrayBuffer}. However,
   * {@param copyData} can be passed in which will force a copy of the underlying {@see ArrayBuffer}.
   * This can be useful if there are plans to modify the underlying data, or if one wishes to save
   * off a small section of a larger buffer, letting the larger buffer get garbage collected.
   */
  slice(begin, end = 0, copyData = false) {
    const absBegin = this.byteOffset + begin;
    const absEnd = this.byteOffset + (end !== 0 ? end : this.byteLength);
    const byteLength = absEnd - absBegin;
    assert(byteLength >= 0 && byteLength <= this.byteLength);
    if (copyData)
      return new _ArrayBufferSlice(this.arrayBuffer.slice(absBegin, absEnd));
    else
      return new _ArrayBufferSlice(this.arrayBuffer, absBegin, byteLength);
  }
  /**
   * Return a sub-section of the buffer starting at byte offset {@param begin} and ending at byte
   * offset {@param end}. If no value is provided for end, or it is {@constant 0}, then the end is
   * the same as this {@see ArrayBufferSlice}.
   *
   * If you want a sub-section from a begin and *end* byte offset pair, see {@see slice}.
   *
   * Note that by default, this sub-section is not a copy like {@see ArrayBuffer.prototype.slice},
   * it is a new {@see ArrayBufferSlice} object with the same underlying {@see ArrayBuffer}. However,
   * {@param copyData} can be passed in which will force a copy of the underlying {@see ArrayBuffer}.
   * This can be useful if there are plans to modify the underlying data, or if one wishes to save
   * off a small section of a larger buffer, letting the larger buffer get garbage collected.
   */
  subarray(begin, byteLength, copyData = false) {
    const absBegin = this.byteOffset + begin;
    if (byteLength === void 0)
      byteLength = this.byteLength - begin;
    assert(byteLength >= 0 && byteLength <= this.byteLength);
    if (copyData)
      return new _ArrayBufferSlice(this.arrayBuffer.slice(absBegin, absBegin + byteLength));
    else
      return new _ArrayBufferSlice(this.arrayBuffer, absBegin, byteLength);
  }
  /**
   * Return a copy of the sub-section of the array starting at byte offset {@param begin} and with
   * length {@param byteLength}. If no value is provided for {@param begin}, then the sub-section
   * will start where this {@see ArrayBufferSlice} does. If no value is provided for
   * {@param byteLength}, then this sub-section will end where this {@see ArrayBufferSlice} does.
   *
   * Note that this will make a copy of the underlying ArrayBuffer. This should be used sparingly.
   *
   * A good use case for this is if you wish to save off a smaller portion of a larger buffer while
   * letting the larger buffer be garbage collected.
   */
  copyToBuffer(begin = 0, byteLength) {
    const absBegin = this.byteOffset + begin;
    if (byteLength === void 0)
      byteLength = this.byteLength - begin;
    return this.arrayBuffer.slice(absBegin, absBegin + byteLength);
  }
  createDataView(offs = 0, length) {
    if (offs === 0 && length === void 0) {
      return new DataView(this.arrayBuffer, this.byteOffset, this.byteLength);
    } else {
      return this.subarray(offs, length).createDataView();
    }
  }
  bswap16() {
    assert(this.byteLength % 2 === 0);
    const a = this.createTypedArray(Uint8Array);
    const o2 = new Uint8Array(this.byteLength);
    for (let i = 0; i < a.byteLength; i += 2) {
      o2[i + 0] = a[i + 1];
      o2[i + 1] = a[i + 0];
    }
    return new _ArrayBufferSlice(o2.buffer);
  }
  bswap32() {
    assert(this.byteLength % 4 === 0);
    const a = this.createTypedArray(Uint8Array);
    const o2 = new Uint8Array(a.byteLength);
    for (let i = 0; i < a.byteLength; i += 4) {
      o2[i + 0] = a[i + 3];
      o2[i + 1] = a[i + 2];
      o2[i + 2] = a[i + 1];
      o2[i + 3] = a[i + 0];
    }
    return new _ArrayBufferSlice(o2.buffer);
  }
  bswap(componentSize) {
    if (componentSize === 2) {
      return this.bswap16();
    } else if (componentSize === 4) {
      return this.bswap32();
    } else {
      throw new Error("Invalid componentSize");
    }
  }
  convertFromEndianness(endianness, componentSize) {
    if (componentSize !== 1 && endianness !== getSystemEndianness())
      return this.bswap(componentSize);
    else
      return this;
  }
  createTypedArray(clazz, offs = 0, count, endianness = 0 /* LITTLE_ENDIAN */) {
    const begin = this.byteOffset + offs;
    let byteLength;
    if (count !== void 0) {
      byteLength = clazz.BYTES_PER_ELEMENT * count;
    } else {
      byteLength = this.byteLength - offs;
      count = byteLength / clazz.BYTES_PER_ELEMENT;
      assert((count | 0) === count);
    }
    const componentSize = clazz.BYTES_PER_ELEMENT;
    const needsEndianSwap = componentSize > 1 && endianness !== getSystemEndianness();
    if (needsEndianSwap) {
      const componentSize_ = componentSize;
      const copy = this.subarray(offs, byteLength).bswap(componentSize_);
      return copy.createTypedArray(clazz);
    } else if (isAligned(begin, componentSize)) {
      return new clazz(this.arrayBuffer, begin, count);
    } else {
      return new clazz(this.copyToBuffer(offs, byteLength), 0);
    }
  }
};

// upstream/noclip/src/BanjoKazooie/geo.ts
var import_gl_matrix3 = __toESM(require_cjs(), 1);
function otherModeLEntries(flags) {
  const out = new Uint8Array(16 * flags.length);
  for (let i = 0; i < flags.length; i++) {
    out[16 * i + 0] = 185 /* G_SETOTHERMODE_L */;
    out[16 * i + 2] = 3;
    out[16 * i + 3] = 29;
    out[16 * i + 4] = flags[i] >>> 24 & 255;
    out[16 * i + 5] = flags[i] >>> 16 & 255;
    out[16 * i + 6] = flags[i] >>> 8 & 255;
    out[16 * i + 7] = flags[i] >>> 0 & 255;
    out[16 * i + 8] = 184 /* G_ENDDL */;
  }
  return new ArrayBufferSlice(out.buffer);
}
var renderModeBuffers = [
  // non-z-buffered "opaque"
  otherModeLEntries([
    252329984,
    // OPA_SURF
    202973256,
    // AA_OPA_SURF
    202916416,
    // XLU_SURF
    202916296,
    // AA_XLU_SURF
    202916416,
    // XLU_SURF
    202916296,
    // AA_XLU_SURF
    252329984,
    // repeated
    202973256,
    202916416,
    202916296,
    202916416,
    202916296,
    202916808
    // AA_CLD_SURF (doesn't actually exist)
  ]),
  // z-buffered "opaque"
  otherModeLEntries([
    252330032,
    // OPA_SURF
    202973304,
    // AA_OPA_SURF
    202916464,
    // XLU_SURF
    202916344,
    // AA_XLU_SURF
    202916464,
    // XLU_SURF
    202916344,
    // AA_XLU_SURF
    25233e4,
    // repeated, but without Z_UPD
    202973272,
    202916432,
    202916312,
    202916432,
    202916312,
    202916824
    // ?
  ]),
  // z-buffered (no update) "opaque"
  otherModeLEntries([
    25233e4,
    202973272,
    202916432,
    202916312,
    202916432,
    202916312,
    25233e4,
    // repeated
    202973272,
    202916432,
    202916312,
    202916432,
    202916312,
    202916824
    // ?
  ]),
  // non-z-buffered "translucent"
  otherModeLEntries(
    [].concat(
      ...nArray(6, () => [
        202916416,
        // XLU_SURF
        202916296
        // AA_XLU_SURF
      ])
    ).concat(
      [202916808]
      // AA_CLD_SURF (doesn't actually exist)
    )
  ),
  // z-buffered "translucent"
  otherModeLEntries([
    202916464,
    // XLU_SURF
    202916344,
    // AA_XLU_SURF
    202916464,
    // XLU_SURF
    202916344,
    // AA_XLU_SURF
    202916464,
    // XLU_SURF
    202916344,
    // AA_XLU_SURF
    202916432,
    // repeated, but without Z_UPD
    202916312,
    202916432,
    202916312,
    202916432,
    202916312,
    202916824
    // ?
  ]),
  // z-buffered (no update) "translucent"
  otherModeLEntries(
    [].concat(
      ...nArray(6, () => [
        202916432,
        // XLU_SURF
        202916312
        // AA_XLU_SURF
      ])
    ).concat(
      [202916824]
      // ?
    )
  )
];
function mipmapEntries(fmt, siz) {
  const out = new ArrayBufferSlice(new ArrayBuffer(8 * 24));
  const view = out.createDataView();
  let w = 5;
  let h = 5;
  const line = Math.ceil((1 << w + siz - 1) / 8);
  const lrs = (1 << w + 2) - 4;
  const lrt = (1 << h + 2) - 4;
  view.setUint32(0, 245 /* G_SETTILE */ << 24 | fmt << 21 | siz << 19 | line << 9);
  view.setUint32(4, 2 << 24 | h << 14 | w << 4);
  view.setUint8(8, 242 /* G_SETTILESIZE */);
  view.setUint32(12, 2 << 24 | lrs << 12 | lrt);
  view.setUint8(16, 223 /* G_ENDDL */);
  view.setUint32(96, 245 /* G_SETTILE */ << 24 | fmt << 21 | siz << 19 | line << 9);
  view.setUint32(100, 2 << 24 | 1 << 18 | h << 14 | 1 << 8 | w << 4);
  view.setUint8(104, 242 /* G_SETTILESIZE */);
  view.setUint32(108, 2 << 24 | lrs << 12 | lrt);
  view.setUint8(112, 223 /* G_ENDDL */);
  return out;
}
var mipmapSegments = [
  mipmapEntries(2 /* G_IM_FMT_CI */, 0 /* G_IM_SIZ_4b */),
  mipmapEntries(2 /* G_IM_FMT_CI */, 1 /* G_IM_SIZ_8b */),
  mipmapEntries(0 /* G_IM_FMT_RGBA */, 2 /* G_IM_SIZ_16b */)
];
var BKGeoNode = class {
  constructor(boneIndex, parentIndex, context) {
    this.boneIndex = boneIndex;
    this.parentIndex = parentIndex;
    this.rspOutput = null;
    this.children = [];
    this.nodeData = null;
    this.rspState = new RSPState(context.segmentBuffers, context.sharedOutput);
    this.rspState.gDPSetOtherModeH(12, 2, 8192);
    this.rspState.gDPSetOtherModeH(
      20 /* G_MDSFT_CYCLETYPE */,
      2,
      1 /* G_CYC_2CYCLE */ << 20 /* G_MDSFT_CYCLETYPE */
    );
    setMipmapTiles(this.rspState, 0 /* WRAP */);
  }
  runDL(addr) {
    runDL_F3DEX(this.rspState, addr);
  }
};
var zBufferedOpaqueModes = [
  252330032,
  // OPA_SURF
  202973304,
  // AA_OPA_SURF
  202916464,
  // XLU_SURF
  202916344,
  // AA_XLU_SURF
  202916464,
  // XLU_SURF
  202916344
  // AA_XLU_SURF
];
var noUpdateOpaqueModes = [
  25233e4,
  202973272,
  202916432,
  202916312,
  202916432,
  202916312
];
var backupModes = [
  202916824,
  202919504,
  202919384,
  3356511824,
  3356511704
];
var BTGeoNode = class _BTGeoNode {
  constructor(boneIndex, parentIndex, context) {
    this.boneIndex = boneIndex;
    this.parentIndex = parentIndex;
    this.rspOutput = null;
    this.children = [];
    this.nodeData = null;
    this.rspState = new RSPState2(context.sharedOutput, context.dataMap, true);
    this.rspState.gDPSetOtherModeH(12, 2, 8192);
    this.rspState.gDPSetOtherModeH(
      20 /* G_MDSFT_CYCLETYPE */,
      2,
      1 /* G_CYC_2CYCLE */ << 20 /* G_MDSFT_CYCLETYPE */
    );
    this.zMode = context.zMode;
    this.runDL(7 << 24);
  }
  static opaHandler(state, addr) {
    _BTGeoNode.modeHandler(state, addr, zBufferedOpaqueModes);
  }
  static xluHandler(state, addr) {
    _BTGeoNode.modeHandler(state, addr, noUpdateOpaqueModes);
  }
  static modeHandler(state, addr, list) {
    if (addr >>> 24 !== 3)
      return runDL_F3DEX2(state, addr);
    const index = (addr & 16777215) >>> 4;
    let mode = list[index % 6];
    if (index < 24) {
      const category = Math.floor(index / 6);
      if (category & 1)
        mode = mode & ~(1 << 5 /* Z_UPD */);
      if (category & 2)
        mode = mode & ~3435921408 | 3355443200;
    } else
      mode = backupModes[index - 24];
    state.gDPSetOtherModeL(3, 29, mode);
  }
  runDL(addr) {
    runDL_F3DEX2(this.rspState, addr, this.zMode === 1 /* OPA */ ? _BTGeoNode.opaHandler : _BTGeoNode.xluHandler);
  }
};
function pushGeoNode(context, boneIndex = 0, parentIndex = -1) {
  const geoNode = context.nodeBuilder(boneIndex, parentIndex, context);
  if (context.nodeStack.length > 0)
    context.nodeStack[0].children.push(geoNode);
  context.nodeStack.unshift(geoNode);
  return geoNode;
}
function peekGeoNode(context) {
  return assertExists(context.nodeStack[0]);
}
function popGeoNode(context) {
  const geoNode = context.nodeStack.shift();
  geoNode.rspOutput = geoNode.rspState.finish();
  return geoNode;
}
function setMipmapTiles(rspState, cm) {
  rspState.gDPSetTile(0 /* G_IM_FMT_RGBA */, 2 /* G_IM_SIZ_16b */, 8, 0, 2, 0, cm, 5, 0, cm, 5, 0);
  rspState.gDPSetTileSize(2, 0, 0, 124, 124);
  rspState.gDPSetTile(0 /* G_IM_FMT_RGBA */, 2 /* G_IM_SIZ_16b */, 8, 256, 3, 0, cm, 4, 0, cm, 4, 0);
  rspState.gDPSetTileSize(3, 0, 0, 60, 60);
  rspState.gDPSetTile(0 /* G_IM_FMT_RGBA */, 2 /* G_IM_SIZ_16b */, 8, 260, 4, 0, cm, 3, 0, cm, 3, 0);
  rspState.gDPSetTileSize(4, 0, 0, 28, 28);
  rspState.gDPSetTile(0 /* G_IM_FMT_RGBA */, 2 /* G_IM_SIZ_16b */, 8, 262, 5, 0, cm, 2, 0, cm, 2, 0);
  rspState.gDPSetTileSize(5, 0, 0, 12, 12);
  rspState.gDPSetTile(0 /* G_IM_FMT_RGBA */, 2 /* G_IM_SIZ_16b */, 8, 263, 6, 0, cm, 1, 0, cm, 1, 0);
  rspState.gDPSetTileSize(6, 0, 0, 4, 4);
}
function runDL(context, addr) {
  const node2 = peekGeoNode(context);
  node2.runDL(addr);
}
function runGeoLayout(context, geoIdx_) {
  const buffer = context.buffer;
  const view = buffer.createDataView();
  while (true) {
    const geoIdx = geoIdx_;
    const cmd = view.getUint32(geoIdx + 0);
    const nextSiblingOffs = view.getUint32(geoIdx + 4);
    if (window.debug) {
      const end = view.getUint32(geoIdx + 4);
      console.log(hexzero(geoIdx, 4), hexzero(cmd, 2), hexzero(end, 8));
    }
    if (cmd === 0) {
      const childOffs = view.getUint16(geoIdx + 8);
      if (childOffs !== 0)
        runGeoLayout(context, geoIdx + childOffs);
    } else if (cmd === 1) {
      const drawCloserOnly = !!(view.getUint16(geoIdx + 32) & 1);
      const child0Offs = view.getUint16(geoIdx + 34);
      const child1Offs = view.getUint32(geoIdx + 36);
      if (context.buildSortNodes && child0Offs !== 0 && child1Offs !== 0) {
        const curr = peekGeoNode(context);
        const sortNode = pushGeoNode(context, curr.boneIndex, curr.parentIndex);
        const point = import_gl_matrix3.vec3.fromValues(
          view.getFloat32(geoIdx + 8),
          view.getFloat32(geoIdx + 12),
          view.getFloat32(geoIdx + 16)
        );
        const normal = import_gl_matrix3.vec3.fromValues(
          view.getFloat32(geoIdx + 20),
          view.getFloat32(geoIdx + 24),
          view.getFloat32(geoIdx + 28)
        );
        import_gl_matrix3.vec3.sub(normal, normal, point);
        sortNode.nodeData = { kind: "sort", point, normal };
        pushGeoNode(context, curr.boneIndex, curr.parentIndex);
        runGeoLayout(context, geoIdx + child0Offs);
        popGeoNode(context);
        pushGeoNode(context, curr.boneIndex, curr.parentIndex);
        runGeoLayout(context, geoIdx + child1Offs);
        popGeoNode(context);
        popGeoNode(context);
      } else {
        if (child0Offs !== 0)
          runGeoLayout(context, geoIdx + child0Offs);
        if (child1Offs !== 0)
          runGeoLayout(context, geoIdx + child1Offs);
      }
    } else if (cmd === 2) {
      const geoOffset = view.getUint8(geoIdx + 8);
      const boneIndex = view.getInt8(geoIdx + 9);
      const parentNode = peekGeoNode(context);
      if (geoOffset !== 0) {
        pushGeoNode(context, boneIndex, parentNode.boneIndex);
        runGeoLayout(context, geoIdx + geoOffset);
        popGeoNode(context);
      }
    } else if (cmd === 3 || cmd === 17) {
      const segmentStart = view.getUint16(geoIdx + 8);
      const triCount = view.getUint16(geoIdx + 10);
      runDL(context, 150994944 + segmentStart * 8);
    } else if (cmd === 5 || cmd === 18) {
      const node2 = peekGeoNode(context);
      node2.rspState.gSPResetMatrixStackDepth(1);
      runDL(context, 150994944 + view.getUint16(geoIdx + 8) * 8);
      let idx = 10;
      while (true) {
        node2.rspState.gSPResetMatrixStackDepth(0);
        const segmentStart = view.getUint16(geoIdx + idx);
        if (segmentStart === 0)
          break;
        runDL(context, 150994944 + segmentStart * 8);
        idx += 2;
      }
    } else if (cmd === 8) {
      const minDist = view.getFloat32(geoIdx + 12);
      if (minDist === 0)
        runGeoLayout(context, geoIdx + view.getUint32(geoIdx + 28));
    } else if (cmd === 10) {
      const vectorIndex = view.getInt16(geoIdx + 8);
      const boneID = view.getInt16(geoIdx + 10);
      const x = view.getFloat32(geoIdx + 12);
      const y = view.getFloat32(geoIdx + 16);
      const z = view.getFloat32(geoIdx + 20);
      context.modelPoints[vectorIndex] = { boneID, offset: import_gl_matrix3.vec3.fromValues(x, y, z) };
    } else if (cmd === 12) {
      const childCount = view.getUint16(geoIdx + 8);
      const stateIndex = view.getUint16(geoIdx + 10);
      const currNode = peekGeoNode(context);
      pushGeoNode(context, currNode.boneIndex, currNode.parentIndex);
      const childArrOffs = geoIdx + 12;
      for (let i = 0; i < childCount; i++) {
        const childOffs = geoIdx + view.getUint32(childArrOffs + i * 4);
        const childNode = pushGeoNode(context, currNode.boneIndex, currNode.parentIndex);
        childNode.nodeData = { kind: "select", stateIndex };
        runGeoLayout(context, childOffs);
        popGeoNode(context);
      }
      popGeoNode(context);
    } else if (cmd === 13) {
      const childOffs = view.getUint16(geoIdx + 20);
      if (childOffs !== 0)
        runGeoLayout(context, geoIdx + childOffs);
    } else if (cmd === 14) {
      const jointIndex = view.getInt16(geoIdx + 18);
      runGeoLayout(context, geoIdx + view.getUint16(geoIdx + 16));
    } else if (cmd === 15) {
      runGeoLayout(context, geoIdx + view.getUint16(geoIdx + 8));
    } else if (cmd === 16) {
      const wrapMode = view.getInt32(geoIdx + 8);
      const node2 = peekGeoNode(context);
      if (node2.rspState instanceof RSPState)
        setMipmapTiles(node2.rspState, wrapMode === 1 ? 2 /* CLAMP */ : 0 /* WRAP */);
      else
        node2.runDL(7 << 24 | (2 - wrapMode) * 96);
    } else if (cmd === 22 || cmd === 24) {
      runDL(context, 150994944 + view.getUint16(geoIdx + 8) * 8);
      const node2 = peekGeoNode(context);
      let idx = 10;
      while (true) {
        node2.rspState.gSPResetMatrixStackDepth(0);
        const segmentStart = view.getUint16(geoIdx + idx);
        if (segmentStart === 0)
          break;
        runDL(context, 150994944 + segmentStart * 8);
        idx += 2;
      }
    }
    if (cmd > 16) {
      const node2 = peekGeoNode(context);
      assert(node2 instanceof BTGeoNode);
      switch (cmd) {
        case 17:
          {
            if (!(view.getUint16(geoIdx + 14) & 1))
              break;
            context.softwareLighting.push({
              startVertex: view.getUint16(geoIdx + 10),
              vertexCount: view.getUint16(geoIdx + 12),
              bone: node2.boneIndex
            });
          }
          break;
        case 18:
        case 24:
          {
            if (!(view.getUint16(geoIdx + 46) & 1))
              break;
            let startVertex = view.getUint16(geoIdx + 44);
            let vertexCount = 0;
            let idx = 0;
            while (true) {
              if (view.getUint16(geoIdx + idx + 8) === 0)
                break;
              vertexCount = view.getUint16(geoIdx + idx + 32);
              if (vertexCount > 0)
                context.softwareLighting.push({ startVertex, vertexCount, bone: node2.boneIndex });
              startVertex += vertexCount;
              vertexCount = view.getUint16(geoIdx + idx + 20);
              if (vertexCount > 0)
                context.softwareLighting.push({ startVertex, vertexCount, bone: node2.parentIndex });
              startVertex += vertexCount;
              idx += 2;
            }
          }
          break;
        // only active for the other lighting effects
        // case 0x15: {
        //     const count = view.getUint16(geoIdx + 0x08);
        //     let startVertex = view.getUint16(geoIdx + 0x0A);
        //     for (let i = 0; i < count; i++) {
        //         const vertexCount = view.getUint16(geoIdx + 4*i + 0x0E);
        //         context.softwareLighting!.push({
        //             startVertex,
        //             vertexCount,
        //             bone: view.getInt16(geoIdx + 4*i + 0x0C),
        //         });
        //         startVertex += vertexCount;
        //     }
        // }
        case 23:
          {
            if (!(view.getUint16(geoIdx + 14) & 1))
              break;
            let startVertex = view.getUint16(geoIdx + 8);
            let vertexCount = view.getUint16(geoIdx + 10);
            if (vertexCount > 0)
              context.softwareLighting.push({ startVertex, vertexCount, bone: node2.boneIndex });
            startVertex += vertexCount;
            vertexCount = view.getUint16(geoIdx + 12);
            if (vertexCount > 0)
              context.softwareLighting.push({ startVertex, vertexCount, bone: node2.parentIndex });
          }
          break;
      }
    }
    if (nextSiblingOffs === 0)
      return;
    else
      geoIdx_ += nextSiblingOffs;
  }
}
function commonSetup(buffer, isTooie, builder, zMode, textureData) {
  const view = buffer.createDataView();
  assert(view.getUint32(0) === 11);
  const f3dexOffs = view.getUint32(12);
  const f3dexCount = view.getUint32(f3dexOffs + 0);
  const f3dexData = buffer.subarray(f3dexOffs + 8, f3dexCount * 8);
  const animationSetupOffs = view.getUint32(24);
  let animationSetup = null;
  if (animationSetupOffs !== 0) {
    const translationScale = view.getFloat32(animationSetupOffs + 0);
    const boneCount = view.getUint16(animationSetupOffs + 4);
    let boneTableIdx = animationSetupOffs + 8;
    const bones = [];
    for (let i = 0; i < boneCount; i++) {
      const x = view.getFloat32(boneTableIdx + 0);
      const y = view.getFloat32(boneTableIdx + 4);
      const z = view.getFloat32(boneTableIdx + 8);
      const boneIndex = i;
      const boneID = view.getUint16(boneTableIdx + 12);
      const parentIndex = view.getInt16(boneTableIdx + 14);
      const offset = import_gl_matrix3.vec3.fromValues(x, y, z);
      bones.push({ boneIndex, parentIndex, boneAnimID: boneID, offset });
      boneTableIdx += 16;
    }
    animationSetup = { translationScale, bones };
  }
  const vertexDataOffs = view.getUint32(16);
  const vertexCount = isTooie ? view.getUint16(vertexDataOffs + 22) / 2 : view.getUint16(50);
  const vertexData = buffer.subarray(vertexDataOffs + 24, vertexCount * 16);
  if (!textureData) {
    const textureSetupOffs = view.getUint16(8);
    const textureSetupSize = view.getUint32(textureSetupOffs + 0);
    const textureCount = view.getUint8(textureSetupOffs + 5);
    const entrySize = isTooie ? 8 : 16;
    const textureHeaderSize = 8 + textureCount * entrySize;
    textureData = buffer.subarray(textureSetupOffs + textureHeaderSize, Math.max(textureSetupSize - textureHeaderSize, 0));
  }
  const segmentBuffers = [];
  segmentBuffers[1] = vertexData;
  segmentBuffers[2] = textureData;
  segmentBuffers[9] = f3dexData;
  segmentBuffers[11] = textureData;
  segmentBuffers[12] = textureData;
  segmentBuffers[13] = textureData;
  segmentBuffers[14] = textureData;
  segmentBuffers[15] = textureData;
  const sharedOutput = new RSPSharedOutput();
  sharedOutput.setVertexBufferFromData(vertexData.createDataView());
  const modelPoints = [];
  const out = {
    buffer,
    segmentBuffers,
    sharedOutput,
    zMode,
    animationSetup,
    vertexBoneTable: null,
    modelPoints,
    nodeStack: [],
    buildSortNodes: zMode === 2 /* XLU */,
    nodeBuilder: builder
  };
  return out;
}
function bkBuilder(bone, parent, ctx) {
  return new BKGeoNode(bone, parent, ctx);
}
function parseBK(buffer, zMode, opaque) {
  const context = commonSetup(buffer, false, bkBuilder, zMode);
  const view = buffer.createDataView();
  const vertexBoneTableOffs = view.getUint32(40);
  if (vertexBoneTableOffs !== 0) {
    assert(context.animationSetup !== null);
    const vertexBoneEntries = [];
    const tableCount = view.getUint16(vertexBoneTableOffs);
    let tableOffs = vertexBoneTableOffs + 4;
    for (let i = 0; i < tableCount; i++) {
      const x = view.getInt16(tableOffs + 0);
      const y = view.getInt16(tableOffs + 2);
      const z = view.getInt16(tableOffs + 4);
      const position = import_gl_matrix3.vec3.fromValues(x, y, z);
      const boneID = view.getInt8(tableOffs + 6);
      const boneVertexCount = view.getUint8(tableOffs + 7);
      tableOffs += 8;
      if (boneID !== -1) {
        const vertexIDs = buffer.createTypedArray(Uint16Array, tableOffs, boneVertexCount, 1 /* BIG_ENDIAN */);
        vertexBoneEntries.push({ position, boneID, vertexIDs });
      }
      tableOffs += 2 * boneVertexCount;
    }
    context.vertexBoneTable = { vertexBoneEntries };
  }
  const renderModeIndex = zMode + (opaque ? 0 : 3);
  context.segmentBuffers[3] = renderModeBuffers[renderModeIndex];
  return parse(buffer, context);
}
function parse(buffer, geoContext) {
  const view = buffer.createDataView();
  const geoOffs = view.getUint32(4);
  const geoFlags = view.getUint16(10);
  const sharedOutput = geoContext.sharedOutput;
  const rootNode = pushGeoNode(geoContext, -1);
  runGeoLayout(geoContext, geoOffs);
  const rootNode2 = popGeoNode(geoContext);
  assert(rootNode === rootNode2);
  let textureAnimationSetup = [];
  const textureAnimationSetupOffs = view.getInt32(44);
  if (textureAnimationSetupOffs > 0) {
    const baseTextureCount = sharedOutput.textureCache.textures.length;
    let offs = textureAnimationSetupOffs;
    for (let seg = 15; seg >= 11; seg--) {
      const blockSize = view.getUint16(offs + 0);
      const blockCount = view.getUint16(offs + 2);
      const speed = view.getFloat32(offs + 4);
      offs += 8;
      if (blockSize === 0)
        break;
      const indexLists = [];
      for (let i = 0; i < baseTextureCount; i++) {
        const tex = sharedOutput.textureCache.textures[i];
        let addr = tex.dramAddr;
        let palAddr = tex.dramPalAddr;
        const animate = tex.dramAddr >>> 24 === seg;
        const animatePalette = tex.dramPalAddr >>> 24 === seg;
        if (!animate && !animatePalette) {
          continue;
        }
        const textureFrames = [i];
        for (let j = 1; j < blockCount; j++) {
          if (animate)
            addr += blockSize;
          if (animatePalette)
            palAddr += blockSize;
          textureFrames.push(sharedOutput.textureCache.translateTileTexture(geoContext.segmentBuffers, addr, palAddr, tex.tile));
        }
        indexLists.push(textureFrames);
      }
      textureAnimationSetup.push({ blockCount, speed, indexLists });
    }
  }
  const effectSetupOffs = view.getUint32(36);
  const vertexEffects = [];
  if (effectSetupOffs > 0) {
    const numEffects = view.getUint16(effectSetupOffs);
    let offs = effectSetupOffs + 2;
    for (let i = 0; i < numEffects; i++) {
      const rawID = view.getUint16(offs + 0);
      const type = Math.floor(rawID / 100);
      const subID = rawID % 100;
      const vertexCount = view.getUint16(offs + 2);
      offs += 4;
      if (rawID <= 100 || type === 4 /* Interactive */ || type === 6 /* OtherInteractive */) {
        offs += vertexCount * 2;
        continue;
      }
      const vertexIndices = [];
      const baseVertexValues = [];
      for (let j = 0; j < vertexCount; j++) {
        const index = view.getUint16(offs);
        vertexIndices.push(index);
        baseVertexValues.push(sharedOutput.vertices[index]);
        offs += 2;
      }
      const effect = {
        type,
        subID,
        vertexIndices,
        baseVertexValues,
        xPhase: 0,
        yPhase: 0,
        dy: 0,
        dtx: 0,
        dty: 0,
        colorFactor: 1
      };
      if (type === 7 /* RipplingWater */ || type >= 12 /* Wibble */) {
        const vertexPos = import_gl_matrix3.vec3.create();
        const bbMin = import_gl_matrix3.vec3.fromValues(baseVertexValues[0].x, baseVertexValues[0].y, baseVertexValues[0].z);
        const bbMax = import_gl_matrix3.vec3.clone(bbMin);
        for (let j = 0; j < baseVertexValues.length; j++) {
          import_gl_matrix3.vec3.set(vertexPos, baseVertexValues[j].x, baseVertexValues[j].y, baseVertexValues[j].z);
          import_gl_matrix3.vec3.min(bbMin, bbMin, vertexPos);
          import_gl_matrix3.vec3.max(bbMax, bbMax, vertexPos);
        }
        effect.bbMin = bbMin;
        effect.bbMax = bbMax;
      }
      if (type === 10 /* LightningLighting */) {
        for (let j = 0; j < vertexEffects.length; j++)
          if (vertexEffects[j].type === 9 /* LightningBolt */ && vertexEffects[j].subID === subID)
            effect.pairedEffect = vertexEffects[j];
        assert(!!effect.pairedEffect);
      }
      initEffectState(effect);
      vertexEffects.push(effect);
    }
  }
  return {
    geoFlags,
    vertexEffects,
    textureAnimationSetup,
    rootNode,
    sharedOutput,
    animationSetup: geoContext.animationSetup,
    vertexBoneTable: geoContext.vertexBoneTable,
    modelPoints: geoContext.modelPoints
  };
}
function initEffectState(effect) {
  if (effect.type === 3 /* StillWater */) {
    effect.xPhase = Math.random();
  } else if (effect.type === 7 /* RipplingWater */) {
    const baseline = (effect.bbMax[1] + effect.bbMin[1]) / 2;
    for (let i = 0; i < effect.baseVertexValues.length; i++) {
      effect.baseVertexValues[i].y = baseline;
    }
  } else if (effect.type === 9 /* LightningBolt */) {
    effect.blinker = {
      currBlink: 0,
      strength: 0,
      count: 0,
      duration: 1,
      timer: 0
    };
  } else if (effect.type > 12 /* Wibble */ && effect.type < 17 /* Bounce */) {
    effect.subID += 100 * (effect.type - 12 /* Wibble */);
    effect.type = 12 /* Wibble */;
    if (effect.subID > 400) {
      const baseline = (effect.bbMax[1] + effect.bbMin[1]) / 2;
      for (let i = 0; i < effect.baseVertexValues.length; i++) {
        effect.baseVertexValues[i].y = baseline;
      }
    }
  } else if (effect.type === 21 /* OtherWibble */) {
    effect.type = 12 /* Wibble */;
    effect.subID += 300;
  } else if (effect.type === 18 /* Twinkle */) {
    effect.yPhase = Math.random() * (1 + 0.1 * effect.subID);
    effect.timers = new Float32Array(effect.vertexIndices.length);
    for (let i = 0; i < effect.baseVertexValues.length; i++)
      effect.baseVertexValues[i].a = 0;
  }
}

// libbanjo/tools/export_model.ts
globalThis.window = {};
var b = (0, import_node_fs.readFileSync)(process.argv[2]);
var geo = parseBK(new ArrayBufferSlice(b.buffer, b.byteOffset, b.byteLength), 1 /* OPA */, true);
function node(n) {
  return { bone: n.boneIndex, parent: n.parentIndex, selector: n.nodeData, draws: n.rspOutput?.drawCalls, children: n.children.map(node) };
}
var o = { vertices: geo.sharedOutput.vertices, indices: geo.sharedOutput.indices, textures: geo.sharedOutput.textureCache.textures.map((t) => ({ ...t, pixels: Buffer.from(t.pixels).toString("base64") })), animationSetup: geo.animationSetup, vertexBoneTable: geo.vertexBoneTable, node: node(geo.rootNode) };
(0, import_node_fs.writeFileSync)(process.argv[3], JSON.stringify(o, (_k, v) => ArrayBuffer.isView(v) ? Array.from(v) : v));
console.log(o.vertices.length, o.indices.length, o.textures.length);
