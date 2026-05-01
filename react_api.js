// Componente: SalesDashboard.js
// Tarefa: Complete os espaços ### COMPLETAR ###

function SalesDashboard() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // ### COMPLETAR 1: Buscar dados da API ###
    fetch('http://localhost:4000/api/summary')
      .then(res => res.json())
      .then(data => {
        setSales(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      <h2>Total: R$ { sales.total_sales }</h2>
      <ul>
        {sales.sales.map(s => (
          <li key={s.id}>
            {s.product} - R$ {s.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}
