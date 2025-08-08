import { useState, useEffect } from 'react';

import '../App.css';
import { CirclePlusFill } from 'akar-icons';
import EntryList from '../components/EntryList';
import EntryForm from '../components/EntryForm';
import TagColumn from '../components/TagColumn';

function Home() {

  const [ShowForm, setShowForm] = useState(false);

  // Toggle form //
  const ToggleForm = () => {
    setShowForm(!ShowForm);
  }

  return (
    <div className='Home'>
      <div className='side_bar'>
        <div className='Sidebar_content'>
          <p>Reflectly</p>
          <CirclePlusFill size={30} onClick={ToggleForm} color='#E5E5E5' />
          <TagColumn/>
          {
            ShowForm && <EntryForm HideForm={setShowForm} />
          }
        </div>
      </div>
      <EntryList/>
    </div>
  )
}

export default Home