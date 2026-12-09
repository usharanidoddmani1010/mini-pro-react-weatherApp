import Button from "@mui/material/Button";
import DeleteIcon from '@mui/icons-material/Delete';
import Alert from '@mui/material/Alert';
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import WeatherApp from "./WeatherApp";

// function App() {
//   let handleClick = () => {
//     console.log("button was clicked!");
//   };

//   return (
//     <>
//       <h1>Material UI Demo</h1>

//       <Button
//         variant="contained"
//         onClick={handleClick}
//         style={{ width: "150px" }}
//         startIcon={<DeleteIcon />}
//       >
//         Delete
//       </Button>

//       &nbsp;

//       {/* <Button
//         variant="contained"
//         onClick={handleClick}
//         style={{ width: "150px" }}
//         color="success"
//         size="small"
//       >
//         Click me2!
//       </Button> */}

//       <Alert severity="error">Delete option is given.</Alert>
//     </>
//   );
// }

function App() {
  return (
    <>
      {/* <SearchBox />
      <InfoBox /> */}

      <WeatherApp />
    </>
    
  )
}

export default App;