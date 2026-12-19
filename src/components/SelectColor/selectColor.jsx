import './selectColor.css';
import { HexColorPicker } from 'react-colorful';

export function SelectColor({ name, label, onChange, value, defaultColors, colorLabels = [] }) {
    const selectedColor = value[name];
    const chosenColor = Array.isArray(selectedColor) ? selectedColor[0] : selectedColor;
    const hex = '#' + (chosenColor ?? defaultColors[0]).replace(/^#/, '');

    return (
        <details className="color-control" name="avatar-editor-colors">
            <summary className="color-summary">
                <span className="color-current" style={chosenColor ? { backgroundColor: hex } : { background: "linear-gradient(135deg, #fff 47%, #a88ab4 48% 53%, #fff 54%)" }} aria-hidden="true" />
                <span className="color-label">{label}</span>
                <span className="color-value">{chosenColor ? hex.toUpperCase() : 'Padr\u00e3o'}</span>
                <span className="color-chevron" aria-hidden="true" />
            </summary>
            <div className="color-control-panel" role="group" aria-label={label}>
                <div className="color-presets">
                    {defaultColors.map((color, index) => {
                        const swatch = '#' + color;
                        const colorName = colorLabels[index];
                        return (
                            <button
                                key={color}
                                type="button"
                                className="color-box"
                                aria-label={label + ': ' + (colorName ? colorName + ' (' + swatch + ')' : swatch)}
                                title={colorName ?? swatch}
                                aria-pressed={Boolean(chosenColor) && hex.toLowerCase() === swatch.toLowerCase()}
                                style={{ backgroundColor: swatch }}
                                onClick={() => onChange(name, swatch)}
                            />
                        );
                    })}
                </div>
                <HexColorPicker color={hex} onChange={nextColor => onChange(name, nextColor)} />
            </div>
        </details>
    );
}
