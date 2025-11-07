import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { Container, FormControl, InputLabel,Button ,MenuItem, Select, TextField, Typography, Box, CircularProgress } from '@mui/material';



function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error , setError] =useState('');
  const handleSubmit = async()=>{
     setLoading(true);
     setError('')
     try {
      const response = await axios.post("http://localhost:8080/api/email/generate",{emailContent,tone});
      setGeneratedReply(typeof response.data ==='string'? response.data :JSON.stringify(response.data))
     } catch (error) {
      setError('Failed to Generat email reply pleace wait and try again')
      console.error(error);
     }finally{
      setLoading(false);
     }
  };
  

  return (
      <Container maxWidth="md" sx={{py:4}}>
        <Typography variant='h3' component="h1" gutterBottom>
          Email Reply Generator 
        </Typography>

          <Box sx={{mx:5}}>
            <TextField
            fullWidth
            multiline
            rows={5}
            variant='outlined'
            label="Original Email content"
            value={emailContent || ''}
            onChange={(e)=>setEmailContent(e.target.value)}
            sx={{mb:2}}
            /> 
            <FormControl fullWidth sx={{mb:2}}>
              <InputLabel>Tone (Optional)</InputLabel>
              <Select
              value={tone || ''}
              label={"Tone (Optional)"}
              onChange={(e)=>setTone(e.target.value)}>
                <MenuItem value="">None</MenuItem>
                <MenuItem value="Professional">Professional</MenuItem>
                <MenuItem value="Casual">Casual</MenuItem>
                <MenuItem value="Friendly">Friendly</MenuItem>
                <MenuItem value="Funny">Funny</MenuItem>
              </Select>
            </FormControl>

            <Button
              variant = 'contained'
              onClick={handleSubmit}
              disabled={!emailContent|| loading}
              fullWidth>
              {loading? <CircularProgress size={24}/>: "Generate Reply"}
            </Button>
          </Box>
    
       {error && (
  <Typography color="error" sx={{ mb: 2 }}>
    {error}
  </Typography>
 )}
          {generatedReply &&(
            <Box sx={{mt:5}}>
          <Typography color='error' sx={{mb:2}}>
          Genrated Reply: 
        </Typography> 

        <TextField
        fullWidth
        multiline
        rows={5}
        variant='outlined'
        value={generatedReply || ''}
        inputProps={{ readOnly: true }}/>
        <Button
          variant='outlined'
          sx={{mt:2}}
          onClick={()=>navigator.clipboard.writeText(generatedReply)}>
            Copy to ClipBoard
        </Button>

            </Box>
          )}
      </Container>
  )
}

export default App
