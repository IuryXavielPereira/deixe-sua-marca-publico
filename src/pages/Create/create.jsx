import "./create.css";
import { createAvatar } from "@dicebear/core";
import { avataaars } from "@dicebear/collection";
import { Header, Select, SelectColor, Card, InputText } from '../../components';
import { useState, useMemo, useCallback } from 'react';
import { AvaatarConstants, CardConstants } from "../../utils";

export function Create() {

    const FACIAL_HAIR_PROBABILITY = "facialHairProbability";
    const { clothing, clothesColor, eyebrows, eyes, facialHair, facialHairColor, mouth, skinColor, top } = AvaatarConstants;
    const { cardMessageInfo, cardNameInfo, cardColorInfo } = CardConstants;
    const [avatarSeed] = useState(() => Math.random().toString(36).slice(2));
    const [avatarSettings, setAvatarSettings] = useState({});
    const [previewOption, setPreviewOption] = useState(null);
    const [cardInfos, setCardInfos] = useState({ cardColor: '89CFF0', cardMessage: '', cardName: '' });
    const hasFacialHair = avatarSettings[FACIAL_HAIR_PROBABILITY] === 100;

    const { avatar, avatarColors } = useMemo(() => {
        const generatedAvatar = createAvatar(avataaars, {
            seed: avatarSeed,
            accessoriesProbability: 0,
            facialHairProbability: 0,
            backgroundColor: ["b6e3f4", "c0aede", "d1d4f9"],
            ...avatarSettings,
            ...(previewOption && { [previewOption.name]: [previewOption.value] })
        });

        return {
            avatar: generatedAvatar.toDataUriSync(),
            avatarColors: generatedAvatar.toJson().extra
        };
    }, [avatarSeed, avatarSettings, previewOption]);

    function setAvatarColors(name, color) {
        setAvatarSettings(previous => ({ ...previous, [name]: [color.replace(/^#/, "")] }));
    }

    function setAvatarOption(name, value) {
        setAvatarSettings(previous => ({ ...previous, [name]: [value] }));
    }

    const previewAvatarOption = useCallback((name, value) => {
        setPreviewOption(previous => {
            if (value === null) return previous?.name === name ? null : previous;
            return previous?.name === name && previous?.value === value ? previous : { name, value };
        });
    }, []);

    function handleCardInfos(name, value) {
        const nextValue = name === cardColorInfo.name ? value.replace(/^#/, "") : value;
        setCardInfos(previous => ({ ...previous, [name]: nextValue }));
    }

    function renderTextInput(constant) {

        return (
            <div className="create-field">
                <label htmlFor={constant.name}>{constant.nameToShow}</label>
                <InputText name={constant.name} value={cardInfos[constant.name]} placeholder={constant.placeHolder} onChange={event => handleCardInfos(constant.name, event.target.value)} />
            </div>
        )

    }

    function renderSelect(constant) {

        return (
            <div className="create-field" key={constant.name}>
                <label id={constant.name + "-label"} htmlFor={constant.name}>{constant.nameToShow ?? constant.nameToshow}</label>
                <Select name={constant.name} labelId={constant.name + "-label"} onChange={setAvatarOption} onPreview={previewAvatarOption} options={constant.values} optionsToShow={constant.valuesToShow} value={avatarSettings[constant.name]?.[0]} />
            </div>
        )

    }

    function renderSelectColor(constant, value, onChange) {

        return (
            <div className="create-field" key={constant.name}>
                <SelectColor name={constant.name} onChange={onChange} defaultColors={constant.values} colorLabels={constant.valuesToShow} label={constant.nameToShow ?? constant.nameToshow} value={value} />
            </div>
        )
    }

    function handleFacialHairToggle(event) {
        const { checked: isChecked } = event.target;

        setAvatarSettings(previous => {
            const next = { ...previous, [FACIAL_HAIR_PROBABILITY]: isChecked ? 100 : 0 };
            if (!isChecked) {
                delete next[facialHair.name];
                delete next[facialHairColor.name];
            }
            return next;
        });
    }


    return (
        <div className="create">
            <Header />
            <main className="create-box">
                <section className="create-intro" aria-labelledby="create-title">
                    <p className="create-kicker">ESTÚDIO DE AVATARES</p>
                    <h1 id="create-title">Crie seu avatar</h1>
                    <p>Personalize a aparência, escreva uma mensagem e acompanhe o resultado no cartão.</p>
                </section>

                <aside className="create-card-box" aria-labelledby="preview-title">
                    <div className="create-preview-heading">
                        <h2 id="preview-title">Prévia do cartão</h2>
                        <span>Ao vivo</span>
                    </div>
                    <Card imgUri={avatar} backGroundColor={cardInfos.cardColor} cardName={cardInfos.cardName} cardMessage={cardInfos.cardMessage} isPreview />
                </aside>

                <div className="avatar-option-box">
                    <fieldset className="create-section">
                        <legend>Cartão</legend>
                        <div className="create-fields">
                            {renderTextInput(cardNameInfo)}
                            {renderTextInput(cardMessageInfo)}
                        </div>
                    </fieldset>

                    <fieldset className="create-section">
                        <legend>Aparência</legend>
                        <div className="create-fields">
                            {renderSelect(clothing)}
                            {renderSelect(top)}
                            {renderSelect(eyebrows)}
                            {renderSelect(eyes)}
                            {renderSelect(mouth)}
                            <div className="create-field create-beard">
                                <label>
                                    <input type="checkbox" name={FACIAL_HAIR_PROBABILITY} checked={hasFacialHair} onChange={handleFacialHairToggle} />
                                    {facialHair.nameToshow}
                                </label>
                            </div>
                            {hasFacialHair && renderSelect(facialHair)}
                        </div>
                    </fieldset>

                    <fieldset className="create-section">
                        <legend>Cores</legend>
                        <div className="create-fields create-color-fields">
                            {renderSelectColor(skinColor, avatarColors, setAvatarColors)}
                            {renderSelectColor(clothesColor, avatarColors, setAvatarColors)}
                            {renderSelectColor(cardColorInfo, cardInfos, handleCardInfos)}
                            {hasFacialHair && renderSelectColor(facialHairColor, avatarColors, setAvatarColors)}
                        </div>
                    </fieldset>
                </div>
            </main>
        </div>
    );
}
