import { Card, CardContent, Typography } from '@mui/material'

const serif = '"Times New Roman", serif'

export default function ProductCard({ title, description, price }) {
  return (
    <Card
      sx={{
        width: 300,
        bgcolor: '#4a2c2a',
        border: '1px solid rgba(217, 167, 167, 0.25)',
        borderRadius: 0,
        boxShadow: '0 6px 18px rgba(0,0,0,0.25)',
        transition: 'transform 0.2s, border-color 0.2s',
      }}
    >
      <CardContent>
        <Typography variant="h5" gutterBottom sx={{ color: '#d9a7a7', fontFamily: serif, fontWeight: 500, letterSpacing: '0.05em' }}>
          {title}
        </Typography>

        <Typography sx={{ color: '#cbb8b0', lineHeight: 1.6, mb: 2 }}>
          {description}
        </Typography>

        <Typography sx={{ color: '#e3b6b6', fontWeight: 700, fontSize: 20, letterSpacing: '0.05em' }}>
          {price} ₽
        </Typography>
      </CardContent>
    </Card>
  )
}