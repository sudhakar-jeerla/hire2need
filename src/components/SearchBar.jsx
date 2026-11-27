import { useState } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Dropdown from "./Dropdown";
import { categoryOptions } from "../data";
import { useNavigate } from "../router";


export default function SearchBar({ initial = {}, className = "container search-wrap" }) {
  const navigate = useNavigate();
  const [q, setQ] = useState(initial.q || "");
  const [loc, setLoc] = useState(initial.loc || "");
  const [cat, setCat] = useState(initial.cat || "");

  const onSubmit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (loc.trim()) p.set("loc", loc.trim());
    if (cat) p.set("cat", cat);
    const qs = p.toString();
    navigate("/find-jobs" + (qs ? `?${qs}` : ""));
  };

  return (
    <Reveal className={className} direction="up">
      <form className="search" onSubmit={onSubmit}>
        <label className="field field--grow">
          <Icon name="search" size={20} className="text-blue" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Job title, skills or keywords"
          />
        </label>
        <label className="field field--loc">
          <Icon name="pin" size={20} className="text-blue" />
          <input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="Location" />
        </label>
        <div className="field field--cat">
          <Dropdown
            value={cat}
            onChange={setCat}
            options={categoryOptions}
            placeholder="Job Category"
          />
        </div>
        <button type="submit" className="btn btn--primary search__btn">
          <Icon name="search" size={20} /> Search Jobs
        </button>
      </form>
    </Reveal>
  );
}
