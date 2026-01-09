import Home from '../../header/home/home'
import Work_app from '../../main/section_1/work'
import Artist from '../../main/section_2/artist'
import Speak from '../../main/section_3/speak'
import Subscription from '../../main/section_4/subscript'
import Testimonials from '../../main/section_5/think'

function House() {

  return (
    <>
    <header>
      <Home/>
    </header>
    <main>
      <Work_app/>
      <Artist/>
      <Speak/>
      <Subscription/>
      <Testimonials/>
    </main>
    </>
  )
}

export default House
