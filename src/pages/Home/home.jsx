import './home.css';
import { createAvatar } from '@dicebear/core';
import { avataaars } from '@dicebear/collection';
import { Link } from 'react-router-dom';
import { Card, Header } from '../../components';

const exampleAvatar = createAvatar(avataaars, {
    seed: 'marina', accessoriesProbability: 0, facialHairProbability: 0,
    backgroundColor: ['c0aede']
}).toDataUriSync();

export function Home() {
    return (
        <div className="home">
            <Header />
            <main className="home-main">
                <section className="home-intro" aria-labelledby="home-title">
                    <p className="home-kicker">ESTÚDIO DE AVATARES</p>
                    <h2 id="home-title">Um avatar seu. Uma mensagem sua.</h2>
                    <p className="home-description">Escolha a aparência do seu personagem, escreva uma mensagem e veja tudo virar uma cartinha.</p>
                    <Link className="home-cta" to="/create">Criar meu avatar <span aria-hidden="true">→</span></Link>
                </section>
                <section className="home-example" aria-labelledby="home-example-title">
                    <h2 id="home-example-title">Exemplo de cartinha</h2>
                    <Card imgUri={exampleAvatar} cardName="Marina"
                        cardMessage="Que a gente nunca perca a vontade de criar." cardData={null}
                        backGroundColor="C0AEDE" />
                </section>
            </main>
        </div>
    );
}
