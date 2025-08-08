import "../App.css";
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { DB } from '../firebase/FirebaseConfig.js'
import { motion } from "motion/react"


function EntryForm({ HideForm }) {
  const [EntryTitle, setEntryTitle] = useState('')
  const [EntryDate, setEntryDate] = useState('')
  const [EntryTag, setEntryTag] = useState('')
  const [EntryNote, setEntryNote] = useState('')


  const EntryDataRef = collection(DB, 'My-entries')


  const HideEntryForm = () => {
    HideForm(false);
  }

  const HandleSaveData = async (e) => {
    e.preventDefault();
    await addDoc(EntryDataRef, {
      Title: EntryTitle,
      Note: EntryNote,
      Tag: EntryTag,
      date: EntryDate
    })
    setTimeout(() => {
      HideEntryForm()
    }, 5)
  }

  return (
    <motion.div className="Modal_form" initial={{ scale: 0.3 }} animate={{ scale: 1 }}>
      <div className="Modal_content">
        <p>New Log</p>
        <div className="Modal_form_container">
          <div className="form_header">
            <input type="text" placeholder="title" onChange={(e) => setEntryTitle(e.target.value)} />
          </div>
          <div className="form_date">
            <input type="date" placeholder="pick date" onChange={(e) => setEntryDate(e.target.value)} />
          </div>
          <div className="form_tag">
            <input type="text" placeholder="#creative" onChange={(e) => setEntryTag(e.target.value)} />
          </div>
          <div className="form_body">
            <textarea rows={5} cols={10} placeholder="Take a note" className="note" onChange={(e) => setEntryNote(e.target.value)}></textarea>
          </div>
        </div>
        <div className="action_btn">
          <button className="cancel_btn" onClick={HideEntryForm}>Cancel</button>
          <button className="save_btn" onClick={HandleSaveData}>Save</button>
        </div>
      </div>
    </motion.div>
  )
}

export default EntryForm