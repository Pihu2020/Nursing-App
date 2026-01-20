import React from 'react'
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'
import getConfig from 'next/config'
import { RootState } from '@/store'
import { useSelector } from 'react-redux'
import CustomMarker from './CustomMarker'

const defaultProps = {
  center: {
    lat: 42.06666,
    lng: -93.4
  },
  zoom: 7.25
}

export const Map = () => {
  const { publicRuntimeConfig } = getConfig()
  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: publicRuntimeConfig.googleApiKey })

  const mapData = useSelector((state: RootState) => state.news.mapData)
  const isLoading = useSelector((state: RootState) => state.news.dashboardLoading)

  const markers = mapData?.map(el => ({
    id: el.id,
    name: el.name,
    degree_programs: el.degree_programs,
    position: { lat: el.latitude, lng: el.longitude }
  }))

  const loadingElement = <div className='flex w-full h-full bg-gray-200 animate-pulse' />

  return (
    <div className='w-full h-[80vh] max-h-[850px] !rounded-3xl overflow-hidden'>
      {isLoading ? (
        loadingElement
      ) : isLoaded ? (
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={defaultProps.center}
          zoom={defaultProps.zoom}
          options={{
            mapTypeControl: false,
            streetViewControl: false
          }}
        >
          {markers?.map(marker => (
            <CustomMarker
              key={marker.id}
              id={marker.id}
              position={marker.position}
              degree_programs={marker.degree_programs || ''}
              name={marker.name}
            />
          ))}
        </GoogleMap>
      ) : (
        loadingElement
      )}
    </div>
  )
}
