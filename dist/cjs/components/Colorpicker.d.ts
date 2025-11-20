/// <reference types="react" />
import type { ColorPickerProps as AntdColorPickerProps } from 'antd';
export type ColorPickerProps = Omit<AntdColorPickerProps, 'value' | 'onChange'> & {
    value?: string;
    onChange?: (value: string) => void;
};
export default function ColorPicker({ value, onChange, ...props }: AntdColorPickerProps): JSX.Element;
