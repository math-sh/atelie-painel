import { useEffect, useState } from 'react'

import './App.css'
import { io } from 'socket.io-client'
import { Grid, Stack } from '@mui/material'

function App() {
const [data, setData] = useState(null)
const socket = io('http://localhost:3000')

useEffect(() => {
 socket.on('dataChange', (newData) => {
   setData(newData)
   console.log('Data updated:', newData)
 })
},[])

  return (
    <Stack>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          {Object.entries(data || {}).map(([key, value]) => (
            <div key={key}>
              <strong>{key}:</strong> {value}
            </div>
          ))}
      </Grid>
      </Grid>
    </Stack>
  )

  }

export default App
