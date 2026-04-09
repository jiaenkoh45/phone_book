import { useState, useEffect } from 'react';
import useLongPress from "./useLongPress";
import './App.css';

function ContactBar({ contact, onClick, onDelete, deleteMode, onLongPress, selected, onToggleSelect }) {
  const handleClick = () => {
    if (deleteMode) {
      onToggleSelect();
    } else {
      onClick();
    }
  };

  const defaultOptions = { shouldPreventDefault: true, delay: 500 };
  const longPressEvent = useLongPress(onLongPress, handleClick, defaultOptions);

  return (
    <div
      className={`contact-bar ${deleteMode ? "show-delete" : ""} ${selected ? "selected" : ""}`}
      {...longPressEvent}
    >
      {deleteMode && (
        <span className="material-symbols-outlined select-icon">
          {selected ? "check_circle" : "radio_button_unchecked"}
        </span>
      )}
      <div className="profile-circle">
        <div className="profile-initials">{contact.initials}</div>
      </div>
      <div className="contacts-bar-info">
        <p className="name">{contact.first_name} {contact.last_name}</p>
        <p className="mobile_no">{contact.phone}</p>
      </div>
      {!deleteMode && (
        <span className="material-symbols-outlined">phone_enabled</span>
      )}
    </div>
  );
}

function EditContact({ contact, mode, onClose, onSave }) {
  const [formData, setFormData] = useState({
    first_name: contact?.first_name || "",
    last_name:  contact?.last_name  || "",
    phone:      contact?.phone      || "",
    address:    contact?.address    || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(formData);
  };

  return (
    <div className="edit-contact">
      <div className="edit-header">
        <span className="material-symbols-outlined" onClick={onClose}>close</span>
        <p>{mode === "add" ? "Add Contact" : "Edit Contact"}</p>
        <button className="save" type="button" onClick={handleSubmit}>Save</button>
      </div>
      <div className="edit-info">
        
          <input className="info" type="text" name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} />
          <input className="info" type="text" name="last_name"  placeholder="Last Name"  value={formData.last_name}  onChange={handleChange} />
          <input className="info" type="text" name="phone"      placeholder="Mobile No"  value={formData.phone}      onChange={handleChange} />
          <input className="info" type="text" name="address"    placeholder="Address"    value={formData.address}    onChange={handleChange} />
        
      </div>
    </div>
  );
}

function Profile({ contact, onBack, onEdit }) {
  return (
    <div className="profile">
      <div className="profile-header">
        <span className="material-symbols-outlined" onClick={onBack}>arrow_back</span>
        <span className="material-symbols-outlined" onClick={onEdit}>edit</span>
      </div>
      <div className="profile-circle">
        <div className="profile-initials">{contact.initials}</div>
      </div>
      <div className="profile-info">
        <div className="name">{contact.first_name} {contact.last_name}</div>
        <div className="profile-field">
          <div className="field-label">Phone</div>
          <div className="call-bar">
            <span className="material-symbols-outlined">phone_enabled</span>
            <p className="mobile_no">{contact.phone}</p>
          </div>
        </div>
        <div className="profile-field">
          <div className="field-label">Address</div>
          <div className="address">{contact.address}</div>
        </div>
      </div>
    </div>
  );
}
function App() {
  const [contacts, setContacts] = useState([]);
  const [view, setView] = useState("list");
  const [selectedContact, setSelectedContact] = useState(null);
  const [deleteMode, setDeleteMode] = useState(false);
  const [selected, setSelected] = useState([]);

  const fetchContacts = () => {
    fetch("http://127.0.0.1:8000/api/contacts/")
      .then(res => res.json())
      .then(data => setContacts(data));
  };

  useEffect(() => { fetchContacts(); }, []);

  const toggleSelected = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleMassDelete = () => {
    Promise.all(
      selected.map(id =>
        fetch(`http://127.0.0.1:8000/api/contacts/${id}/`, { method: "DELETE" })
      )
    ).then(() => {
      fetchContacts();
      setSelected([]);
      setDeleteMode(false);
    });
  };

  const exitDeleteMode = () => {
    setDeleteMode(false);
    setSelected([]);
  };

  const handleSave = (formData) => {
    const isEditing = selectedContact !== null;
    const url    = isEditing
      ? `http://127.0.0.1:8000/api/contacts/${selectedContact.id}/`
      : `http://127.0.0.1:8000/api/contacts/`;
    const method = isEditing ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then(res => res.json())
      .then(() => { fetchContacts(); handleBack(); });
  };

  const handleDelete = (id) => {
    fetch(`http://127.0.0.1:8000/api/contacts/${id}/`, { method: "DELETE" })
      .then(() => { fetchContacts(); handleBack(); });
  };

  const handleContactClick = (contact) => { setSelectedContact(contact); setView("profile"); };
  const handleEdit  = () => setView("edit");
  const handleAdd   = () => { setSelectedContact(null); setView("add"); };
  const handleBack  = () => { setSelectedContact(null); setView("list"); };

  return (
    <>
      <section id="search">
        <form>
          <div className="search-bar">
            <span className="material-symbols-outlined">search</span>
            <input className="search-input" type="search" placeholder="Search Contacts" />
          </div>
        </form>
      </section>

      <section id="add">
        <button className="add-bar" onClick={handleAdd}>
          <span className="material-symbols-outlined">add</span>
          Create Contact
        </button>
      </section>

      {view === "list" && (
        <section id="contacts-bar">
          {deleteMode && (
            <div className="delete-header">
              <span onClick={exitDeleteMode}>Cancel</span>
              <p>{selected.length} selected</p>
              <span
                className="material-symbols-outlined delete-btn"
                onClick={handleMassDelete}
                style={{ opacity: selected.length === 0 ? 0.3 : 1 }}
              >
                delete
              </span>
            </div>
          )}
          {contacts.map((contact, index) => (
            <ContactBar
              key={index}
              contact={contact}
              onClick={() => handleContactClick(contact)}
              onDelete={handleDelete}
              deleteMode={deleteMode}
              onLongPress={() => setDeleteMode(true)}
              selected={selected.includes(contact.id)}
              onToggleSelect={() => toggleSelected(contact.id)}
            />
          ))}
        </section>
      )}

      {deleteMode && (
        <div className="dismiss-overlay" onClick={exitDeleteMode} />
      )}

      {view === "profile" && (
        <section id="contacts-profile">
          <Profile contact={selectedContact} onBack={handleBack} onEdit={handleEdit} />
        </section>
      )}

      {(view === "edit" || view === "add") && (
        <section id="edit-contact">
          <EditContact contact={selectedContact} mode={view} onClose={handleBack} onSave={handleSave} />
        </section>
      )}
    </>
  );
}

export default App;