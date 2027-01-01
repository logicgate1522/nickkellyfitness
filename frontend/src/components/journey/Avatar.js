// The first letter of the client's name. A drawn face or stock photo could pass for that client.
export default function Avatar({ name }) {
  return <i className="avatar" aria-hidden="true">{(String(name || "").trim()[0] || "").toUpperCase()}</i>;
}
