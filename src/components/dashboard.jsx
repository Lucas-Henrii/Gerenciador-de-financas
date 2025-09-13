import { useState } from "react";

function Dashboard() {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Entrada");
  const [transactions, setTransactions] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();

    if (!desc || !amount) return;

    const numericAmount = parseFloat(amount.replace(",", "."));

    if (isNaN(numericAmount)) {
      alert("Digite um valor válido!");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      desc,
      amount: numericAmount,
      type,
    };

    setTransactions([...transactions, newTransaction]);

    setDesc("");
    setAmount("");
    setType("Entrada");
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const totalEntrada = transactions
    .filter((t) => t.type === "Entrada")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalSaida = transactions
    .filter((t) => t.type === "Saida")
    .reduce((acc, t) => acc + t.amount, 0);

  const saldo = totalEntrada - totalSaida;

  return (
    <div className="h-screen w-screen items-center justify-center flex flex-col">
      <div className="flex bg-[#ffffff] items-center justify-center gap-6 text-[#212529]">
        <form
          onSubmit={handleAdd}
          className=" w-[355px] h-[434px] p-6 flex flex-col justify-around border-[1px] border-gray-400 rounded-[8px]"
        >
          <h3 className="text-[12px]">Descrição</h3>

          <input
            className="h-[52px] p-4"
            type="text"
            placeholder="Digite aqui sua descrição"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
          <h3 className="text-[12px]">Valor (R$)</h3>
          <input
            className="h-[52px] p-4"
            type="text"
            placeholder="1"
            value={amount}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*,?\d{0,2}$/.test(value)) {
                setAmount(value);
              }
            }}
          />

          <h3 className="text-[12px]">Tipo de valor</h3>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            name=""
            id=""
            className="h-[48px] p-2"
          >
            <option value="Entrada">Entrada</option>
            <option value="Saida">Saida</option>
          </select>

          <button
            type="submit"
            className="bg-[#0c8ce9] h-12 rounded-[8px] text-white cursor-pointer"
          >
            Inserir valor
          </button>
        </form>

        <div className="h-[434px] flex flex-col gap-8">
          <h3 className="text-[16px] font-bold">Resumo financeiro</h3>
          <ul className="w-[400px] max-h-[434px] overflow-y-auto flex flex-col gap-6">
            {transactions.map((t) => (
              <li
                key={t.id}
                className="flex gap-3 p-2 rounded shadow-sm items-center"
              >
                <span
                  className={`w-1 h-full rounded-l-md ${
                    t.type === "Entrada" ? "bg-green-500" : "bg-red-500"
                  }`}
                ></span>

                <div className="flex flex-col flex-1 gap-4">
                  <div className="flex justify-between">
                    <p>{t.desc}</p>
                    <p>R$ {t.amount.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <p>{t.type}</p>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="bg-gray-200 p-1 rounded-[4px] hover:text-red-700 cursor-pointer"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="w-[795px] p-4">
        <div className="flex w-[330px] justify-between">
          <h2>Valor total:</h2>
          <h3 className="text-[#0c8ce9]">R$ {saldo.toFixed(2)}</h3>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
