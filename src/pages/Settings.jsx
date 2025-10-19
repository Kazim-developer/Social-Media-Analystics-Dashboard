import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("John Doe");
  const [tempName, setTempName] = useState(name);

  const email = `${name.toLowerCase().replace(" ", ".")}@example.com`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setName(tempName);
  };

  return (
    <div>
      <div className="profile pb-[3rem]">
        <h1 className="pb-[5px]">Profile</h1>
        <hr className="pb-[1rem]" />

        <div className="profile-data flex justify-start gap-[1em] max-[350px]:flex-col">
          <div className="img w-[100px] h-[100px] bg-[var(--active-links)] flex items-center justify-center rounded-[50%]">
            <h2 className="text-[3rem] font-700 text-white">
              {name[0].toUpperCase()}
            </h2>
          </div>
          <div className="information">
            <h1>{name.toUpperCase()}</h1>
            <p>{email}</p>
          </div>
        </div>
      </div>

      <div className="settings">
        <h1 className="pb-[5px]">General</h1>
        <hr className="pb-[1rem]" />

        <form onSubmit={handleSubmit}>
          <div className="form-content flex gap-[1.5em] pb-[2rem] max-[720px]:flex-col">
            <div className="name">
              <label htmlFor="name" className="text-bold">
                Name
              </label>
              <br />
              <br />
              <input
                id="name"
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                required
              />
            </div>

            <div className="language">
              <label htmlFor="language" className="text-bold">
                Language
              </label>
              <br />
              <br />
              <input id="language" type="text" value="English" readOnly />
            </div>
          </div>

          <button type="submit" className="save-btn">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
