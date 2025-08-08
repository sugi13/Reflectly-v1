import { useEffect, useState } from "react";
import "../App.css";
import { collection, onSnapshot, doc } from "firebase/firestore";
import { DB } from "../firebase/FirebaseConfig.js";
import { Calendar, ArrowForward } from "akar-icons";
import Detail from "./Detail.jsx";

function EntryList() {
  const [EntryArray, setEntryArray] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const EntryDataRef = collection(DB, "My-entries");

  // to load data from firestore
  useEffect(() => {
    const Unsubscribe = onSnapshot(EntryDataRef, (snapshot) => {
      setEntryArray(
        snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
      );
    });
    return Unsubscribe;
  }, []);

  return (
    <div className="Entry_list">
      <div className="list_container">
        <div className="top_bar">
          <div className="search_bar">
            <input
              type="search"
              placeholder="search"
              className="searchbar"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="header">
          <p>Moment/</p>
        </div>
        <div className="EntryList">
          {EntryArray.filter((item) =>
            item.Title.toString()
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
          ).map((item) => (
            <div className="List-container" key={item.id}>
              <div className="title">
                <p id="title">{item.Title}</p>
                <p
                  id="log"
                  onClick={() => {
                    setSelectedEntry(item);
                  }}
                >
                  View log <ArrowForward size={14} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedEntry && (
        <Detail
          DetailId={selectedEntry.id}
          title={selectedEntry.Title}
          content={selectedEntry.Note}
          tag={selectedEntry.Tag}
          date={selectedEntry.date}
        />
      )}
    </div>
  );
}

export default EntryList;
