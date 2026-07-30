/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\r\n  --bg-primary: #0a0a0a;\r\n  --bg-secondary: #141414;\r\n  --bg-card-hover: #1c1c1c;\r\n\r\n  --text-main: #f0ede6;\r\n  --text-muted: #a3a3a3;\r\n\r\n  --accent-gold: #d4af37;\r\n  --accent-champagne: #e6c594;\r\n  --accent-sakura: #e8b4b8;\r\n\r\n  --border-subtle: rgba(212, 175, 55, 0.15);\r\n  --border-hover: rgba(212, 175, 55, 0.4);\r\n\r\n  --font-title: \"Cormorant Garamond\", Georgia, serif;\r\n  --font-body: \"Plus Jakarta Sans\", system-ui, sans-serif;\r\n\r\n  --transition-smooth: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);\r\n  --shadow-subtle: 0 10px 30px rgba(0, 0, 0, 0.8);\r\n  --border-radius: 4px;\r\n}\r\n\r\n* {\r\n  margin: 0;\r\n  padding: 0;\r\n  box-sizing: border-box;\r\n}\r\n\r\nbody {\r\n  background-color: var(--bg-primary);\r\n  color: var(--text-main);\r\n  font-family: var(--font-body);\r\n  line-height: 1.6;\r\n  min-height: 100vh;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n/* Main Container */\r\n#content {\r\n  max-width: 1100px;\r\n  width: 90%;\r\n  margin: 0 auto;\r\n  padding: 2rem 0 4rem;\r\n  flex: 1;\r\n}\r\n\r\n/* Header */\r\nheader {\r\n  border-bottom: 1px solid var(--border-subtle);\r\n  padding: 2rem 1rem;\r\n  text-align: center;\r\n  background-color: var(--bg-primary);\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 100;\r\n  backdrop-filter: blur(10px);\r\n}\r\n\r\nnav {\r\n  display: flex;\r\n  justify-content: center;\r\n  gap: 2.5rem;\r\n}\r\n\r\nnav button {\r\n  background: transparent;\r\n  border: none;\r\n  color: var(--text-muted);\r\n  font-family: var(--font-body);\r\n  font-size: 0.95rem;\r\n  letter-spacing: 2px;\r\n  text-transform: uppercase;\r\n  cursor: pointer;\r\n  padding: 0.5rem 0;\r\n  position: relative;\r\n  transition: var(--transition-smooth);\r\n}\r\n\r\nnav button:hover {\r\n  color: var(--accent-champagne);\r\n}\r\n\r\nnav button::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  bottom: 0;\r\n  left: 50%;\r\n  width: 0;\r\n  height: 1px;\r\n  background-color: var(--accent-gold);\r\n  transition: var(--transition-smooth);\r\n  transform: translateX(-50%);\r\n}\r\n\r\nnav button:hover::after {\r\n  width: 100%;\r\n}\r\n\r\nh1,\r\nh2 {\r\n  text-align: center;\r\n  margin-bottom: 1.5rem;\r\n}\r\n\r\n.logo-img {\r\n  width: 500px;\r\n  height: auto;\r\n  display: block;\r\n  margin: 0 auto 1.2rem;\r\n  filter: drop-shadow(0 0 8px rgba(212, 175, 55, 0.2));\r\n  transition: var(--transition-smooth);\r\n}\r\n\r\n.subtitle {\r\n  font-size: 16px;\r\n  color: var(--text-muted);\r\n  letter-spacing: 2px;\r\n  text-transform: uppercase;\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.home-content {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2rem;\r\n}\r\n\r\n/* Titles */\r\nh1,\r\nh2,\r\nh3 {\r\n  font-family: var(--font-title);\r\n  font-weight: 400;\r\n  letter-spacing: 1px;\r\n  color: var(--accent-champagne);\r\n}\r\n\r\n/* Menu */\r\n.menu-container {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\r\n  gap: 2rem;\r\n  margin-top: 2rem;\r\n}\r\n\r\n.menu-card {\r\n  background-color: var(--bg-secondary);\r\n  border: 1px solid var(--border-subtle);\r\n  border-radius: var(--border-radius);\r\n  padding: 1.5rem;\r\n  display: flex;\r\n  flex-direction: column;\r\n  transition: var(--transition-smooth);\r\n}\r\n\r\n.menu-card:hover {\r\n  transform: translateY(-4px);\r\n  border-color: var(--border-hover);\r\n  background-color: var(--bg-card-hover);\r\n  box-shadow: var(--shadow-subtle);\r\n}\r\n\r\n.menu-item-img {\r\n  width: 100%;\r\n  height: 200px;\r\n  object-fit: cover;\r\n  border-radius: var(--border-radius);\r\n  margin-bottom: 1.2rem;\r\n  filter: brightness(0.9);\r\n  transition: var(--transition-smooth);\r\n}\r\n\r\n.menu-card:hover .menu-item-img {\r\n  filter: brightness(1);\r\n}\r\n\r\n.menu-card h3 {\r\n  font-size: 1.5rem;\r\n  margin-bottom: 0.5rem;\r\n}\r\n\r\n.menu-card p {\r\n  color: var(--text-muted);\r\n  font-size: 0.9rem;\r\n  flex-grow: 1;\r\n  margin-bottom: 1rem;\r\n}\r\n\r\n.price {\r\n  font-family: var(--font-title);\r\n  font-size: 1.25rem;\r\n  color: var(--accent-gold);\r\n  font-weight: 600;\r\n  align-self: flex-end;\r\n}\r\n\r\n/* Contact */\r\n.about-container {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3rem;\r\n  max-width: 700px;\r\n  margin: 0 auto;\r\n  text-align: center;\r\n}\r\n\r\n.about-hero h2 {\r\n  font-size: 2.5rem;\r\n  margin-bottom: 1rem;\r\n}\r\n\r\n.about-info {\r\n  background-color: var(--bg-secondary);\r\n  padding: 2rem;\r\n  border: 1px solid var(--border-subtle);\r\n  border-radius: var(--border-radius);\r\n}\r\n\r\n.about-info p {\r\n  margin: 0.8rem 0;\r\n  color: var(--text-muted);\r\n}\r\n\r\n/* Form */\r\n.contact-form {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1rem;\r\n  margin-top: 1.5rem;\r\n}\r\n\r\n.contact-form input {\r\n  background-color: var(--bg-secondary);\r\n  border: 1px solid var(--border-subtle);\r\n  padding: 0.8rem 1rem;\r\n  color: var(--text-main);\r\n  border-radius: var(--border-radius);\r\n  font-family: var(--font-body);\r\n}\r\n\r\n.contact-form input:focus {\r\n  outline: none;\r\n  border-color: var(--accent-gold);\r\n}\r\n\r\n.contact-form button {\r\n  background-color: transparent;\r\n  color: var(--accent-gold);\r\n  border: 1px solid var(--accent-gold);\r\n  padding: 0.9rem;\r\n  font-family: var(--font-body);\r\n  letter-spacing: 2px;\r\n  text-transform: uppercase;\r\n  cursor: pointer;\r\n  transition: var(--transition-smooth);\r\n  margin-top: 0.5rem;\r\n}\r\n\r\n.contact-form button:hover {\r\n  background-color: var(--accent-gold);\r\n  color: var(--bg-primary);\r\n}\r\n\r\n/* Footer */\r\nfooter {\r\n  border-top: 1px solid var(--border-subtle);\r\n  padding: 2.5rem 1rem;\r\n  margin-top: auto;\r\n  text-align: center;\r\n  background-color: var(--bg-primary);\r\n}\r\n\r\nfooter p {\r\n  color: var(--text-muted);\r\n  font-family: var(--font-body);\r\n  font-size: 0.75rem;\r\n  letter-spacing: 2.5px;\r\n  text-transform: uppercase;\r\n  opacity: 0.8;\r\n  transition: var(--transition-smooth);\r\n}\r\n\r\nfooter p:hover {\r\n  color: var(--accent-champagne);\r\n  opacity: 1;\r\n}\r\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page-odin/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page-odin/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant-page-odin/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/assets/image_logo-removebg-preview.png"
/*!****************************************************!*\
  !*** ./src/assets/image_logo-removebg-preview.png ***!
  \****************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"09664b4868d09036f8fb.png\";\n\n//# sourceURL=webpack://restaurant-page-odin/./src/assets/image_logo-removebg-preview.png?\n}");

/***/ },

/***/ "./src/assets/omase-sakura.jpg"
/*!*************************************!*\
  !*** ./src/assets/omase-sakura.jpg ***!
  \*************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"aba6c756697f6db87826.jpg\";\n\n//# sourceURL=webpack://restaurant-page-odin/./src/assets/omase-sakura.jpg?\n}");

/***/ },

/***/ "./src/assets/sakura-matcha.jpg"
/*!**************************************!*\
  !*** ./src/assets/sakura-matcha.jpg ***!
  \**************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"79b6e2ecd4a1c2b77a4c.jpg\";\n\n//# sourceURL=webpack://restaurant-page-odin/./src/assets/sakura-matcha.jpg?\n}");

/***/ },

/***/ "./src/assets/salmon-avocado-roll.jpg"
/*!********************************************!*\
  !*** ./src/assets/salmon-avocado-roll.jpg ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"092ed661e9eede92a659.jpg\";\n\n//# sourceURL=webpack://restaurant-page-odin/./src/assets/salmon-avocado-roll.jpg?\n}");

/***/ },

/***/ "./src/assets/tuna-takaki.jpg"
/*!************************************!*\
  !*** ./src/assets/tuna-takaki.jpg ***!
  \************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"e4946022c974936584c1.jpg\";\n\n//# sourceURL=webpack://restaurant-page-odin/./src/assets/tuna-takaki.jpg?\n}");

/***/ },

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadAbout: () => (/* binding */ loadAbout)\n/* harmony export */ });\nfunction loadAbout() {\r\n  const content = document.getElementById(\"content\");\r\n  content.replaceChildren();\r\n\r\n  const aboutContainer = document.createElement(\"div\");\r\n  aboutContainer.classList.add(\"about-container\");\r\n\r\n  const heroSection = document.createElement(\"section\");\r\n  heroSection.classList.add(\"about-hero\");\r\n\r\n  const title = document.createElement(\"h2\");\r\n  title.textContent = \"The Muraoka Philosophy\";\r\n\r\n  const description = document.createElement(\"p\");\r\n  description.textContent =\r\n    \"Rooted in ancient Omotenashi traditions, Muraoka blends culinary mastery with mindful hospitality. Every dish is a testament to precision, seasonal balance, and the art of Japanese fine dining.\";\r\n\r\n  heroSection.appendChild(title);\r\n  heroSection.appendChild(description);\r\n\r\n  const infoSection = document.createElement(\"section\");\r\n  infoSection.classList.add(\"about-info\");\r\n\r\n  const infoTitle = document.createElement(\"h3\");\r\n  infoTitle.textContent = \"Visit Us\";\r\n\r\n  const location = document.createElement(\"p\");\r\n  location.innerHTML =\r\n    \"<strong>Location:</strong> 108 Culinary Way, Ginza District, Tokyo / SP\";\r\n\r\n  const hours = document.createElement(\"p\");\r\n  hours.innerHTML =\r\n    \"<strong>Hours:</strong> Tue - Sun: 18:00 – 23:30 (Reservations Required)\";\r\n\r\n  const phone = document.createElement(\"p\");\r\n  phone.innerHTML =\r\n    \"<strong>Contact:</strong> +55 (11) 99999-8888 | contact@muraoka.com\";\r\n\r\n  infoSection.appendChild(infoTitle);\r\n  infoSection.appendChild(location);\r\n  infoSection.appendChild(hours);\r\n  infoSection.appendChild(phone);\r\n\r\n  const formSection = document.createElement(\"section\");\r\n  formSection.classList.add(\"about-form-section\");\r\n\r\n  const formTitle = document.createElement(\"h3\");\r\n  formTitle.textContent = \"Reserve a Table\";\r\n\r\n  const form = document.createElement(\"form\");\r\n  form.classList.add(\"contact-form\");\r\n  form.addEventListener(\"submit\", (e) => e.preventDefault());\r\n\r\n  const nameInput = document.createElement(\"input\");\r\n  nameInput.type = \"text\";\r\n  nameInput.placeholder = \"Your Full Name\";\r\n  nameInput.required = true;\r\n\r\n  const emailInput = document.createElement(\"input\");\r\n  emailInput.type = \"email\";\r\n  emailInput.placeholder = \"Your Email Address\";\r\n  emailInput.required = true;\r\n\r\n  const guestsInput = document.createElement(\"input\");\r\n  guestsInput.type = \"number\";\r\n  guestsInput.placeholder = \"Number of Guests\";\r\n  guestsInput.min = \"1\";\r\n  guestsInput.max = \"8\";\r\n\r\n  const submitBtn = document.createElement(\"button\");\r\n  submitBtn.type = \"submit\";\r\n  submitBtn.textContent = \"Request Reservation\";\r\n\r\n  form.appendChild(nameInput);\r\n  form.appendChild(emailInput);\r\n  form.appendChild(guestsInput);\r\n  form.appendChild(submitBtn);\r\n\r\n  formSection.appendChild(formTitle);\r\n  formSection.appendChild(form);\r\n\r\n  aboutContainer.appendChild(heroSection);\r\n  aboutContainer.appendChild(infoSection);\r\n  aboutContainer.appendChild(formSection);\r\n\r\n  content.appendChild(aboutContainer);\r\n}\r\n\n\n//# sourceURL=webpack://restaurant-page-odin/./src/contact.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHome: () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _assets_image_logo_removebg_preview_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/image_logo-removebg-preview.png */ \"./src/assets/image_logo-removebg-preview.png\");\n\r\n\r\nfunction loadHome() {\r\n  const content = document.getElementById(\"content\");\r\n  content.replaceChildren();\r\n\r\n  const homeDiv = document.createElement(\"div\");\r\n  homeDiv.classList.add(\"home-container\");\r\n\r\n  const logoContainer = document.createElement(\"div\");\r\n  logoContainer.classList.add(\"logo-container\");\r\n\r\n  const img = document.createElement(\"img\");\r\n  img.src = _assets_image_logo_removebg_preview_png__WEBPACK_IMPORTED_MODULE_0__;\r\n  img.alt = \"Muraoka Sakura Logo\";\r\n  img.classList.add(\"logo-img\");\r\n\r\n  const title = document.createElement(\"h1\");\r\n  title.textContent = \"Muraoka Restaurant\";\r\n\r\n  logoContainer.appendChild(img);\r\n  logoContainer.appendChild(title);\r\n\r\n  const article = document.createElement(\"article\");\r\n  article.classList.add(\"about-card\");\r\n\r\n  const h2 = document.createElement(\"h2\");\r\n  h2.textContent = \"Harmonizing Tradition and Elegance\";\r\n\r\n  const p1 = document.createElement(\"p\");\r\n  p1.classList.add(\"subtitle\");\r\n  p1.textContent =\r\n    \"Welcome to Muraoka, where culinary mastery meets the soft, poetic beauty of the cherry blossom. We believe that true Japanese gastronomy is an art form—one that honors the delicate balance between timeless technique and nature’s finest offerings.\";\r\n\r\n  const p2 = document.createElement(\"p\");\r\n  p2.classList.add(\"subtitle\");\r\n  p2.textContent =\r\n    \"Every piece of sushi is crafted with surgical precision and subtle sophistication. From the subtle aroma of seasoned rice to the pristine freshness of carefully selected fish, we invite you on an ethereal journey through the authentic flavors of Japan.\";\r\n\r\n  article.appendChild(h2);\r\n  article.appendChild(p1);\r\n  article.appendChild(p2);\r\n\r\n  homeDiv.appendChild(logoContainer);\r\n  homeDiv.appendChild(article);\r\n\r\n  content.appendChild(homeDiv);\r\n}\r\n\n\n//# sourceURL=webpack://restaurant-page-odin/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n\r\n\r\n\r\n\r\n\r\nfunction initNavigation() {\r\n  const homeBtn = document.getElementById(\"home-btn\");\r\n  const menuBtn = document.getElementById(\"menu-btn\");\r\n  const contactBtn = document.getElementById(\"contact-btn\");\r\n\r\n  homeBtn.addEventListener(\"click\", () => (0,_home_js__WEBPACK_IMPORTED_MODULE_1__.loadHome)());\r\n\r\n  menuBtn.addEventListener(\"click\", () => (0,_menu_js__WEBPACK_IMPORTED_MODULE_2__.loadMenu)());\r\n\r\n  contactBtn.addEventListener(\"click\", () => (0,_contact_js__WEBPACK_IMPORTED_MODULE_3__.loadAbout)());\r\n}\r\n\r\ndocument.addEventListener(\"DOMContentLoaded\", () => {\r\n  ;(0,_home_js__WEBPACK_IMPORTED_MODULE_1__.loadHome)();\r\n  initNavigation();\r\n});\r\n\n\n//# sourceURL=webpack://restaurant-page-odin/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenu: () => (/* binding */ loadMenu)\n/* harmony export */ });\n/* harmony import */ var _assets_omase_sakura_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/omase-sakura.jpg */ \"./src/assets/omase-sakura.jpg\");\n/* harmony import */ var _assets_tuna_takaki_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/tuna-takaki.jpg */ \"./src/assets/tuna-takaki.jpg\");\n/* harmony import */ var _assets_salmon_avocado_roll_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/salmon-avocado-roll.jpg */ \"./src/assets/salmon-avocado-roll.jpg\");\n/* harmony import */ var _assets_sakura_matcha_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./assets/sakura-matcha.jpg */ \"./src/assets/sakura-matcha.jpg\");\n\r\n\r\n\r\n\r\n\r\nconst menuItems = [\r\n  {\r\n    name: \"Sakura Omakase Combo\",\r\n    image: _assets_omase_sakura_jpg__WEBPACK_IMPORTED_MODULE_0__,\r\n    alt: \"Sakura Omakase sushi combo platter\",\r\n    description:\r\n      \"12-piece chef selection featuring premium nigiri and sashimi, finished with truffle oil and smoked sea salt.\",\r\n    price: \"R$ 180\",\r\n  },\r\n  {\r\n    name: \"Tuna Tataki with Ponzu\",\r\n    image: _assets_tuna_takaki_jpg__WEBPACK_IMPORTED_MODULE_1__,\r\n    alt: \"Seared tuna tataki with microgreens\",\r\n    description:\r\n      \"Seared bigeye tuna crusted with toasted sesame, served alongside citrusy ponzu sauce and fresh microgreens.\",\r\n    price: \"R$ 95\",\r\n  },\r\n  {\r\n    name: \"Salmon & Avocado Roll\",\r\n    image: _assets_salmon_avocado_roll_jpg__WEBPACK_IMPORTED_MODULE_2__,\r\n    alt: \"Salmon and avocado uramaki roll\",\r\n    description:\r\n      \"Fresh Atlantic salmon, creamy avocado, and cucumber wrapped in seasoned rice, drizzled with sweet unagi sauce.\",\r\n    price: \"R$ 68\",\r\n  },\r\n  {\r\n    name: \"Matcha Blossom Ice Cream\",\r\n    image: _assets_sakura_matcha_jpg__WEBPACK_IMPORTED_MODULE_3__,\r\n    alt: \"Matcha ice cream with cherry reduction\",\r\n    description:\r\n      \"Artisanal ceremonial matcha ice cream paired with a light cherry reduction and toasted almond crunch.\",\r\n    price: \"R$ 32\",\r\n  },\r\n];\r\n\r\nfunction loadMenu() {\r\n  const content = document.getElementById(\"content\");\r\n  content.replaceChildren();\r\n\r\n  const menuContainer = document.createElement(\"div\");\r\n  menuContainer.classList.add(\"menu-container\");\r\n\r\n  menuItems.forEach((item) => {\r\n    const card = document.createElement(\"div\");\r\n    card.classList.add(\"menu-card\");\r\n\r\n    const img = document.createElement(\"img\");\r\n    img.src = item.image;\r\n    img.alt = item.alt;\r\n    img.classList.add(\"menu-item-img\");\r\n\r\n    const itemName = document.createElement(\"h3\");\r\n    itemName.textContent = item.name;\r\n\r\n    const itemDescription = document.createElement(\"p\");\r\n    itemDescription.textContent = item.description;\r\n\r\n    const itemPrice = document.createElement(\"span\");\r\n    itemPrice.textContent = item.price;\r\n    itemPrice.classList.add(\"price\");\r\n\r\n    card.appendChild(img);\r\n    card.appendChild(itemName);\r\n    card.appendChild(itemDescription);\r\n    card.appendChild(itemPrice);\r\n\r\n    menuContainer.appendChild(card);\r\n  });\r\n\r\n  content.appendChild(menuContainer);\r\n}\r\n\n\n//# sourceURL=webpack://restaurant-page-odin/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "/";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;