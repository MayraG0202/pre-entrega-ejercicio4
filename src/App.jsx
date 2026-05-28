import "./App.css";

import Layout from "./components/Layout/Layout";
import TarjetaProducto from "./components/TarjetaProducto/TarjetaProducto";

import geranioMalvon from "./assets/img/geranio-malvon.jpg";
import cissus from "./assets/img/cissus.jpg";
import geranioHiedra from "./assets/img/geranio-hiedra.jpg";
function App() {
  return (
    <Layout>
      <section className="productos">
        <TarjetaProducto
          imagen= {geranioMalvon}
          nombre="Geranio Malvón"
          precio="15000"
        />

        <TarjetaProducto
          imagen= {cissus}
          nombre="Cissus Colgante"
          precio="32000"
        />

        <TarjetaProducto
          imagen= {geranioHiedra}
          nombre="Geranio Hiedra"
          precio="12000"
        />
      </section>
    </Layout>
  );
}

export default App;