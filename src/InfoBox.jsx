import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}){
    const HOT_URL="https://plus.unsplash.com/premium_photo-1711662177249-138d96f8c4d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2FldGhlciUyMHN1bm55fGVufDB8fDB8fHww";
    const COLD_URL="https://plus.unsplash.com/premium_photo-1671490808715-1135473e2ccb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdhZXRoZXIlMjBjb2xkfGVufDB8fDB8fHww";
    const RAIN_URL="https://media.istockphoto.com/id/498063665/photo/rainy-landscape.webp?a=1&b=1&s=612x612&w=0&k=20&c=hOE6L7f7OoSKUW1Q4tR27GoEkOU_ywKJGCvSO77SeZg=";
    return(
        <div>
            <Card sx={{ maxWidth: 345 }}>
            <CardMedia
            sx={{ height: 140 }}
            image={info.humidity>80?RAIN_URL:info.temp>15?HOT_URL:COLD_URL}
            title="green iguana"
            />
            <CardContent>
            <Typography gutterBottom variant="h5" component="div">
            {info.city}{info.humidity>80?<ThunderstormIcon/>:info.temp>15?<SunnyIcon/>:<AcUnitIcon/>}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }} component="div">
                <div>
                    <p>Temperature={info.temp}&deg;C</p>
                    <p>Humidity={info.humidity}&deg;C</p>
                    <p>Temperature minimum={info.tempMax}&deg;C</p>
                    <p>Temperature maximum={info.tempMin}&deg;C</p>
                    <p>The weather can be decribed as <i>{info.weather}</i>,and it feels like {info.feelsLike}&deg;C</p>
                </div>
            </Typography>
            </CardContent>
            </Card>
        </div>
    )
}