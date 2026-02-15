function TerroristTable({ terrorists }) {
  if (terrorists.length === 0) {
    return (
      <div className="text-center font-bold p-8 border border-black">
        No terrorists were found according to your search criteria.
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse border border-black">
        <thead>
          <tr className="text-black bg-gray-50">
            <th className="p-4 border font-bold w-16 text-center">Image</th>
            <th className="p-4 border font-bold">Name</th>
            <th className="p-4 border font-bold">Organization</th>
            <th className="p-4 border font-bold">Attacks</th>
            <th className="p-4 border font-bold">Status</th>
            <th className="p-4 border font-bold">Summary</th>
          </tr>
        </thead>
        <tbody>
          {terrorists.map((terrorist) => (
            <tr
              key={terrorist.id}
              className="hover:bg-gray-200 transition-colors"
            >
              <td className="p-4 border border-black text-center">
                <img
                  src={terrorist.imageUrl || "DefaultTerrorist.jpeg"}
                  className="w-10 h-10 rounded-full border-black mx-auto"
                />
              </td>
              <td className="p-4 border font-medium">{terrorist.name}</td>
              <td className="p-4 border font-medium">{terrorist.organization}</td>
              <td className="p-4 border">{terrorist.attacksCount}</td>
              <td className="p-4 border">{terrorist.status}</td>
              <td className="p-4 border">{terrorist.relationToIsraelSummary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TerroristTable;