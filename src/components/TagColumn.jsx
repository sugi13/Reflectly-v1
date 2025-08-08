import { useState, useEffect } from "react";
import { Tag } from "akar-icons";
import { DB } from "../firebase/FirebaseConfig.js";
import { collection, onSnapshot, doc } from "firebase/firestore";

function TagColumn() {

  const [Tags, setTags] = useState([]);

  const EntryDataRef = collection(DB, "My-entries");
  
  
  // to load data from firestore
  useEffect(() => {
    const Unsubscribe = onSnapshot(EntryDataRef, (snapshot) => {
      setTags(
        snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
      );
    });
    return Unsubscribe;
  }, []);

  return (
    <div className="Tag_column">
      <div className="Tag-header">
        <p id = 'header'>Tags</p>
        <div className="tag-list">
          {
            Tags.map((item) => (
              <p id ='Tag-list-item'><Tag size={15} color="#9c9c9c"/>{item.Tag}</p>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default TagColumn