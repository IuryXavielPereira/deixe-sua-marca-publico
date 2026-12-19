import './inputText.css';

export function InputText({ name, value, placeholder, onChange }) {

    return (
        <>
            <input className="input-text" type="text" name={name} id={name} value={value} placeholder={placeholder} onChange={onChange}/>
        </>
    )


}