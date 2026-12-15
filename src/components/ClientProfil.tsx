"use client";
import { User, Mail, Phone, MapPin, Save } from "lucide-react";
import { useApp } from "./Providers";

export default function ClientProfil() {
  const { state } = useApp();

  return (
    <div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Mon espace</span>
          <h1>Mon profil</h1>
          <p>Gérez vos informations personnelles.</p>
        </div>
        <button className="btn btn-primary"><Save size={15} /> Enregistrer</button>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Informations personnelles</h3>
        </div>
        <div className="panel-body">
          <div className="form-grid">
            <div className="field">
              <label>Nom complet</label>
              <input className="input" defaultValue={state.session?.name || ""} />
            </div>
            <div className="field">
              <label>Email</label>
              <input className="input" type="email" defaultValue={state.session?.email || ""} />
            </div>
            <div className="field">
              <label>Téléphone</label>
              <input className="input" type="tel" placeholder="+229 01 00 00 00" />
            </div>
            <div className="field">
              <label>Pays</label>
              <select className="select">
                <option>Bénin</option>
                <option>Togo</option>
                <option>Côte d'Ivoire</option>
              </select>
            </div>
            <div className="field">
              <label>Ville</label>
              <input className="input" placeholder="Cotonou" />
            </div>
            <div className="field">
              <label>Langue</label>
              <select className="select">
                <option>Français</option>
                <option>Anglais</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
