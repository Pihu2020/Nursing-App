import React, { useEffect, useRef, useState } from 'react'
import { Marker, InfoWindow } from '@react-google-maps/api'
import Router from 'next/router'

interface CustomMarkerProps {
  degree_programs: string
  name: string
  id: string
  position: google.maps.LatLng | google.maps.LatLngLiteral
}

const CustomMarker: React.FC<CustomMarkerProps> = ({ degree_programs, position, id, name }) => {
  const [showInfoWindow, setShowInfoWindow] = useState(false)
  const descriptionRef = useRef<HTMLDivElement>(null)

  const handleMouseOver = () => {
    setShowInfoWindow(true)
  }

  const handleClose = () => {
    setShowInfoWindow(false)
  }

  const goToUniversity = () => {
    Router.push(`/universities/${id}`)
  }

  return (
    <Marker onClick={goToUniversity} position={position} onMouseOver={handleMouseOver} onMouseOut={handleClose}>
      {showInfoWindow && (
        <InfoWindow onCloseClick={handleClose}>
          <div className='flex flex-col max-w-[400px] max-h-[100px]'>
            <span className='font-josefin text-xl text-center font-semibold mb-2'>{name}</span>
            {degree_programs ? (
              <div className='flex flex-row'>
                <h3 className='font-normal text-base font-josefin inline-block whitespace-nowrap overflow-hidden text-ellipsis'>
                  Degree Programs :&nbsp;
                  <span className='font-light text-base font-josefin'> {degree_programs}</span>
                </h3>
              </div>
            ) : null}
          </div>
        </InfoWindow>
      )}
    </Marker>
  )
}

export default CustomMarker
