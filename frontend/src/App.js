import { Box, Button, Grid, Input, InputLabel, MenuItem, Select, Typography } from '@mui/material';
import { useEffect } from 'react';
import axios from 'axios'
import { useState } from 'react';
import { auto } from 'openai/_shims/registry.mjs';

function App() {

  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState('')

  const getAll = async () => {
    await axios.get('http://localhost:5000/movies')
      .then(response => {
        // Access the data from the response object
        console.log(response.data);
        const newArr = response.data.map((data, index) => {
          return { ...data, id: index + 1 };
        });
        console.log(newArr);
        setMovies(newArr)


      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }


  useEffect(() => {

    const getAll = async () => {
      await axios.get('http://localhost:5000/movies')
        .then(response => {
          // Access the data from the response object
          console.log(response.data);
          const newArr = response.data.map((data, index) => {
            return { ...data, id: index + 1 };
          });
          console.log(newArr);
          setMovies(newArr)


        })
        .catch(error => {
          console.error('Error fetching data:', error);
        });
    }

    getAll()

  }, [search])

  const searchMovie = () => {
    const data = movies?.length && movies.filter(data =>
      data.Title.toLowerCase().includes(search && search.toLocaleLowerCase())
    )
    setMovies(data)
  }

  const handleChange = (year) => {
    console.log(year);

    const data = movies?.length && movies.filter(data =>
      data.Year.includes(year && year)
    )
    setMovies(data)
  }

  const handleChangeImdb = (rating) => {
    console.log(rating);

    const data = movies?.length && movies.filter(data =>
      data.imdbRating.includes(rating && rating)
    )
    setMovies(data)
  }

  return (
    <>
      <Box bgcolor='skyblue'>
        <Grid container justifyContent='center' alignItems='center' margin={3}>
          <Typography>Movies Dekho</Typography>
        </Grid>
      </Box>
      <Box border={1}>
      <Grid container justifyContent='space-around'>

        <Grid>
          <InputLabel>Filter By Year</InputLabel>
          <Select
            value=''
            onChange={(e) => handleChange(e.target.value)}
          >
            <MenuItem onClick={() => getAll()} value={''}>All</MenuItem>

            {
              movies?.length && movies.map((data) => {
                return (
                  <MenuItem key={data.id} value={data.Year}>{data.Year}</MenuItem>
                )
              })
            }

          </Select>
        </Grid>
        

        <Grid>
          <InputLabel>Filter By Imdb Rating</InputLabel>
          <Select
            value=''
            onChange={(e) => handleChangeImdb(e.target.value)}
          >
            <MenuItem onClick={() => getAll()} value={''}>All</MenuItem>

            {
              movies?.length && movies.map((data) => {
                return (
                  <MenuItem key={data.id} value={data.imdbRating}>{data.imdbRating}</MenuItem>
                )
              })
            }

          </Select>
        </Grid>

        <Grid>
          <Input type='text' onChange={(e) => setSearch(e.target.value)} />
          <Button onClick={() => searchMovie()}>Search</Button>
        </Grid>

      </Grid>
        </Box>



      <Grid container justifyContent="space-around" >

        {
          movies?.length && movies.map((data) => {
            return (
              <Box bgcolor='skyblue' key={data.id} margin={1} border={1} height={400} width={300}>
                <Grid alignItems='center' justifyContent='center'>
                  <Typography fontSize={25} >{data.Title}</Typography>
                  <Box bgcolor='white' border={1} height= {200} margin={1}>

                  <img style={{ height: "200px", width: auto }} src={data.Poster ? data.Poster : data.Images[0]} alt='Poster' />
                  </Box>
                  <Typography>{data.Year}</Typography>
                  <Typography>IMDB Rating : {data.imdbRating}</Typography>
                </Grid>
              </Box>
            )
          })
        }
      </Grid>
    </>
  )
}

export default App;
