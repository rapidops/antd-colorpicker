import { __assign, __rest } from "tslib";
import React, { useState } from 'react';
import { ColorPicker as AntdColorPicker } from 'antd';
export default function ColorPicker(_a) {
    var value = _a.value, onChange = _a.onChange, props = __rest(_a, ["value", "onChange"]);
    var _b = useState(value || '#FFFFFF'), color = _b[0], setColor = _b[1];
    return (React.createElement(AntdColorPicker, __assign({}, props, { value: color, onChange: function (val) {
            var hexValue = typeof val !== 'string' ? val === null || val === void 0 ? void 0 : val.toHexString() : val;
            setColor(val);
            onChange === null || onChange === void 0 ? void 0 : onChange(val, hexValue);
        } })));
}
