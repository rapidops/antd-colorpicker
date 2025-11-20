import React, { useState } from 'react'
import type { ColorPickerProps as AntdColorPickerProps } from 'antd'
import { ColorPicker as AntdColorPicker } from 'antd'
import { Color } from 'antd/es/color-picker'

export type ColorPickerProps = Omit<
  AntdColorPickerProps,
  'value' | 'onChange'
> & {
  value?: string
  onChange?: (value: string) => void
}

export default function ColorPicker({
  value,
  onChange,
  ...props
}: AntdColorPickerProps) {
  const [color, setColor] = useState<Color | string | undefined>(
    value || '#FFFFFF',
  )

  return (
    <AntdColorPicker
      {...props}
      value={color}
      onChange={(val) => {
        const hexValue = typeof val !== 'string' ? val?.toHexString() : val

        setColor(val)
        onChange?.(val, hexValue)
      }}
    />
  )
}
