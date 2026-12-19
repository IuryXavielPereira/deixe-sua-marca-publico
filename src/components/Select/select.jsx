import { useRef, useState } from 'react';
import './select.css';

export function Select({ name, labelId, onChange, onPreview, value, options, optionsToShow }) {
    const list = useRef(null);
    const trigger = useRef(null);
    const [open, setOpen] = useState(false);
    const selected = options.indexOf(value);
    const preview = option => onPreview(name, option);
    const close = () => { setOpen(false); preview(null); };

    function pick(option) {
        onChange(name, option);
        trigger.current.focus();
        close();
    }

    function handleKeyDown(event) {
        const { key, target } = event;
        const current = Array.from(list.current.children).indexOf(target);
        if (key === 'Escape' && open) {
            event.preventDefault();
            trigger.current.focus();
            return close();
        }
        if ((key === 'Enter' || key === ' ') && current >= 0) {
            event.preventDefault();
            return pick(options[current]);
        }
        const from = current < 0 ? selected : current;
        const last = options.length - 1;
        const index = { ArrowDown: from + 1, ArrowUp: from < 0 ? last : from - 1, Home: 0, End: last }[key];
        if (!Number.isInteger(index) || last < 0) return;
        event.preventDefault();
        setOpen(true);
        const next = Math.max(0, Math.min(last, index));
        requestAnimationFrame(() => { if (list.current && !list.current.hidden) list.current.children[next]?.focus(); });
    }

    return (
        <div className="select-control" onKeyDown={handleKeyDown}
            onBlur={event => { if (open && !event.currentTarget.contains(event.relatedTarget)) close(); }}>
            <button type="button" id={name} ref={trigger} className="select select-trigger"
                aria-labelledby={labelId + ' ' + name + '-value'} aria-haspopup="listbox" aria-expanded={open}
                onClick={() => { if (open) close(); else { trigger.current.focus(); setOpen(true); } }}>
                <span id={name + '-value'}>{optionsToShow[selected] ?? 'Selecione'}</span>
                <span className="select-chevron" aria-hidden="true" />
            </button>
            <ul ref={list} className="select-popover" role="listbox" aria-labelledby={labelId} hidden={!open}
                onPointerLeave={event => event.pointerType === 'mouse' && preview(null)}
                onMouseDown={event => event.preventDefault()}>
                {options.map((option, index) => (
                    <li key={option} role="option" tabIndex={-1} aria-selected={index === selected}
                        className="select-option" onFocus={() => preview(option)}
                        onPointerEnter={event => event.pointerType === 'mouse' && preview(option)} onClick={() => pick(option)}>
                        {optionsToShow[index] ?? option}
                    </li>
                ))}
            </ul>
        </div>
    );
}
