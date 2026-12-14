export function SaveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-500 text-white font-bold py-2 px-4 rounded"
    >
      Save
    </button>
  )
}

export function UpdateButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-green-500 text-white font-bold py-2 px-4 rounded"
    >
      Update
    </button>
  )
}

export function DeleteButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-red-500 text-white font-bold py-2 px-4 rounded"
    >
      Delete
    </button>
  )
}