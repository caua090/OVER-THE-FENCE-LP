import Image from "next/image";
import MusicPlayer from "./music-player";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Home() {
  return <main>
    <header className="header wrap">
      <a className="brand" href="#inicio" aria-label="Over the Fence — início"><Image className="brand-logo" src={`${basePath}/media/logo-banda.png`} alt="" width={56} height={56} /><span className="brand-name">OVER <span>THE</span> FENCE<span className="brand-dot">.</span></span></a>
      <nav aria-label="Navegação principal"><a href="#sobre">A banda</a><a href="#som">O som</a><a href="#ao-vivo">Ao vivo</a></nav>
      <a className="header-link" href={`${basePath}/media/portfolio.pdf`} target="_blank" rel="noreferrer">PORTFÓLIO <span>↗</span></a>
    </header>
    <section id="inicio" className="hero">
      <video className="hero-image hero-video" autoPlay muted loop playsInline poster={`${basePath}/media/palco.jpg`} aria-hidden="true"><source src={`${basePath}/media/videos/apresentacao.mp4`} type="video/mp4" /></video>
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <div className="eyebrow"><span className="red-square" /> ROCK ALTERNATIVO <span className="line" /> SOM AUTORAL & COVERS</div>
        <h1><span className="hero-title-first">OVER</span><br /><span className="hero-title-second">THE FENCE<b>.</b></span></h1>
        <div className="hero-bottom"><p>O volume sobe.<br /><strong>O resto fica do lado de fora.</strong></p><a className="button" href="#som">OUÇA NOSSO SOM <span>↗</span></a></div>
      </div>
      <div className="hero-index">01 / 03 <span>—</span> DESLIZE PARA EXPLORAR ↓</div>
    </section>
    <div className="ticker" aria-hidden="true"><div>ROCK ALTERNATIVO <span>✳</span> SOM AUTORAL <span>✳</span> ENERGIA AO VIVO <span>✳</span> OVER THE FENCE <span>✳</span> ROCK ALTERNATIVO <span>✳</span> SOM AUTORAL <span>✳</span></div></div>
    <section id="sobre" className="about section wrap">
      <div className="section-label"><span>01 / A BANDA</span><span>QUEM SOMOS ↘</span></div>
      <div className="about-grid"><div><p className="kicker">DO OUTRO LADO DA CERCA</p><h2>FEITO PRA<br /><em>SENTIR.</em></h2></div><div className="about-copy"><p className="lead">Quatro amigos de Indaiatuba, unidos pela vontade de se expressar através do rock.</p><p>A Over the Fence nasceu como uma pausa na rotina e busca crescer no cenário underground do interior de São Paulo. Inspirada pelo grunge, a banda encontra na música uma resposta aos problemas do mundo e às questões que carregamos.</p><p>Formada por Davi (vocal), Arriel (guitarra), Nicolas (bateria) e Renan (baixo), a banda apresenta músicas autorais e clássicos do grunge em shows cheios de energia, refrões marcantes, participação da plateia e roda punk.</p><p>As composições falam das dores da vida, com letras melancólicas, instrumental pesado e solos marcantes. Um som para jovens e também para quem cresceu ouvindo os clássicos do gênero.</p><a href={`${basePath}/media/portfolio.pdf`} target="_blank" rel="noreferrer" className="text-link">CONHEÇA A BANDA <span>↗</span></a></div></div>
      <div className="about-photos"><Image src={`${basePath}/media/banda-1.jpg`} alt="A banda Over the Fence em apresentação" width={800} height={600} sizes="(max-width: 700px) 100vw, 33vw" /><Image src={`${basePath}/media/banda-2.jpg`} alt="Integrantes da banda tocando no palco" width={800} height={600} sizes="(max-width: 700px) 50vw, 33vw" /><Image src={`${basePath}/media/banda-3.jpg`} alt="Show da Over the Fence sob iluminação colorida" width={800} height={600} sizes="(max-width: 700px) 50vw, 33vw" /></div>
    </section>
    <section id="som" className="sound section"><div className="wrap"><div className="section-label"><span>02 / O SOM</span><span>AUMENTE O VOLUME ↗</span></div><div className="sound-heading"><div><p className="kicker">LIVE SESSION BY REDHAZE</p><h2>APERTE O <em>PLAY.</em></h2></div><p>Um pouco do nosso som autoral,<br />gravado ao vivo. Ouça sem moderação.</p></div><MusicPlayer /></div></section>
    <section id="ao-vivo" className="live section wrap"><div className="section-label"><span>03 / AO VIVO</span><span>É NO PALCO QUE ACONTECE ↘</span></div><div className="live-grid"><div className="live-image"><Image src={`${basePath}/media/show.jpg`} alt="Integrantes da banda durante apresentação ao vivo" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="live-copy"><p className="kicker">SEM FILTRO. SEM CERCA.</p><h2>O ROCK<br />ACONTECE <em>AO VIVO.</em></h2><p>O palco é onde tudo faz sentido. Cada apresentação é um encontro entre a banda, o público e a música no volume certo.</p><a href={`${basePath}/media/portfolio.pdf`} target="_blank" rel="noreferrer" className="button button-light">VER PORTFÓLIO <span>↗</span></a></div></div></section>
    <section id="videos" className="videos section wrap">
      <div className="section-label"><span>04 / VÍDEOS</span><span>REVIVA OS SHOWS ↘</span></div>
      <div className="videos-heading"><p className="kicker">A ENERGIA DO PALCO</p><h2>APERTE O <em>PLAY.</em></h2></div>
      <div className="videos-grid">
        <article><video controls preload="none" playsInline poster={`${basePath}/media/videos/cervejista.jpg`} aria-label="Vídeo do show no Cervejista"><source src={`${basePath}/media/videos/cervejista.mp4`} type="video/mp4" />Seu navegador não suporta vídeos.</video><h3>CERVEJISTA</h3><p>25 / 04 / 2026</p></article>
        <article><video controls preload="none" playsInline poster={`${basePath}/media/videos/marafas.jpg`} aria-label="Vídeo do show no Marafas"><source src={`${basePath}/media/videos/marafas.mp4`} type="video/mp4" />Seu navegador não suporta vídeos.</video><h3>MARAFAS</h3><p>09 / 05 / 2026</p></article>
        <article><video controls preload="none" playsInline poster={`${basePath}/media/videos/will-rock-store.jpg`} aria-label="Vídeo do show na Will Rock Store"><source src={`${basePath}/media/videos/will-rock-store.mp4`} type="video/mp4" />Seu navegador não suporta vídeos.</video><h3>WILL ROCK STORE</h3><p>01 / 08 / 2026</p></article>
      </div>
    </section>
    <footer><div className="wrap footer-top"><div><p className="kicker">OVER THE FENCE / ROCK ALTERNATIVO</p><h2>ATÉ O PRÓXIMO<br /><em>SHOW.</em></h2></div><a className="footer-arrow" href="#inicio" aria-label="Voltar ao início">↑</a></div><nav className="wrap footer-social" aria-label="Redes sociais e contato"><a href="https://www.instagram.com/overthefence.oficial/" target="_blank" rel="noopener noreferrer">INSTAGRAM <span>↗</span></a><a href="https://www.youtube.com/channel/UCK01YUheqjBICg7L1vEa4Nw" target="_blank" rel="noopener noreferrer">YOUTUBE <span>↗</span></a><a className="footer-contact" href="https://api.whatsapp.com/send/?phone=5519996059402" target="_blank" rel="noopener noreferrer">FALE NO WHATSAPP <span>↗</span></a></nav><div className="wrap footer-bottom"><span>© OVER THE FENCE</span><span>FEITO PARA SER OUVIDO ALTO.</span><a href="#inicio">VOLTAR AO TOPO ↑</a></div></footer>
  </main>;
}
