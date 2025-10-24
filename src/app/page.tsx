import Navbar from '@/components/Navbar';
import Image from 'next/image';

export default function Home() {
  return (
    <div>
      <header className="style1">
        <h1>Nicolas Porras - Portafolio</h1>
      </header>
      <Navbar />
      <main>
        <section id="about" className="about style2">
          <h2 className="left1">Sobre Mí</h2>
          <p className="left">Hola, soy Nicolas Porras</p>
          <p className="margin">
            Disfruto del desarrollo de software y aprender HTML. Estudio programación en Riwi y también inglés.
          </p>
          <p>Cosas que me gustan:</p>
          <ul>
            <li>Desarrollo de software</li>
            <li>Inglés</li>
            <li>Videojuegos</li>
          </ul>
          {/* Nota: Agrega la imagen en public/img/Nicolas.jpeg */}
          <Image className="first" src="/images/Nicolasp.webp" alt="Foto de Nicolas" width={100} height={100}/>
          <p className="left2">Esta es una foto mía</p>
        </section>

        <section id="skills" className="style2">
          <h2>Habilidades</h2>
          <p>Conozco o domino sobre los siguientes lenguajes de programacion:</p>
          <ul>
            <li>Python</li>
            <li>HTML y CSS</li>
            <li>Javascript</li>
            <li>Typescript</li>
          </ul>
          <div>
            <Image className="si" src="/images/icon_python.png" alt="Python" width={100} height={100}/>
            <Image className="si" src="/images/html_icon.png" alt="HTML" width={100} height={100}/>
            <Image className="si" src="/images/css_icon.png" alt="CSS"width={100} height={100}/>
            <Image className="si" src="/images/javascript-logo.svg" alt="Javascript" width={100} height={100}></Image>
            <Image className="si" src="/images/typescript-icon.svg" alt="Typescript" width={100} height={100}></Image>
          </div>
        </section>
      </main>
    </div>
  );
}