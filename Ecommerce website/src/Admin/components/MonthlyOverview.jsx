// ** MUI Imports
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import Avatar from '@mui/material/Avatar'
import CardHeader from '@mui/material/CardHeader'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'

// ** Icons Imports
import TrendingUp from "@mui/icons-material/TrendingUp";
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import DotsVertical from "@mui/icons-material/MoreVert";
import CellphoneLink from "@mui/icons-material/Devices";
import AccountOutline from "@mui/icons-material/PersonOutline";

const salesData = [
  {
    stats: '25k',
    title: 'Sales',
    color: 'primary',
    icon: <TrendingUp sx={{ fontSize: '1.6rem' }} />
  },
  {
    stats: '7.5k',
    title: 'Customers',
    color: 'success',
    icon: <AccountOutline sx={{ fontSize: '1.6rem' }} />
  },
  {
    stats: '1.4k',
    title: 'Products',
    color: 'warning',
    icon: <CellphoneLink sx={{ fontSize: '1.6rem' }} />
  },
  {
    stats: '₹4k',
    title: 'Revenue',
    color: 'info',
    icon: <CurrencyRupeeIcon sx={{ fontSize: '1.6rem' }} />
  }
]

const renderStats = () => {
  return salesData.map((item, index) => (
    <Grid item xs={12} sm={3} key={index}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          p: 2,
          borderRadius: 2,
          transition: 'all 0.25s ease',
          '&:hover': {
            backgroundColor: 'action.hover',
            transform: 'translateY(-3px)'
          }
        }}
      >
        <Avatar
          variant='rounded'
          sx={{
            mr: 3,
            width: 48,
            height: 48,
            boxShadow: 4,
            color: 'common.white',
            background: theme =>
              `linear-gradient(135deg, ${theme.palette[item.color].main}, ${theme.palette[item.color].light})`
          }}
        >
          {item.icon}
        </Avatar>

        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant='caption'
            sx={{ color: 'text.secondary', fontWeight: 500 }}
          >
            {item.title}
          </Typography>

          <Typography
            variant='h6'
            sx={{ fontWeight: 700, letterSpacing: 0.5 }}
          >
            {item.stats}
          </Typography>
        </Box>
      </Box>
    </Grid>
  ))
}

const MonthlyOverview = () => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: '0px 6px 20px rgba(0,0,0,0.06)'
      }}
    >
      <CardHeader
        title='Monthly Overview'
        action={
          <IconButton
            size='small'
            aria-label='settings'
            sx={{
              color: 'text.secondary',
              '&:hover': {
                backgroundColor: 'action.hover'
              }
            }}
          >
            <DotsVertical />
          </IconButton>
        }
        subheader={
          <Typography variant='body2'>
            <Box
              component='span'
              sx={{ fontWeight: 600, color: 'text.primary' }}
            >
              Total 48.5% growth
            </Box>{' '}
            😎 this month
          </Typography>
        }
        titleTypographyProps={{
          sx: {
            mb: 1,
            fontWeight: 700,
            letterSpacing: 0.3
          }
        }}
      />

      <CardContent sx={{ pt: 3 }}>
        <Grid container spacing={3}>
          {renderStats()}
        </Grid>
      </CardContent>
    </Card>
  )
}

export default MonthlyOverview