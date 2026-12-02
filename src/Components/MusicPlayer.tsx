import React from 'react'

const MusicPlayer = () => {
    return (
        <div className='p-3 bg-gray-600 gap-3 flex items-center w-fit rounded-2xl'>
            <button className='btn btn-primary rounded-4xl'>Play</button>
            <span>0:00/3:00</span>
            <progress
                className='progress progress-primary w-56'
                value={50}
                max={100}

            />




        </div>
    )
}

export default MusicPlayer