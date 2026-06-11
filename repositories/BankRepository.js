export default class BankRepository {
    static async buscarBancoPorCodigo(codigo) {
      try {
        const response = await fetch(
          `https://brasilapi.com.br/api/banks/v1/${codigo}`
        );
  
        if (!response.ok) {
          throw new Error("Banco não encontrado.");
        }
  
        const data = await response.json();
        return data;
      } catch (error) {
        throw new Error(
          "Erro ao buscar banco. Verifique o código digitado."
        );
      }
    }
  }