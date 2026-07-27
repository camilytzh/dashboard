import { Grid } from '@mui/material';
import './App.css'
import HeaderUI from './components/HeaderUI';
import AlertUI from './components/AlertUI';
import SelectorUI from './components/SelectorUI';
import IndicatorUI from './components/IndicatorUI';
import useFetchData from './hooks/useFetchData';
import TableUI from './components/TableUI';
import ChartUI from './components/ChartUI';
import { useState } from 'react';


function App() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const { data, loading, error } = useFetchData(selectedOption);
  const current = data?.current;
  const currentUnits = data?.current_units;
  
  return (
    <Grid container spacing={5} sx={{ justifyContent: "left", alignItems: "center" }}>

      {/* Encabezado */}
      <Grid sx={{ display: { xs: "none", md: "block" } }} size={{ xs: 12, md: 12 }}><HeaderUI /></Grid>

      {/* Alertas */}
      <Grid size={{ xs: 12, md: 12 }} container sx={{ justifyContent: "right", alignItems: "center" }} ><AlertUI description="No se preveen lluvias" /></Grid>

      {/* Selector */}
      <Grid sx={{ display: { xs: "none", md: "block" } }} size={{ xs: 12, md: 3 }}><SelectorUI onOptionSelect={setSelectedOption}/></Grid>

      {/* Indicadores */}
      <Grid container size={{ xs: 12, md: 9 }} >
        {loading && (
          <Grid size={{ xs: 12, md: 12 }}>
            <IndicatorUI title='Estado' description='Cargando datos...' />
          </Grid>
        )}

        {error && (
          <Grid size={{ xs: 12, md: 12 }}>
            <IndicatorUI title='Error' description={error} />
          </Grid>
        )}

        {!loading && !error && current && currentUnits && (
          <>
            <Grid size={{ xs: 12, md: 3 }}>
              <IndicatorUI
                title='Temperatura (2m)'
                description={`${current.temperature_2m} ${currentUnits.temperature_2m}`} />
            </Grid>
              
            <Grid size={{ xs: 12, md: 3 }}>
              <IndicatorUI
                title='Temperatura Aparente'
                description={`${current.apparent_temperature} ${currentUnits.apparent_temperature}`} />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <IndicatorUI
                title='Velocidad del viento'
                description={`${current.wind_speed_10m} ${currentUnits.wind_speed_10m}`} />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <IndicatorUI
                title='Humedad relativa'
                description={`${current.relative_humidity_2m} ${currentUnits.relative_humidity_2m}`} />
            </Grid>
          </>
        )}
      </Grid>
      
      {/* Gráfico */}
      <Grid size={{ xs: 6, md: 6 }} sx={{ display: { xs: "none", md: "block" } }}>
        <ChartUI data={data} />
      </Grid>

      {/* Tabla */}
      <Grid size={{ xs: 6, md: 6 }} sx={{ display: { xs: "none", md: "block" } }}>
        <TableUI data={data} />
      </Grid>
      
      {/* Información adicional */}
      <Grid sx={{ display: { xs: "none", md: "block" } }} size={{ xs: 12, md: 12 }}>Elemento: Información adicional</Grid>

    </Grid>
  )
}

export default App