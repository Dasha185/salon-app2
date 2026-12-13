import { Box, Container, CssBaseline, Typography } from '@mui/material'
import ProductCard from './components/ProductCard'

const services = [
  { 
    id: 1,
    title: 'Окрашивание волос', 
    description: 'Персональный подбор цвета и бережное окрашивание в любой оттенок с сохранением здоровья волос', 
    price: 9000
  },
  { 
    id: 2,
    title: 'Женская стрижка', 
    description: 'Подбор формы по форме лица, аккуратная стрижка и лёгкая повседневная укладка', 
    price: 2000
  },  
  { 
    id: 3, 
    title: 'Коррекция и окрашивание бровей', 
    description: 'Построение гармоничной формы с учётом черт лица и стойкое окрашивание', 
    price: 1500 
  },
  { 
    id: 4, 
    title: 'Маникюр с гель-лаком', 
    description: 'Аппаратная обработка, выравнивание ногтевой пластины и покрытие', 
    price: 3200 
  },
  { 
    id: 5, 
    title: 'Вечерний макияж', 
    description: 'Стойкий макияж для торжественных мероприятий', 
    price: 3800 
  },
  { 
    id: 6, 
    title: 'Педикюр', 
    description: 'Комплексный аппаратный уход за стопами, обработка и покрытие', 
    price: 1700 
  },
]

export default function App() {
  return (
    <>
      <CssBaseline />

      <Box sx={{ minHeight: '100vh', bgcolor: '#3d2422' }}>
        <Container sx={{ py: 6 }}>
          <Typography variant="h3" sx={{ color: '#d9a7a7', textAlign: 'center', mb: 5, letterSpacing: '0.1em' }}>
            Каталог услуг
          </Typography>

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
            {services.map((service) => (
              <ProductCard
                key={service.id}
                title={service.title}
                description={service.description}
                price={service.price}
              />
            ))}
          </Box>
        </Container>

      </Box>
    </>
  )
}