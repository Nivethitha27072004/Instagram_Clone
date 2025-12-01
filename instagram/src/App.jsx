import React from 'react'
import Sidebar from './Components/sideBar/SideBar';


function App() {
    return (
      <>
        <div className='d-flex vh-100  '>
          <div className='w-20' ><Sidebar></Sidebar></div>
          <div className='w-50 bg-primary'>feed</div>
          <div className='w-30 bg-info'>sugesstion</div>
        </div>
      </>
    );


}

export default App;
