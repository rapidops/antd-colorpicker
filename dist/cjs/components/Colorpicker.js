"use strict";
exports.__esModule = true;
var tslib_1 = require("tslib");
var react_1 = tslib_1.__importStar(require("react"));
var antd_1 = require("antd");
function ColorPicker(_a) {
    var value = _a.value, onChange = _a.onChange, props = tslib_1.__rest(_a, ["value", "onChange"]);
    var _b = (0, react_1.useState)(value || '#FFFFFF'), color = _b[0], setColor = _b[1];
    return (react_1["default"].createElement(antd_1.ColorPicker, tslib_1.__assign({}, props, { value: color, onChange: function (val) {
            var hexValue = typeof val !== 'string' ? val === null || val === void 0 ? void 0 : val.toHexString() : val;
            setColor(val);
            onChange === null || onChange === void 0 ? void 0 : onChange(val, hexValue);
        } })));
}
exports["default"] = ColorPicker;
