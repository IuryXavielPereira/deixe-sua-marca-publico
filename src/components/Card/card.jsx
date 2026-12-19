import './card.css';

const dateFormatter = new Intl.DateTimeFormat('pt-BR');

function formatName(name) {
    return name.toLowerCase().split(' ').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

export function Card({
    imgPath, imgUri, backGroundColor = '89CFF0', cardMessage = '', cardName = '',
    cardData = new Date(), isPreview = false
}) {
    const imageSrc = imgPath || imgUri;
    const name = formatName(cardName.trim());
    const text = cardMessage.trim();
    const message = text.charAt(0).toUpperCase() + text.slice(1);
    const hasDate = cardData instanceof Date && !Number.isNaN(cardData.getTime());
    const localDate = hasDate
        ? [cardData.getFullYear(), cardData.getMonth() + 1, cardData.getDate()]
            .map(value => String(value).padStart(2, '0')).join('-')
        : undefined;

    return (
        <article className="card-box" style={{ backgroundColor: '#' + backGroundColor }}>
            {(name || isPreview) && (
                <h3 className={name ? 'card-name' : 'card-name card-placeholder'}>
                    {name || 'Seu nome'}
                </h3>
            )}

            {imageSrc && (
                <div className="card-image-box">
                    <img className="card-image" src={imageSrc} alt={name ? 'Avatar de ' + name : 'Avatar'} width="280" height="280" />
                </div>
            )}

            {(message || hasDate || isPreview) && (
                <div className="card-message-box">
                    {(message || isPreview) && (
                        <p className={message ? 'card-message' : 'card-message card-placeholder'}>
                            {message || 'Sua mensagem aparece aqui.'}
                        </p>
                    )}
                    {hasDate && <time className="card-date" dateTime={localDate}>{dateFormatter.format(cardData)}</time>}
                </div>
            )}
        </article>
    );
}
