// pages/Contact.jsx
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Requirement: Simple validation (mandatory fields) [cite: 34]
    if (!form.name || !form.email || !form.message) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    alert("Message envoyé avec succès !");
  };

  return (
    <div style={{ padding: '50px', maxWidth: '500px', margin: 'auto' }}>
      <h2>Contactez-nous</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" placeholder="Nom" required 
          onChange={(e) => setForm({...form, name: e.target.value})} 
        />
        <input 
          type="email" placeholder="Adresse e-mail" required 
          onChange={(e) => setForm({...form, email: e.target.value})} 
        />
        <textarea 
          placeholder="Message" rows="5" required 
          onChange={(e) => setForm({...form, message: e.target.value})} 
        />
        <button type="submit" style={{ padding: '10px', background: 'blue', color: 'white' }}>Envoyer</button>
      </form>
    </div>
  );
}