import { useApartments } from './hooks/useApartments';

function App() {
  const { apartments, loading, error } = useApartments();

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {apartments.map((a) => (
        <li key={a.id}>
          {a.name} - {a.location}
        </li>
      ))}
    </ul>
  );
}

export default App;