import '../App.css'
import { TrashCan, Tag, Calendar, Edit } from 'akar-icons';

import {
  collection,
  doc,
  deleteDoc,
} from "firebase/firestore";

import { DB } from "../firebase/FirebaseConfig.js";

function Detail({ DetailId, title, content, tag, date }) {

  const EntryDataRef = collection(DB, "My-entries");

  // Handle Remove entry //
  const HandleRemoveEntry = async (id) => {
    const DeleteEntry = doc(EntryDataRef, id);
    await deleteDoc(DeleteEntry);
    location.reload();
  };


  return (
    <div className="Entry_detail">
      <div className='Detail_div_content'>
        <div className='detail_header'>
          <h1 id='Title' className='title'>{title}</h1>
          <div className='Detail_action_btn'>
            <TrashCan size={20} onClick={() => HandleRemoveEntry(DetailId)} />
            <Edit size={20} onClick={() => HandleEditClick(DetailId)} />
          </div>
        </div>
        <div className='date_tag'>
          <p id='tag'><Tag size={15} />{tag}</p>
          <p id='calendar'><Calendar size={15} />{date}</p>
        </div>
        <p id='content'>{content}</p>
      </div>
    </div>
  )
}

export default Detail