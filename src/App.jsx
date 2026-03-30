import './App.css'
import Header from './component/Header'
import Content from './component/Content'
import Image1 from './component/Image1'
import Image2 from './component/Image2'
import Image3 from './component/Image3'
import Image4 from './component/Image4'
import Image5 from './component/Image5'
import Image6 from './component/Image6'
import Image7 from './component/Image7'
import Image8 from './component/Image8'
import Image9 from './component/Image9'
import Image10 from './component/Image10'
import Image11 from './component/Image11'
import Image12 from './component/Image12'
function App() {

  return (
    <div className="box">
      <Header />
      <div className="row content">
        <Content />
        <br />
        <div className="center">
          <div className="grid-container-4-2">
            <Image1 />
            <Image2 />
            <Image3 />
            <Image4 />
            <Image5 />
            <Image6 />
            <Image7 />
            <Image8 />
            <Image9 />
            <Image10 />
            <Image11 />
            <Image12 />

            <br />
            <br />
          </div>
        </div>

      </div>

    </div>

  )
}

export default App