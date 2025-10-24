import Navbar from '@/components/Navbar';
import Image from 'next/image';

export default function Projects() {
  return (
    <div>
      <header className="style1">
        <h1>Nicolas Porras - Portafolio</h1>
      </header>
      <Navbar />
      <main>
        <section id="projects" className="style2">
          <h2>Proyectos</h2>

          <h3>Proyecto 1: Sitio Web de Portafolio</h3>
          <Image src="/images/portafolio.png" alt="Portafolio" width={100} height={100}/>
          <p><i>Mi primer proyecto, construido con HTML y CSS</i></p>
          <hr />

          <h3>Proyecto 2: Copia de una página</h3>
          <Image src="/images/Copy.png" alt="Copia" width={100} height={100}/>
          <p><i>Mi segundo proyecto, construido con HTML y CSS</i></p>
          <hr />

          <h3>Proyecto 3: Copia de Figma</h3>
          <Image src="/images/copia_figma.png" alt="Figma" width={100} height={100}/>
          <p><i>Mi tercer proyecto, construido con HTML y CSS</i></p>
          <hr />

          <h2>Proyectos con javascript:</h2>
          <h3>boton que se mueve</h3>
          <Image src="/images/clickme.png" alt="Boton con movimiento" width={100} height={100}></Image>
          <p><i>Bonton que se mueve cuando pones el mouse sobre el usando javascript</i></p>
          <hr />

          <h3>Proyecto sobre el dom:</h3>
          <Image src="/images/dom.png" alt="Manipulacion del dom" width={100} height={100}></Image>


          <table className="sstyle">
            <thead>
              <tr>
                <th>Nombre del Proyecto</th>
                <th>Tecnologías</th>
                <th>Enlace</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sitio Web de Portafolio</td>
                <td>HTML y CSS</td>
                <td>
                  <a href="https://pingui001.github.io/portafolio/">Ver Sitio Web</a>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}