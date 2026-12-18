import Hero from './Sections/Hero/Hero'
import Welcome from './Sections/Welcome/Welcome'
import ServicesPreview from './Sections/ServicesPreview/ServicesPreview'
import MeetStephanie from './Sections/MeetStephanie/MeetStephanie'
import Resources from './Sections/Resources/Resources'

export default function Home(){
  return(
    <>
      <Hero />
      <Welcome />
      <ServicesPreview />
      <MeetStephanie />
      <Resources />
    </>
    
  )
}