import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css"
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({info}) {
  const INIT_URL =
    "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  
    let COLD_URL = "https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

    let HOT_URL = "https://images.unsplash.com/photo-1604228741406-3faa38f4907a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

    let RAIN_URL = "https://images.unsplash.com/photo-1509635022432-0220ac12960b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
            <CardMedia
            sx={{ height: 140 }}
            image={
                info.humidity > 80
                ?RAIN_URL
                : info.temp > 15
                ? HOT_URL
                : COLD_URL
            }
            title="green iguana"/>
            <CardContent>
            <Typography gutterBottom variant="h5" component="div">
                {info.city}  {
                    info.humidity > 80
                    ?<ThunderstormIcon/>
                    : info.temp > 15
                    ? <SunnyIcon/>
                    : <AcUnitIcon/>
                }
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }} component={"span"}>
                <p>Temperature = {info.temp}&deg; C</p>
                <p>Humidity = {info.humidity}</p>
                <p>Min Temp = {info.tempMin}&deg; C</p>
                <p>Max Temp = {info.tempMax}&deg;C</p>
                <p> The weather can be described as <i>{info.weather}</i> and feels
                    like {info.feelslike}&deg;C
                </p>
                </Typography>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
