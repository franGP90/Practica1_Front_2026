import { useEffect, useState } from "react";
import type { CharacterType } from "../../types";
import { CharacterCard } from "../characterCard";
import { api } from "../../api/api";

export const CharacterLsit = () => {
const [characters, setCharacters] = useState<CharacterType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);

  const nextPage = ():void => {
    setPage(page + 1);
  }

  const previousPage = ():void => {
    setPage(page - 1);
  }

  const fetchCharacters = async (page: number) => {
    setLoading(true);
    await api
      .get(`/people/?page=${page}`)
      .then((e) => {
        const charactersToAdd: CharacterType[] = e.data.results;
        charactersToAdd.forEach((c) => characters.push(c))
      })
      .catch((e) => {
        setError(`Error al obtener los datos: ${e}`);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCharacters(page);
  }, [page]);

    return (
    <>
    <div className="listContainer">
      {loading && <h2>Loading...</h2>}
      {error && <h3>Error: {error}</h3>}
        <div className="changePageContainer">
          <button className="changePageButton" onClick={ previousPage }>Página Anterior</button>
          <button className="changePageButton" onClick={ nextPage }>Siguiente Página</button>
        </div>
          {!loading &&
          characters.map((e) => <CharacterCard character={e} />)}
        <div className="changePageContainer">
          <button className="changePageButton" onClick={ previousPage }>Página Anterior</button>
          <button className="changePageButton" onClick={ nextPage }>Siguiente Página</button>
        </div>
    </div>
    </>
    )
}
