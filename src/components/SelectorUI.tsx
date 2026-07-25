import { useState } from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import Typography from '@mui/material/Typography';

interface SelectorProps {
    onOptionSelect: (option: string) => void;
}

export default function Selector({ onOptionSelect }: SelectorProps) {
  const [selectedValue, setSelectedValue] = useState<string>('');

  const handleChange = (event: SelectChangeEvent<string>) => {
    const nextValue = event.target.value;
    setSelectedValue(nextValue);
    onOptionSelect(nextValue);
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="city-select-label">Ciudad</InputLabel>
      <Select
        labelId="city-select-label"
        id="city-simple-select"
        label="Ciudad"
        onChange={handleChange}
        value={selectedValue}
      >
        <MenuItem disabled><em>Seleccione una ciudad</em></MenuItem>
        <MenuItem value="guayaquil">Guayaquil</MenuItem>
        <MenuItem value="quito">Quito</MenuItem>
        <MenuItem value="manta">Manta</MenuItem>
        <MenuItem value="cuenca">Cuenca</MenuItem>
      </Select>
      {selectedValue && (
        <Typography sx={{ mt: 1, textTransform: 'capitalize', fontWeight: 'bold' }}>
          Información del clima en {selectedValue}
        </Typography>
      )}
    </FormControl>
  );
}