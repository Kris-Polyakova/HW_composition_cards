import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Card } from './components/Card'
import { Button } from './components/Button'
import { Picture } from './components/Picture'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='cards-container'>
      <Card 
        title='Просто карточка' 
        text='Some quick example text to build on the card title and make up the bulk of the card’s content.'
        >
      </Card>
      <Card 
        title='Карточка с кнопкой' 
        text='Some quick example text to build on the card title and make up the bulk of the card’s content.'
        >
        <Button>Текст кнопки</Button>
      </Card>
      <Card 
        title='Карточка с картинкой' 
        text='Some quick example text to build on the card title and make up the bulk of the card’s content.'
        >
        <Picture src='./public/cat1.jpg'></Picture>
      </Card>
      <Card 
        title='Карточка с картинкой и кнопкой' 
        text='Some quick example text to build on the card title and make up the bulk of the card’s content.'
        >
        <Picture src='./public/cat2.jpg'></Picture>
        <Button>Текст кнопки</Button>
      </Card>
    </div>
    
  </StrictMode>,
)
